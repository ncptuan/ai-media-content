"""Chạy khô giai đoạn 1 trên một bản sao của repo, với Claude giả. Cần thư viện vẽ (~/lemo-opuscar), vì phép kiểm hình là thật."""
import json, os, shutil, subprocess, sys
from pathlib import Path

import pytest

sys.path.insert(0, str(Path(__file__).resolve().parent))
from lam_sach import lam_sach

GOC = Path(__file__).resolve().parents[2]
AUTO = "working-space/tools/auto"
PLAN = "working-space/channel_planning/phrase_01_planning.md"
TAP = "working-space/episodes/scenario/TP-01"


def git(root, *a):
    return subprocess.run(["git", "-c", "user.name=t", "-c", "user.email=t@t", *a], cwd=root, capture_output=True, text=True, check=True).stdout.strip()


@pytest.fixture(scope="module")
def mau(tmp_path_factory):
    d = tmp_path_factory.mktemp("mau") / "repo"
    bo = shutil.ignore_patterns(".git", "__pycache__", ".pytest_cache", "*.mp3", "*.mp4", "*.wav", "build", "docs", "evals", "_bmad-output", "bmad-*", "bmod-*", ".venv")
    d.mkdir()
    for x in (".agents", "tests", "working-space", "CLAUDE.md", ".gitignore"):
        (shutil.copytree(GOC / x, d / x, ignore=bo, symlinks=True) if (GOC / x).is_dir() else shutil.copy(GOC / x, d / x))
    lam_sach(d)
    git(d, "init", "-q", "-b", "main"); git(d, "add", "-A"); git(d, "commit", "-qm", "gốc")
    return d


@pytest.fixture
def repo(mau, tmp_path):
    subprocess.run(["git", "clone", "-q", str(mau), str(tmp_path / "r")], check=True)
    return tmp_path / "r"


def chay(root, *a, **env):
    r = subprocess.run([sys.executable, "-B", f"{AUTO}/stage1.py", "--dry-run", "--no-remote", *a], cwd=root, capture_output=True, text=True, env=os.environ | env)
    return r.returncode, r.stdout + r.stderr


def trang_thai(root, tap=TAP):
    return json.loads((root / tap / "auto/stage1.json").read_text())


def sua_bang(root, tu, thanh, ma=None):
    f = root / PLAN; ds = f.read_text().splitlines()
    f.write_text("\n".join(x.replace(tu, thanh) if x.startswith("| TP-") and (ma is None or f"| {ma} |" in x) else x for x in ds) + "\n")
    git(root, "commit", "-qam", "bảng")


def test_het_han_muc_roi_di_tiep_toi_cung(repo):
    ma, ra = chay(repo, "--tap", "TP-01", FAKE_FAIL="scenes:quota")
    assert ma == 1 and "scenes-01 dừng (quota)" in ra and "[DỞ DANG]" in ra
    assert trang_thai(repo)["failed"] == {}                        # hết hạn mức không tính là lỗi của bước
    git(repo, "checkout", "-q", "main")
    ma, ra = chay(repo, "--tap", "TP-01")
    assert ma == 0, ra
    assert "- write: xong" not in ra and "scenes-01: xong" in ra   # việc đã làm không làm lại
    s = trang_thai(repo)
    assert s["gate"]["dat"] and s["gate"]["vong"] == 2 and "pack" in s["done"]
    assert not (repo / "working-space/tools/rac.txt").exists()     # file ngoài phạm vi bị trả lại
    assert not git(repo, "status", "--porcelain")
    assert "✍️ có kịch bản" in next(x for x in (repo / PLAN).read_text().splitlines() if x.startswith("| TP-01"))


def test_khong_qua_cong_thi_khong_ve(repo):
    ma, ra = chay(repo, "--tap", "TP-01", FAKE_COUNTS="1/0")
    s = trang_thai(repo)
    assert ma == 0 and "[CHƯA ĐẠT]" in ra and "Lỗi còn mở" in ra
    assert not s["gate"]["dat"] and s["gate"]["vong"] == 3
    assert sum(k.startswith("apply-") for k in s["done"]) == 3 and "visual-base" not in s["done"]   # R11.4
    # chủ kênh sửa thẳng lời trên nhánh: nhận luôn, không chấm lại
    f = repo / TAP / "script/section_01/script.vi.txt"
    f.write_text(f.read_text().replace("nghìn người còn", "nghìn người vẫn còn")); git(repo, "commit", "-qam", "sửa tay"); git(repo, "checkout", "-q", "main")
    ma, ra = chay(repo, "--tap", "TP-01", "--stop-after", "gate")
    assert ma == 0 and trang_thai(repo)["gate"]["dat"] and trang_thai(repo)["gate"]["chu_kenh"], ra


def test_ket_qua_sai_thi_lam_lai_mot_lan(repo):
    ma, ra = chay(repo, "--tap", "TP-01", "--stop-after", "write", FAKE_BREAK="write")
    assert ma == 0 and "write: chưa đạt (check), làm lại một lần" in ra and "- write: xong" in ra


def test_loi_hai_lan_thi_khoa_va_redo_mo_khoa(repo):
    for _ in range(2):
        assert chay(repo, "--tap", "TP-01", FAKE_FAIL="outline:other")[0] == 1
        git(repo, "checkout", "-q", "main")
    ma, ra = chay(repo, "--tap", "TP-01"); assert ma == 1 and "đã lỗi 2 lần" in ra
    git(repo, "checkout", "-q", "main")
    ma, ra = chay(repo, "--tap", "TP-01", "--redo", "outline", "--stop-after", "outline"); assert ma == 0 and "- outline: xong" in ra


def test_y_chu_kenh(repo):
    assert chay(repo, "--tap", "TP-01")[0] == 0
    (repo / TAP / "owner-review.md").write_text("<!-- ghi chú -->\n## loi\nđổi một chữ\n\n## hinh\n\n## goi-dang\nđổi chữ ảnh bìa\n")
    git(repo, "add", "-A"); git(repo, "commit", "-qm", "ý"); git(repo, "checkout", "-q", "main")
    ma, ra = chay(repo, "--tap", "TP-01", FAKE_COUNTS="0/0"); assert ma == 0, ra
    assert "- apply-4: xong" in ra and "- pack: xong" in ra
    assert "- scenes-01: xong" in ra and "- scenes-02: xong" not in ra   # chỉ phần có lời đổi mới chia cảnh lại
    assert not (repo / TAP / "owner-review.md").exists() and (repo / TAP / "auto/owner-review-1.md").exists()


def test_owner_review_sai_ten_muc():
    sys.path.insert(0, str(GOC / AUTO))
    import stage1
    with pytest.raises(SystemExit): stage1.owner_sections("## hình\nx\n")
    with pytest.raises(SystemExit): stage1.owner_sections("viết ngoài mục\n## loi\nx\n")
    assert stage1.owner_sections("# Ý của tôi\n## loi\n\n## hinh\nx\n") == {"hinh": "x"}


def test_het_hang_thi_tim_tap_moi_roi_lam_luon(repo):
    f = repo / PLAN; f.write_text(f.read_text().replace("| ⬜", "| ✅")); subprocess.run(["git", "-c", "user.name=t", "-c", "user.email=t@t", "commit", "-qam", "hết hàng"], cwd=repo)
    ma, ra = chay(repo, "--stop-after", "research")
    assert ma == 0 and "## Tìm tập mới" in ra and "## TP-09" in ra, ra
    assert "| TP-09 |" in (repo / PLAN).read_text()
    git(repo, "checkout", "-q", "main"); assert "| TP-09 |" not in (repo / PLAN).read_text()


def test_con_du_hang_thi_khong_tim(repo):
    ma, ra = chay(repo, "--stop-after", "research")
    assert ma == 0 and "Tìm tập mới" not in ra and "## TP-01" in ra


def test_chi_tim_tap(repo):
    ma, ra = chay(repo, "--only-find")
    assert ma == 0 and "Tìm tập: TP-09, TP-10" in ra and "research: xong" not in ra


def test_thu_muc_ban_thi_khong_chay(repo):
    (repo / "CLAUDE.md").write_text("đang sửa dở")
    ma, ra = chay(repo, "--tap", "TP-01"); assert ma != 0 and "chưa commit" in ra
    assert (repo / "CLAUDE.md").read_text() == "đang sửa dở"


def test_redo_buoc_chua_co_ket_qua_van_chay_ten_sai_thi_bao(repo):
    ma, ra = chay(repo, "--tap", "TP-01", "--redo", "scenes-08,pack", "--stop-after", "research"); assert ma == 0, ra
    ma, ra = chay(repo, "--tap", "TP-01", "--redo", "scene-08"); assert ma != 0 and "không có bước scene-08" in ra


def test_thu_muc_an_cua_claude_code_khong_lam_rot_goi_dang(repo):
    """Claude Code để lại .claude/.cc-writes rỗng cạnh file nó ghi. Thư mục thường mà lạ thì vẫn phải báo."""
    goi = repo / "working-space/publish/media/TP-01"
    assert chay(repo, "--tap", "TP-01")[0] == 0
    kiem = lambda: subprocess.run([sys.executable, "-B", ".agents/skills/channel-publish-pack/scripts/check_pack.py", "TP-01", "--truoc-dung"], cwd=repo, capture_output=True, text=True)
    for d in (goi, goi / "short"): (d / ".claude/.cc-writes").mkdir(parents=True)
    r = kiem(); assert r.returncode == 0, r.stdout + r.stderr
    (goi / "tiktok").mkdir()
    r = kiem(); assert r.returncode == 1 and "thư mục lạ ['tiktok']" in r.stdout


# --- chờ hạn mức 5 giờ
GIO = 1_798_572_000


def su_kien(loai="five_hour", tuan="allowed"):
    return "\n".join(json.dumps(x) for x in (
        {"type": "rate_limit_event", "rate_limit_info": {"status": "rejected", "resetsAt": GIO, "rateLimitType": loai,
                                                         "unifiedWindows": {"five_hour": {"status": "rejected"}, "seven_day": {"status": tuan}}}},
        {"type": "result", "is_error": True, "result": "You've hit your 5-hour limit · resets 7:20pm (UTC)"}))


@pytest.mark.parametrize("ra, gio", [(su_kien(), GIO), (su_kien("seven_day", "rejected"), 0), (su_kien(tuan="rejected"), 0)])
def test_doc_gio_mo_lai(ra, gio):
    sys.path.insert(0, str(GOC / AUTO))
    import run_step
    with pytest.raises(run_step.StepFailed) as loi: run_step.outcome(ra, "", 1)
    assert loi.value.kind == "quota" and loi.value.resets_at == gio


@pytest.fixture
def may(monkeypatch, tmp_path):
    """Runner với đồng hồ giả: ngủ là đồng hồ nhảy tới. `ket` là kết quả lần lượt của từng phiên."""
    sys.path.insert(0, str(GOC / AUTO))
    import stage1
    from types import SimpleNamespace as NS
    t = NS(gio=1000.0, ngu=[], goi=[], stage1=stage1)
    def ngu(giay): t.ngu.append(giay); t.gio += giay
    monkeypatch.setattr(stage1, "time", NS(time=lambda: t.gio, sleep=ngu))
    monkeypatch.setattr(stage1, "START", 1000.0)
    monkeypatch.setenv("AUTO_MINUTES", "320")
    monkeypatch.setenv("RUNNER_TEMP", str(tmp_path))
    monkeypatch.delenv("GITHUB_STEP_SUMMARY", raising=False)
    monkeypatch.setitem(stage1.checks.CHECKS, "scenes", lambda *a: {})
    def lam(*ket):
        ket = list(ket)
        def goi(root, step, ident, claude, nhat_ky, part, note):
            t.goi.append((nhat_ky.name, note)); k = ket.pop(0)
            if isinstance(k, Exception): raise k
            return {"turns": 1, "secs": 1, "denied": []}
        r = stage1.Runner(GOC, NS(save=lambda *a: []), goi, "auto/x", "TP-01", None, [], False)
        return r
    t.lam = lam
    return t


def test_het_han_muc_5_gio_thi_cho_roi_lam_tiep(may):
    het = lambda gio: may.stage1.StepFailed("quota", "hết", gio)
    r = may.lam(het(6000), may.stage1.StepFailed("transient", "mạng"), het(9000), None)
    r.do("scenes-02", "scenes", "02", "ghi chú")
    assert len(may.ngu) == 2 and may.ngu[0] == 6000 + 120 - 1000 and "scenes-02" in r.state["done"]   # chờ không tính là lần lỗi
    assert [n for n, _ in may.goi] == [f"scenes-02-{i}.jsonl" for i in (1, 2, 3, 4)]                  # nhật ký không đè nhau
    assert may.goi[0][1] == "ghi chú" and may.goi[3][1].startswith("ghi chú") and may.goi[3][1].count("bị ngắt giữa chừng") == 1


@pytest.mark.parametrize("gio, phut", [(0, "320"), (500, "320"), (1000 + 310 * 60, "320"), (6000, "")])
def test_khong_cho_duoc_thi_dung_nhu_cu(may, monkeypatch, gio, phut):
    """Không biết giờ, giờ đã qua, không kịp giờ của job, chạy trên máy."""
    monkeypatch.setenv("AUTO_MINUTES", phut)
    r = may.lam(may.stage1.StepFailed("quota", "hết", gio))
    with pytest.raises(may.stage1.Stop, match=r"dừng \(quota\)"): r.do("scenes-02", "scenes", "02")
    assert not may.ngu and r.state["failed"] == {}


def test_so_phut_khop_voi_workflow():
    import re
    for ten in ("1-noi-dung.yml", "tim-tap.yml"):
        chu = (GOC / ".github/workflows" / ten).read_text()
        phut = re.search(r'AUTO_MINUTES: "(\d+)"', chu)[1]
        assert re.search(rf"^        timeout-minutes: {phut}\b", chu, re.M), ten
