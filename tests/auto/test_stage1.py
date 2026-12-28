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
