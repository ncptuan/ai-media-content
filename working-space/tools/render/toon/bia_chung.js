// Đồ nghề cho ảnh bìa (bia.js): nền màu có tia, chữ to viền dày, nhãn. Bìa phải nổi giữa hàng chục bìa khác nên không dùng nền giấy nhạt (R13).
import { g, getM, push, pop, translate, rotate, fillOnly, shape, rr } from '/styles/scifi-toon/demo/toon.js';
const DOC = new URLSearchParams(location.search).get('doc') === '1';
export const W = DOC ? 1080 : 1920, H = DOC ? 1920 : 1080;
export const VANG = '#FFD23F', DO_TUOI = '#E4572E', XANH = '#2E86AB', LA = '#3FA796', TIM = '#7B5EA7', CAM = '#F6913C', TRANG = '#FFFFFF', DEN = '#1B1420';
// nền một màu, tia sáng toả ra từ (cx, cy), thường đặt sau đầu nhân vật
export function nen_tia(mau, tia, cx = W / 2, cy = H / 2, n = 14) {
  fillOnly([[-60, -400], [W + 60, -400], [W + 60, H + 400], [-60, H + 400]], mau, { boil: 0 });   // thừa trên dưới vì bìa dọc bị hạ xuống
  const R = W + H; for (let i = 0; i < n; i++) { const a = i * 2 * Math.PI / n, b = a + Math.PI / n; fillOnly([[cx, cy], [cx + Math.cos(a) * R, cy + Math.sin(a) * R], [cx + Math.cos(b) * R, cy + Math.sin(b) * R]], tia, { boil: 0 }); }
}
// chữ to viền đen. x, y = tâm dòng chữ. Tự thu nhỏ nếu rộng quá `rong`; trả về cỡ chữ thật.
export function chu_to(s, x, y, co, { mau = TRANG, nghieng = 0, rong = W - 100 } = {}) {
  g.font = `${co}px Hand`; const w = g.measureText(s).width * 1.06; if (w > rong) co *= rong / w;
  push(); translate(x, y); rotate(nghieng); g.save(); g.setTransform(...getM());
  g.font = `${co}px Hand`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
  for (const [m, l] of [[DEN, .21], [mau, .045]]) { g.strokeStyle = m; g.lineWidth = co * l; g.strokeText(s, 0, 0); }   // viền đen, rồi viền cùng màu cho nét chữ dày lên
  g.fillStyle = mau; g.fillText(s, 0, 0); g.restore(); pop(); return co;
}
// nhãn nhỏ có nền, ví dụ "Phần 3/8"
export function nhan(s, x, y, co = 84, { mau = TRANG, chu = DEN, nghieng = 0 } = {}) {
  g.font = `${co}px Hand`; const w = g.measureText(s).width + co;
  push(); translate(x, y); rotate(nghieng); shape(rr(-w / 2, -co * .75, w, co * 1.5, 22), { fill: mau, lw: 9 });
  g.save(); g.setTransform(...getM()); g.font = `${co}px Hand`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = g.strokeStyle = chu; g.lineWidth = co * .04; g.strokeText(s, 0, 0); g.fillText(s, 0, 0); g.restore(); pop();
}
