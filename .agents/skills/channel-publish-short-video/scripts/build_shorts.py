#!/usr/bin/env python3
"""Cắt và dựng các Shorts dọc của một tập: build_shorts.py <ID> [số ...]

Đọc <tập>/shorts.json: [{"ten", "phan": "section_02", "tu_cau": 3, "den_cau": 9, "vi_sao"}]. Hình xếp lại cho khung 1080x1920, không cắt từ video ngang.
Ra working-space/publish/media/<ID>/short/short_NN/video.mp4.
"""
import json, shutil, subprocess, sys
from pathlib import Path

GOC = Path(__file__).resolve().parents[4]; WS = GOC / "working-space"; TOON = WS / "tools/render/toon"
sys.path.insert(0, str(TOON))
from dung import du_lieu


def khuc(d: dict, tu_cau: int, den_cau: int) -> tuple[float, float]:
    """Từ đầu câu tu_cau tới sát câu sau den_cau, chừa tối đa 0,6 giây lặng ở cuối."""
    c = d["cau"]
    if not 1 <= tu_cau < den_cau <= len(c): raise ValueError(f"câu {tu_cau} đến {den_cau} không có trong {len(c)} câu")
    het = c[den_cau - 1]["tu"][-1]["het"]; sau = c[den_cau]["tu"][0]["t"] - .05 if den_cau < len(c) else d["dai"]
    return round(max(0, c[tu_cau - 1]["tu"][0]["t"] - .1), 2), round(max(het, min(het + .6, sau, d["dai"])), 2)


def main() -> int:
    if len(sys.argv) < 2: sys.exit(__doc__)
    tap = WS / "episodes/scenario" / sys.argv[1]; f = tap / "shorts.json"; hong = 0
    if not f.exists(): sys.exit(f"thiếu {f}")
    for i, k in enumerate(json.loads(f.read_text()), 1):
        if sys.argv[2:] and str(i) not in sys.argv[2:]: continue
        s = tap / "script" / k["phan"]; a, b = khuc(du_lieu(s), k["tu_cau"], k["den_cau"])
        for viec in ("kiem", "video"):
            r = subprocess.run([sys.executable, str(TOON / "dung.py"), str(s), viec, "--doc", "--tu", str(a), "--den", str(b)], capture_output=True, text=True)
            if r.returncode: break
        if r.returncode: print(f"short_{i:02d}: HỎNG ở bước {viec}\n{(r.stdout + r.stderr)[-1500:]}"); hong += 1; continue
        ra = WS / "publish/media" / sys.argv[1] / f"short/short_{i:02d}"; ra.mkdir(parents=True, exist_ok=True)
        shutil.copy(s / f"build/video-doc-{a:g}-{b:g}.mp4", ra / "video.mp4")
        print(f"short_{i:02d}: {k['ten']}, {b - a:.1f} giây{'' if 28 <= b - a <= 62 else '  CHÚ Ý: ngoài 30 đến 60 giây (R12.6)'}")
    return 1 if hong else 0


if __name__ == "__main__":
    sys.exit(main())
