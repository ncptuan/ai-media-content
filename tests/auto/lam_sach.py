#!/usr/bin/env python3
"""Đưa một BẢN SAO của repo về lúc chưa làm tập nào, để chạy khô: lam_sach.py <thư mục bản sao>

Xoá lời, cảnh, research, gói đăng của các tập đã làm thật và đặt lại mọi dòng planning thành ⬜. Giữ các đoạn thử.
Chỉ chạy trên bản sao: trên chính repo này thì từ chối, trừ khi đang ở máy CI (biến CI=true, máy bỏ đi sau khi chạy).
"""
import os, re, shutil, sys
from pathlib import Path

GOC = Path(__file__).resolve().parents[2]
GIU = {"doan-mau", "hinh-thu", "nghe-thu"}


def lam_sach(root: Path) -> None:
    ws = Path(root).resolve() / "working-space"
    if ws == GOC / "working-space" and os.environ.get("CI") != "true":
        raise SystemExit("lam_sach.py xoá dữ liệu tập: chỉ chạy trên bản sao của repo")
    for tap in ws.glob("episodes/scenario/TP-*"):
        for p in tap.iterdir():
            if p.name not in GIU: shutil.rmtree(p) if p.is_dir() else p.unlink()
    for p in [*ws.glob("publish/media/TP-*"), ws / "channel_planning/tim-tap"]: shutil.rmtree(p, ignore_errors=True)
    for p in ws.glob("channel_planning/deep-research/TP-*.md"): p.unlink()
    f = ws / "channel_planning/phrase_01_planning.md"; ra = []
    for l in f.read_text().split("\n"):
        if m := re.match(r"\| TP-(\d+) \|", l):
            if int(m[1]) > 8: continue   # tập do máy tìm thêm sau này
            o = l.split("|"); o[-3] = " ⬜ chưa làm "; l = "|".join(o)
        ra.append(l)
    f.write_text("\n".join(ra))


if __name__ == "__main__":
    if len(sys.argv) != 2: sys.exit(__doc__)
    lam_sach(Path(sys.argv[1]))
