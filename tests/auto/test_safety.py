import gzip, json, subprocess, sys
from pathlib import Path
from types import SimpleNamespace

import pytest

GOC = Path(__file__).resolve().parents[2]
sys.path[:0] = [str(GOC / "working-space/tools/auto"), str(GOC / "working-space/tools/ci")]
import repo, rescue, save_logs, stage2


def git(root, *a):
    return subprocess.run(["git", "-c", "user.name=t", "-c", "user.email=t@t", *a], cwd=root, check=True, capture_output=True, text=True).stdout.strip()


def clone(tmp_path):
    origin, root = tmp_path / "origin.git", tmp_path / "may"
    git(tmp_path, "init", "-q", "--bare", "-b", "main", str(origin))
    git(tmp_path, "clone", "-q", str(origin), str(root))
    d = root / "working-space/episodes/scenario/TP-01"; d.mkdir(parents=True)
    (d / "cham.md").write_text("cũ")
    git(root, "checkout", "-q", "-b", "main"); git(root, "add", "-A"); git(root, "commit", "-qm", "a"); git(root, "push", "-q", "origin", "main")
    return origin, root, d


def test_nhanh_chua_merge_thi_phai_cho(tmp_path, monkeypatch):
    origin, root, d = clone(tmp_path)
    r = repo.Repo(root, True)
    merged = []
    monkeypatch.setattr(r, "gh", lambda *a: SimpleNamespace(returncode=0, stdout="\n".join(merged)))
    assert r.waiting() == []
    git(root, "checkout", "-q", "-b", "auto/TP-01-noi-dung"); (d / "loi.txt").write_text("x"); git(root, "add", "-A"); git(root, "commit", "-qm", "b")
    git(root, "push", "-q", "origin", "HEAD"); git(root, "checkout", "-q", "main")
    assert r.waiting() == ["auto/TP-01-noi-dung"]   # chưa có PR nào vẫn phải chờ
    merged.append(git(root, "rev-parse", "auto/TP-01-noi-dung"))
    assert r.waiting() == []   # PR đã merge kiểu squash
    merged.clear(); git(root, "merge", "-q", "--no-ff", "--no-edit", "auto/TP-01-noi-dung")
    assert r.waiting() == []


def test_cuu_phan_dang_do_ma_khong_ghi_nhan_file_bi_xoa(tmp_path, monkeypatch):
    origin, root, d = clone(tmp_path)
    assert rescue.rescue(root) == ""   # còn ở main thì không đẩy gì
    git(root, "checkout", "-q", "-b", "auto/TP-01-noi-dung")
    (d / "do.txt").write_text("dở"); (d / "cham.md").unlink()
    assert rescue.rescue(root) == "auto/TP-01-noi-dung"
    files = git(tmp_path, f"--git-dir={origin}", "ls-tree", "-r", "--name-only", "auto/TP-01-noi-dung")
    assert "do.txt" in files and "cham.md" in files


def test_nhat_ky_bo_anh_giu_chu(tmp_path):
    (tmp_path / "vao").mkdir()
    (tmp_path / "vao/a.jsonl").write_text(json.dumps({"data": "A" * 5000, "loi": "hỏng ở bước này"}, ensure_ascii=False) + "\n")
    assert save_logs.pack(tmp_path / "vao", tmp_path / "ra") == 1
    got = json.loads(gzip.open(tmp_path / "ra/a.jsonl.gz", "rt", encoding="utf-8").read())
    assert got == {"data": "[đã bỏ 5000 ký tự base64]", "loi": "hỏng ở bước này"}


@pytest.mark.parametrize("broken", [None, "dựng: hỏng"])
def test_giai_doan_2_day_code_truoc_video_sau(tmp_path, monkeypatch, broken):
    origin, root, d = clone(tmp_path)
    (d / "words.json").write_text("{}")
    calls = []
    def upload(ident):
        calls.append(git(tmp_path, f"--git-dir={origin}", "ls-tree", "-r", "--name-only", "auto/TP-01-video"))
        raise subprocess.CalledProcessError(1, "r2")
    monkeypatch.setattr(stage2, "ROOT", root)
    monkeypatch.setattr(stage2, "upload", upload)
    monkeypatch.setattr(stage2, "row", lambda *a: {"title": "Xuân"})
    monkeypatch.setattr(stage2, "mark", lambda *a: calls.append("✅"))
    monkeypatch.setattr(stage2, "load_note", lambda i: {"voice": {}, "times": {}} | ({"broken": broken} if broken else {}))
    monkeypatch.setattr(stage2, "save_note", lambda *a: None)
    monkeypatch.setattr(stage2, "report", lambda *a: ("t", "b"))
    monkeypatch.setattr(repo.Repo, "pull_request", lambda *a: None)
    code = stage2.finish(SimpleNamespace(id="TP-01", no_remote=False, thu=False))
    if broken:   # dựng hỏng thì không cất video nào
        assert calls == [] and code == 0
    else:        # lúc cất video thì code đã nằm trên nhánh; R2 hỏng thì không đánh dấu xong
        assert len(calls) == 1 and "words.json" in calls[0] and code == 1
    assert "words.json" in git(tmp_path, f"--git-dir={origin}", "ls-tree", "-r", "--name-only", "auto/TP-01-video")
