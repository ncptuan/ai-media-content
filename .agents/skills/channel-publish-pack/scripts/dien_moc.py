#!/usr/bin/env python3
"""Điền mốc chương từ long/moc.json vào long/description.txt: dien_moc.py <ID>

Thay dòng [MỐC CHƯƠNG]; mô tả đã có mốc cũ thì thay cả cụm mốc cũ. Chạy lại bao nhiêu lần cũng được.
"""
import json, re, sys
from pathlib import Path

WS = Path(__file__).resolve().parents[4] / "working-space"


def dien(mo_ta: str, moc: list[dict]) -> str:
    moi = "\n".join(f"{m['moc']} {m['ten']}" for m in moc)
    for mau in (r"^\[MỐC CHƯƠNG\]$", r"^\d+:\d{2} .*(?:\n\d+:\d{2} .*)*"):
        if re.search(mau, mo_ta, re.M): return re.sub(mau, lambda _: moi, mo_ta, count=1, flags=re.M)
    raise ValueError("mô tả không có dòng [MỐC CHƯƠNG] và cũng không có mốc cũ")


def main() -> int:
    if len(sys.argv) != 2: sys.exit(__doc__)
    d = WS / "publish/media" / sys.argv[1] / "long"; f = d / "description.txt"
    try: f.write_text(dien(f.read_text(), json.loads((d / "moc.json").read_text())))
    except (OSError, ValueError) as e: sys.exit(f"chưa điền được mốc chương: {e}")
    print(f"đã điền mốc chương vào {f.name}"); return 0


if __name__ == "__main__":
    sys.exit(main())
