import sys
from pathlib import Path
S = Path(__file__).resolve().parents[2] / ".agents/skills"
sys.path[:0] = [str(S / "channel-publish-tiktok/scripts"), str(S / "channel-publish-pack/scripts")]
from build_tiktok import nhan_phan
from check_pack import kiem_bia, kiem_caption, kiem_tieu_de

TOT = "Móc\nXuân · Phần 2/3\nTruyện gốc: Số Đỏ, Vũ Trọng Phụng\nGiọng đọc tạo bằng máy (VieNeu-TTS)"


def test_nhan_phan(tmp_path):
    for i in (1, 2, 3): (tmp_path / f"script/section_0{i}").mkdir(parents=True)
    s = tmp_path / "script/section_02"
    assert nhan_phan(tmp_path, s) == "Phần 2/3"
    (tmp_path / "outline.md").write_text("**Khung:** Kẻ xấu tự kể\n")
    assert nhan_phan(tmp_path, s) == "Phần 2/3 · phóng tác"


def test_caption():
    assert kiem_caption(TOT, 2, 3, False) == []
    loi = " ".join(kiem_caption("Xem ở https://x.vn", 2, 3, True))
    for x in ("Phần 2/3", "giọng máy", "Truyện gốc", "link", "phóng tác"): assert x in loi, x


def test_tieu_de():
    assert kiem_tieu_de([("long", "Xuân Tóc Đỏ thua trận mà thành vĩ nhân"), ("p1", "Đi đòi 1 hào, bị phạt 1 đồng 8")]) == []
    loi = " ".join(kiem_tieu_de([("a", "Ngắn"), ("b", "Xuân Tóc Đỏ leo rank, phần 2"), ("c", "XUÂN TÓC ĐỎ THÀNH VĨ NHÂN"), ("d", "Trùng nhau thì phải báo"), ("e", "trùng nhau thì phải báo")]))
    for x in ("4 ký tự", "số phần", "viết hoa", "trùng tiêu đề với d"): assert x in loi, x


def test_bia_thieu_hoac_sai_co(tmp_path):
    f = tmp_path / "bia.jpg"
    assert kiem_bia(f, "1080,1920", "p1") == ["thiếu p1"]
    f.write_bytes(b"khong phai anh")
    assert len(kiem_bia(f, "1080,1920", "p1")) == 2   # sai cỡ, thiếu bia.js
