"""Kiểm kết quả của từng bước giai đoạn 1. Script kiểm, không phải Claude tự nhận là xong.

CHECKS[bước](root, ID, phần, thử) không trả gì khi đạt, và ném NotMet kèm lý do khi chưa đạt.
"""
from __future__ import annotations

import json
import re
import subprocess
import sys
from pathlib import Path

SKILLS = ".agents/skills"


class NotMet(Exception):
    pass


def tool(root: Path, *args, ok=(0,)) -> str:
    done = subprocess.run([sys.executable, *map(str, args)], cwd=root, capture_output=True, text=True)
    out = (done.stdout + done.stderr).strip()
    if done.returncode not in ok:
        raise NotMet(out[-2500:] or f"{Path(str(args[0])).name} thoát mã {done.returncode}")
    return out


def skill(root: Path, name: str, script: str) -> Path:
    return root / SKILLS / name / "scripts" / script


def tap(root: Path, ident: str) -> Path:
    return root / "working-space/episodes/scenario" / ident


def need(*files: Path) -> None:
    if missing := [f.name for f in files if not f.is_file() or not f.read_bytes().strip()]:
        raise NotMet("thiếu hoặc trống: " + ", ".join(missing))


def has(file: Path, text: str) -> None:
    need(file)
    if text not in file.read_text(encoding="utf-8"):
        raise NotMet(f"{file.name} thiếu mục `{text}`")


def sections(root: Path, ident: str) -> list[Path]:
    return sorted((tap(root, ident) / "script").glob("section_[0-9][0-9]"))


def find(root, ident, part="", thu=False):
    runs = sorted((root / "working-space/channel_planning/tim-tap").glob("*/ung-vien.json"))
    if not runs:
        raise NotMet("chưa có tim-tap/<ngày>/ung-vien.json")
    need(runs[-1].with_name("bao-cao.md"))
    tool(root, skill(root, "channel-find-episodes", "chon_tap.py"), runs[-1], ok=(0, 1))   # đúng dạng; 1 là không ý nào đạt


def research(root, ident, part="", thu=False):
    f = root / f"working-space/channel_planning/deep-research/{ident}.md"
    need(f)
    tool(root, skill(root, "channel-slate-research", "check_research.py"), f)


def research_review(root, ident, part="", thu=False):
    research(root, ident)
    has(root / f"working-space/channel_planning/deep-research/{ident}.md", "## Đã kiểm")


def outline(root, ident, part="", thu=False):
    need(tap(root, ident) / "outline.md")
    tool(root, skill(root, "channel-script-planning-review", "check_outline.py"), tap(root, ident) / "outline.md")


def outline_review(root, ident, part="", thu=False):
    tool(root, skill(root, "channel-script-planning-review", "check_outline.py"), tap(root, ident) / "outline.md", "--all-ready")
    has(tap(root, ident) / "outline.md", "## Đã duyệt")


def script(root, ident, part="", thu=False):
    tool(root, skill(root, "channel-script-write", "check_script.py"), tap(root, ident), *(["--thu"] if thu else []))
    planned = len(re.findall(r"^##\s+Phần\s+\d+", (tap(root, ident) / "outline.md").read_text(encoding="utf-8"), re.M))
    if len(sections(root, ident)) != planned:
        raise NotMet(f"dàn ý có {planned} phần, kịch bản có {len(sections(root, ident))}")


def script_id(root: Path, ident: str) -> str:
    return tool(root, skill(root, "channel-script-apply-review", "gate.py"), tap(root, ident), "--ma")


def scored(root: Path, ident: str, name: str) -> dict:
    """Số lỗi đang mở của một file chấm, đọc đúng như gate.py. File của bản cũ hoặc sai dạng thì không tính."""
    f = tap(root, ident) / "evaluation" / name
    need(f)
    text = f.read_text(encoding="utf-8")
    now = script_id(root, ident)
    if not re.search(rf"^Kịch bản:\s*`?{now}", text, re.M):
        raise NotMet(f"{name} phải có dòng `Kịch bản: {now}`")
    if "## Lỗi đang mở" not in text:
        raise NotMet(f"{name} thiếu mục `## Lỗi đang mở`")
    open_ = text.split("## Lỗi đang mở", 1)[1].split("\n## ", 1)[0]
    if bad := [x for x in open_.splitlines() if x.startswith("- ") and not re.match(r"- \[(GÃY|CỨNG)\]", x)]:
        raise NotMet(f"{name}: dòng lỗi không ghi mức [GÃY] hay [CỨNG]: {bad[0][:100]}")
    return {"gay": len(re.findall(r"^- \[GÃY\]", open_, re.M)), "cung": len(re.findall(r"^- \[CỨNG\]", open_, re.M))}


def listen(root, ident, part="", thu=False):
    return scored(root, ident, "nguoi-nghe.md")


def honesty(root, ident, part="", thu=False):
    return scored(root, ident, "doi-chieu.md")


def gate(root: Path, ident: str) -> dict:
    """gate.py của skill quyết định. Trả {"dat", "gay", "cung"}."""
    out = tool(root, skill(root, "channel-script-apply-review", "gate.py"), tap(root, ident), ok=(0, 1))
    m = re.search(r"^(CHƯA ĐẠT|ĐẠT): (\d+) gãy.*?(\d+) cứng", out, re.M)
    return {"dat": m[1] == "ĐẠT", "gay": int(m[2]), "cung": int(m[3])}


def visual_base(root, ident, part="", thu=False):
    need(tap(root, ident) / "hinh/bang_hinh.md", tap(root, ident) / "hinh/nhan_vat.js")


def scenes(root, ident, part="", thu=False, nhip=True):
    """nhip: đổi cảnh quá dày là chưa đạt (R10.8). Giai đoạn 2 không xét, vì hình đã duyệt và ở đó không ai sửa được."""
    s = tap(root, ident) / f"script/section_{part}"
    need(s / "canh.js", s / "am.json", s / "plan.md")
    json.loads((s / "am.json").read_text(encoding="utf-8"))
    dung = root / "working-space/tools/render/toon/dung.py"
    tool(root, dung, s, "kiem", *(["--nhip"] if nhip and not thu else []))
    tool(root, dung, s, "kiem", "--doc", "--phan", banner(root, ident, s))   # bản TikTok dựng trọn phần


def banner(root: Path, ident: str, s: Path) -> str:
    """Chữ trên cùng của bản dọc, tính như build_tiktok.py."""
    before = list(sys.path)
    sys.path.insert(0, str(skill(root, "channel-publish-tiktok", "")))
    try:
        from build_tiktok import nhan_phan
        return nhan_phan(tap(root, ident), s)
    finally:
        sys.path[:] = before


def scenes_review(root, ident, part="", thu=False):
    need(tap(root, ident) / "evaluation/hinh.md")
    for s in sections(root, ident):
        try:
            scenes(root, ident, s.name[-2:], thu)
        except NotMet as exc:
            raise NotMet(f"{s.name}: {exc}") from exc


def pack(root, ident, part="", thu=False):
    tool(root, skill(root, "channel-publish-pack", "check_pack.py"), ident, "--truoc-dung")


def pack_review(root, ident, part="", thu=False):
    has(tap(root, ident) / "evaluation/goi-dang.md", "## Đã chấm")
    pack(root, ident)


CHECKS = {"find": find, "research": research, "research-review": research_review, "outline": outline, "outline-review": outline_review,
          "write": script, "apply": script, "listen": listen, "honesty": honesty, "visual-base": visual_base, "scenes": scenes,
          "scenes-review": scenes_review, "pack": pack, "pack-review": pack_review}
