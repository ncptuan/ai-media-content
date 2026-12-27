import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parents[2] / ".agents/skills/channel-publish-long-video/scripts"))
from build_long import moc, ten_phan


def test_moc_chuong_bat_dau_0_va_cong_don():
    ten = ten_phan("# T\n## Phần 1. Mở\n## Phần 2: Hai\n## Bảng sẵn sàng\n")
    assert [(m["moc"], m["ten"]) for m in moc([61.4, 30, 5], ten)] == [("0:00", "Mở"), ("1:01", "Hai"), ("1:31", "Phần 3")]
