#!/usr/bin/env python3
"""Kiểm gói đăng của một tập: check_pack.py <ID> [--truoc-dung]. Thoát 1 khi còn LỖI. CHỜ BẠN là chỗ chỉ chủ kênh điền được.

--truoc-dung: gói viết trước khi có video. Chưa đòi moc.json, mà đòi mô tả có đúng một dòng [MỐC CHƯƠNG] để dien_moc.py điền sau.
"""
import json, re, sys
from pathlib import Path

GOC = Path(__file__).resolve().parents[4]; WS = GOC / "working-space"


CHO_MOC = "[MỐC CHƯƠNG]"


def kiem_mo_ta(d: str, moc: list[dict] | None, phong_tac: bool) -> list[str]:
    loi = []
    if len(d) > 5000: loi.append(f"mô tả {len(d)} ký tự, YouTube cho tối đa 5000")
    if "Giọng đọc tạo bằng máy (VieNeu-TTS)" not in d: loi.append("mô tả thiếu câu ghi giọng máy (R8.2)")
    if re.search("phạm tuyên", d, re.I): loi.append("mô tả nhắc tên Phạm Tuyên (R8.2)")
    if phong_tac and "phóng tác" not in d.lower(): loi.append("tập Kẻ xấu tự kể mà mô tả không ghi phóng tác (R2.5)")
    if not re.search(r"^Truyện gốc:\s*\S", d, re.M): loi.append("mô tả thiếu dòng `Truyện gốc:` có tên truyện và tác giả (R9.2)")
    co = re.findall(r"^(\d+:\d{2}) ", d, re.M)
    if moc is None:
        if co or d.splitlines().count(CHO_MOC) != 1: loi.append(f"mô tả viết trước khi dựng phải có đúng một dòng {CHO_MOC}, chưa ghi mốc giờ")
    elif co != [m["moc"] for m in moc]: loi.append(f"mốc chương trong mô tả {co} khác moc.json {[m['moc'] for m in moc]}")
    return loi


def kiem_caption(d: str, i: int, n: int, phong_tac: bool) -> list[str]:
    """Caption TikTok của một phần: người xem có thể chỉ thấy phần này."""
    loi = []
    if len(d) > 2200: loi.append(f"{len(d)} ký tự, TikTok cho tối đa 2200")
    if f"Phần {i}/{n}" not in d: loi.append(f"thiếu `Phần {i}/{n}`")
    if "Giọng đọc tạo bằng máy (VieNeu-TTS)" not in d: loi.append("thiếu câu ghi giọng máy (R8.2)")
    if re.search("phạm tuyên", d, re.I): loi.append("nhắc tên Phạm Tuyên (R8.2)")
    if not re.search(r"^Truyện gốc:\s*\S", d, re.M): loi.append("thiếu dòng `Truyện gốc:` có tên truyện và tác giả (R9.2)")
    if re.search(r"https?://", d): loi.append("không đặt link trong caption, link sách chỉ ở mô tả YouTube (R1.4)")
    if phong_tac and "phóng tác" not in d.lower(): loi.append("tập Kẻ xấu tự kể mà caption không ghi phóng tác (R2.5)")
    return loi


def kiem_tieu_de(ds: list[tuple[str, str]]) -> list[str]:
    """[(tên file, tiêu đề)], video dài đứng đầu. Bắt lỗi máy đếm được; hay hay dở do bước chấm quyết."""
    loi, da = [], {}
    for f, t in ds:
        if not 20 <= len(t) <= 70: loi.append(f"{f}: {len(t)} ký tự, cần 20 đến 70 để không bị cắt")
        if "\n" in t: loi.append(f"{f}: chỉ được một dòng")
        if t.isupper(): loi.append(f"{f}: không viết hoa cả câu (R13)")
        if re.search(r"\bphần \d", t, re.I): loi.append(f"{f}: đừng để số phần trong tiêu đề, số phần đã có trên bìa và trong caption (R13)")
        if (k := t.lower()) in da: loi.append(f"{f}: trùng tiêu đề với {da[k]}")
        da.setdefault(k, f)
    return loi


def kiem_bia(f: Path, co: str, ten: str) -> list[str]:
    if not f.exists(): return [f"thiếu {ten}"]
    loi = []
    if (that := co_jpg(f)) != co: loi.append(f"{ten}: cỡ {that}, cần {co}")
    if f.stat().st_size > 2_000_000: loi.append(f"{ten}: trên 2 MB")
    if not f.with_name("bia.js").exists(): loi.append(f"{ten}: thiếu bia.js để vẽ lại")
    return loi


def co_jpg(f: Path) -> str:
    """"rộng,cao" đọc thẳng từ file JPEG, chuỗi rỗng nếu không phải JPEG. Không gọi ffprobe: bước chọn tập trên GitHub không cài ffmpeg."""
    b = f.read_bytes(); i = 2
    if b[:2] != b"\xff\xd8": return ""
    while i + 9 <= len(b) and b[i] == 0xFF:
        m = b[i + 1]
        if 0xC0 <= m <= 0xCF and m not in (0xC4, 0xC8, 0xCC): return f"{int.from_bytes(b[i + 7:i + 9], 'big')},{int.from_bytes(b[i + 5:i + 7], 'big')}"
        i += 1 if m == 0xFF else 2 + int.from_bytes(b[i + 2:i + 4], "big")
    return ""


def main() -> int:
    truoc = "--truoc-dung" in sys.argv; ts = [x for x in sys.argv[1:] if x != "--truoc-dung"]
    if len(ts) != 1: sys.exit(__doc__)
    ID = ts[0]; out = WS / "publish/media" / ID; tap = WS / "episodes/scenario" / ID; loi = []
    def doc(f):
        if not f.exists(): loi.append(f"thiếu {f.relative_to(out)}"); return ""
        return f.read_text().strip()
    tieu_de = [("long/title.txt", doc(out / "long/title.txt"))]; m = "null" if truoc else doc(out / "long/moc.json"); d = doc(out / "long/description.txt")
    ol = (tap / "outline.md").read_text() if (tap / "outline.md").exists() else ""
    khung = re.search(r"Khung:\**\s*(.+)", ol)
    ke_xau = bool(khung and "kẻ xấu" in khung.group(1).lower())
    if d and m: loi += kiem_mo_ta(d, json.loads(m), ke_xau)
    loi += kiem_bia(out / "long/bia.jpg", "1280,720", "long/bia.jpg")
    # thư mục ẩn không phải của gói: Claude Code tự để lại .claude/.cc-writes rỗng khi ghi file
    if la := sorted(x.name for x in out.glob("*/") if x.name not in ("long", "short", "hinh") and not x.name.startswith(".")): loi.append(f"thư mục lạ {la}: chỉ dùng long/ (video ngang) và short/phan_NN/ (từng phần)")
    phan = sorted((tap / "script").glob("section_[0-9][0-9]"))
    for i, s in enumerate(phan, 1):
        d_phan = f"short/phan_{s.name[-2:]}"; c = doc(out / d_phan / "caption.txt"); t = doc(out / d_phan / "title.txt"); tieu_de.append((f"{d_phan}/title.txt", t))
        if c: loi += [f"{d_phan}/caption.txt: {x}" for x in kiem_caption(c, i, len(phan), ke_xau)]
        if c and t and c.splitlines()[0].strip() != t: loi.append(f"{d_phan}/caption.txt: dòng đầu phải đúng bằng title.txt, vì TikTok chỉ có ô caption")
        loi += kiem_bia(out / d_phan / "bia.jpg", "1080,1920", f"{d_phan}/bia.jpg")
    loi += kiem_tieu_de([(f, t) for f, t in tieu_de if t])
    for x in loi: print("LỖI ", x)
    for x in re.findall(r"\[[^\]\n]*BẠN ĐIỀN[^\]\n]*\]", d): print("CHỜ BẠN ", x)
    print(f"{len(loi)} lỗi"); return 1 if loi else 0


if __name__ == "__main__":
    sys.exit(main())
