import json, sys
from pathlib import Path
GOC = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(GOC / ".agents/skills/channel-find-episodes/scripts"))
from chon_tap import chon, doc_bang, main

BANG = """x
| ID | # | Câu chuyện | Khung kể | Lưu ý | Status | Link |
|---|---|---|---|---|---|---|
| TP-08 | 7 | Khỉ | Leo hạng | | ✅ xong | |
| TP-09 | 8 | Loki | Một câu "vì sao" | | {st} | |

## Ghi chú
"""


def y(ten, khung="Leo hạng", d=4, **k):
    r = {"ten": ten, "khung": khung, "moi": False, "loc": dict.fromkeys(("quen_ten", "duoc_lam", "het_ban_quyen", "co_ban_goc", "khac_biet"), True),
         "diem": dict.fromkeys(("nhu_cau", "do_hai", "hop_khung", "de_ve"), d), "bang_chung": ["https://a"], "ly_do": "l", "can_chu_kenh": ""}
    r.update(k); return r


def cu(st="✅ xong"): return doc_bang(BANG.format(st=st))[0]


def test_khong_trung_khung_voi_tap_truoc():
    ra, _, _ = chon([y("A", "Vì sao", 5), y("B"), y("C")], cu(), 2)
    assert [x["ten"] for x in ra] == ["B", "A"]


def test_loc_moc_diem_va_can_chu_kenh():
    hong = y("X", d=5); hong["loc"]["het_ban_quyen"] = False
    ra, cho, loai = chon([hong, y("Y", d=3), y("Z", d=5, can_chu_kenh="người thật"), y("K", d=5, bang_chung=[])], cu(), 2)
    assert ra == [] and [x["ten"] for x in cho] == ["Z"] and {x["ten"] for x, _ in loai} == {"X", "Y", "K"}


def test_bon_tap_co_mot_tap_moi():
    ba = cu() + [{"Khung kể": "Kẻ xấu tự kể", "Lưu ý": ""}]
    ra, _, _ = chon([y("A", d=5), y("M", d=4, moi=True)], ba, 1)
    assert ra[0]["ten"] == "M"


def test_ghi_dung_bang_va_chon_tay(tmp_path):
    p = tmp_path / "p.md"; p.write_text(BANG.format(st="✅ xong")); u = tmp_path / "u.json"; u.write_text(json.dumps([y("Trạng Quỳnh", d=2), y("B")]))
    assert main([str(u), "--planning", str(p), "--chon", "quỳnh", "--ghi"]) == 0
    r = doc_bang(p.read_text())[0]
    assert (r[-1]["ID"], r[-1]["Câu chuyện"], r[-1]["Status"]) == ("TP-10", "Trạng Quỳnh", "⬜ chưa làm") and len(r) == 3 and "## Ghi chú" in p.read_text()


def test_hang_cho_con_du(tmp_path):
    p = tmp_path / "p.md"; t = BANG.format(st="⬜ chưa làm"); d = '| TP-09 | 8 | Loki | Một câu "vì sao" | | ⬜ chưa làm | |\n'; p.write_text(t.replace(d, d * 3))
    assert main(["--con-hang", "--planning", str(p)]) == 3
    p.write_text(t); assert main(["--con-hang", "--planning", str(p)]) == 0


def test_dung_bang_that_cua_repo():
    assert [r["ID"] for r in doc_bang((GOC / "working-space/channel_planning/phrase_01_planning.md").read_text())[0]][:8] == [f"TP-{i:02d}" for i in range(2, 10)]
