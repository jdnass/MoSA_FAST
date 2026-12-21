"""Create checked MP3s for MoSA FAST without exposing private voice IDs or API keys."""
import hashlib
import json
import os
import re
from pathlib import Path
import subprocess
import sys
import urllib.error
import urllib.parse
import urllib.request

ROOT = Path(__file__).resolve().parent.parent
DEST = ROOT / "audio" / "elevenlabs"
MAP = ROOT / "audio-map.js"
MANIFEST = DEST / "manifest.json"
API = "https://api.elevenlabs.io"
MODEL = "eleven_v4"  # The same Arabic-capable model used in MoSA's successful Faseeh workflow.
SETTINGS = {"stability": 0.65, "similarity_boost": 0.75}
FASEEH = "pD9Ai01o95zAKpM5cvA9"
KEY = os.environ.get("ELEVENLABS_API_KEY", "").strip()
ME = os.environ.get("ELEVENLABS_ME_VOICE_ID", "").strip()
SALMA = os.environ.get("ELEVENLABS_SALMA_VOICE_ID", "").strip()
SCOPE = os.environ.get("AUDIO_SCOPE", "conversations")
CAP = 8000  # Legacy direct-invocation and history-recovery guard.
BATCH_CAPS = {8000, 20000, 50000}  # Local input/credit guard; not an ElevenLabs billing guarantee.

def batch_cap():
    raw=os.environ.get("AUDIO_BATCH_LIMIT", str(CAP)).strip()
    if raw not in {str(n) for n in BATCH_CAPS}:
        raise RuntimeError("Invalid audio batch limit. Choose 8000, 20000, or 50000.")
    return int(raw)

def request(path, data=None):
    headers={"xi-api-key": KEY, "accept": "application/json" if data is None else "audio/mpeg"}
    payload=None
    if data is not None:
        payload=json.dumps(data, ensure_ascii=False).encode("utf-8")
        headers["Content-Type"]="application/json"
    try:
        req=urllib.request.Request(API+path, headers=headers, data=payload)
        with urllib.request.urlopen(req, timeout=90) as response:
            return response.read(), response.headers
    except urllib.error.HTTPError as e:
        # Do not emit response bodies, URLs containing private voice IDs, or request headers.
        code = ""
        try:
            detail = json.loads(e.read(65536)).get("detail", {})
            candidate = detail.get("status") if isinstance(detail, dict) else ""
            if isinstance(candidate, str) and re.fullmatch(r"[a-zA-Z0-9_]{1,64}", candidate):
                code = f"; {candidate}"
        except Exception:
            pass
        raise RuntimeError(f"ElevenLabs request failed (HTTP {e.code}{code}). Check API permissions, voice access and available credits.") from None
    except urllib.error.URLError:
        raise RuntimeError("Could not reach ElevenLabs. Retry after checking connectivity.") from None

def voice_details(voice_id, role):
    try:
        raw,_=request("/v1/voices/"+urllib.parse.quote(voice_id,safe=""))
        details=json.loads(raw)
        if details.get("voice_id")!=voice_id:
            raise RuntimeError("Voice lookup returned a different ID.")
        print(f"Verified {role} voice access.")
        return details
    except Exception:
        raise RuntimeError(f"Could not verify the {role} voice. Check that the voice ID is valid, saved to your ElevenLabs library, and your API key has voice-read access.") from None

def lookup_salma():
    if SALMA:
        return SALMA
    token=None
    matches={}
    while True:
        params={"search":"Salma","page_size":"100"}
        if token: params["next_page_token"]=token
        raw,_=request("/v2/voices?"+urllib.parse.urlencode(params))
        page=json.loads(raw)
        for voice in page.get("voices",[]):
            if str(voice.get("name","")).strip().casefold()=="salma" and voice.get("voice_id"):
                matches[voice["voice_id"]]=True
        next_token=page.get("next_page_token")
        if not page.get("has_more") or not next_token or next_token==token: break
        token=next_token
    if len(matches)!=1:
        raise RuntimeError("No unique voice named Salma in your ElevenLabs library. Add the exact Salma voice to your library or set the optional ELEVENLABS_SALMA_VOICE_ID repository secret, then rerun. No speech was generated.")
    return next(iter(matches))

def validate(path):
    if not path.exists() or path.stat().st_size<100: return False
    try:
        info=json.loads(subprocess.check_output(["ffprobe","-v","error","-show_entries","stream=codec_name:format=duration","-of","json",str(path)],timeout=15))
        return bool(info.get("streams") and info["streams"][0]["codec_name"]=="mp3" and 0.10<=float(info["format"]["duration"])<=90)
    except (ValueError,KeyError,subprocess.SubprocessError,OSError): return False

def atomic(path, contents):
    temp=path.with_suffix(path.suffix+".tmp")
    temp.write_bytes(contents)
    temp.replace(path)

def save(records):
    # Only role, lesson text, and MP3 file path are public. IDs and credentials never enter the manifest.
    data={}
    for role, group in records.items():
        data[role]={text:path for text,path in group.items() if (ROOT/path).is_file()}
    atomic(MANIFEST,(json.dumps(data,ensure_ascii=False,indent=2)+"\n").encode("utf-8"))
    atomic(MAP,("window.MOSA_FAST_AUDIO = "+json.dumps(data,ensure_ascii=False,separators=(",",":"))+";\n").encode("utf-8"))

def signature(voice,text,language="ar"):
    # Preserve every existing Arabic filename; distinguish English even if text/voice match.
    fields=[voice,MODEL,SETTINGS,text,"mp3_44100_128"]
    if language!="ar": fields.append(language)
    return hashlib.sha256(json.dumps(fields,ensure_ascii=False,sort_keys=True).encode()).hexdigest()

def main():
    cap=batch_cap()
    print(f"Per-run character/credit guard: {cap} input units.")
    if not KEY or not ME:
        raise RuntimeError("Missing ELEVENLABS_API_KEY or ELEVENLABS_ME_VOICE_ID repository secret. Add both, then rerun.")
    salma=lookup_salma()
    voices={"me":ME,"male":FASEEH,"female":salma,"vocab":FASEEH}
    voices.update({"en-"+role:voice for role,voice in list(voices.items())})
    if len({ME,FASEEH,salma})!=3:
        raise RuntimeError("The three conversation voices must be distinct.")
    for role in ("me","male","female"):
        voice_details(voices[role],role)
    plan=json.loads(subprocess.check_output(["node",str(ROOT/"scripts/export-audio-targets.cjs"),SCOPE],text=True))
    targets=plan["targets"]
    print(f"Preflight passed: {plan['entries']} entries, {len(targets)} unique role/text recordings; all 3 voices verified.")
    if SCOPE=="verify":
        print("Verification only. No TTS requests or audio charges were made.")
        return
    DEST.mkdir(parents=True,exist_ok=True)
    records=json.loads(MANIFEST.read_text()) if MANIFEST.exists() else {}
    # Calculate the exact set of missing files before making billable requests.
    pending=[]
    for t in targets:
        role,text=t["role"],t["text"]
        language="en" if role.startswith("en-") else "ar"
        rel=f"audio/elevenlabs/{signature(voices[role], text, language)}.mp3"
        file=ROOT/rel
        if validate(file):
            records.setdefault(role,{})[text]=rel
        else:
            records.setdefault(role,{}).pop(text,None)
            pending.append((role,text,rel))
    # For larger lesson releases, process a deterministic prefix within the existing
    # per-run guard. A subsequent run resumes from validated files, never regenerating
    # earlier recordings. Do not request oversized individual clips.
    total_pending=len(pending)
    total_chars=sum(len(text) for _,text,_ in pending)
    if any(len(text)>cap for _,text,_ in pending):
        raise RuntimeError("Safety guard: an individual clip exceeds the character budget. No speech was generated.")
    if total_chars>cap:
        batch=[]
        planned=0
        for item in pending:
            length=len(item[1])
            if planned+length>cap:
                break
            batch.append(item)
            planned+=length
        pending=batch
        print(f"Batch limit: {len(pending)} of {total_pending} missing clips selected; the remaining clips require another run.")
    chars=sum(len(text) for _,text,_ in pending)
    print(f"New audio: {len(pending)} clips / {chars} input characters; {len(targets)-total_pending} existing clips reused.")
    # No automatic retries: a failed request may still be billable. Preserve validated clips on failure.
    spent=0
    save(records)
    for i,(role,text,rel) in enumerate(pending,1):
        if spent+len(text)>cap:
            print(f"Character/credit guard reached: {i-1} clips saved this run; {total_pending-(i-1)} still pending. Rerun the workflow to resume.")
            return
        raw,headers=request("/v1/text-to-speech/"+urllib.parse.quote(voices[role],safe="")+"?output_format=mp3_44100_128",
                      {"text":text,"model_id":MODEL,"language_code":"en" if role.startswith("en-") else "ar","voice_settings":SETTINGS})
        file=ROOT/rel
        atomic(file,raw)
        if not validate(file):
            file.unlink(missing_ok=True)
            raise RuntimeError("ElevenLabs returned an invalid audio clip. Remaining clips were not requested.")
        records.setdefault(role,{})[text]=rel
        save(records)
        count=headers.get("character-cost") or headers.get("x-character-count")
        try: spent+=max(len(text),int(count)) if count else len(text)
        except ValueError: spent+=len(text)
        print(f"Saved {i}/{len(pending)} ({role})",flush=True)
    remaining=total_pending-len(pending)
    if remaining:
        print(f"Batch complete: {len(pending)} newly validated recordings, {remaining} remaining. Rerun the workflow to resume. API input character guard accounted for {spent} units.")
    else:
        print(f"Complete: {len(targets)} unique role/text recordings ready. API input character guard accounted for {spent} units.")

if __name__=="__main__":
    try: main()
    except Exception as e:
        # Only deliberate, sanitized messages above should reach the log.
        print(f"Audio generation stopped: {e if isinstance(e,RuntimeError) else type(e).__name__}",file=sys.stderr)
        sys.exit(1)
