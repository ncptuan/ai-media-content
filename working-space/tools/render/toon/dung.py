#!/usr/bin/env python3
"""Dựng một đoạn hoạt hình từ canh.js + giọng đã đọc.

  dung.py <đoạn> kiem [--doc]             máy kiểm chữ: quá dài, quá nhỏ, tràn khung, đè nhau, hình đứng im
  dung.py <đoạn> kiem --nhip              thêm: đổi cảnh quá dày hay lật trang quá nhiều là LỖI (R10.8), dùng khi chia cảnh
  dung.py <đoạn> anh [giây ...] [--doc]   ảnh kiểm (không ghi giây: 2 giây một ảnh, kèm bảng ảnh)
  dung.py <đoạn> video [--doc]            video hoàn chỉnh có tiếng
  dung.py <đoạn> video --doc --tu 8.2 --den 23.6   dựng riêng một khúc
  dung.py <thư mục có bia.js> bia         ảnh bìa ngang 1280x720 (bia.jpg)
  dung.py <thư mục có bia.js> bia --doc   ảnh bìa dọc 1080x1920 (bia.jpg)
Đoạn = thư mục có canh.js, words.json, voice.mp3, voice-parts/timing.json; am.json nếu có nhạc và tiếng động.
Chưa thu giọng thì kiem và anh vẫn chạy được từ script.vi.txt, với mốc giờ ước lượng.
Hình dùng chung cả tập để ở <tập>/hinh/*.js. Kết quả nằm trong <đoạn>/build/ (không commit). Thư viện: LEMO_DIR, mặc định ~/lemo-opuscar.
"""
from urllib.parse import quote
import argparse, json, os, re, shutil, subprocess, sys
from pathlib import Path

DAY = Path(__file__).resolve().parent
sys.path.insert(0, str(DAY.parents[1] / "voice"))
from render_voice import HERE as GIONG, episode_pronounce_path, load_pronounce  # noqa: E402
LEMO = Path(os.environ.get("LEMO_DIR", Path.home() / "lemo-opuscar"))
PIN = DAY.parents[1] / "ci" / "lemo.pin"
CUOI = 0.6            # giây giữ hình sau chữ cuối, để không cắt cụt
CHAM = 0.9            # bằng VIENEU_TEMPO của tools/voice/render_voice.py (test canh hai số này bằng nhau)
TOC_DO = 4.5 * CHAM   # tiếng mỗi giây lúc đang đọc (chưa tính quãng nghỉ), đo trên hai đoạn thật; chỉ dùng khi chưa có giọng
CANH_TB, LAT_MAX = 6, 2   # R10.8: mỗi cảnh trung bình ít nhất 6 giây, lật trang tối đa 2 lần mỗi phần
CAU = re.compile(r"(?<=[.?!…])(?<!\b[A-Z]\.)\s+")     # giống SENTENCE_RE của tools/voice/render_voice.py


def cac_cau(kich_ban: str) -> list[tuple[str, int]]:
    """-> [(câu, số [beat] sau câu)] theo đúng cách công cụ giọng tách câu."""
    ra = []
    for dong in kich_ban.splitlines():
        if not dong.strip() or dong.startswith("#"):
            continue
        nghi = len(re.findall(r"\[beat\]", dong, re.I))
        chu = re.sub(r"\[[^\]\n]{1,40}\]\s*", "", re.sub(r"^\s*Narrator:\s*", "", dong)).strip()
        cau = [c for c in CAU.split(chu) if c.strip()]
        ra += [(c, 0) for c in cau[:-1]] + [(c, 1 + nghi) for c in cau[-1:]]
    return ra


def uoc_luong(kich_ban: str) -> dict:
    t, cau = 0.0, []
    for loi, nghi in cac_cau(kich_ban):
        tu = [{"w": w, "t": round(t + i / TOC_DO, 3), "het": round(t + (i + 1) / TOC_DO, 3)} for i, w in enumerate(loi.split())]
        cau.append({"t": round(t, 3), "loi": loi, "tu": tu})
        t = tu[-1]["het"] + (0.2 + (0.4 + 0.3 * (nghi - 1) if nghi else 0)) / CHAM
    return {"dai": round(t + CUOI, 3), "cau": cau, "uoc_luong": True}


def ve_chu_goc(loi: str, doc: list[dict], bang: list) -> list[dict] | None:
    """Mốc giờ của chữ như máy đọc ("Cờ-rô-nớt") -> mốc giờ của chữ trong kịch bản ("Cronus"), vì canh.js và am.json viết theo kịch bản.
    Không khớp thì trả None."""
    khop = []   # chỗ có tên phải đổi cách đọc; bảng xếp khoá dài trước nên khoá ngắn không cắt ngang khoá dài
    for mau, cach_doc in bang:
        khop += [(m.start(), m.end(), cach_doc) for m in mau.finditer(loi) if all(m.end() <= a or m.start() >= b for a, b, _ in khop)]
    nhom, goc, noi, i = [], "", "", 0   # nhom: (chữ gốc, chữ đọc) của từng cụm, cắt ở dấu cách nằm ngoài tên
    for a, b, cach_doc in [*sorted(khop), (len(loi), len(loi), "")]:
        for x in re.split(r"(\s+)", loi[i:a]):
            if x.isspace():
                nhom.append((goc, noi)); goc = noi = ""
            else:
                goc += x; noi += x
        goc += loi[a:b]; noi += cach_doc; i = b
    nhom.append((goc, noi))
    if " ".join(n for _, n in nhom).split() != [x["w"] for x in doc]:
        return None
    ra, i = [], 0
    for goc, noi in nhom:
        g, d = goc.split(), doc[i:i + len(noi.split())]; i += len(d)
        if not g or not d:
            continue
        if len(g) == len(d):
            ra += [{**y, "w": x} for x, y in zip(g, d)]
        else:   # tên nhiều chữ đọc thành số tiếng khác: chia đều quãng đọc của tên
            t, dai = d[0]["t"], (d[-1]["het"] - d[0]["t"]) / len(g)
            ra += [{"w": x, "t": round(t + k * dai, 3), "het": round(t + (k + 1) * dai, 3)} for k, x in enumerate(g)]
    return ra


def du_lieu(doan: Path) -> dict:
    f = doan / "voice-parts/timing.json"
    if not f.exists():
        return uoc_luong((doan / "script.vi.txt").read_text())
    moc, tu, cau = json.loads(f.read_text()), json.loads((doan / "words.json").read_text()), []
    for s in moc["sentences"]:
        w = tu[Path(s["file"]).name]["words"]
        cau.append({"t": s["start"], "loi": s["text"], "tu": [{"w": x["w"], "t": round(s["start"] + x["start"], 3), "het": round(s["start"] + x["end"], 3)} for x in w]})
    kich_ban = doan / "script.vi.txt"
    bang = load_pronounce(GIONG / "pronounce.json", episode_pronounce_path(kich_ban))
    goc = [c for c, _ in cac_cau(kich_ban.read_text())] if kich_ban.exists() else []
    if bang and len(goc) == len(cau):   # số câu khác nhau là lời đã đổi sau khi thu: giữ chữ như đã đọc, chỗ lệch sẽ tự báo
        for c, loi in zip(cau, goc):
            if (tu_goc := ve_chu_goc(loi, c["tu"], bang)) is not None:
                c["loi"], c["tu"] = loi, tu_goc
    return {"dai": round(moc["total"] + CUOI, 3), "cau": cau}


def chay(*a, **k):
    subprocess.run([str(x) for x in a], check=True, **k)


def loi_hinh(k: dict) -> tuple[list[str], list[str]]:
    """Từ kết quả window.KIEM() -> (lỗi phải sửa, chỗ nên nhìn lại)."""
    loi, xem = [], []
    for c in k["chu"]:
        ten = f'"{c["s"]}" ({c["t0"]:.1f}s)'
        if len(c["s"].split()) > 8: loi.append(f"{ten}: quá 8 chữ (R6.6)")
        if c["co"] < 43.5: loi.append(f"{ten}: chữ cao {c['co']:.0f} px, cần từ 44 (R10.6)")
        x0, y0, x1, y1 = c["hop"]
        if x0 < 0 or y0 < 0 or x1 > k["W"] or y1 > k["H"]: loi.append(f"{ten}: tràn ra ngoài khung hình")
        elif x0 < 24 or x1 > k["W"] - 24: xem.append(f"{ten}: sát mép khung")
    loi += [f"chữ đè nhau: {d}" for d in k["de"]]
    moc = [k["tu"]] + [v for v in k["viec"] if k["tu"] <= v <= k["tu"] + k["dai"]] + [k["tu"] + k["dai"]]
    xem += [f"{a:.1f}s đến {b:.1f}s: không có gì mới trên hình trong {b - a:.1f} giây (R6.8)" for a, b in zip(moc, moc[1:]) if b - a > 5]
    return loi, xem


def nhip_canh(k: dict) -> list[str]:
    """Đổi cảnh có quá dày không (R10.8). Từ kết quả window.KIEM()."""
    canh, ra = k["canh"], []
    if len(canh) > 1 and k["dai"] / len(canh) < CANH_TB:
        ra.append(f"{len(canh)} cảnh trong {k['dai']:.0f} giây, trung bình {k['dai'] / len(canh):.1f} giây một cảnh, cần từ {CANH_TB}: gộp còn tối đa {max(1, int(k['dai'] / CANH_TB))} cảnh (R10.8)")
    if (lat := [f"{c['t']:.1f}s" for c in canh[1:] if c["chuyen"] == "lat"])[LAT_MAX:]:
        ra.append(f"lật trang {len(lat)} lần ({', '.join(lat)}), tối đa {LAT_MAX} (R10.8)")
    return ra


def main():
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    p.add_argument("doan", type=Path); p.add_argument("viec", choices=["kiem", "anh", "video", "bia"]); p.add_argument("giay", nargs="*")
    p.add_argument("--doc", action="store_true", help="khung dọc 1080x1920 cho TikTok"); p.add_argument("--phan", default="", help="chữ trên cùng của khung dọc, ví dụ 'Phần 3/8'")
    p.add_argument("--tu", type=float, default=0, help="cắt khúc: từ giây"); p.add_argument("--den", type=float, default=0, help="cắt khúc: tới giây")
    p.add_argument("--nhip", action="store_true", help="kiem: đổi cảnh quá dày là LỖI, không chỉ XEM")
    p.add_argument("--workers", default="3")
    a = p.parse_args()
    doan = a.doan.resolve(); bia = a.viec == "bia"; co = "1080x1920" if a.doc else "1920x1080"
    khuc = a.tu > 0 or a.den > 0; ten = "bia" + ("-doc" if a.doc else "") if bia else ("doc" if a.doc else "ngang") + (f"-{a.tu:g}-{a.den:g}" if khuc else "")
    if not (LEMO / "core/render/still.mjs").exists():
        sys.exit(f"Không thấy thư viện vẽ ở {LEMO} (đặt LEMO_DIR)")
    ghim = next((x.split("=", 1)[1].strip() for x in PIN.read_text().splitlines() if x.startswith("LEMO_SHA=")), "") if PIN.exists() else ""
    that = subprocess.run(["git", "-C", LEMO, "rev-parse", "HEAD"], capture_output=True, text=True).stdout.strip()
    if ghim and that != ghim:
        print(f"Chú ý: thư viện vẽ đang ở {that[:7]}, bản ghim là {ghim[:7]}", file=sys.stderr)
    canh = doan / ("bia.js" if bia else "canh.js")
    if not canh.exists():
        sys.exit(f"Thiếu {canh}")
    ra = doan / "build"; trang = ra / f"trang-{ten}"; shutil.rmtree(trang, ignore_errors=True); trang.mkdir(parents=True)
    # hình riêng của tập: <tập>/hinh, dù đoạn là <tập>/script/section_NN, <tập>/doan-mau hay <tập>/bia
    rieng = next((d / "hinh" for d in (doan.parent, doan.parent.parent) if (d / "hinh").is_dir()), None)
    for f in [*DAY.glob("*.js"), DAY / "index.html", DAY.parent / "assets/PatrickHand.ttf", *(sorted(rieng.glob("*.js")) if rieng else []), canh]:
        if (trang / f.name).exists():
            sys.exit(f"{f} trùng tên với file có sẵn của công cụ, đổi tên khác")
        shutil.copy(f, trang / f.name)
    if bia:
        chay("node", LEMO / "core/render/still.mjs", trang, "0", "--q", "bia=1" + ("&doc=1" if a.doc else ""), "--size", co, "--out", ra, "--prefix", "bia_", cwd=LEMO)
        chay("ffmpeg", "-y", "-v", "error", "-i", ra / "bia_0.jpg", "-vf", f"scale={'1080:1920' if a.doc else '1280:720'}:flags=lanczos", "-q:v", "2", doan / "bia.jpg")
        print(doan / "bia.jpg"); return
    d = du_lieu(doan); (trang / "data.json").write_text(json.dumps(d, ensure_ascii=False))
    if d.get("uoc_luong"):
        if a.viec == "video": sys.exit("Chưa có giọng (voice-parts/timing.json), chưa dựng video được")
        print("Chưa có giọng: mốc giờ là ước lượng", file=sys.stderr)
    if khuc and not 0 <= a.tu < (a.den or d["dai"]) <= d["dai"]:
        sys.exit(f"Khúc cắt phải nằm trong 0 tới {d['dai']} giây")
    qs = "&".join((["doc=1"] if a.doc else []) + ([f"phan={quote(a.phan)}"] if a.doc and a.phan else []) + ([f"tu={a.tu}", f"den={a.den or d['dai']}"] if khuc else [])); q = ["--q", qs] if qs else []
    if a.viec == "kiem":
        r = subprocess.run(["node", str(DAY / "kiem.mjs"), str(trang), co, qs], capture_output=True, text=True, env={**os.environ, "LEMO_DIR": str(LEMO)})
        dong = next((x for x in r.stdout.splitlines() if x.startswith("KIEM ")), None)
        if not dong: sys.exit(f"Trang lỗi:\n{r.stdout}{r.stderr}")
        k = json.loads(dong[5:]); loi, xem = loi_hinh(k); (loi if a.nhip else xem).extend(nhip_canh(k))
        for x in loi: print("LỖI ", x)
        for x in xem: print("XEM ", x)
        print(f"{ten}: {len(loi)} lỗi, {len(xem)} chỗ nên nhìn lại"); sys.exit(1 if loi else 0)
    if a.viec == "anh":
        dau, cuoi = a.tu, a.den or d["dai"]
        giay = a.giay or [f"{x + 1:.2f}" for x in range(0, max(1, int(cuoi - dau)), 2)]
        anh = ra / f"anh-{ten}"; shutil.rmtree(anh, ignore_errors=True)
        chay("node", LEMO / "core/render/still.mjs", trang, *giay, "--out", anh, "--size", co, *q, cwd=LEMO)
        # tối đa 24 ảnh mỗi bảng, để còn đọc được
        for n, i in enumerate(range(0, len(giay), 24), 1):
            chay(LEMO / ".venv/bin/python", LEMO / "core/render/sheet.py", ra / f"bang-{ten}{'' if n == 1 else f'-{n}'}.jpg", *[anh / f"t_{g}.jpg" for g in giay[i:i + 24]], "--cols", "6" if a.doc else "4", "--w", "300" if a.doc else "480", cwd=LEMO)
        return
    cam = ra / f"cam-{ten}.mp4"; tron = ra / f"tron-{ten}.wav"
    chay("node", LEMO / "core/render/video.mjs", trang, "--fps", "30", "--workers", a.workers, "--out", cam, "--size", co, *q, cwd=LEMO)
    chay(LEMO / ".venv/bin/python", DAY / "am_thanh.py", doan, tron, env={**os.environ, "LEMO_DIR": str(LEMO)})
    if khuc:
        cat = ra / f"tron-{ten}-cat.wav"
        chay("ffmpeg", "-y", "-v", "error", "-ss", a.tu, "-to", a.den or d["dai"], "-i", tron, cat); tron = cat
    chay("sh", LEMO / "core/render/mux.sh", cam, tron, ra / f"video-{ten}.mp4", "30", "0", env={**os.environ, "LEMO_COLOR": "bt709"})


if __name__ == "__main__":
    main()
