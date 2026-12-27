#!/usr/bin/env python3
"""Lọc, xếp hạng và tự chọn tập mới từ danh sách ý đã chấm.

  chon_tap.py <ung-vien.json> [--so 2] [--ghi] [--planning FILE] [--chon "tên truyện"]
  chon_tap.py --con-hang [--planning FILE]     còn từ 3 tập ⬜ thì thoát 3: chưa cần tìm

--ghi thêm các tập được chọn vào bảng planning (mã kế tiếp, trạng thái ⬜). Không có --ghi thì chỉ in.
--chon: chủ kênh chọn tay, bỏ qua thứ hạng và mốc điểm, vẫn kiểm bộ lọc và báo nếu trượt.
Mỗi ý trong JSON: {"ten","khung","moi":bool,"loc":{5 khoá true/false},"diem":{4 khoá 1-5},"bang_chung":[link],"ly_do","can_chu_kenh":"" hoặc lý do}
Thoát 0 chọn được; 1 không ý nào đạt; 2 dữ liệu sai; 3 hàng chờ còn đủ.
"""
import argparse, json, re, sys
from pathlib import Path

GOC = Path(__file__).resolve().parents[4]
PLAN = GOC / "working-space/channel_planning/phrase_01_planning.md"
LOC = {"quen_ten": "người Việt nghe tên là biết", "duoc_lam": "không thuộc danh sách không làm", "het_ban_quyen": "hết hạn bảo hộ hoặc truyện dân gian",
       "co_ban_goc": "đọc được bản gốc", "khac_biet": "chưa làm và khác video đã có"}
DIEM = ("nhu_cau", "do_hai", "hop_khung", "de_ve")
MOC, DU = 14, 3
TEN_KHUNG = {"leo": "Leo hạng", "xau": "Kẻ xấu tự kể", "visao": "Một câu \"vì sao\""}


def khung(s: str) -> str:
    s = s.lower()
    return "leo" if "leo" in s else "xau" if "kẻ xấu" in s else "visao" if "vì sao" in s else s.strip()


def doc_bang(text: str) -> tuple[list[dict], int]:
    """Các tập kể chuyện trong bảng planning (bảng có cột Khung kể) và số dòng cuối của bảng."""
    dong, dau, ra, cuoi = text.splitlines(), None, [], -1
    for i, l in enumerate(dong):
        o = [x.strip() for x in l.strip().strip("|").split("|")] if l.strip().startswith("|") else None
        if o and "ID" in o and "Khung kể" in o: dau = o
        elif dau and o is None: break
        elif dau and re.match(r"[A-Z]+-\d+$", o[0]): ra.append(dict(zip(dau, o))); cuoi = i
    return ra, cuoi


def kiem(y: dict) -> list[str]:
    sai = [k for k in ("ten", "khung", "ly_do") if not y.get(k)]
    sai += [f"loc.{k}" for k in LOC if not isinstance(y.get("loc", {}).get(k), bool)]
    sai += [f"diem.{k}" for k in DIEM if y.get("diem", {}).get(k) not in (1, 2, 3, 4, 5)]
    return sai


def chon(uv: list[dict], cu: list[dict], so: int, tay: str | None = None):
    """-> (được chọn, chờ chủ kênh, bị loại [(ý, lý do)])"""
    dat, cho, loai = [], [], []
    for y in uv:
        y["tong"] = sum(y["diem"].values()); truot = [LOC[k] for k in LOC if not y["loc"][k]]
        if truot: loai.append((y, "trượt: " + "; ".join(truot)))
        elif not y.get("bang_chung"): loai.append((y, "không có link chứng minh có người xem"))
        elif y.get("can_chu_kenh"): cho.append(y)
        elif y["tong"] < MOC and not tay: loai.append((y, f"{y['tong']}/20, dưới {MOC}"))
        else: dat.append(y)
    if tay:
        return [y for y in dat + cho if tay.lower() in y["ten"].lower()][:1], cho, loai
    dat.sort(key=lambda y: -y["tong"]); ra = []
    kh = [khung(r["Khung kể"]) for r in cu]; moi = ["thử mới" in r.get("Lưu ý", "") for r in cu]
    while dat and len(ra) < so:
        hop = [y for y in dat if not kh or khung(y["khung"]) != kh[-1]]
        if not hop: break                                   # chỉ còn ý trùng khung với tập liền trước: không chọn bừa
        toi_luot = len(moi) >= 3 and not any(moi[-3:])      # 3 tập liền chưa thử gì mới
        y = next((y for y in hop if toi_luot and y.get("moi")), hop[0])
        dat.remove(y); ra.append(y); kh.append(khung(y["khung"])); moi.append(bool(y.get("moi")))
    loai += [(y, f"{y['tong']}/20, đạt nhưng chưa tới lượt") for y in dat]
    return ra, cho, loai


def main(argv=None) -> int:
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    p.add_argument("ung_vien", nargs="?", type=Path); p.add_argument("--so", type=int, default=2); p.add_argument("--ghi", action="store_true")
    p.add_argument("--planning", type=Path, default=PLAN); p.add_argument("--chon"); p.add_argument("--con-hang", action="store_true")
    a = p.parse_args(argv); text = a.planning.read_text(); cu, cuoi = doc_bang(text)
    if not cu: print("không thấy bảng có cột Khung kể"); return 2
    if a.con_hang:
        n = sum(r["Status"].startswith("⬜") for r in cu); print(f"còn {n} tập ⬜ trong hàng chờ"); return 3 if n >= DU else 0
    if not a.ung_vien: p.error("cần file ứng viên")
    uv = json.loads(a.ung_vien.read_text()); sai = [f"{y.get('ten', '?')}: {', '.join(kiem(y))}" for y in uv if kiem(y)]
    if sai: print("dữ liệu thiếu hoặc sai:\n" + "\n".join(sai)); return 2
    ra, cho, loai = chon(uv, cu, a.so, a.chon)
    for y in ra: print(f"CHỌN  {y['tong']}/20  {y['ten']}  [{y['khung']}]{' thử mới' if y.get('moi') else ''}: {y['ly_do']}")
    for y in cho: print(f"CHỜ BẠN  {y['tong']}/20  {y['ten']}: {y['can_chu_kenh']}")
    for y, vi in loai: print(f"LOẠI  {y['ten']}: {vi}")
    if a.ghi:
        so = max(int(x) for x in re.findall(r"^\|\s*TP-(\d+)\s*\|", text, re.M)); dong = text.splitlines(); hang = len(cu)
        for y, tt in [(y, "⬜ chưa làm") for y in ra] + [(y, "⏸ chờ chủ kênh") for y in cho if y not in ra and not a.chon]:
            so += 1; hang += 1; cuoi += 1
            luu = "; ".join(x for x in ("thử mới" if y.get("moi") else "", f"{y['tong']}/20", y.get("can_chu_kenh", "") if tt[0] == "⏸" else "") if x)
            o = [f"TP-{so:02d}", str(hang), y["ten"], TEN_KHUNG.get(khung(y["khung"]), y["khung"]), luu, tt, ""]
            dong.insert(cuoi, "| " + " | ".join(x.replace("|", "/") for x in o) + " |"); print(f"ghi TP-{so:02d}: {y['ten']} ({tt})")
        a.planning.write_text("\n".join(dong) + "\n")
    return 0 if ra else 1


if __name__ == "__main__":
    sys.exit(main())
