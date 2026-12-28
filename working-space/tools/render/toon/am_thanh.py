#!/usr/bin/env python3
"""Trộn giọng + nhạc nền + tiếng động: am_thanh.py <thư mục đoạn> <ra.wav>

Nhạc và tiếng động đều tự tổng hợp bằng phép tính, không dùng mẫu thu sẵn nên không vướng bản quyền.
am.json: "tieng" = [câu, cụm chữ, tên tiếng, độ to]; "tat_nhac" = [câu, cụm chữ]: nhạc tắt ngay trước cụm đó, hết câu mới vào lại (R7).
"""
import json, os, re, subprocess, sys, unicodedata
from pathlib import Path
import numpy as np
sys.path.insert(0, str(Path(os.environ.get("LEMO_DIR", Path.home() / "lemo-opuscar")) / "core/audio"))
import sfx
from dung import du_lieu

SR = 48000
rng = np.random.default_rng(7)
giay = lambda d: np.arange(int(d * SR)) / SR


def sach(s): return re.sub(r"[\W_]", "", unicodedata.normalize("NFC", s.lower()))


def luc(d, cau, cum):
    w = d["cau"][cau - 1]["tu"]; c = [sach(x) for x in cum.split()]
    for i in range(len(w) - len(c) + 1):
        if [sach(x["w"]) for x in w[i:i + len(c)]] == c: return w[i]["t"]
    sys.exit(f'câu {cau} không có cụm "{cum}"')


def gay(m, d=.7, v=1.0):   # một nốt gảy kiểu đàn dây nhỏ
    f, t = 440 * 2 ** ((m - 69) / 12), giay(d)
    x = sum(np.sin(2 * np.pi * f * k * t * (1 + .0003 * k * k)) / k ** 1.5 * np.exp(-t * (3.2 + 1.9 * k)) for k in range(1, 9))
    return x * np.minimum(1, t / .003) * np.minimum(1, (d - t) / .03) * v


def tram(m, d=.4, v=1.0):
    f, t = 440 * 2 ** ((m - 69) / 12), giay(d)
    return (np.sin(2 * np.pi * f * t) + .3 * np.sin(4 * np.pi * f * t)) * np.exp(-t * 6) * np.minimum(1, t / .006) * np.minimum(1, (d - t) / .03) * v


def nhac(dai):   # điệu nhún nhảy, giọng Đô trưởng, 94 nhịp/phút (chậm theo giọng), vòng 4 ô
    b = 60 / 94; x = np.zeros(int((dai + 2) * SR)); vong = [(48, [60, 64, 67]), (45, [60, 64, 69]), (53, [60, 65, 69]), (55, [59, 62, 67])]
    giai = [[76, None, 79, 76, None, 74, 72, None], [72, None, 76, 72, None, 69, None, None], [77, None, 81, 77, 76, None, 74, None], [74, 76, None, 74, 71, None, None, None]]
    def dat(s, at, g):
        i = int(at * SR)
        if i < len(x): s = s[:len(x) - i]; x[i:i + len(s)] += s * g
    for o in range(int(dai / (4 * b)) + 1):
        goc, hop = vong[o % 4]; t0 = o * 4 * b
        for k in range(4):
            dat(tram(goc - (5 if k == 2 else 0)), t0 + k * b, .5 if k % 2 == 0 else 0)
            if k % 2:
                for j, m in enumerate(hop): dat(gay(m, .35), t0 + k * b + j * .008, .16)
            dat(sfx.hp(rng.standard_normal(int(.04 * SR)), 6000) * np.exp(-giay(.04) * 110), t0 + (k + .5) * b, .03)
        if o % 4 != 3 or o % 8 == 3:
            for k, m in enumerate(giai[o % 4]):
                if m: dat(gay(m, .6), t0 + k * b / 2, .2)
    return x[:int(dai * SR)]


def tieng(ten):
    if ten == "bup": return sfx.pop()
    if ten == "chuong": return sfx.ding()
    if ten == "uych": return sfx.thump()
    if ten == "sat": return sfx.crash() * .7
    if ten == "giay": return sfx.whoosh(.3)
    if ten == "nay": return tram(64, .12) * .8
    if ten == "xu":
        x = np.zeros(int(1.2 * SR))
        for i in range(9): s = sfx.click(1.6 + .1 * (i % 3)); k = int(i * .07 * SR); x[k:k + len(s)] += s[:len(x) - k]
        return x
    if ten == "but":
        t = giay(.7); return sfx.bp(rng.standard_normal(len(t)), 2500, 7000) * np.abs(np.sin(2 * np.pi * 4.2 * t)) ** 2 * np.minimum(1, (.7 - t) / .1) * .5
    if ten == "reo":   # tiếng đám đông: nhiều giọng "a" lệch nhau + tạp âm
        t = giay(1.5); x = np.zeros(len(t))
        for _ in range(40):
            f = rng.uniform(140, 420) * (1 + .12 * np.minimum(1, t / .4)) * (1 + .012 * np.sin(2 * np.pi * rng.uniform(4, 7) * t + rng.uniform(0, 6)))
            p = 2 * np.pi * np.cumsum(f) / SR + rng.uniform(0, 6); x += sum(np.sin(p * k) / k for k in range(1, 6))
        x = sfx.bp(x, 500, 1500) / 6 + sfx.bp(rng.standard_normal(len(t)), 600, 2400) * .5
        return x / np.abs(x).max() * np.minimum(1, t / .15) * np.minimum(1, (1.5 - t) / .7)
    sys.exit(f"không có tiếng '{ten}'")


def main():
    doan, ra = Path(sys.argv[1]), Path(sys.argv[2]); d = du_lieu(doan); n = int(d["dai"] * SR)
    cau_hinh = json.loads((doan / "am.json").read_text()) if (doan / "am.json").exists() else {"tieng": [], "tat_nhac": []}
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", str(doan / "voice.mp3"), "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True, check=True).stdout
    g = np.zeros(n); v = np.frombuffer(raw, np.float32)[:n]; g[:len(v)] = v; g *= .8 / np.abs(g).max()
    he = np.ones(n)
    for c, cum in cau_hinh["tat_nhac"]:
        a = int((luc(d, c, cum) - .3) * SR); b = int((d["cau"][c - 1]["tu"][-1]["het"] + .15) * SR); he[max(0, a):b] = 0
    he = np.convolve(np.pad(he, 2400, mode="edge"), np.ones(4801) / 4801, "valid")[:n]     # tắt và vào lại trong 0,1 giây
    noi = np.convolve(np.abs(g), np.ones(9600) / 9600, "same"); ne = 1 - .5 * np.clip(noi / .05, 0, 1)    # nhạc lùi xuống khi có giọng
    m = nhac(d["dai"]); m *= .2 / np.abs(m).max() * he * ne
    m[-int(.8 * SR):] *= np.linspace(1, 0, int(.8 * SR))
    x = np.zeros(n)
    for c, cum, ten, to in cau_hinh["tieng"]:
        s = tieng(ten); s = s / max(1e-9, np.abs(s).max()) * to * .45; i = int(luc(d, c, cum) * SR); s = s[:n - i]; x[i:i + len(s)] += s
    db = lambda y: 20 * np.log10(np.sqrt(np.mean(y ** 2)) + 1e-9)
    print(f"giọng {db(g):.1f} dB, nhạc {db(m):.1f} dB, tiếng động {db(x):.1f} dB")
    tong = g + m + x; tong *= .9 / max(.9, np.abs(tong).max())
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", "-ac", "2", str(ra)], input=tong.astype(np.float32).tobytes(), check=True)


if __name__ == "__main__":
    main()
