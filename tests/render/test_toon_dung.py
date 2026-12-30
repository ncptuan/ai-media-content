"""Mốc giờ chữ phải tính từ đầu đoạn, không phải từ đầu câu."""
import json, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parents[2] / "working-space/tools/render/toon"))
from dung import du_lieu


def test_moc_chu_cong_them_dau_cau(tmp_path):
    (tmp_path / "voice-parts").mkdir()
    (tmp_path / "voice-parts/timing.json").write_text(json.dumps({"total": 5.0, "sentences": [
        {"file": "voice-parts/s_001.mp3", "start": 0.0, "text": "Một."}, {"file": "voice-parts/s_002.mp3", "start": 2.5, "text": "Hai ba."}]}))
    (tmp_path / "words.json").write_text(json.dumps({
        "s_001.mp3": {"words": [{"w": "Một.", "start": 0.1, "end": 0.4}]},
        "s_002.mp3": {"words": [{"w": "Hai", "start": 0.2, "end": 0.5}, {"w": "ba.", "start": 0.5, "end": 0.9}]}}))
    d = du_lieu(tmp_path)
    assert d["dai"] == 5.6   # 5 giây giọng + 0,6 giây giữ hình
    assert [w["t"] for w in d["cau"][1]["tu"]] == [2.7, 3.0]
    assert d["cau"][1]["tu"][1]["het"] == 3.4


def test_uoc_luong_tach_cau_nhu_cong_cu_giong(tmp_path):
    (tmp_path / "script.vi.txt").write_text("Narrator: [wry] Một hai. Ba bốn năm! [beat]\nNarrator: [sad] Sáu.\n")
    d = du_lieu(tmp_path)
    assert [c["loi"] for c in d["cau"]] == ["Một hai.", "Ba bốn năm!", "Sáu."]
    assert d["uoc_luong"] and d["cau"][2]["t"] > d["cau"][1]["tu"][-1]["het"] + 0.8   # [beat] nghỉ lâu hơn


def test_loi_hinh_bat_chu_dai_nho_tran_va_dung_im():
    from dung import loi_hinh
    k = {"W": 1920, "H": 1080, "dai": 12, "tu": 0, "viec": [0, 2], "de": ["a × b"], "chu": [
        {"s": "một hai ba bốn năm sáu bảy tám chín", "t0": 1, "co": 60, "hop": [100, 100, 900, 160]},
        {"s": "nhỏ", "t0": 1, "co": 30, "hop": [100, 100, 200, 130]}, {"s": "tràn", "t0": 1, "co": 90, "hop": [1800, 100, 2000, 190]}]}
    loi, xem = loi_hinh(k)
    assert len(loi) == 4 and len(xem) == 1


def test_nhip_canh_bat_doi_canh_day_va_lat_trang_nhieu():
    from dung import nhip_canh
    canh = lambda n, kieu: [{"t": i * 5.0, "chuyen": kieu} for i in range(n)]
    assert nhip_canh({"dai": 90, "canh": canh(12, "tan")}) == []
    assert "tối đa 15 cảnh" in nhip_canh({"dai": 90, "canh": canh(20, "tan")})[0]   # nhịp của TP-01
    assert "lật trang 3 lần" in nhip_canh({"dai": 90, "canh": canh(4, "lat")})[0]   # cảnh đầu không tính là chuyển
    assert nhip_canh({"dai": 90, "canh": canh(3, "lat")}) == []


def test_giong_va_hinh_cung_cham_nhu_nhau():
    import re
    import dung
    goc = Path(dung.__file__).parents[2]
    giong = float(re.search(r"^VIENEU_TEMPO = ([\d.]+)", (goc / "voice/render_voice.py").read_text(), re.M)[1])
    hinh = float(re.search(r"const NHIP = ([\d.]+)", (goc / "render/toon/trang.js").read_text())[1])
    assert giong == hinh == dung.CHAM


def doan_co_giong(tap, kich_ban, doc, bang):
    """Một phần đã thu giọng, mỗi tiếng dài 0,1 giây. `doc` là các câu như máy đọc."""
    s = tap / "script/section_01"; (s / "voice-parts").mkdir(parents=True)
    (tap / "pronounce.json").write_text(json.dumps(bang)); (s / "script.vi.txt").write_text(kich_ban)
    (s / "voice-parts/timing.json").write_text(json.dumps({"total": 9.0, "sentences": [{"file": f"voice-parts/s_{i:03d}.mp3", "start": float(i), "text": c} for i, c in enumerate(doc)]}))
    (s / "words.json").write_text(json.dumps({f"s_{i:03d}.mp3": {"words": [{"w": w, "start": k / 10, "end": (k + 1) / 10} for k, w in enumerate(c.split())]} for i, c in enumerate(doc)}))
    return s


def test_ten_doi_cach_doc_van_tim_duoc_bang_chu_trong_kich_ban(tmp_path):
    """TP-02 hỏng ngày 30/12/2026: canh.js ghi 'Cronus', mốc giờ ghi 'Cờ-rô-nớt'."""
    s = doan_co_giong(tmp_path, "Narrator: [clear] Đó là Cronus, cha Zeus. Rồi Mary Ann về. [beat]\nNarrator: [sad] Hết.\n",
                      ["Đó là Cờ-rô-nớt, cha Dớt.", "Rồi Me ri En về.", "Hết."], {"Cronus": "Cờ-rô-nớt", "Zeus": "Dớt", "Mary Ann": "Me ri En"})
    cau = du_lieu(s)["cau"]
    assert [[w["w"] for w in c["tu"]] for c in cau] == [["Đó", "là", "Cronus,", "cha", "Zeus."], ["Rồi", "Mary", "Ann", "về."], ["Hết."]]
    assert cau[0]["loi"] == "Đó là Cronus, cha Zeus." and cau[0]["tu"][2]["t"] == .2
    assert [w["t"] for w in cau[1]["tu"]] == [1.0, 1.1, 1.25, 1.4]   # tên hai chữ đọc ba tiếng: chia đều, chữ sau không lệch


def test_loi_doi_sau_khi_thu_thi_giu_chu_da_doc(tmp_path):
    s = doan_co_giong(tmp_path, "Narrator: Cronus chạy.\n", ["Cờ-rô-nớt ngủ."], {"Cronus": "Cờ-rô-nớt"})
    assert [w["w"] for w in du_lieu(s)["cau"][0]["tu"]] == ["Cờ-rô-nớt", "ngủ."]
