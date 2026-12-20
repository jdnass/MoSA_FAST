"""Recover an explicitly bounded batch from ElevenLabs history. Never generate speech."""
import datetime as dt
from collections import Counter
import unicodedata
import json
import os
import subprocess
import sys
import urllib.error
import urllib.parse
import urllib.request

from importlib.util import spec_from_file_location, module_from_spec
from pathlib import Path

spec = spec_from_file_location("generator", Path(__file__).with_name("generate-elevenlabs.py"))
g = module_from_spec(spec)
spec.loader.exec_module(g)


def timestamp(value):
    return int(dt.datetime.fromisoformat(value.replace("Z", "+00:00")).timestamp())


def history_get(path, *, audio=False):
    headers = {"xi-api-key": g.KEY, "accept": "audio/mpeg" if audio else "application/json"}
    try:
        request = urllib.request.Request(g.API + path, headers=headers, method="GET")
        with urllib.request.urlopen(request, timeout=90) as response:
            raw = response.read()
        return raw if audio else json.loads(raw)
    except urllib.error.HTTPError as exc:
        raise RuntimeError(f"History read failed (HTTP {exc.code}). Check ElevenLabs History read permission; no speech was generated.") from None
    except urllib.error.URLError:
        raise RuntimeError("Could not reach ElevenLabs history; no speech was generated.") from None


def text_key(value):
    # Match only canonically equivalent Unicode and whitespace. Do not remove
    # vowels, case endings, punctuation or other distinguishable course text.
    return " ".join(unicodedata.normalize("NFC", value).split()) if isinstance(value, str) else ""


def main():
    if not g.KEY or not g.ME:
        raise RuntimeError("Missing required ElevenLabs secrets; no speech was generated.")
    after = timestamp(os.environ["RECOVERY_AFTER"])
    before = timestamp(os.environ["RECOVERY_BEFORE"])
    if after >= before or before - after > 86400:
        raise RuntimeError("Provide a valid recovery window of at most 24 hours; no speech was generated.")
    salma = g.lookup_salma()
    voices = {"me": g.ME, "male": g.FASEEH, "female": salma, "vocab": g.FASEEH}
    if len({g.ME, g.FASEEH, salma}) != 3:
        raise RuntimeError("The three conversation voices must be distinct.")
    plan = json.loads(subprocess.check_output(["node", str(g.ROOT / "scripts/export-audio-targets.cjs"), "all"], text=True))
    g.DEST.mkdir(parents=True, exist_ok=True)
    records = json.loads(g.MANIFEST.read_text()) if g.MANIFEST.is_file() else {}
    missing = {}
    for target in plan["targets"]:
        role, text = target["role"], target["text"]
        voice = voices[role]
        rel = f"audio/elevenlabs/{g.signature(voice, text)}.mp3"
        missing.setdefault((voice, text_key(text)), []).append((role, rel, text))

    # Do not filter by source/model in the history request: provider metadata
    # may use different identifiers for already-generated items. Inspect only
    # the bounded time window, and count why records were excluded.
    params = {"date_after_unix": after, "date_before_unix": before,
              "page_size": 1000, "sort_direction": "desc"}
    counts = Counter()
    seen, recovered, reused, matched = set(), 0, 0, 0
    valid_voices = set(voices.values())
    while True:
        page = history_get("/v1/history?" + urllib.parse.urlencode(params))
        for item in page.get("history", []):
            counts["items returned"] += 1
            seconds = item.get("date_unix")
            if not isinstance(seconds, int) or not after <= seconds < before:
                counts["outside requested time window"] += 1
                continue
            if item.get("voice_id") not in valid_voices:
                counts["other voice"] += 1
                continue
            key = (item.get("voice_id"), text_key(item.get("text")))
            if key not in missing:
                counts["not course text for that voice"] += 1
                continue
            if key in seen:
                counts["duplicate history item"] += 1
                continue
            counts["matching course voice and text"] += 1
            source, model = item.get("source"), item.get("model_id")
            # History metadata can be omitted, but explicit model/source
            # mismatches are not relabeled as this course model.
            if source not in (None, "", "TTS"):
                counts["different source"] += 1
                continue
            if model not in (None, "", g.MODEL):
                counts["different reported model"] += 1
                continue
            if item.get("content_type") not in (None, "", "audio/mpeg", "audio/mp3"):
                counts["non-MP3 content type"] += 1
                continue
            settings = item.get("settings") or {}
            if any(name in settings and settings[name] is not None and
                   abs(float(settings[name]) - value) > 1e-5
                   for name, value in g.SETTINGS.items()):
                counts["different voice settings"] += 1
                continue
            history_id = item.get("history_item_id")
            if not history_id:
                continue
            matched += 1
            assignments = missing[key]
            dest = g.ROOT / assignments[0][1]
            if g.validate(dest):
                reused += 1
            else:
                raw = history_get("/v1/history/" + urllib.parse.quote(history_id, safe="") + "/audio", audio=True)
                g.atomic(dest, raw)
                if not g.validate(dest):
                    dest.unlink(missing_ok=True)
                    print("A history recording failed MP3 validation; skipped.")
                    continue
                recovered += 1
                print(f"Recovered {recovered} validated history recordings.", flush=True)
            # Keep the exact course strings and canonical target paths, even
            # if the history's Unicode formatting differed.
            for role, rel, original_text in assignments:
                target_path = g.ROOT / rel
                if target_path != dest and not g.validate(target_path):
                    g.atomic(target_path, dest.read_bytes())
                records.setdefault(role, {})[original_text] = rel
            g.save(records)
            seen.add(key)
        next_id = page.get("last_history_item_id")
        if not page.get("has_more") or not next_id or next_id == params.get("start_after_history_item_id"):
            break
        params["start_after_history_item_id"] = next_id
    print("History diagnostics: " + "; ".join(f"{k}: {v}" for k, v in sorted(counts.items())) if counts else "History diagnostics: no items returned in the selected window.")
    print(f"History recovery finished: {matched} exact matching items, {recovered} downloaded, {reused} reused. No speech generation requests made.")


if __name__ == "__main__":
    try:
        main()
    except Exception as exc:
        print(f"Recovery stopped: {exc if isinstance(exc, RuntimeError) else type(exc).__name__}", file=sys.stderr)
        sys.exit(1)
