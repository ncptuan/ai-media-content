#!/usr/bin/env python3
"""Dựng bản dọc 1080x1920 của từng phần để đăng TikTok và YouTube Shorts, mỗi phần một tập nhỏ: build_tiktok.py <ID> [NN ...] [--lam-lai]

Hình xếp lại cho khung dọc (không cắt từ video ngang), trên cùng có chữ "Phần N/M". Khung Kẻ xấu tự kể thì thêm "phóng tác" (R2.5).
Phần không đổi thì bỏ qua. Ra working-space/publish/media/<ID>/short/phan_NN/video.mp4. Thoát 1 khi có phần hỏng.
"""
import argparse, hashlib, re, shutil, subprocess, sys
from pathlib import Path

GOC = Path(__file__).resolve().parents[4]; WS = GOC / "working-space"; TOON = WS / "tools/render/toon"
sys.path[:0] = [str(TOON), str(GOC / ".agents/skills/channel-video-render/scripts")]
from dung import du_lieu
from render_tap import dau_van, do

NGAN, DAI = 60, 150   # giây: mỗi phần nên dài trong khoảng này (R12.2)


def nhan_phan(tap: Path, s: Path) -> str:
    """Chữ nằm trên cùng của bản dọc."""
    ds = sorted((tap / "script").glob("section_[0-9][0-9]")); f = tap / "outline.md"
    khung = re.search(r"Khung:\**\s*(.+)", f.read_text()) if f.exists() else None
    them = " · phóng tác" if khung and "kẻ xấu" in khung.group(1).lower() else ""
    return f"Phần {ds.index(s) + 1}/{len(ds)}{them}"


def main() -> int:
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    p.add_argument("id"); p.add_argument("phan", nargs="*"); p.add_argument("--lam-lai", action="store_true"); a = p.parse_args()
    tap = WS / "episodes/scenario" / a.id; ds = sorted((tap / "script").glob("section_[0-9][0-9]")); ra_goc = WS / "publish/media" / a.id / "short"; hong = 0
    if not ds: sys.exit("không có phần nào để dựng")
    for cu in ra_goc.glob("phan_*/video.mp4"):   # video của phần không còn nữa
        if int(cu.parent.name[5:]) > len(ds): cu.unlink()
    for s in ds:
        n = s.name[-2:]
        if a.phan and n not in {x.zfill(2) for x in a.phan}: continue
        thieu = [f for f in ("canh.js", "words.json", "voice.mp3", "voice-parts/timing.json") if not (s / f).exists()]
        if thieu: print(f"phan_{n}: THIẾU {', '.join(thieu)}"); hong += 1; continue
        nhan = nhan_phan(tap, s); v = s / "build/video-doc.mp4"; dv = s / "build/dau-van-doc.txt"
        m = hashlib.sha1((dau_van(s, tap) + nhan).encode()).hexdigest(); ra = ra_goc / f"phan_{n}"; dich = ra / "video.mp4"
        if not (v.exists() and dv.exists() and dv.read_text() == m) or a.lam_lai:
            for viec in ("kiem", "video"):
                r = subprocess.run([sys.executable, str(TOON / "dung.py"), str(s), viec, "--doc", "--phan", nhan], capture_output=True, text=True)
                if r.returncode: break
            if r.returncode: print(f"phan_{n}: HỎNG ở bước {viec}\n{(r.stdout + r.stderr)[-1500:]}"); hong += 1; continue
            k, dai = do(v), du_lieu(s)["dai"]
            if k["co"] != (1080, 1920) or not k["tieng"] or abs(k["dai"] - dai) > .15: print(f"phan_{n}: HỎNG, đo được {k}, cần {dai:.2f} giây"); hong += 1; continue
            dv.write_text(m)
        ra.mkdir(parents=True, exist_ok=True); shutil.copy(v, dich); d = do(dich)["dai"]
        print(f"phan_{n}: {nhan}, {d:.1f} giây{'' if NGAN <= d <= DAI else f'  CHÚ Ý: ngoài {NGAN} đến {DAI} giây (R12.2)'}")
    return 1 if hong else 0


if __name__ == "__main__":
    sys.exit(main())
