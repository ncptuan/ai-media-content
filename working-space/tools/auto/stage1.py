#!/usr/bin/env python3
"""Giai đoạn 1: từ một dòng planning tới Pull Request có đủ lời kể, chia cảnh, tiêu đề và ảnh bìa. Giai đoạn duy nhất dùng Claude.

    stage1.py [--tap TP-01 | --tap "tên truyện"] [--only-find] [--dry-run] [--no-remote]
              [--stop-after BƯỚC] [--redo BƯỚC,BƯỚC] [--di-tiep]

Không ghi --tap: hàng chờ còn dưới 3 tập thì tìm tập mới trước, rồi làm tập ⬜ đầu tiên.
Tiến độ nằm ở <tập>/auto/stage1.json trên nhánh auto/{ID}-noi-dung, được đẩy lên sau từng bước, nên dừng giữa chừng thì chạy lại
với đúng ID đó là đi tiếp. Merge Pull Request = duyệt lời.
<tập>/owner-review.md với các mục `## loi`, `## hinh`, `## goi-dang` là điều chủ kênh muốn sửa; lần chạy sau làm theo rồi cất vào auto/.
"""
from __future__ import annotations

import argparse
import hashlib
import json
import os
import re
import shutil
import sys
import tempfile
import time
from datetime import datetime, timedelta, timezone
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
import checks  # noqa: E402
import run_step  # noqa: E402
import select_episode  # noqa: E402
from repo import Repo, mark, row, say  # noqa: E402
from run_step import StepFailed  # noqa: E402

ROUNDS = 3   # R11.4: tối đa 3 vòng sửa cho cả tập, chừa vòng cuối cho lỗi mà người nghe mới tìm ra
ORDER = ["find", "research", "research-review", "outline", "outline-review", "write", "gate", "visual-base", "scenes", "scenes-review", "pack", "pack-review"]
OWNER = ("loi", "hinh", "goi-dang")
FIND_BRANCH = "auto/tim-tap"
PLANNING = "working-space/channel_planning"
SHARED = ["working-space/tools/voice/pronounce.json", "working-space/tools/voice/tu_tranh.json"]
START = time.time()
AFTER_RESET = 120        # chờ thêm sau giờ mở lại, phòng đồng hồ lệch (giây)
ROOM = 20 * 60           # mở lại rồi mà còn ít hơn chừng này thì không đáng chờ: chưa xong nổi một bước
CUT_OFF = "Phiên trước của đúng bước này bị ngắt giữa chừng vì hết hạn mức. File của bước này có thể đang dở: đọc lại, làm nốt cho đủ, đừng coi là đã xong."
FRESH = "Bạn là NGƯỜI NGHE MỚI: chưa ai chấm kịch bản này trước bạn. Chấm từ đầu cả tập."


class Stop(Exception):
    """Việc đã lưu, lần chạy dừng ở đây."""


def clock(at: float) -> str:
    return datetime.fromtimestamp(at, timezone(timedelta(hours=7))).strftime("%H:%M %d/%m")


def wait_for_quota(key: str, resets_at: float) -> str:
    """Ngủ tới khi hạn mức 5 giờ mở lại. Trả chuỗi rỗng khi đã chờ xong, hoặc lý do không chờ.

    AUTO_MINUTES là số phút workflow cho lần chạy này. Không có biến đó (chạy trên máy) thì không chờ."""
    now, minutes = time.time(), float(os.environ.get("AUTO_MINUTES") or 0)
    if resets_at <= now:
        return "không có giờ mở lại của hạn mức 5 giờ"
    wake = resets_at + AFTER_RESET
    if wake + ROOM > START + minutes * 60:
        return f"hạn mức 5 giờ mở lại lúc {clock(resets_at)} giờ Việt Nam, không đủ giờ để chờ trong lần chạy này. Chạy lại sau giờ đó"
    say(f"- {key}: hết hạn mức 5 giờ, chờ tới {clock(wake)} giờ Việt Nam rồi làm tiếp ({round((wake - now) / 60)} phút)")
    time.sleep(wake - now)
    return ""


def owner_sections(text: str) -> dict[str, str]:
    """{mục: chủ kênh viết gì}. Sai tên mục thì báo lỗi, để không bỏ sót ý nào."""
    text, found, name = re.sub(r"<!--.*?-->", "", text, flags=re.S), {}, None
    for line in text.splitlines():
        if head := re.match(r"^##\s+(\S+)\s*$", line):
            name = head[1].lower()
        elif name:
            found[name] = found.get(name, "") + line + "\n"
        elif line.strip() and not line.startswith("# "):
            raise SystemExit("owner-review.md: có chữ nằm ngoài các mục ## loi, ## hinh, ## goi-dang")
    found = {k: v.strip() for k, v in found.items() if v.strip()}
    if wrong := sorted(set(found) - set(OWNER)):
        raise SystemExit(f"owner-review.md: mục không hợp lệ {wrong}, chỉ dùng {list(OWNER)}")
    return found


class Runner:
    """Chạy từng bước, kiểm, ghi tiến độ và lưu. Dùng cho cả tìm tập lẫn làm tập."""

    def __init__(self, root: Path, repo: Repo, run, branch: str, ident: str, state_file: Path | None, paths: list[str], dry: bool):
        self.root, self.repo, self.call, self.branch, self.id, self.dry = root, repo, run, branch, ident, dry
        self.state_file, self.paths = state_file, paths
        self.claude = select_episode.config(root)["claude"]
        self.private = Path(os.environ.get("RUNNER_TEMP") or tempfile.gettempdir()) / f"dart-{ident or 'tim-tap'}"
        self.state: dict = {"id": ident, "dry_run": dry, "done": {}, "failed": {}, "gate": None}

    def save(self, message: str) -> None:
        if self.state_file:
            self.state_file.parent.mkdir(parents=True, exist_ok=True)
            self.state_file.write_text(json.dumps(self.state, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
        if stray := self.repo.save(self.branch, self.paths, f"{self.id or 'tìm tập'}: {message}"):
            say(f"  - trả lại file ngoài phạm vi: {', '.join(stray[:6])}")

    def do(self, key: str, step: str, part: str = "", note: str = "") -> dict:
        """Chạy một bước một lần. Bước đã xong thì trả kết quả cũ."""
        done, failed = self.state["done"], self.state["failed"]
        if key in done:
            return done[key]
        if failed.get(key, 0) >= 2:
            raise Stop(f"bước {key} đã lỗi 2 lần chạy. Xem lý do rồi chạy lại với redo={key}")
        extra, attempt, session = note, 1, 0
        while True:
            session += 1   # chờ hạn mức xong là một phiên mới nhưng không tính là một lần lỗi
            try:
                ran = self.call(self.root, step, self.id, self.claude, self.private / f"{key}-{session}.jsonl", part, extra)
                found = checks.CHECKS[step](self.root, self.id, part, self.dry) or {}
                break
            except checks.NotMet as exc:
                kind, why = "check", str(exc)
                extra = f"{note}\n\nBước này vừa chạy xong nhưng chưa qua phép kiểm dưới đây. Đọc những gì đã có và chỉ sửa đúng chỗ đó:\n{why}"
            except StepFailed as exc:
                kind, why = exc.kind, str(exc)
                if kind == "quota":
                    if not (no_wait := wait_for_quota(key, exc.resets_at)):
                        extra = extra if CUT_OFF in extra else f"{extra}\n\n{CUT_OFF}".strip()
                        continue
                    why = f"{why}; {no_wait}"
            if attempt == 2 or kind in ("quota", "auth", "other"):
                if kind not in ("quota", "auth"):   # hết hạn mức hay hết đăng nhập không phải lỗi của bước
                    failed[key] = failed.get(key, 0) + 1
                self.save(f"dừng ở {key}")
                raise Stop(f"bước {key} dừng ({kind}): {why}")
            say(f"  - {key}: chưa đạt ({kind}), làm lại một lần. Lý do: {' '.join(why.split())[:300]}")
            attempt = 2
        failed.pop(key, None)
        done[key] = found | {k: ran[k] for k in ("turns", "secs") if k in ran}
        shown = f" · {found['gay']} gãy, {found['cung']} cứng" if "gay" in found else ""
        say(f"- {key}: xong{shown} · {ran.get('turns', 0)} lượt, {ran.get('secs', 0)} giây" + (f" · bị chặn quyền: {', '.join(ran['denied'])}" if ran.get("denied") else ""))
        self.save(key)
        return done[key]


STEP_KEY = r"(research|research-review|outline|outline-review|write|listen|honesty|apply|fresh|gate|gate-fresh|visual-base|scenes|scenes-review|pack|pack-review)(-\d+)?"


class Episode(Runner):
    def __init__(self, root: Path, repo: Repo, run, found: dict, dry: bool, accept: bool, stop_after: str, redo: list[str]):
        ident = found["id"]
        self.title, self.accept, self.stop_after, self.redo = found["title"], accept, stop_after, redo
        self.rel = f"working-space/episodes/scenario/{ident}"
        self.tap = root / self.rel
        super().__init__(root, repo, run, f"{'dryrun' if dry else 'auto'}/{ident}-noi-dung", ident, self.tap / "auto/stage1.json",
                         [self.rel, f"working-space/publish/media/{ident}", PLANNING, *SHARED], dry)

    def open(self) -> None:
        self.repo.open(self.branch)
        if self.state_file.is_file():
            self.state = json.loads(self.state_file.read_text(encoding="utf-8"))
        for name in self.redo:
            keys = [k for k in [*self.state["done"], *self.state["failed"]] if k == name or re.fullmatch(rf"{re.escape(name)}-\d+", k)]
            if name == "gate":
                keys = [k for k in [*self.state["done"], *self.state["failed"]] if re.match(r"(listen|honesty|apply|fresh|gate)-", k)]
                self.state["gate"] = None
            if not keys and not re.fullmatch(STEP_KEY, name):
                raise SystemExit(f"redo: không có bước {name}. Đã có: {', '.join(self.state['done']) or 'chưa có gì'}")
            # bước đúng tên mà chưa có kết quả thì sẽ tự chạy: bấm Re-run sau khi hỏng giữa chừng vẫn đi tiếp được
            for k in keys:
                self.state["done"].pop(k, None)
                self.state["failed"].pop(k, None)

    def reached(self, name: str) -> None:
        if name == self.stop_after and name != ORDER[-1]:
            raise Stop(f"dừng sau {name} theo yêu cầu")

    # --- lời kể và cổng
    def gate(self, key: str) -> dict:
        """Kết quả cổng được ghi lại theo từng lượt: chạy tiếp thì không chấm lại bằng file của kịch bản cũ."""
        if key not in self.state["done"]:
            self.state["done"][key] = checks.gate(self.root, self.id)
            self.save(key)
        return self.state["done"][key]

    def judge(self, n: int) -> dict:
        self.do(f"listen-{n}", "listen")
        self.do(f"honesty-{n}", "honesty")
        return self.gate(f"gate-{n}")

    def fresh(self, n: int) -> dict:
        """Một người nghe chưa biết gì: file chấm cũ được cất khỏi repo trong lúc họ đọc."""
        key, f = f"fresh-{n}", self.tap / "evaluation/nguoi-nghe.md"
        if key not in self.state["done"]:
            old = f.read_text(encoding="utf-8")
            f.unlink()
            try:
                self.do(key, "listen", note=FRESH)
            except Stop:
                f.write_text(old, encoding="utf-8")
                self.save(f"dừng ở {key}, trả lại file chấm cũ")
                raise
            (self.tap / "auto").mkdir(exist_ok=True)
            (self.tap / f"auto/nguoi-nghe-truoc-{key}.md").write_text(old, encoding="utf-8")
            self.save(f"cất file chấm trước {key}")
        return self.gate(f"gate-fresh-{n}")

    def pass_gate(self) -> None:
        """Chấm, sửa, chấm lại; người nghe mới; còn lỗi thì dùng vòng sửa còn lại. Tổng cộng tối đa ROUNDS vòng sửa."""
        used, now = 0, self.judge(0)
        while not now["dat"] and used < ROUNDS - 1:
            used += 1
            self.do(f"apply-{used}", "apply")
            now = self.judge(used)
        now = self.fresh(0)
        while not now["dat"] and used < ROUNDS:
            used += 1
            self.do(f"apply-{used}", "apply")
            now = self.judge(used)
        self.set_gate(now | {"vong": used})
        self.save("cổng kịch bản")

    def set_gate(self, found: dict) -> None:
        self.state["gate"] = found | {"kich_ban": checks.script_id(self.root, self.id)}

    def edited_by_hand(self) -> None:
        """Chủ kênh sửa thẳng lời trên nhánh. Lời của chủ kênh không phải qua cổng lại, chỉ kiểm máy."""
        if self.state["gate"]["kich_ban"] == checks.script_id(self.root, self.id):
            return
        try:
            checks.script(self.root, self.id, thu=self.dry)
        except checks.NotMet as exc:
            raise Stop(f"lời bạn sửa tay chưa qua phép kiểm máy: {exc}") from exc
        self.set_gate(self.state["gate"] | {"dat": True, "chu_kenh": True})
        self.save("nhận lời chủ kênh sửa tay")

    def need_gate(self) -> None:
        if not self.state["gate"]["dat"] and not self.accept:
            raise Stop("GATE")

    # --- hình
    def real_times(self) -> None:
        """Giai đoạn 2 đã thu giọng thì lấy mốc giờ thật về, để hình được sửa theo giọng chứ không theo ước lượng."""
        if tip := self.repo.tip(self.branch.replace("-noi-dung", "-video")):
            made = self.repo.git("ls-tree", "-r", "--name-only", tip, "--", f"{self.rel}/script").splitlines()
            if times := [p for p in made if p.endswith(("/words.json", "/voice-parts/timing.json"))]:
                self.repo.git("checkout", "-q", tip, "--", *times)

    def digest(self, *files: Path) -> str:
        return hashlib.sha1(b"".join(f.read_bytes() for f in files if f.is_file())).hexdigest()[:10]

    def draw(self) -> None:
        notes, done = self.state.get("notes", {}), self.state["done"]
        self.do("visual-base", "visual-base")
        self.reached("visual-base")
        for s in checks.sections(self.root, self.id):   # lời đổi thì chỉ chia cảnh lại phần đó
            key, words = f"scenes-{s.name[-2:]}", self.digest(s / "script.vi.txt")
            if key in done and done[key].get("loi") != words:
                done.pop(key)
                done.pop("scenes-review", None)
                for old in (s / "words.json", s / "voice-parts/timing.json"):   # mốc giờ của giọng đọc lời cũ
                    old.unlink(missing_ok=True)
                again = "canh.js đã có, viết cho lời cũ. Lời vừa được sửa: chỉnh cảnh cho khớp lời mới, giữ những cảnh còn đúng."
            else:
                again = ""
            self.do(key, "scenes", s.name[-2:], again)
            if done[key].get("loi") != words:
                done[key]["loi"] = words
                self.save(key)
        self.reached("scenes")
        self.do("scenes-review", "scenes-review", note=notes.get("hinh", ""))
        self.reached("scenes-review")

    def pack(self) -> None:
        done = self.state["done"]
        words = self.digest(*[s / "script.vi.txt" for s in checks.sections(self.root, self.id)])
        if "pack" in done and done["pack"].get("loi") != words:
            done.pop("pack")
        if "pack" not in done:   # viết lại thì chấm lại
            done.pop("pack-review", None)
        self.do("pack", "pack", note=self.state.get("notes", {}).get("goi-dang", ""))
        done["pack"]["loi"] = words
        self.reached("pack")
        self.do("pack-review", "pack-review")

    # --- ý chủ kênh
    def owner(self) -> None:
        f = self.tap / "owner-review.md"
        if not f.is_file():
            return
        asked, done = owner_sections(f.read_text(encoding="utf-8")), self.state["done"]
        notes = self.state.setdefault("notes", {})
        if "loi" in asked:
            n = 1 + max([ROUNDS, *(int(k.split("-")[1]) for k in done if k.startswith("apply-"))])
            self.do(f"apply-{n}", "apply", note="Lần này bỏ qua evaluation/. Chủ kênh yêu cầu đúng những điều sau, và ý chủ kênh thắng mọi góp ý trước:\n" + asked["loi"])
            self.set_gate(self.judge(n) | {"vong": n, "chu_kenh": True})
        if "hinh" in asked:
            self.real_times()
        for key, step in (("hinh", "scenes-review"), ("goi-dang", "pack")):
            if key in asked:
                notes[key] = "File đã có. Chủ kênh yêu cầu đúng những điều sau, chỉ sửa đúng chỗ đó, còn lại giữ nguyên:\n" + asked[key]
                done.pop(step, None)
        n = len(list((self.tap / "auto").glob("owner-review-*.md"))) + 1
        shutil.move(f, self.tap / f"auto/owner-review-{n}.md")
        self.save("ý của chủ kênh")

    def run(self) -> str:
        """Trả lý do dừng, hoặc chuỗi rỗng khi làm xong hết."""
        try:
            for step in ("research", "research-review", "outline", "outline-review", "write"):
                self.do(step, step)
                self.reached(step)
            if not self.state.get("gate"):
                self.pass_gate()
            self.owner()
            self.edited_by_hand()
            self.reached("gate")
            self.need_gate()
            self.draw()
            self.pack()
            mark(self.root, self.id, "✍️ có kịch bản")
            self.state.pop("notes", None)
            return ""
        except Stop as stop:
            return str(stop)

    # --- Pull Request
    def covers(self) -> list[str]:
        """Bảng tiêu đề kèm ảnh bìa, để chủ kênh duyệt ngay trong PR."""
        rel, gh = f"working-space/publish/media/{self.id}", os.environ.get("GITHUB_REPOSITORY", "")
        out = ["", "**Tiêu đề và ảnh bìa:**", "", "| Video | Tiêu đề | Bìa |", "|---|---|---|"]
        for name, title, cover in [("Dài", "long/title.txt", "long/bia.jpg"), *((d.name, f"short/{d.name}/title.txt", f"short/{d.name}/bia.jpg") for d in sorted((self.root / rel / "short").glob("phan_*")))]:
            if (f := self.root / rel / title).is_file():
                shown = f'<img src="https://github.com/{gh}/raw/{self.branch}/{rel}/{cover}" width="{240 if name == "Dài" else 120}">' if gh else f"`{cover}`"
                out.append(f"| {name} | {f.read_text(encoding='utf-8').strip().replace('|', '/')} | {shown} |")
        return out

    def report(self, why: str) -> tuple[str, str]:
        d, g = self.state["done"], self.state.get("gate")
        tag = "[CHẠY THỬ] " if self.dry else ""
        tag += "[CHƯA ĐẠT] " if g and not g["dat"] else "[DỞ DANG] " if why else ""
        out = [f"**{self.id} — {self.title}**", ""]
        if why:
            out += ["**Chưa xong.** " + ("Kịch bản chưa qua cổng, chưa vẽ gì. Đừng merge." if why == "GATE" else why), ""]
        if g:
            out.append(f"- Cổng kịch bản: **{'đạt' if g['dat'] else 'CHƯA ĐẠT'}**, còn {g['gay']} lỗi gãy, {g['cung']} lỗi cứng, sau {min(g['vong'], ROUNDS)} vòng sửa")
        if (self.tap / "decision-log.md").is_file():
            out.append(f"- Máy đã tự quyết thay bạn: `{self.rel}/decision-log.md`")
        scored = [f"| {k} | {v['gay']} | {v['cung']} |" for k, v in d.items() if "gay" in v and "dat" not in v]
        if scored:
            out += ["", "| Lượt chấm | Gãy | Cứng |", "|---|---|---|", *scored]
        if g and not g["dat"]:
            open_ = [x for n in ("nguoi-nghe.md", "doi-chieu.md") if (f := self.tap / "evaluation" / n).is_file()
                     for x in f.read_text(encoding="utf-8").split("## Lỗi đang mở", 1)[-1].split("\n## ", 1)[0].splitlines() if x.startswith("- [")]
            out += ["", "**Lỗi còn mở:**", *open_[:20]]
        out += ["", "**Đọc gì:**", f"- Lời kể: `{self.rel}/script/section_*/script.vi.txt`"]
        if "scenes-review" in d:
            out.append(f"- Cảnh từng phần, bằng chữ: `{self.rel}/script/section_*/plan.md`")
        if "pack" in d:
            out.append(f"- Ảnh bìa, tiêu đề, mô tả: `working-space/publish/media/{self.id}/`")
            out += self.covers()
        out += ["", "**Merge = duyệt lời, máy bắt đầu thu giọng và dựng.** Chưa ưng thì tạo "
                f"`{self.rel}/owner-review.md` trên nhánh `{self.branch}`, viết vào mục `## loi`, `## hinh` hoặc `## goi-dang`, rồi chạy lại workflow này với mã {self.id}."]
        return f"{tag}{self.id}: lời và hình ({self.title})", "\n".join(out)


def find(root: Path, repo: Repo, runner, dry: bool, name: str = "") -> tuple[list[str], str]:
    """Tìm tập mới trên nhánh auto/tim-tap. Trả các ID mới ⬜, và lý do dừng nếu có."""
    branch = ("dryrun/" if dry else "auto/") + FIND_BRANCH.split("/")[1]
    before = {r["id"] for f in select_episode.planning_files(root) for r in select_episode.read_rows(f)}
    def added() -> list[str]:
        now = [r for f in select_episode.planning_files(root) for r in select_episode.read_rows(f)]
        return [r["id"] for r in now if r["id"] not in before and r["status"].startswith("⬜")]

    if repo.open(branch) and not name and (kept := added()):   # lần trước tìm xong rồi mới dừng
        return kept, ""
    job = Runner(root, repo, runner, branch, "", None, [PLANNING], dry)
    note = f"Chủ kênh chỉ đích danh truyện này: \"{name}\". Chỉ xét và chấm truyện đó, vẫn kiểm đủ bộ lọc, rồi chạy chon_tap.py với --chon. Trượt bộ lọc thì không ghi vào bảng." if name else ""
    try:
        job.do("find", "find", note=note)
    except Stop as stop:
        return [], str(stop)
    return added(), ""


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--tap", default="", help="mã tập hoặc tên truyện; trống = máy tự chọn")
    ap.add_argument("--only-find", action="store_true", help="chỉ tìm tập mới rồi mở PR thêm dòng vào bảng planning")
    ap.add_argument("--dry-run", action="store_true", help="dùng tập mẫu thay cho Claude")
    ap.add_argument("--no-remote", action="store_true", help="không đẩy nhánh, không mở PR")
    ap.add_argument("--stop-after", default="", choices=["", *ORDER])
    ap.add_argument("--redo", default="", help="làm lại các bước này, cách nhau bằng dấu phẩy")
    ap.add_argument("--di-tiep", action="store_true", help="đi tiếp dù kịch bản chưa qua cổng")
    ap.add_argument("--root", type=Path, default=HERE.parents[2])
    a = ap.parse_args()
    root, asked = a.root.resolve(), a.tap.strip()
    repo = Repo(root, not a.no_remote)
    repo.must_be_clean()
    if a.dry_run:
        import fake_claude
        runner = fake_claude.run
    else:
        runner = run_step.run
    ident = asked.upper() if re.fullmatch(r"(?i)tp-\d+", asked) else ""
    name = "" if ident else asked

    if not asked and not a.only_find and not a.dry_run and (waiting := repo.waiting()):
        say(f"Chưa làm tập mới: còn nhánh chưa merge vào main ({', '.join(waiting)}). Merge, hoặc xoá nhánh nếu bỏ.")
        return 0
    chosen: list[str] = []
    if not ident and (name or a.only_find or select_episode.queue_length(root) < select_episode.ENOUGH):
        say("## Tìm tập mới")
        chosen, why = find(root, repo, runner, a.dry_run, name)
        if a.only_find or a.stop_after == "find" or why or (name and not chosen):
            log = "Lý do chọn, điểm và các ý bị loại: `working-space/channel_planning/tim-tap/` (bao-cao.md của ngày mới nhất)."
            title = f"Tìm tập: {', '.join(chosen) or 'chưa chọn được tập nào'}"
            if why:
                say(f"\n**Dừng:** {why}")
            else:
                repo.pull_request(repo.git("branch", "--show-current"), title, f"{title}.\n\n{log}\n\nMerge = nhận các tập này vào hàng chờ. Không muốn tập nào thì đổi trạng thái của nó thành `⏸` trong bảng planning rồi merge.")
            return 1 if why else 0
    if ident and not row(root, ident):   # tập do lần chạy trước tự tìm: dòng của nó còn nằm trên nhánh, chưa vào main
        if tip := repo.tip(f"auto/{ident}-noi-dung"):
            repo.git("checkout", "-q", "--detach", tip)
    found = row(root, ident or (chosen[0] if name else ""))
    if not found:
        say(f"Không thấy {ident} trong bảng planning." if ident else "Hết tập trong hàng chờ, và lần tìm này không ý nào đạt.")
        return 1 if ident else 0
    job = Episode(root, repo, runner, found, a.dry_run, a.di_tiep, a.stop_after, [x for x in a.redo.replace(" ", "").split(",") if x])
    say(f"## {found['id']} — {found['title']}" + (" (chạy thử, không gọi Claude)" if a.dry_run else ""))
    job.open()
    why = job.run()
    job.save("kết quả giai đoạn 1")
    if why and why != "GATE":
        say(f"\n**Dừng:** {why}")
    repo.pull_request(job.branch, *job.report(why))
    return 1 if why and why != "GATE" and not why.startswith("dừng sau") else 0


if __name__ == "__main__":
    sys.exit(main())
