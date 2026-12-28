"""Đứng thay run_step.run khi chạy khô: mỗi bước chép phần tương ứng của tests/auto/tap_mau sang tập đang làm.

FAKE_COUNTS="1/4 0/2 0/5 0/1"  gãy/cứng của từng lượt nghe, theo thứ tự (mặc định: rớt, đạt, người mới thấy rớt, đạt)
FAKE_FAIL="scenes:quota"       cho một bước hỏng kiểu đó
FAKE_BREAK="write"             lần đầu làm ra kết quả sai, để xem máy có bắt làm lại không
"""
from __future__ import annotations

import json
import os
import shutil
import subprocess
import sys
from datetime import date
from pathlib import Path

import checks
from run_step import StepFailed, prompt

MAU = Path(__file__).resolve().parents[3] / "tests/auto/tap_mau"
seen: dict[str, int] = {}


def _y(ten: str, khung: str) -> dict:
    return {"ten": ten, "khung": khung, "moi": False, "loc": dict.fromkeys(("quen_ten", "duoc_lam", "het_ban_quyen", "co_ban_goc", "khac_biet"), True),
            "diem": {"nhu_cau": 4, "do_hai": 4, "hop_khung": 4, "de_ve": 4}, "bang_chung": ["https://example.com"], "ly_do": "ý giả để chạy khô", "can_chu_kenh": ""}


def _cham(root: Path, ident: str, ten: str, gay: int, cung: int) -> None:
    f = checks.tap(root, ident) / "evaluation" / ten
    f.parent.mkdir(parents=True, exist_ok=True)
    loi = [f"- [GÃY] phần 1, dòng {i + 1}: lỗi giả" for i in range(gay)] + [f"- [CỨNG] phần 1, dòng {i + 1}: lỗi giả" for i in range(cung)]
    f.write_text("\n".join([f"# {ident} (chạy khô)", f"Kịch bản: {checks.script_id(root, ident)}", "", "## Lỗi đang mở", *loi, "", "## Đã đóng", ""]), encoding="utf-8")


def run(root: Path, step: str, ident: str, claude: dict, transcript: Path, part: str = "", note: str = "") -> dict:
    prompt(step, ident, part, note)
    seen[step] = seen.get(step, 0) + 1
    fail, _, kind = os.environ.get("FAKE_FAIL", "").partition(":")
    if fail == step:
        raise StepFailed(kind or "other", "lỗi giả")
    broken = os.environ.get("FAKE_BREAK") == step and seen[step] == 1
    ws, tap = root / "working-space", checks.tap(root, ident)

    def chep(tu: str, den: Path) -> None:
        for f in [MAU / tu] if (MAU / tu).is_file() else [p for p in (MAU / tu).rglob("*") if p.is_file()]:
            to = den if (MAU / tu).is_file() else den / f.relative_to(MAU / tu)
            to.parent.mkdir(parents=True, exist_ok=True)
            shutil.copy(f, to)

    if step == "find":
        d = ws / f"channel_planning/tim-tap/{date.today().isoformat()}"
        d.mkdir(parents=True, exist_ok=True)
        (d / "ung-vien.json").write_text(json.dumps([_y("Vì sao Tấm (ý giả)", "Vì sao"), _y("Cuội leo rank (ý giả)", "Leo hạng"), _y("Thần Trụ Trời (ý giả)", "Kẻ xấu")], ensure_ascii=False))
        (d / "bao-cao.md").write_text("# Chạy khô\n")
        f = checks.skill(root, "channel-find-episodes", "chon_tap.py")
        subprocess.run([sys.executable, str(f), str(d / "ung-vien.json"), "--ghi"], check=True, capture_output=True)
    elif step == "research":
        chep("research.md", ws / f"channel_planning/deep-research/{ident}.md")
    elif step == "outline":
        chep("tap/outline.md", tap / "outline.md")
    elif step == "write":
        for s in sorted((MAU / "tap/script").iterdir()):
            for ten in ("script.vi.txt", "script-trace.md"):
                chep(f"tap/script/{s.name}/{ten}", tap / f"script/{s.name}/{ten}")
        if broken:
            (tap / "script/section_01/script.vi.txt").write_text("không có thẻ\n", encoding="utf-8")
    elif step == "listen":
        counts = os.environ.get("FAKE_COUNTS", "1/4 0/2 0/5 0/1").split()
        gay, cung = counts[min(seen[step], len(counts)) - 1].split("/")
        _cham(root, ident, "nguoi-nghe.md", int(gay), int(cung))
    elif step == "honesty":
        _cham(root, ident, "doi-chieu.md", 0, 0)
    elif step == "apply":   # đổi một chữ thật, để cổng thấy kịch bản mới; đổi qua đổi lại nên vẫn khớp script-trace.md
        f = tap / "script/section_01/script.vi.txt"
        t = f.read_text(encoding="utf-8")
        a, b = "Mấy nghìn người", "Hàng nghìn người"
        f.write_text(t.replace(a, b) if a in t else t.replace(b, a), encoding="utf-8")
    elif step == "visual-base":
        chep("tap/hinh", tap / "hinh")
        (root / "working-space/tools/rac.txt").write_text("một bước không được để lại file này\n")
    elif step == "scenes":
        for ten in ("canh.js", "am.json", "plan.md"):
            chep(f"tap/script/section_{part}/{ten}", tap / f"script/section_{part}/{ten}")
    elif step == "scenes-review":
        (tap / "evaluation/hinh.md").write_text("# Chạy khô\n", encoding="utf-8")
    elif step == "pack":
        chep("dang", ws / f"publish/media/{ident}")
        (ws / f"publish/media/{ident}/README.md").write_text("# Chạy khô\n", encoding="utf-8")
    elif step == "pack-review":
        (tap / "evaluation/goi-dang.md").write_text("# Chạy khô\n\n## Đã chấm\n", encoding="utf-8")
    return {"turns": 0, "secs": 0, "denied": []}
