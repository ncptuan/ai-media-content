// Giấy, chữ viết tay, màu. Chữ đen = theo truyện, chữ đỏ = đùa thêm (luật R6.1).
import { clamp, hash, back } from '/core/lib.js';
import { g, push, pop, translate, rotate, scale, stroke, text, getM, INK } from '/styles/scifi-toon/demo/toon.js';
// Sổ ghi việc xảy ra trên hình, cho lệnh `kiem` của dung.py: chữ nào hiện lúc nào, ở đâu, to bao nhiêu; nhân vật đổi dáng lúc nào.
export const SO = { bat: false, on: true, chu: new Map(), viec: new Set(), khung: [] };
const ghi_chu = (s, w, co, t0, mau) => {
  const M = getM(), P = [[0, -co * .42], [w, -co * .42], [w, co * .42], [0, co * .42]].map(([x, y]) => [M[0] * x + M[2] * y + M[4], M[1] * x + M[3] * y + M[5]]);
  const X = P.map(p => p[0]), Y = P.map(p => p[1]), h = { s, t0, do_: mau === DO, co: co * Math.hypot(M[0], M[1]), hop: [Math.min(...X), Math.min(...Y), Math.max(...X), Math.max(...Y)] };
  SO.viec.add(+t0.toFixed(2)); if (SO.on) { SO.chu.set(s + '|' + t0.toFixed(2), h); SO.khung.push(h); }
};
export const MUC = INK, DO = '#B3261E', NHAT = '#B9B09C', XAM = '#8D8577';
export function giay(W, H) {
  const cv = document.createElement('canvas'); cv.width = W; cv.height = H;
  const c = cv.getContext('2d'), d = c.createImageData(W, H);
  for (let y = 0, i = 0; y < H; y++) for (let x = 0; x < W; x++, i += 4) {
    const v = (hash(x * 12.9898 + y * 78.233) - .5) * 7 + 2.5 * Math.sin(x / 97 + Math.sin(y / 61));
    d.data[i] = 244 + v; d.data[i + 1] = 239 + v; d.data[i + 2] = 228 + v; d.data[i + 3] = 255;
  }
  c.putImageData(d, 0, 0); return cv;
}
// Chữ viết ra từ trái sang phải, bắt đầu ở giây t0. nay = bật lên một cái (cho câu đùa).
export function chu(s, x, y, co, t, t0, { mau = MUC, giua = false, nghieng = 0, nay = false, nhanh = .028 } = {}) {
  if (t < t0) return;
  const font = `${co}px Hand`; g.font = font;
  const w = g.measureText(s).width, p = nay ? 1 : clamp((t - t0) / Math.max(.18, s.length * nhanh));
  push(); translate(x, y); if (nghieng) rotate(nghieng); if (nay) { const k = .55 + .45 * back((t - t0) / .22, 2.4); scale(k); }
  if (giua) translate(-w / 2, 0);
  if (SO.bat && t > t0 + .3) ghi_chu(s, w, co, t0, mau);
  g.save(); g.setTransform(...getM()); g.beginPath(); g.rect(-20, -co, (w + 40) * p, co * 2); g.clip();
  text(s, 0, 0, { font, fill: mau, align: 'left' }); g.restore(); pop();
}
export const chuDo = (s, x, y, co, t, t0, o = {}) => chu(s, x, y, co, t, t0, { mau: DO, nay: true, nghieng: -.05, ...o });
// nét vẽ dần tới p (0..1)
export function net(pts, lw, p = 1, mau = MUC) {
  if (p <= 0) return; const n = Math.max(2, Math.ceil(pts.length * clamp(p))); stroke(pts.slice(0, n), lw, { line: mau });
}
export function bong(x, y, w) { for (let i = 0, n = Math.round(w / 15); i < n; i++) { const u = x - w / 2 + i * 15; stroke([[u, y], [u - 14, y + 12]], 3, { line: XAM }); } }
