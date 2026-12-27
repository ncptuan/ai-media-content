import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parents[2] / ".agents/skills/channel-record-results/scripts"))
from ket_qua import cham, doc, main


def r(xem, giu=40, ht=9000, do="2027-01-20"): return {"Ngày đăng": "2027-01-01", "Ngày đo": do, "Hiển thị": str(ht), "Xem": str(xem), "Giữ chân (%)": str(giu)}


def test_cac_moc():
    assert cham([r(100)] * 7).startswith("CHƯA CHẤM")
    assert cham([r(100, do="2027-01-05")] * 8).startswith("CHƯA CHẤM")
    assert cham([r(7000)] * 3 + [r(100)] * 5).startswith("ĐI TIẾP")
    assert cham([r(31000)] + [r(100)] * 7).startswith("ĐI TIẾP")
    assert cham([r(7000, giu=20)] * 8).startswith("CHỈNH")
    assert cham([r(2900)] * 8).startswith("DỪNG")
    assert cham([r(100, ht=500)] * 8).startswith("CHƯA KẾT LUẬN")


def test_ghi_lai_thay_dong_cu(tmp_path):
    f = tmp_path / "k.md"; a = lambda i, x: ["ghi", i, "--dang", "2027-01-01", "--do", "2027-01-20", "--hien-thi", "9000", "--bam", "4.1", "--xem", x, "--giu", "38", "--bang", str(f)]
    assert main(a("TP-03", "10")) == main(a("TP-02", "20")) == main(a("TP-03", "30")) == 0
    assert [(x["ID"], x["Xem"]) for x in doc(f)] == [("TP-02", "20"), ("TP-03", "30")]
    assert main(a("TP-3x", "1")) == 2
