import sys
from pathlib import Path
S = Path(__file__).resolve().parents[2] / ".agents/skills"
sys.path[:0] = [str(S / "channel-script-write/scripts"), str(S / "channel-script-apply-review/scripts")]
import check_script, gate


def tap(tmp, loi, khai, nhan="theo truyện"):
    t = tmp / "working/episodes/scenario/TP-99"; s = t / "script/section_01"; s.mkdir(parents=True); (t / "evaluation").mkdir()
    d = tmp / "working/channel_planning/deep-research"; d.mkdir(parents=True)
    (d / "TP-99.md").write_text(f"| id | chi tiết | nhãn | chỗ trong nguồn | trích ngắn |\n|---|---|---|---|---|\n| c01 | a | {nhan} | ch. 1 | b |\n")
    (s / "script.vi.txt").write_text(loi); (s / "script-trace.md").write_text("| dòng.câu | loại | mã | ghi chú |\n|---|---|---|---|\n" + khai); return t


TOT = "Narrator: [wry] Có một anh thua trận. Vì sao lại được thưởng? [beat]\n"
KHAI = "| 1.1 | theo truyện | c01 | |\n| 1.2 | chuyển | | |\n"


def test_ban_tot_qua(tmp_path): assert check_script.main([str(tap(tmp_path, TOT, KHAI)), "--thu"]) == 0


def test_bat_cac_loi(tmp_path, capsys):
    t = tap(tmp_path, 'Narrator: [vui] "Goá" phụ, cụ thể là vậy.\nNarrator: [wry] Không có câu hỏi.\n', "| 1.1 | theo truyện | c09 | |\n")
    assert check_script.main([str(t), "--thu"]) == 1
    o = capsys.readouterr().out
    for x in ("sai dạng", "ngoặc kép", 'sai chữ "goá"', "cụ thể là", "c09 không có", "câu 2.1: chưa khai", "câu hỏi đầu tiên không có"): assert x in o, x


def test_chua_kiem_chung_bi_chan(tmp_path): assert check_script.main([str(tap(tmp_path, TOT, KHAI, "chưa kiểm chứng")), "--thu"]) == 1


def test_cong(tmp_path):
    t = tap(tmp_path, TOT, KHAI); m = gate.ma(t)
    def cham(ten, loi, ma=m): (t / "evaluation" / ten).write_text(f"Kịch bản: `{ma}`\n## Lỗi đang mở\n{loi}\n## Đã đóng\n- [GÃY] cũ\n")
    g = lambda: gate.main(["", str(t)])
    assert g() == 2
    cham("nguoi-nghe.md", "- [CỨNG] a\n- [CỨNG] b\n- [CỨNG] c"); cham("doi-chieu.md", ""); assert g() == 0
    cham("doi-chieu.md", "- [CỨNG] d"); assert g() == 1
    cham("doi-chieu.md", "- [GÃY] d"); cham("nguoi-nghe.md", ""); assert g() == 1
    cham("doi-chieu.md", "- lỗi không ghi mức"); assert g() == 2
    cham("doi-chieu.md", "", "00000000"); assert g() == 2
