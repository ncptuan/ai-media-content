#!/usr/bin/env python3
"""Cổng kịch bản (R11.3): gate.py <thư mục tập> | gate.py <thư mục tập> --ma

Đếm lỗi đang mở trong evaluation/nguoi-nghe.md và evaluation/doi-chieu.md, script quyết định chứ không phải người chấm.
Mỗi file chấm phải có dòng `Kịch bản: <mã>` (lấy bằng --ma) và mục `## Lỗi đang mở`, mỗi lỗi một dòng `- [GÃY] ...` hoặc `- [CỨNG] ...`.
Thoát 0 khi ĐẠT (0 gãy, tối đa 3 cứng), 1 khi CHƯA ĐẠT, 2 khi thiếu file chấm hoặc file chấm của bản cũ.
"""
import hashlib, re, sys
from pathlib import Path

CUNG_TOI_DA = 3


def ma(tap: Path) -> str:
    h = hashlib.sha1()
    for f in sorted((tap / "script").glob("section_*/script.vi.txt")): h.update(f.read_bytes())
    return h.hexdigest()[:8]


def main(argv) -> int:
    if len(argv) < 2: print(__doc__); return 2
    tap = Path(argv[1]); m = ma(tap)
    if "--ma" in argv: print(m); return 0
    gay = cung = 0
    for ten in ("nguoi-nghe.md", "doi-chieu.md"):
        f = tap / "evaluation" / ten
        if not f.exists(): print(f"CHƯA CHẤM: thiếu {f}"); return 2
        t = f.read_text(); x = re.search(r"^Kịch bản:\s*`?([0-9a-f]{8})", t, re.M)
        if not x or x.group(1) != m: print(f"CHẤM BẢN CŨ: {ten} ghi {x.group(1) if x else 'không có mã'}, kịch bản hiện tại là {m}"); return 2
        if "## Lỗi đang mở" not in t: print(f"SAI DẠNG: {ten} không có mục `## Lỗi đang mở`"); return 2
        mo = t.split("## Lỗi đang mở", 1)[1].split("\n## ", 1)[0]
        g, c = len(re.findall(r"^- \[GÃY\]", mo, re.M)), len(re.findall(r"^- \[CỨNG\]", mo, re.M))
        la = [l for l in mo.splitlines() if l.startswith("- ") and not re.match(r"- \[(GÃY|CỨNG)\]", l)]
        if la: print(f"SAI DẠNG: {ten} có dòng lỗi không ghi mức: {la[0][:80]}"); return 2
        print(f"{ten}: {g} gãy, {c} cứng"); gay += g; cung += c
    dat = gay == 0 and cung <= CUNG_TOI_DA
    print(f"{'ĐẠT' if dat else 'CHƯA ĐẠT'}: {gay} gãy (cần 0), {cung} cứng (tối đa {CUNG_TOI_DA})"); return 0 if dat else 1


if __name__ == "__main__":
    sys.exit(main(sys.argv))
