#!/usr/bin/env python3
"""Dựng mọi phần của một tập: render_tap.py <thư mục tập> [NN ...] [--lam-lai]

Mỗi phần: kiểm hình bằng máy rồi dựng video ngang. Phần không đổi gì từ lần dựng trước thì bỏ qua (--lam-lai để dựng lại hết).
Kiểm kết quả: có hình và tiếng, 1920x1080, dài đúng bằng giọng + 0,6 giây. Thoát 1 khi có phần hỏng.
"""
import argparse, hashlib, json, subprocess, sys
from pathlib import Path

GOC = Path(__file__).resolve().parents[4]; TOON = GOC / "working-space/tools/render/toon"
sys.path.insert(0, str(TOON))
from dung import du_lieu


def dau_van(s: Path, tap: Path) -> str:
    h = hashlib.sha1()
    for f in [s / "canh.js", s / "am.json", s / "words.json", s / "voice.mp3", s / "voice-parts/timing.json", *sorted((tap / "hinh").glob("*.js")), *sorted(TOON.glob("*.*"))]:
        if f.is_file(): h.update(f.name.encode() + f.read_bytes())
    return h.hexdigest()


def do(v: Path) -> dict:
    r = json.loads(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration:stream=codec_type,width,height", "-of", "json", str(v)], capture_output=True, text=True, check=True).stdout)
    hinh = next((x for x in r["streams"] if x["codec_type"] == "video"), {})
    return {"dai": float(r["format"]["duration"]), "co": (hinh.get("width"), hinh.get("height")), "tieng": any(x["codec_type"] == "audio" for x in r["streams"])}


def main() -> int:
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    p.add_argument("tap", type=Path); p.add_argument("phan", nargs="*"); p.add_argument("--lam-lai", action="store_true"); a = p.parse_args()
    tap = a.tap.resolve(); hong = 0; ds = sorted((tap / "script").glob("section_[0-9][0-9]"))
    if a.phan: ds = [s for s in ds if s.name[-2:] in {x.zfill(2) for x in a.phan}]
    if not ds: sys.exit("không có phần nào để dựng")
    for s in ds:
        thieu = [f for f in ("canh.js", "words.json", "voice.mp3", "voice-parts/timing.json") if not (s / f).exists()]
        if thieu: print(f"{s.name}: THIẾU {', '.join(thieu)}"); hong += 1; continue
        v = s / "build/video-ngang.mp4"; dv = s / "build/dau-van.txt"; m = dau_van(s, tap)
        if v.exists() and dv.exists() and dv.read_text() == m and not a.lam_lai: print(f"{s.name}: không đổi, giữ bản cũ"); continue
        for viec in ("kiem", "video"):
            r = subprocess.run([sys.executable, str(TOON / "dung.py"), str(s), viec], capture_output=True, text=True)
            if r.returncode: print(f"{s.name}: HỎNG ở bước {viec}\n{(r.stdout + r.stderr)[-1500:]}"); break
        if r.returncode: hong += 1; continue
        k, dai = do(v), du_lieu(s)["dai"]
        if k["co"] != (1920, 1080) or not k["tieng"] or abs(k["dai"] - dai) > .15: print(f"{s.name}: HỎNG, đo được {k}, cần {dai:.2f} giây"); hong += 1; continue
        dv.write_text(m); print(f"{s.name}: xong, {k['dai']:.1f} giây")
    return 1 if hong else 0


if __name__ == "__main__":
    sys.exit(main())
