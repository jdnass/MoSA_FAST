"""Checkpoint and publish generated audio without overwriting concurrent app edits."""
import hashlib
import json
from pathlib import Path
import re
import shutil
import subprocess
import sys

ROOT = Path.cwd()
MANIFEST = Path("audio/elevenlabs/manifest.json")
MAP = Path("audio-map.js")
VALID_MP3 = re.compile(r"audio/elevenlabs/[0-9a-f]{64}\.mp3\Z")
ROLES = {"me", "male", "female", "vocab", "en-me", "en-male", "en-female", "en-vocab"}


def git(*args, check=True):
    return subprocess.run(["git", *args], check=check, stdout=subprocess.PIPE, stderr=subprocess.PIPE)


def read_manifest(path):
    return json.loads(path.read_text(encoding="utf-8")) if path.is_file() else {}


def write(path, content):
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(content, encoding="utf-8")


def safe_audio(path):
    return bool(VALID_MP3.fullmatch(path))


def prepare(checkpoint):
    if not MANIFEST.is_file():
        print("No manifest exists; nothing to publish.")
        return
    previous = git("show", f"HEAD:{MANIFEST.as_posix()}", check=False)
    base = json.loads(previous.stdout) if previous.returncode == 0 else {}
    current = read_manifest(MANIFEST)
    modified = set()
    for command in (("diff", "--name-only", "-z", "HEAD", "--", "audio/elevenlabs"),
                    ("ls-files", "--others", "--exclude-standard", "-z", "--", "audio/elevenlabs")):
        modified.update(git(*command).stdout.decode().split("\0"))
    files = sorted(p for p in modified if safe_audio(p) and Path(p).is_file())
    delta = []
    for role, entries in current.items():
        if role not in ROLES:
            raise ValueError("Unknown manifest role")
        for text, path in entries.items():
            if not safe_audio(path):
                raise ValueError("Unexpected audio path")
            before = base.get(role, {}).get(text)
            if before != path or path in files:
                if not Path(path).is_file():
                    raise ValueError("Mapped audio file is missing")
                delta.append({"role": role, "text": text, "path": path, "before": before})
    # The checkpoint contains only generated public MP3s and role/text mappings, never secrets.
    checkpoint.mkdir(parents=True, exist_ok=True)
    for path in files:
        target = checkpoint / path
        target.parent.mkdir(parents=True, exist_ok=True)
        shutil.copyfile(path, target)
    write(checkpoint / "delta.json", json.dumps({"files": files, "entries": delta}, ensure_ascii=False, indent=2) + "\n")
    print(f"Checkpointed {len(files)} new or repaired MP3 files and {len(delta)} mapping changes.")


def apply(checkpoint):
    delta_file = checkpoint / "delta.json"
    if not delta_file.is_file():
        print("No checkpoint to publish.")
        return
    delta = json.loads(delta_file.read_text(encoding="utf-8"))
    if not delta["files"] and not delta["entries"]:
        print("Checkpoint has no new recordings.")
        return
    records = read_manifest(MANIFEST)
    files_to_stage = set()
    # Apply the new audio to the latest remote checkout, not the original run's app.
    for path in delta["files"]:
        if not safe_audio(path):
            raise ValueError("Unsafe checkpoint path")
        src, dest = checkpoint / path, Path(path)
        if not src.is_file():
            raise ValueError("Checkpoint MP3 is missing")
        if not dest.is_file() or dest.read_bytes() != src.read_bytes():
            dest.parent.mkdir(parents=True, exist_ok=True)
            shutil.copyfile(src, dest)
        files_to_stage.add(path)
    for entry in delta["entries"]:
        role, text, path = entry["role"], entry["text"], entry["path"]
        if role not in ROLES or not safe_audio(path):
            raise ValueError("Unexpected checkpoint entry")
        if not Path(path).is_file():
            raise ValueError("Recording is missing after applying checkpoint")
        group = records.setdefault(role, {})
        latest = group.get(text)
        # Respect independently updated mappings; preserve the new file for future reuse.
        if latest is not None and latest != entry["before"] and latest != path and safe_audio(latest) and Path(latest).is_file():
            print(f"Preserved a newer {role} mapping.")
            continue
        group[text] = path

    write(MANIFEST, json.dumps(records, ensure_ascii=False, indent=2) + "\n")
    write(MAP, "window.MOSA_FAST_AUDIO = " + json.dumps(records, ensure_ascii=False, separators=(",", ":")) + ";\n")
    files_to_stage.update([MANIFEST.as_posix(), MAP.as_posix()])
    # Only modify the audio cache token in the latest versions of the app shell.
    token = hashlib.sha256(MAP.read_bytes()).hexdigest()[:12]
    for path in (Path("sw.js"), Path("index.html")):
        if not path.exists():
            raise ValueError(f"Missing app shell: {path}")
        original = path.read_text(encoding="utf-8")
        updated, count = re.subn(r'audio-map\.js\?v=[^"]+', f'audio-map.js?v=audio-{token}', original)
        if not count:
            raise ValueError(f"Missing audio cache marker in {path}")
        if path.name == "sw.js":
            updated, count = re.subn(r'const CACHE = PREFIX \+ "[^"]+";', f'const CACHE = PREFIX + "elevenlabs-{token}";', updated)
            if not count:
                raise ValueError("Missing service worker cache marker")
        write(path, updated)
        files_to_stage.add(path.as_posix())
    git("add", "--", *sorted(files_to_stage))
    print("Merged audio checkpoint onto the latest app revision.")


if __name__ == "__main__":
    if len(sys.argv) != 3 or sys.argv[1] not in ("prepare", "apply"):
        raise SystemExit("Usage: publish-audio-checkpoint.py prepare|apply CHECKPOINT_DIRECTORY")
    checkpoint = Path(sys.argv[2]).resolve()
    if ROOT in checkpoint.parents or ROOT == checkpoint:
        raise SystemExit("Checkpoint must be outside the Git checkout.")
    (prepare if sys.argv[1] == "prepare" else apply)(checkpoint)
