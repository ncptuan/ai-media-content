import sys
from pathlib import Path
S = Path(__file__).resolve().parents[2] / ".agents/skills"
sys.path[:0] = [str(S / "channel-publish-tiktok/scripts"), str(S / "channel-publish-pack/scripts")]
from build_tiktok import nhan_phan
from check_pack import kiem_caption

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
