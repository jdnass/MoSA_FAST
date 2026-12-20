"""Recover an explicitly bounded batch from ElevenLabs history. Never generate speech."""
import datetime as dt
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
        missing.setdefault((voice, text), []).append((role, rel))

    # History reads only. Limit scope by model, source and timestamp; never print
    # private voice IDs, non-course history text, request URLs or credentials.
    params = {"source": "TTS", "model_id": g.MODEL, "date_after_unix": after,
              "date_before_unix": before, "page_size": 1000, "sort_direction": "desc"}
    seen, recovered, reused, matched = set(), 0, 0, 0
    while True:
        page = history_get("/v1/history?" + urllib.parse.urlencode(params))
        for item in page.get("history", []):
            key = (item.get("voice_id"), item.get("text"))
            if key not in missing or key in seen or item.get("source") != "TTS" or item.get("model_id") != g.MODEL:
                continue
            seconds = item.get("date_unix")
            if not isinstance(seconds, int) or not after <= seconds < before:
                continue
            if item.get("content_type") != "audio/mpeg":
                continue
            settings = item.get("settings") or {}
            if any(name in settings and settings[name] != value for name, value in g.SETTINGS.items()):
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
            for role, rel in assignments:
                records.setdefault(role, {})[key[1]] = rel
            g.save(records)
            seen.add(key)
        next_id = page.get("last_history_item_id")
        if not page.get("has_more") or not next_id or next_id == params.get("start_after_history_item_id"):
            break
        params["start_after_history_item_id"] = next_id
    print(f"History recovery finished: {matched} exact matching items, {recovered} downloaded, {reused} reused. No speech generation requests made.")


if __name__ == "__main__":
    try:
        main()
    except Exception as exc:
        print(f"Recovery stopped: {exc if isinstance(exc, RuntimeError) else type(exc).__name__}", file=sys.stderr)
        sys.exit(1)
