#!/usr/bin/env python3
"""Kiểm máy kịch bản của một tập: check_script.py <thư mục tập> [--thu]

--thu: tập chạy thử, chỉ có vài phần, nên không đòi đủ độ dài, số phần và số Shorts.
In LỖI (phải sửa) và XEM (nên xem lại). Thoát 1 khi còn LỖI, 2 khi thiếu file.
"""
import argparse, json, re, sys
from pathlib import Path

GOC = Path(__file__).resolve().parents[4]
sys.path.insert(0, str(GOC / "working-space/tools/render/toon"))
from dung import CAU, TOC_DO, uoc_luong

THE = "clear warmly gentle soft quiet steady serious sad smiling tired unsure relieved curious tense firm wry".split()
DONG = re.compile(r"^Narrator: \[(" + "|".join(THE) + r")\] [^\[\]]+?(\s*\[beat\])*$")
CAM = ["cụ thể là", "đáng chú ý", "có thể thấy rằng", "trong bối cảnh", "như bạn thấy", "nhìn vào", "trên hình", "trên màn hình", "như hình", "đoạn này buồn cười"]
LONG = ["flex", "red flag", "quay xe", "cạn lời", "ảo thật", "drama", "căng", "chữa lành", "gánh team", "gánh cả team"]
LOAI = {"theo truyện", "đùa thêm", "ý kiến", "chuyển"}


def bang(text: str, cot: str) -> list[dict]:
    """Bảng markdown đầu tiên có cột tên `cot`."""
    dau, ra = None, []
    for l in text.splitlines():
        o = [x.strip() for x in l.strip().strip("|").split("|")] if l.strip().startswith("|") else None
        if o is None:
            if dau: break
        elif dau is None:
            if cot in [x.lower() for x in o]: dau = [x.lower() for x in o]
        elif not re.fullmatch(r"[\s:|-]+", l.strip()):
            ra.append(dict(zip(dau, o)))
    return ra


def co_chu(chu: str, text: str) -> int:
    return len(re.findall(rf"(?<!\w){re.escape(chu)}(?!\w)", text, re.I))


def main(argv=None) -> int:
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    p.add_argument("tap", type=Path); p.add_argument("--thu", action="store_true"); a = p.parse_args(argv)
    tap = a.tap.resolve(); phan = sorted((tap / "script").glob("section_[0-9][0-9]")); loi, xem = [], []
    nghien = tap.parents[2] / "channel_planning/deep-research" / f"{tap.name}.md"
    if not phan or not nghien.exists():
        print(f"thiếu {'script/section_NN' if not phan else nghien}"); return 2
    nhan = {r["id"]: r.get("nhãn", "") for r in bang(nghien.read_text(), "nhãn")}
    tranh = {k: v for k, v in json.loads((GOC / "working-space/tools/voice/tu_tranh.json").read_text()).items() if not k.startswith("_")}
    tong, loi_doc, gio = 0, "", {}
    for s in phan:
        n = s.name; f = s / "script.vi.txt"
        if not f.exists(): loi.append(f"{n}: thiếu script.vi.txt"); continue
        dong = f.read_text().rstrip("\n").split("\n"); so_cau = set()
        for i, l in enumerate(dong, 1):
            if not DONG.match(l): loi.append(f"{n} dòng {i}: sai dạng `Narrator: [thẻ] lời [beat]`")
            chu = re.sub(r"\[[^\]]*\]", "", l.removeprefix("Narrator:")).strip()
            if re.search(r'["“”]', chu): loi.append(f"{n} dòng {i}: có dấu ngoặc kép, giọng máy đọc vấp")
            for k, c in enumerate([c for c in CAU.split(chu) if c.strip()], 1):
                so_cau.add(f"{i}.{k}")
                if len(c.split()) > 35: xem.append(f"{n} câu {i}.{k}: {len(c.split())} tiếng, khó nghe một hơi")
            for c in CAM:
                if co_chu(c, chu): loi.append(f"{n} dòng {i}: cụm bị cấm \"{c}\"")
            for c, thay in tranh.items():
                if co_chu(c, chu): loi.append(f"{n} dòng {i}: giọng đọc sai chữ \"{c}\", thử: {thay}")
            loi_doc += chu + "\n"
        gio[n] = uoc_luong(f.read_text()); tong += len(re.sub(r"\[[^\]]*\]|Narrator:", "", f.read_text()).split())
        v = s / "script-trace.md"
        if not v.exists(): loi.append(f"{n}: thiếu script-trace.md"); continue
        khai = {r["dòng.câu"]: r for r in bang(v.read_text(), "dòng.câu")}
        for c in sorted(so_cau - set(khai), key=lambda x: [int(y) for y in x.split(".")]): loi.append(f"{n} câu {c}: chưa khai nguồn trong script-trace.md")
        for c in sorted(set(khai) - so_cau): loi.append(f"{n}: script-trace.md khai câu {c} nhưng kịch bản không có")
        for c, r in khai.items():
            loai = {x.strip() for x in r.get("loại", "").split("+")}; ma = re.findall(r"\bc\d{2,3}[a-z]?\b", r.get("mã", ""))
            if not loai <= LOAI: loi.append(f"{n} câu {c}: loại \"{r.get('loại')}\" không hợp lệ")
            if "theo truyện" in loai and not ma: loi.append(f"{n} câu {c}: theo truyện mà không có mã (R3)")
            for m in ma:
                if m not in nhan: loi.append(f"{n} câu {c}: mã {m} không có trong research")
                elif nhan[m] == "chưa kiểm chứng": loi.append(f"{n} câu {c}: mã {m} chưa kiểm chứng, không được vào kịch bản (R3)")
    if (phan[0] / "script.vi.txt").exists():
        hoi = next((c["tu"][-1]["het"] for c in gio[phan[0].name]["cau"] if c["loi"].rstrip().endswith("?")), None)
        if hoi is None or hoi > 30: loi.append(f"câu hỏi đầu tiên {'không có' if hoi is None else f'ở giây {hoi:.0f}'}, phải có trong 30 giây đầu (R5.1)")
    for c in LONG:
        if co_chu(c, loi_doc) > 2: xem.append(f"\"{c}\" dùng {co_chu(c, loi_doc)} lần, tối đa 2 (R7)")
    if co_chu("mình không bịa", loi_doc) > 2: loi.append("\"mình không bịa\" quá 2 lần (R7)")
    f = tap / "shorts.json"
    khuc = json.loads(f.read_text()) if f.exists() else []
    if not a.thu:
        if not 1800 <= tong <= 2700: xem.append(f"cả tập {tong} tiếng, mức thường là 1.800 đến 2.700 (R12.1)")
        if not 5 <= len(phan) <= 8: xem.append(f"{len(phan)} phần, mức thường là 5 đến 8 (R12.2)")
        if not 2 <= len(khuc) <= 3: loi.append(f"shorts.json có {len(khuc)} khúc, cần 2 đến 3 (R12.6)")
    for k in khuc:
        c = gio.get(k.get("phan"), {}).get("cau", []); x, y = k.get("tu_cau", 0), k.get("den_cau", 0)
        if not 1 <= x < y <= len(c): loi.append(f"Shorts \"{k.get('ten')}\": câu {x} đến {y} không nằm trong {k.get('phan')}"); continue
        d = c[y - 1]["tu"][-1]["het"] - c[x - 1]["t"]
        if not 27 <= d <= 63: loi.append(f"Shorts \"{k['ten']}\": ước tính {d:.0f} giây, cần 30 đến 60 (R12.6)")
    for x in loi: print("LỖI ", x)
    for x in xem: print("XEM ", x)
    print(f"{len(phan)} phần, {tong} tiếng, khoảng {sum(g['dai'] for g in gio.values()) / 60:.1f} phút; {len(loi)} lỗi, {len(xem)} chỗ nên xem"); return 1 if loi else 0


if __name__ == "__main__":
    sys.exit(main())
