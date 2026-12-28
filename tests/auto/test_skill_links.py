"""Skill của kênh chỉ có một bản gốc ở .agents/skills. Hai nơi kia là liên kết, để sửa một chỗ là cả ba cùng đổi."""
from pathlib import Path

GOC = Path(__file__).resolve().parents[2]


def test_moi_noi_dung_chung_mot_ban():
    ds = [p for p in (GOC / ".agents/skills").iterdir() if p.name.startswith("channel-") or p.name == "research-to-planning"]
    assert ds
    for noi in (".claude/skills", "skills"):
        for p in ds:
            l = GOC / noi / p.name
            assert l.is_symlink() and l.resolve() == p.resolve(), f"{noi}/{p.name} phải là liên kết tới .agents/skills/{p.name}"
