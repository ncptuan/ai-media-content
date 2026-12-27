#!/usr/bin/env python3
"""VieNeu-TTS v3 Turbo: Vietnamese voices that run on this machine, used by render_voice.py --engine vieneu.

No key, no fee, and no network once the model is on disk. The library lives in its own venv, so run this
file with ~/.venvs/vieneu/bin/python (install: readme.md, section VieNeu).

    vieneu_tts.py "Xin chào." --out /tmp/t.wav [--voice "Phạm Tuyên"] [--take 2]
    vieneu_tts.py --list-voices
    vieneu_tts.py --jobs jobs.json    [{"text", "voice", "take", "wav"}, ...]   read every line, model loaded once
    vieneu_tts.py --join plan.json    {"out", "takes": [{"wav", "gap"}, ...]}   trim, even out, add pauses, join

Same text + voice + take number = the same audio, sample for sample, so a rebuild never changes a take the
owner approved. Another take number reads the line again, slightly differently.
"""

from __future__ import annotations

import argparse
import json
import logging
import os
import unicodedata

os.environ.setdefault("HF_HUB_OFFLINE", "1")  # use the model on disk; never fetch a newer one that changes the voice
os.environ.setdefault("HF_HUB_DISABLE_TELEMETRY", "1")

VOICE = "Phạm Tuyên"  # the channel's voice, picked by the owner on 2026-12-26
SR = 48000


def load():
    logging.disable(logging.WARNING)
    from vieneu import Vieneu
    try:
        return Vieneu()
    except Exception as exc:
        raise SystemExit(f"VieNeu could not load its model: {exc}\n"
                         "First run on a new machine: put HF_HUB_OFFLINE=0 before the command to download it (about 570 MB).")


def read(tts, text: str, voice: str, take: int, wav: str) -> None:
    import numpy as np
    import soundfile as sf
    np.random.seed(take)
    sf.write(wav, tts.infer(text, voice=unicodedata.normalize("NFC", voice)), SR)  # unknown voice name: ValueError


def join(plan: dict) -> None:
    """Cut the silence around each take, bring the takes to a similar level (at most 3 dB each way), join with the pauses."""
    import numpy as np
    import soundfile as sf
    step = SR // 100  # 10 ms
    cut, level = [], []
    for t in plan["takes"]:
        x, _ = sf.read(t["wav"], dtype="float32")
        n = len(x) // step
        db = 20 * np.log10(np.sqrt((x[:n * step].reshape(n, step) ** 2).mean(1)) + 1e-7)
        voiced = db > np.percentile(db, 95) - 38
        on = np.flatnonzero(voiced)
        y = x[max(on[0] - 4, 0) * step:(on[-1] + 9) * step].copy()
        fade = step // 2
        y[:fade] *= np.linspace(0, 1, fade)
        y[-fade:] *= np.linspace(1, 0, fade)
        cut.append(y)
        level.append(10 * np.log10(np.mean(10 ** (db[voiced] / 10))))
    middle = np.median(level)
    out = []
    for y, lv, t in zip(cut, level, plan["takes"]):
        out += [y * 10 ** (float(np.clip(middle - lv, -3, 3)) / 20), np.zeros(int(t["gap"] * SR), "float32")]
    sf.write(plan["out"], np.concatenate(out), SR, subtype="FLOAT")


def main() -> None:
    ap = argparse.ArgumentParser(description="Read Vietnamese text with VieNeu-TTS v3 Turbo.")
    ap.add_argument("text", nargs="?")
    ap.add_argument("--out", default="vieneu.wav")
    ap.add_argument("--voice", default=VOICE)
    ap.add_argument("--take", type=int, default=1, help="another number reads the same text again, slightly differently")
    ap.add_argument("--list-voices", action="store_true")
    ap.add_argument("--jobs", help="JSON list of lines to read")
    ap.add_argument("--join", help="JSON plan of takes to join")
    a = ap.parse_args()
    if a.join:
        return join(json.load(open(a.join, encoding="utf-8")))
    if not (a.list_voices or a.jobs or a.text):
        ap.error("give a text, --jobs, --join or --list-voices")
    tts = load()
    if a.list_voices:
        print("\n".join(v[1] if isinstance(v, (tuple, list)) else v for v in tts.list_preset_voices()))
        return
    jobs = json.load(open(a.jobs, encoding="utf-8")) if a.jobs else [{"text": a.text, "voice": a.voice, "take": a.take, "wav": a.out}]
    for j in jobs:
        read(tts, j["text"], j["voice"], int(j["take"]), j["wav"])
    print(f"{len(jobs)} line(s) read")


if __name__ == "__main__":
    main()
