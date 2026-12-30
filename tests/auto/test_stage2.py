import json, re, subprocess, sys
from pathlib import Path

import pytest

GOC = Path(__file__).resolve().parents[2]
sys.path[:0] = [str(GOC / "working-space/tools/auto"), str(GOC / ".agents/skills/channel-publish-pack/scripts")]
import checks, dien_moc, run_step, set_status, stage2


def test_doc_lai():
    assert stage2.rereads("2:5,7 3:11") == {"02": ["5", "7"], "03": ["11"]} and stage2.rereads("") == {}
    with pytest.raises(SystemExit): stage2.rereads("2-5")


def test_dien_moc_chay_lai_duoc():
    moc = [{"moc": "0:00", "ten": "Mở"}, {"moc": "1:32", "ten": r"Hai \1"}]
    mot = dien_moc.dien("A\n\n[MỐC CHƯƠNG]\n\nB\n", moc)
    assert mot == "A\n\n0:00 Mở\n1:32 Hai \\1\n\nB\n"
    assert dien_moc.dien(mot, [{"moc": "0:00", "ten": "Khác"}]) == "A\n\n0:00 Khác\n\nB\n"
    with pytest.raises(ValueError): dien_moc.dien("không có gì", moc)


@pytest.fixture
def tap(tmp_path, monkeypatch):
    """Một tập đã qua giai đoạn 1, trong thư mục riêng."""
    ws = tmp_path / "working-space"; d = ws / "episodes/scenario/TP-01"; (d / "auto").mkdir(parents=True); (d / "script/section_01").mkdir(parents=True)
    (d / "script/section_01/script.vi.txt").write_text("a")
    (ws / "publish/media/TP-01/long").mkdir(parents=True); (ws / "publish/media/TP-01/long/description.txt").write_text("x")
    (ws / "channel_planning").mkdir(); (ws / "channel_planning/p.md").write_text("| ID | Câu chuyện | Status |\n|---|---|---|\n| TP-01 | Xuân | ✍️ có kịch bản |\n")
    (ws / "channel_planning/auto-workflow.config.json").write_text(json.dumps({"planning_files": ["working-space/channel_planning/p.md"]}))
    (tmp_path / ".agents").symlink_to(GOC / ".agents")
    monkeypatch.setattr(stage2, "ROOT", tmp_path); monkeypatch.setattr(stage2, "WS", ws)
    def ghi(**k):
        s = {"done": {"pack": {}}, "gate": {"dat": True, "kich_ban": checks.script_id(tmp_path, "TP-01")}} | k
        (d / "auto/stage1.json").write_text(json.dumps(s))
    ghi(); return d, ghi, ws / "channel_planning/p.md"


def test_vi_sao_chua_duoc_dung(tap):
    d, ghi, bang = tap
    assert stage2.why_not("TP-01") == ""
    assert "mã không đúng" in stage2.why_not("../x") and "không có trong bảng" in stage2.why_not("TP-99")
    ghi(dry_run=True); assert "chạy thử" in stage2.why_not("TP-01") and stage2.why_not("TP-01", thu=True) == ""
    ghi(done={}); assert "chưa xong" in stage2.why_not("TP-01")
    ghi(); (d / "script/section_01/script.vi.txt").write_text("b"); assert "lời đã đổi" in stage2.why_not("TP-01")
    ghi(); bang.write_text(bang.read_text().replace("✍️ có kịch bản", "✅ xong")); assert "đã được duyệt" in stage2.why_not("TP-01") and stage2.why_not("TP-01", again=True) == ""


def test_bao_cao_noi_ro_cho_hong_va_cho_can_nghe(tap):
    note = {"voice": {"02": {"doubt": "5 (dân)"}}, "times": {"giọng": 9}, "long": "9.1 phút", "short": ["phan_01: a"]}
    ten, than = stage2.report("TP-01", "Xuân", note, {"long": "https://x"}, "auto/TP-01-video", False)
    assert ten.startswith("[NGHE KỸ]") and "phần 2, dòng 5 (dân)" in than and "https://x" in than
    ten, than = stage2.report("TP-01", "Xuân", note | {"broken": "kiểm hình: section_01"}, {}, "b", False)
    assert ten.startswith("[DỞ DANG]") and "Đừng merge" in than and "9.1 phút" not in than


def test_loi_cua_claude_duoc_xep_loai():
    x = lambda **k: json.dumps({"type": "result"} | k)
    for noi, loai in (("You've hit your usage limit", "quota"), ("Invalid API key · Please run /login", "auth"), ("Overloaded", "transient"), ("gì đó", "other")):
        with pytest.raises(run_step.StepFailed) as e: run_step.outcome(x(is_error=True, result=noi), "", 1)
        assert e.value.kind == loai
    with pytest.raises(run_step.StepFailed): run_step.outcome(x(subtype="error_max_turns", num_turns=9), "", 0)
    assert run_step.outcome(x(num_turns=3), "", 0)["turns"] == 3


def test_khoa_khac_khong_toi_claude(monkeypatch):
    for k in ("R2_SECRET_ACCESS_KEY", "GH_TOKEN", "LEMO_TOKEN"): monkeypatch.setenv(k, "x")
    assert not {"R2_SECRET_ACCESS_KEY", "GH_TOKEN", "LEMO_TOKEN"} & set(run_step.environment())


def test_moi_buoc_goi_skill_co_that_va_co_phep_kiem():
    for ten, b in run_step.STEPS.items():
        assert (GOC / ".agents/skills" / b["skill"] / "SKILL.md").is_file() and ten in checks.CHECKS
        assert "{" not in run_step.prompt(ten, "TP-01", "01")
    assert "claude-opus-5-6" in run_step.command("write", "x", {"model": "m", "effort": "e", "rieng": {"write": {"model": "claude-opus-5-6"}}})


def test_doi_trang_thai():
    bang = "| ID | Câu chuyện | Status | Link |\n|---|---|---|---|\n| TP-01 | a | ⬜ | |\n| TP-02 | b | ⬜ | x |"
    assert set_status.set_status(bang, "TP-02", "✅ xong").splitlines()[2:] == ["| TP-01 | a | ⬜ | |", "| TP-02 | b | ✅ xong | x |"]


def test_workflow_goi_dung_file_va_ghim_action():
    yaml = pytest.importorskip("yaml")
    for f in sorted((GOC / ".github/workflows").glob("*.yml")):
        t = f.read_text(); d = yaml.safe_load(t)
        assert d["permissions"] == {"contents": "read"} and all("timeout-minutes" in j for j in d["jobs"].values()), f.name
        for x in re.findall(r"working-space/tools/\S+\.(?:py|sh)", t): assert (GOC / x).is_file(), (f.name, x)
        for x in re.findall(r"uses: (\S+)", t): assert re.search(r"@[0-9a-f]{40}$", x), (f.name, x)
        for j in d["jobs"].values():   # chữ người dùng gõ chỉ đi qua biến môi trường, không chèn thẳng vào lệnh
            assert not any("${{" in s.get("run", "") for s in j["steps"]), f.name
            for s in j["steps"]:
                if s.get("run"): assert subprocess.run(["bash", "-n"], input=s["run"], text=True).returncode == 0
    tuan = yaml.safe_load((GOC / ".github/workflows/1-noi-dung.yml").read_text())
    assert "schedule" not in tuan.get("on", tuan.get(True))   # Cloudflare bấm chạy (tools/timer); thêm lịch ở đây là chạy hai lần


def test_video_khong_bao_gio_vao_git():
    """Đã xảy ra ở TP-01: bản TikTok lọt vào git vì .gitignore chỉ ghi tên thư mục cũ."""
    goc = "working-space/publish/media/TP-99/"
    ds = [goc + "long/video.mp4", goc + "short/phan_01/video.mp4", goc + "kieu-moi/a.mp4", "working-space/episodes/scenario/TP-99/script/section_01/voice.mp3"]
    bo_qua = subprocess.run(["git", "check-ignore", "--no-index", *ds], cwd=GOC, capture_output=True, text=True).stdout.split()
    assert bo_qua == ds
    theo_doi = subprocess.run(["git", "ls-files", "*.mp4", "*.mp3", "*.wav"], cwd=GOC, capture_output=True, text=True).stdout
    assert theo_doi == ""


def test_doi_bang_phien_am_cua_tap_thi_chi_thu_lai_phan_co_ten_do(tmp_path):
    sys.path.insert(0, str(Path(__file__).resolve().parents[2] / "working-space/tools/auto"))
    import stage2
    for n, loi, doc in (("01", "Narrator: [clear] Zeus cười. [beat]\nNarrator: Hết.\n", "Dớt cười.\nHết."), ("02", "Narrator: Đất im.\n", "Đất im.")):
        s = tmp_path / f"script/section_{n}"; (s / "voice-parts").mkdir(parents=True)
        (s / "script.vi.txt").write_text(loi); (s / "voice-parts/part_01.txt").write_text(f"vieneu|x|0.9|[0]\n{doc}")
    bang = tmp_path / "pronounce.json"; con = lambda: [stage2.read_as_now(tmp_path / f"script/section_{n}") for n in ("01", "02")]
    bang.write_text('{"Zeus": "Dớt"}'); assert con() == [True, True]
    bang.write_text('{"Zeus": "Giớt"}'); assert con() == [False, True]


def test_them_ten_vao_bang_chung_khong_lam_thu_lai_phan_khac(tap, monkeypatch, tmp_path):
    s = tap[0] / "script/section_01"; (s / "voice-parts").mkdir()
    (s / "script.vi.txt").write_text("Narrator: Zeus cười.\n"); goi = []
    bang = tmp_path / "giong/pronounce.json"; bang.parent.mkdir(); bang.write_text('{"Zeus": "Dớt"}')
    (bang.parent / "vieneu_tts.py").write_text("")
    monkeypatch.setattr(stage2, "VOICE", bang.parent / "render_voice.py")
    def thu(*a):
        goi.append(a); doc = json.loads(bang.read_text())["Zeus"]
        (s / "voice-parts/part_01.txt").write_text(f"vieneu\n{doc} cười.")
        for f in ("voice.mp3", "words.json", "voice-parts/timing.json"): (s / f).write_text("x")
        return ""
    monkeypatch.setattr(stage2, "run", thu)
    note = {"voice": {}}; lan = lambda: (stage2.voice("TP-01", note, {}), len(goi))[1]
    assert lan() == 1 and lan() == 1
    bang.write_text('{"Zeus": "Dớt", "Loki": "Lô-ki"}'); assert lan() == 1
    bang.write_text('{"Zeus": "Giớt"}'); assert lan() == 2
