"""Tải model giọng đúng bản ghim trong voice.pin vào kho Hugging Face của máy, chỉ các file mà VieNeu dùng.

vieneu_tts.py chạy không mạng và tìm bản "main", nên ghi luôn main = bản ghim.
"""
from pathlib import Path

from huggingface_hub import constants, snapshot_download

for line in (Path(__file__).parent / "voice.pin").read_text(encoding="utf-8").splitlines():
    if line.strip() and not line.startswith("#"):
        repo, sha, *files = line.split()
        snapshot_download(repo, revision=sha, allow_patterns=files)
        ref = Path(constants.HF_HUB_CACHE) / f"models--{repo.replace('/', '--')}" / "refs/main"
        ref.parent.mkdir(parents=True, exist_ok=True)
        ref.write_text(sha)
        print(repo, sha[:7])
