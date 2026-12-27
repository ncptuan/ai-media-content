#!/usr/bin/env python3
"""Ghi và chấm số liệu YouTube Studio của từng tập.

  ket_qua.py ghi TP-02 --dang 2027-01-10 --do 2027-01-24 --hien-thi 21000 --bam 4.1 --xem 6200 --giu 38 [--ghi-chu "..."]
  ket_qua.py cham        chấm theo mốc của kế hoạch, mục 3
Bảng: working-space/channel_planning/ket_qua.md. Ghi lại cùng tập thì thay dòng cũ.
"""
import argparse, datetime as dt, re, sys
from pathlib import Path

BANG = Path(__file__).resolve().parents[4] / "working-space/channel_planning/ket_qua.md"
COT = ["ID", "Ngày đăng", "Ngày đo", "Hiển thị", "Bấm (%)", "Xem", "Giữ chân (%)", "Ghi chú"]
DAU = "# Kết quả từng tập\n\nSố lấy từ YouTube Studio, chủ kênh dán, ghi bằng skill `channel-record-results`. Chấm khi tập đã đăng đủ 14 ngày.\n\n| " + " | ".join(COT) + " |\n|" + "---|" * len(COT) + "\n"


def doc(f: Path) -> list[dict]:
    t = f.read_text() if f.exists() else ""
    return [dict(zip(COT, [x.strip() for x in l.strip().strip("|").split("|")])) for l in t.splitlines() if re.match(r"\|\s*[A-Z]+-\d+", l)]


def cham(ds: list[dict], can: int = 8) -> str:
    du = [r for r in ds if (dt.date.fromisoformat(r["Ngày đo"]) - dt.date.fromisoformat(r["Ngày đăng"])).days >= 14]
    if len(du) < can: return f"CHƯA CHẤM: {len(du)}/{can} tập có số đo sau 14 ngày"
    xem = [int(r["Xem"]) for r in du]; giu = sum(float(r["Giữ chân (%)"]) for r in du) / len(du); it = sum(int(r["Hiển thị"]) < 1000 for r in du)
    so = f"{sum(x >= 6000 for x in xem)} tập từ 6.000 view, cao nhất {max(xem)}, giữ chân trung bình {giu:.0f}%"
    if it > len(du) / 2: return f"CHƯA KẾT LUẬN: {it}/{len(du)} tập dưới 1.000 lượt hiển thị, chờ thêm. {so}"
    if (sum(x >= 6000 for x in xem) >= 3 or max(xem) >= 30000) and giu >= 35: return f"ĐI TIẾP: {so}"
    if max(xem) < 3000: return f"DỪNG: {so}"
    return f"CHỈNH: {so}"


def main(argv=None) -> int:
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter); s = p.add_subparsers(dest="v", required=True)
    g = s.add_parser("ghi"); g.add_argument("id"); g.add_argument("--dang", required=True); g.add_argument("--do", required=True)
    for k, t in (("hien-thi", int), ("bam", float), ("xem", int), ("giu", float)): g.add_argument(f"--{k}", type=t, required=True)
    g.add_argument("--ghi-chu", default=""); c = s.add_parser("cham")
    for x in (g, c): x.add_argument("--bang", type=Path, default=BANG)
    a = p.parse_args(argv); ds = doc(a.bang)
    if a.v == "cham": print(cham(ds)); return 0
    dang, do = dt.date.fromisoformat(a.dang), dt.date.fromisoformat(a.do)
    if not re.fullmatch(r"TP-\d{2,}", a.id) or do < dang or not 0 <= a.bam <= 100 or not 0 <= a.giu <= 200 or min(a.hien_thi, a.xem) < 0: print("số không hợp lệ: xem lại mã tập, ngày, phần trăm"); return 2
    r = dict(zip(COT, [a.id, a.dang, a.do, str(a.hien_thi), f"{a.bam:g}", str(a.xem), f"{a.giu:g}", a.ghi_chu.replace("|", "/")]))
    ds = sorted([x for x in ds if x["ID"] != a.id] + [r], key=lambda x: int(x["ID"].split("-")[1]))
    a.bang.write_text(DAU + "".join("| " + " | ".join(x[c] for c in COT) + " |\n" for x in ds))
    if (do - dang).days < 14: print(f"chú ý: mới đo sau {(do - dang).days} ngày, chưa tính vào lần chấm")
    print(f"đã ghi {a.id}. {cham(ds)}"); return 0


if __name__ == "__main__":
    sys.exit(main())
