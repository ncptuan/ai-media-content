#!/usr/bin/env python3
"""Ghép các phần đã dựng thành video YouTube: build_long.py <ID>

Ra working-space/publish/media/<ID>/long/video.mp4 và moc.json (mốc chương đo từ video thật). Không có intro, outro (R12.2: không chào, không giới thiệu kênh).
"""
import json, re, subprocess, sys
from pathlib import Path

GOC = Path(__file__).resolve().parents[4]; WS = GOC / "working-space"


def dai(f: Path) -> float:
    return float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(f)], capture_output=True, text=True, check=True).stdout)


def ten_phan(outline: str) -> dict[int, str]:
    return {int(n): t.strip() for n, t in re.findall(r"^##\s+Phần\s+(\d+)\s*[.:–-]?\s*(.*)$", outline, re.M)}


def moc(dais: list[float], ten: dict[int, str]) -> list[dict]:
    t, ra = 0.0, []
    for i, d in enumerate(dais, 1):
        s = int(round(t)); ra.append({"phan": i, "ten": ten.get(i, f"Phần {i}"), "giay": round(t, 2), "moc": f"{s // 60}:{s % 60:02d}"}); t += d
    return ra


def main() -> int:
    if len(sys.argv) != 2: sys.exit(__doc__)
    tap = WS / "episodes/scenario" / sys.argv[1]; ds = sorted((tap / "script").glob("section_[0-9][0-9]")); v = [s / "build/video-ngang.mp4" for s in ds]
    thieu = [str(x.relative_to(tap)) for x in v if not x.exists()]
    if thieu or not v: sys.exit(f"thiếu video: {', '.join(thieu) or 'không có phần nào'} (chạy channel-video-render)")
    ra = WS / "publish/media" / sys.argv[1] / "long"; ra.mkdir(parents=True, exist_ok=True); out = ra / "video.mp4"
    n = len(v); loc = "".join(f"[{i}:v][{i}:a]" for i in range(n)) + f"concat=n={n}:v=1:a=1[v][a]"
    # nối qua bộ giải mã để hình và tiếng không lệch dần ở chỗ nối; hình nén lại nhẹ
    subprocess.run(["ffmpeg", "-y", "-v", "error", *[y for x in v for y in ("-i", str(x))], "-filter_complex", loc, "-map", "[v]", "-map", "[a]", "-c:v", "libx264", "-preset", "medium", "-crf", "17",
                    "-pix_fmt", "yuv420p", "-color_range", "tv", "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709", "-r", "30", "-c:a", "aac", "-b:a", "256k", "-movflags", "+faststart", str(out)], check=True)
    dais = [dai(x) for x in v]; f = tap / "outline.md"; m = moc(dais, ten_phan(f.read_text()) if f.exists() else {})
    (ra / "moc.json").write_text(json.dumps(m, ensure_ascii=False, indent=1))
    r = subprocess.run(["ffmpeg", "-hide_banner", "-nostats", "-i", str(out), "-vn", "-af", "ebur128=peak=true", "-f", "null", "-"], capture_output=True, text=True).stderr
    lufs, dinh = float(re.findall(r"I:\s+(-?[\d.]+) LUFS", r)[-1]), float(re.findall(r"Peak:\s+(-?[\d.]+) dBFS", r)[-1])
    print(f"{out}\n{dai(out) / 60:.1f} phút, {lufs} LUFS, đỉnh {dinh} dB")
    for x in m: print(x["moc"], x["ten"])
    loi = [t for b, t in ((abs(dai(out) - sum(dais)) > .3, "độ dài lệch tổng các phần"), (not -15 <= lufs <= -13, "âm lượng ngoài -14 ± 1 LUFS"), (dinh > -1, "đỉnh âm thanh trên -1 dB")) if b]
    for x in loi: print("LỖI ", x)
    return 1 if loi else 0


if __name__ == "__main__":
    sys.exit(main())
