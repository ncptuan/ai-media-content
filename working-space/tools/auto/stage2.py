#!/usr/bin/env python3
"""Giai đoạn 2: từ lời đã duyệt tới Pull Request có video. Không gọi Claude.

    stage2.py prep [--tap TP-01 | --since COMMIT] [--again]      tập nào được dựng
    stage2.py make TP-01 [--doc-lai "2:5,7 3:11"] [--thu]        thu giọng, dựng, ghép, làm bản TikTok, điền mốc chương, kiểm
    stage2.py finish TP-01 [--no-remote] [--thu]                 cất video lên R2, commit chữ, mở Pull Request
    stage2.py get TP-01                                          trên máy bạn: tải video về đúng chỗ

--doc-lai: phần:dòng,dòng cần đọc lại. --thu: tập mẫu hai phần, không đòi R2.
Phần nào không đổi thì `make` bỏ qua, nên chạy lại sau khi hỏng là đi tiếp. mp3 và mp4 không vào git.
"""
from __future__ import annotations

import argparse
import hashlib
import json
import os
import re
import shutil
import subprocess
import sys
import tempfile
import time
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[2]
sys.path[:0] = [str(HERE), str(HERE.parent / "voice")]
import checks  # noqa: E402
from render_voice import VIENEU_TEMPO, episode_pronounce_path, load_pronounce, parse_takes  # noqa: E402
from repo import Repo, mark, row, say  # noqa: E402

WS = ROOT / "working-space"
R2 = HERE.parent / "ci/r2.sh"
VOICE = HERE.parent / "voice/render_voice.py"
DUNG = HERE.parent / "render/toon/dung.py"


class Broken(Exception):
    """Một bước dựng hỏng: phần đã làm vẫn giữ, chủ kênh cần biết lý do."""


def out_dir(ident: str) -> Path:
    return WS / "publish/media" / ident


def note_file(ident: str) -> Path:
    return checks.tap(ROOT, ident) / "auto/stage2.json"


def load_note(ident: str) -> dict:
    f = note_file(ident)
    return json.loads(f.read_text(encoding="utf-8")) if f.is_file() else {"id": ident, "voice": {}, "times": {}}


def save_note(ident: str, note: dict) -> None:
    f = note_file(ident)
    f.parent.mkdir(parents=True, exist_ok=True)
    f.write_text(json.dumps(note, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")


def run(*args) -> str:
    """Chạy một công cụ, in ra từng dòng, trả lại toàn bộ. Hỏng thì ném Broken kèm các dòng cuối."""
    lines = []
    with subprocess.Popen([str(a) for a in args], cwd=ROOT, text=True, stdout=subprocess.PIPE, stderr=subprocess.STDOUT) as p:
        for line in p.stdout:
            lines.append(line)
            print(line, end="", flush=True)
    if p.returncode:
        name = next((Path(str(a)).name for a in args if str(a).endswith((".py", ".sh"))), str(args[0]))
        raise Broken(f"{name} hỏng:\n{''.join(lines)[-1500:]}")
    return "".join(lines)


# ---------------------------------------------------------------- prep
def why_not(ident: str, again: bool = False, thu: bool = False) -> str:
    """Vì sao tập này chưa được dựng, hoặc chuỗi rỗng."""
    if not re.fullmatch(r"TP-\d+", ident):
        return f"mã không đúng dạng: {ident!r}"
    if not (found := row(ROOT, ident)):
        return "không có trong bảng planning"
    f = checks.tap(ROOT, ident) / "auto/stage1.json"
    if not f.is_file():
        return "chưa qua giai đoạn 1"
    state = json.loads(f.read_text(encoding="utf-8"))
    if state.get("dry_run") and not thu:
        return "nội dung này là dữ liệu chạy thử"
    if "pack" not in state["done"]:
        return "giai đoạn 1 chưa xong: chạy tiếp giai đoạn 1 với mã này rồi merge"
    if state["gate"]["kich_ban"] != checks.script_id(ROOT, ident):
        return "lời đã đổi sau khi chia cảnh: chạy lại giai đoạn 1 với mã này để hình khớp lời mới"
    if found["status_before"].startswith("✅") and not again:
        return "video đã được duyệt. Muốn làm lại thì chọn ô làm lại"
    try:   # hình kiểm sau, khi đã có giọng thật
        d = (out_dir(ident) / "long/description.txt").read_text(encoding="utf-8")
        if "[MỐC CHƯƠNG]" in d:
            checks.pack(ROOT, ident)
    except (checks.NotMet, OSError) as exc:
        return f"kiểm lại chưa đạt: {exc}"
    return ""


def prep(a) -> int:
    if a.tap:
        wanted = [a.tap.strip().upper()]
    else:
        names = Repo(ROOT, False).git("diff", "--name-only", a.since, "HEAD").splitlines() if a.since else []
        wanted = [m[1] for n in names if (m := re.fullmatch(r"working-space/episodes/scenario/(TP-\d+)/auto/stage1\.json", n)) and (ROOT / n).is_file()]
    if not wanted:
        say("Không có tập nào vừa được duyệt.")
        return 0
    ready = ""
    for ident in wanted:
        if why := why_not(ident, a.again):
            say(f"- **{ident} chưa dựng được:** {why}")
        elif ready:
            say(f"- **{ident}:** mỗi lượt dựng một tập, chạy tay sau khi {ready} xong")
        else:
            ready = ident
            say(f"- {ident}: đủ điều kiện dựng")
    if ready and os.environ.get("GITHUB_OUTPUT"):
        with open(os.environ["GITHUB_OUTPUT"], "a") as f:
            f.write(f"id={ready}\n")
    return 0 if ready else 1


# ---------------------------------------------------------------- make
def rereads(text: str) -> dict[str, list[str]]:
    """"2:5,7 3:11" -> {"02": ["5", "7"], "03": ["11"]}"""
    found = {}
    for bit in text.split():
        if not (m := re.fullmatch(r"(\d{1,2}):(\d+(?:,\d+)*)", bit)):
            raise SystemExit(f"đọc lại: không hiểu {bit!r}. Dạng đúng: 2:5,7 3:11 (phần:dòng)")
        found[m[1].zfill(2)] = m[2].split(",")
    return found


def read_as_now(s: Path) -> bool:
    """Giọng đã thu có đúng cách đọc bây giờ không. Bảng phiên âm đổi thì chỉ phần có tên đó phải thu lại."""
    script, was = s / "script.vi.txt", s / "voice-parts/part_01.txt"
    rows = parse_takes(script.read_text(encoding="utf-8"), load_pronounce(VOICE.with_name("pronounce.json"), episode_pronounce_path(script)))
    return was.is_file() and was.read_text(encoding="utf-8").splitlines()[1:] == [text for text, _ in rows]


def voice(ident: str, note: dict, again: dict[str, list[str]]) -> None:
    secs = checks.sections(ROOT, ident)
    if lost := set(again) - {s.name[-2:] for s in secs}:
        raise SystemExit(f"đọc lại: không có phần {', '.join(sorted(lost))}")
    for s in secs:
        n = s.name[-2:]
        # đổi lời, tốc độ hoặc công cụ giọng thì thu lại; cách đọc tên thì read_as_now so từng phần; còn lại giữ
        mark_ = hashlib.sha1(b"".join(f.read_bytes() for f in (s / "script.vi.txt", VOICE.with_name("vieneu_tts.py"))) + str(VIENEU_TEMPO).encode()).hexdigest()[:12]
        have = all((s / f).is_file() for f in ("voice.mp3", "words.json", "voice-parts/timing.json"))
        if have and note["voice"].get(n, {}).get("mark") == mark_ and n not in again and read_as_now(s):
            print(f"phần {n}: giữ giọng cũ")
            continue
        out = run(sys.executable, VOICE, s / "script.vi.txt", "--engine", "vieneu", "--out", s / "voice.mp3", *(["--reroll", *again[n]] if n in again else []))
        m = re.search(r"nghe lệch ở dòng: (.*?)\. Nghe lại bằng tai", out)
        note["voice"][n] = {"mark": mark_, "doubt": m[1] if m else ""}
        save_note(ident, note | {"broken": "dựng bị dừng khi đang thu giọng"})


def look(ident: str) -> None:
    """Kiểm hình theo giọng thật cho mọi phần trước khi dựng, để biết hết chỗ hỏng một lần."""
    wrong = []
    for s in checks.sections(ROOT, ident):
        try:
            checks.scenes(ROOT, ident, s.name[-2:], nhip=False)
        except checks.NotMet as exc:
            wrong.append(f"{s.name}: {exc}")
    if wrong:
        raise Broken("hình lệch khi khớp với giọng thật:\n" + "\n".join(wrong))


def sheet(video: Path, to: Path, width: int = 480) -> None:
    """Bảng 12 khung trải đều video, để xem nhanh trong Pull Request."""
    to.parent.mkdir(parents=True, exist_ok=True)
    t = float(run("ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", video))
    run("ffmpeg", "-y", "-v", "error", "-i", video, "-vf", f"fps=12/{t:.3f},scale={width}:-2,tile=4x3", "-frames:v", "1", "-q:v", "4", to)


def make(a) -> int:
    # đánh dấu dở dang trước tiên: bị huỷ hay hỏng bất ngờ thì finish vẫn biết là chưa đủ video
    save_note(a.id, load_note(a.id) | {"broken": "dựng bị dừng giữa chừng, xem log của lượt chạy"})
    if why := why_not(a.id, again=True, thu=a.thu):
        raise SystemExit(f"{a.id} chưa dựng được: {why}")
    ident, note, tap = a.id, load_note(a.id), checks.tap(ROOT, a.id)
    note.pop("broken", None)

    def tiktok():
        out = run(sys.executable, checks.skill(ROOT, "channel-publish-tiktok", "build_tiktok.py"), ident)
        note["short"] = re.findall(r"^phan_\d+: .*$", out, re.M)

    def join():
        out = run(sys.executable, checks.skill(ROOT, "channel-publish-long-video", "build_long.py"), ident)
        note["long"] = next((x for x in out.splitlines() if "LUFS" in x), "")
        run(sys.executable, checks.skill(ROOT, "channel-publish-pack", "dien_moc.py"), ident)

    def last():
        out = run(sys.executable, checks.skill(ROOT, "channel-publish-pack", "check_pack.py"), ident)
        note["wait"] = re.findall(r"^CHỜ BẠN\s+(.*)$", out, re.M)
        for v in videos(ident):
            sheet(v, tap / f"auto/xem-nhanh/{v.parent.name}.jpg", 270 if v.parent.parent.name == "short" else 480)

    steps = [("giọng", lambda: voice(ident, note, rereads(a.doc_lai))), ("kiểm hình", lambda: look(ident)),
             ("dựng", lambda: run(sys.executable, checks.skill(ROOT, "channel-video-render", "render_tap.py"), tap)),
             ("video dài", join), ("TikTok", tiktok), ("kiểm gói đăng", last)]
    code = 0
    for name, step in steps:
        print(f"== {name}", flush=True)
        started = time.time()
        try:
            step()
        except Broken as exc:
            note["broken"] = f"{name}: {exc}"
            say(f"- **{name}: hỏng.** {str(exc)[-600:]}")
            code = 1
        note["times"][name] = round(time.time() - started)
        save_note(ident, note if code or name == steps[-1][0] else note | {"broken": f"dựng bị dừng sau bước {name}"})
        if code:
            return code
        say(f"- {name}: xong, {note['times'][name]} giây")
    note.pop("broken", None)
    save_note(ident, note)
    return 0


# ---------------------------------------------------------------- finish
def videos(ident: str) -> list[Path]:
    return [p for p in [out_dir(ident) / "long/video.mp4", *sorted(out_dir(ident).glob("short/phan_*/video.mp4"))] if p.is_file()]


def r2_name(ident: str, video: Path) -> str:
    return f"{ident}/{video.relative_to(out_dir(ident))}"


def report(ident: str, title: str, note: dict, links: dict[str, str], branch: str, thu: bool) -> tuple[str, str]:
    broken, doubt = note.get("broken"), {n: v["doubt"] for n, v in note["voice"].items() if v["doubt"]}
    rel, repo = f"working-space/episodes/scenario/{ident}", os.environ.get("GITHUB_REPOSITORY", "")
    head = ("[CHẠY THỬ] " if thu else "") + ("[DỞ DANG] " if broken else "[NGHE KỸ] " if doubt else "")
    out = [f"**{ident} — {title}**", ""]
    if broken:
        out += ["**Chưa có video đủ.** Đừng merge.", "", "```", broken[-1500:], "```", "",
                f"Hình hỏng thì tạo `{rel}/owner-review.md` với mục `## hinh` trên nhánh mới từ main, ghi lại lỗi trên, chạy lại giai đoạn 1 với mã {ident}: máy sửa hình theo giọng đã thu."]
    if note.get("long") and not broken:
        out.append(f"- Video dài: {note['long']}")
    out += [f"- {x}" for x in note.get("short", []) if not broken]
    if links:
        out += ["", "**Xem video** (link sống 7 ngày):", *[f"- [{n}]({u})" for n, u in links.items()], "",
                f"Tải về máy: `python3 working-space/tools/auto/stage2.py get {ident}`"]
    if doubt:
        out += ["", "**Máy nghe thấy lạ, bạn nghe kỹ giúp:**", *[f"- phần {int(n)}, dòng {d}" for n, d in doubt.items()]]
    if note.get("wait") and not broken:
        out += ["", "**Chỉ bạn điền được:**", *[f"- {w}" for w in note["wait"]]]
    if repo and not broken:
        out += ["", "**Xem nhanh:**", *[f"![{f.stem}](https://github.com/{repo}/raw/{branch}/{rel}/auto/xem-nhanh/{f.name})"
                                       for f in sorted((checks.tap(ROOT, ident) / "auto/xem-nhanh").glob("*.jpg"))]]
    out += ["", f"**Merge = duyệt video.** Máy không tự đăng: tiêu đề, mô tả, ảnh bìa nằm trong `working-space/publish/media/{ident}/`. "
            "Dòng nào đọc chưa ưng thì chạy lại workflow này, ghi `phần:dòng` vào ô đọc lại.", "", "Thời gian máy: " + ", ".join(f"{k} {v} giây" for k, v in note["times"].items())]
    return f"{head}{ident}: video ({title})", "\n".join(out)


def upload(ident: str) -> dict[str, str]:
    """Cất video thành phẩm lên R2, trả link xem tạm."""
    links = {}
    for v in videos(ident):
        subprocess.run(["sh", str(R2), "put", str(v), r2_name(ident, v)], cwd=ROOT, check=True, stdout=subprocess.DEVNULL)
        got = subprocess.run(["sh", str(R2), "link", r2_name(ident, v)], cwd=ROOT, capture_output=True, text=True)
        if got.returncode == 0 and got.stdout.strip().startswith("https://"):
            links[v.parent.name] = got.stdout.strip()
    return links


def finish(a) -> int:
    ident, note = a.id, load_note(a.id)
    repo, branch = Repo(ROOT, not a.no_remote), f"{'dryrun' if a.thu else 'auto'}/{a.id}-video"
    title, links, code = row(ROOT, ident)["title"], {}, 0
    paths = [f"working-space/episodes/scenario/{ident}", f"working-space/publish/media/{ident}", "working-space/channel_planning"]

    def commit(message: str) -> None:
        repo.git("add", "-A", "--", *[p for p in paths if (ROOT / p).exists()])
        if repo.git("diff", "--cached", "--name-only"):
            repo.as_bot("commit", "-q", "-m", message)

    def push() -> None:
        if repo.remote:
            repo.git("push", "-q", "origin", f"HEAD:refs/heads/{branch}")

    # Chữ lên nhánh trước, video lên R2 sau: R2 hỏng thì code vẫn còn.
    repo.git("checkout", "-q", "-B", branch)
    commit(f"{ident}: giọng và video")
    if tip := repo.remote and repo.tip(branch):   # nối tiếp lần dựng trước mà giữ nguyên nội dung mới, để không phải đẩy đè
        repo.as_bot("merge", "-q", "-s", "ours", "--no-edit", tip)
    push()
    if not note.get("broken") and repo.remote and not a.thu:   # chỉ cất video khi dựng xong trọn vẹn
        try:
            links = upload(ident)
        except subprocess.CalledProcessError:
            note["broken"], code = "cất video lên R2 hỏng, xem log của lượt chạy", 1
            save_note(ident, note)
    if not note.get("broken"):
        mark(ROOT, ident, "✅ xong")   # có hiệu lực khi merge, tức là khi chủ kênh duyệt
    commit(f"{ident}: kết quả giai đoạn 2")
    push()
    repo.pull_request(branch, *report(ident, title, note, links, branch, a.thu))
    return code


# ---------------------------------------------------------------- get
def get(a) -> int:
    names = subprocess.run(["sh", str(R2), "files", a.id], cwd=ROOT, capture_output=True, text=True)
    files = [n for n in names.stdout.splitlines() if re.fullmatch(r"(long|short/phan_\d+)/video\.mp4", n)]
    if names.returncode or not files:
        raise SystemExit(f"{a.id}: không thấy video trên R2, hoặc máy này chưa có khoá R2. {names.stderr.strip()[-200:]}")
    with tempfile.TemporaryDirectory() as t:
        for n in files:   # tải đủ rồi mới chép, để không có bộ nửa cũ nửa mới
            run("sh", R2, "get", f"{a.id}/{n}", Path(t) / n)
        for n in files:
            to = out_dir(a.id) / n
            to.parent.mkdir(parents=True, exist_ok=True)
            shutil.move(str(Path(t) / n), to)
            print(to)
    return 0


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sub = ap.add_subparsers(dest="command", required=True)
    p = sub.add_parser("prep"); p.add_argument("--tap", default=""); p.add_argument("--since", default=""); p.add_argument("--again", action="store_true")
    p = sub.add_parser("make"); p.add_argument("id"); p.add_argument("--doc-lai", default=""); p.add_argument("--thu", action="store_true")
    p = sub.add_parser("finish"); p.add_argument("id"); p.add_argument("--no-remote", action="store_true"); p.add_argument("--thu", action="store_true")
    p = sub.add_parser("get"); p.add_argument("id")
    a = ap.parse_args()
    return {"prep": prep, "make": make, "finish": finish, "get": get}[a.command](a)


if __name__ == "__main__":
    sys.exit(main())
