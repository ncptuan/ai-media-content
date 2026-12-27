// Đồ vật và bối cảnh dùng lại được. Bối cảnh vẽ nhạt để không tranh với nhân vật (luật R4.3).
import { hash, back, clamp } from '/core/lib.js';
import { push, pop, translate, rotate, scale, shape, fillOnly, stroke, ell, arc, spline, rect, rr, text, INK } from '/styles/scifi-toon/demo/toon.js';
import { NHAT, XAM } from './giay.js';
const F = c => `${c}px Hand`;
export const banh = (x, y, r) => shape(ell(x, y, r, r), { fill: '#F7F3E6', lw: 5, shade: () => stroke(arc(x - r * 1.1, y, r, r, -1, 1), 3) });
export function vot(x, y, a) {
  push(); translate(x, y); rotate(a);
  shape(rr(-8, -70, 16, 100, 7), { fill: '#A9713F', lw: 5 });
  shape(ell(0, -126, 44, 58), { fill: '#F7F3E6', lw: 9, shade: () => { for (let i = -36; i <= 36; i += 14) stroke([[i, -190], [i, -60]], 2, { line: XAM }); for (let j = -176; j <= -76; j += 14) stroke([[-50, j], [50, j]], 2, { line: XAM }); } });
  pop();
}
export function huy_chuong(x, y, s = 1) {
  push(); translate(x, y); scale(s);
  shape([[-16, -52], [16, -52], [9, -14], [-9, -14]], { fill: '#4F74A8', lw: 5 });
  const p = []; for (let i = 0; i < 10; i++) { const r = i % 2 ? 15 : 31, a = -Math.PI / 2 + i * Math.PI / 5; p.push([Math.cos(a) * r, 12 + Math.sin(a) * r]); }
  shape(p, { fill: '#E3B23C', lw: 5 }); pop();
}
export function vong_nguyet_que(t) { for (const q of [-1, 1]) for (let i = 0; i < 5; i++) { const a = -.35 - i * .24, x = q * Math.cos(a) * 104, y = -46 + Math.sin(a) * 84; push(); translate(x, y); rotate(q * (a + 1.2)); shape(ell(0, 0, 10, 21, 16), { fill: '#8FA05A', lw: 4 }); pop(); } }
export function tim(x, y, s) { push(); translate(x, y); scale(s); shape(spline([[0, 24], [-28, -4], [-20, -26], [0, -12], [20, -26], [28, -4]]), { fill: '#D98C8C', lw: 5 }); pop(); }
export function xu(x, y, r = 24) { shape(ell(x, y, r, r), { fill: '#C99A5B', lw: 5, shade: () => fillOnly(rect(x - 6, y - 6, 12, 12), '#7A5A30', { boil: .3 }) }); }
export function be(x, y, w, h) { shape([[x - w / 2, y], [x + w / 2, y], [x + w / 2 + 16, y + h], [x - w / 2 - 16, y + h]], { fill: '#D8CFB8', lw: 7 }); shape(rect(x - w / 2 - 20, y - 4, w + 40, 26), { fill: '#EAE2CC', lw: 7 }); }
export function san_quan_vot() {
  const L = { line: NHAT };
  fillOnly([[70, 944], [1850, 940], [1730, 800], [190, 800]], '#E3E3CB', { boil: .5 }); stroke([[190, 800], [1730, 800]], 4, L);
  for (const x of [215, 1702]) stroke([[x, 806], [x, 560]], 9, L);
  stroke([[215, 572], [960, 592], [1702, 572]], 10, L);
  for (let x = 250; x < 1690; x += 38) stroke([[x, 590], [x, 780]], 2, L);
  for (let y = 622; y < 790; y += 36) stroke([[215, y], [1702, y]], 2, L);
}
export function bang_ty_so(x, y, a, b) {
  stroke([[x - 60, y + 80], [x - 60, y + 330]], 7, { line: XAM }); stroke([[x + 60, y + 80], [x + 60, y + 330]], 7, { line: XAM });
  shape(rr(x - 150, y - 80, 300, 160, 10), { fill: '#EFE8D6', lw: 7 }); stroke([[x, y - 78], [x, y + 78]], 5);
  text(a, x - 76, y + 24, { font: F(104) }); text(b, x + 76, y + 24, { font: F(104) }); text('Xuân', x - 76, y - 52, { font: F(46), fill: XAM }); text('Xiêm', x + 76, y - 52, { font: F(46), fill: XAM });
}
// đám đông nhìn từ sau lưng; hô = 0..1 thì nhảy lên và giơ tay
export function dam_dong(t, ho) {
  const M = ['#CFC4AB', '#BFB59C', '#D8CDB4'];
  for (let h = 0; h < 3; h++) for (let i = 0; i < 17; i++) {
    const r = hash(h * 31 + i * 7.3), x = 20 + i * 118 + (h % 2) * 58 + r * 20, nh = ho * 26 * Math.abs(Math.sin(t * 9 + r * 6)), y = 850 + h * 78 - nh, c = M[(i + h) % 3];
    if (ho > .1 && (i + h) % 2) for (const q of [-1, 1]) stroke(spline([[x + q * 34, y + 70], [x + q * 56, y + 10], [x + q * 46, y - 54 * ho]], false), 13, { line: INK });
    shape(spline([[x - 62, y + 200], [x - 52, y + 76], [x, y + 50], [x + 52, y + 76], [x + 62, y + 200]]), { fill: c, lw: 6 });
    shape(ell(x, y + 14, 36, 40), { fill: '#5B4D42', lw: 6 });
    if (r > .55) { shape(ell(x, y - 4, 56, 13), { fill: '#EFE8D6', lw: 5 }); shape(spline([[x - 32, y - 6], [x - 28, y - 38], [x + 28, y - 38], [x + 32, y - 6]]), { fill: '#EFE8D6', lw: 5 }); }
  }
}
export function phong_giam_nen() {
  for (let r = 0; r < 6; r++) for (let i = 0; i < 9; i++) if (hash(r * 9 + i) > .45) stroke([[330 + i * 150 + (r % 2) * 70, 300 + r * 90], [410 + i * 150 + (r % 2) * 70, 300 + r * 90]], 4, { line: '#D2C8B2' });
  fillOnly([[230, 944], [1690, 944], [1610, 820], [310, 820]], '#E2DAC6', { boil: .5 }); stroke([[310, 820], [1610, 820]], 4, { line: NHAT });
  shape(rr(1270, 330, 170, 130, 6), { fill: '#CBD8DA', line: NHAT, lw: 6 }); for (const x of [1312, 1355, 1398]) stroke([[x, 330], [x, 460]], 6, { line: NHAT });
}
export function song_sat(k) {   // song sắt sập xuống, k = 0..1
  if (k <= 0) return; const y = -1000 * (1 - k); push(); translate(0, y);
  shape(rect(250, 214, 1420, 30), { fill: '#77706A', lw: 6 }); shape(rect(250, 920, 1420, 30), { fill: '#77706A', lw: 6 });
  for (let x = 300; x < 1660; x += 132) shape(rect(x, 240, 17, 684), { fill: '#8C857E', lw: 5 }); pop();
}
export function sach_bia(x, y, s, a = 0) {
  push(); translate(x, y); rotate(a); scale(s);
  shape(rr(-168, -238, 350, 486, 8), { fill: '#E9E1CD', lw: 7 }); shape(rr(-180, -245, 344, 486, 8), { fill: '#7C9A92', lw: 8 }); stroke([[-150, -242], [-150, 238]], 5);
  text('Số Đỏ', 10, -90, { font: F(112), fill: '#FBF6E8' }); if (s > .8) text('Vũ Trọng Phụng', 10, 170, { font: F(44), fill: '#FBF6E8' }); stroke([[-100, -20], [120, -20]], 5, { line: '#FBF6E8' }); pop();
}
export function sach_mo(x, y, s, ve) {
  push(); translate(x, y); scale(s);
  for (const q of [-1, 1]) shape([...spline([[0, -230], [q * 120, -262], [q * 300, -250], [q * 440, -240]], false), ...spline([[q * 448, 210], [q * 300, 198], [q * 120, 196], [0, 226]], false)], { fill: '#FBF7EA', lw: 8 });
  stroke([[0, -228], [0, 224]], 5);
  for (const q of [-1, 1]) for (let i = 0; i < 8; i++) if (!(q > 0 && (i < 2 || i < 6))) stroke([[q > 0 ? 50 : -400, -170 + i * 44], [q > 0 ? 400 - hash(i) * 90 : -50 - hash(i + 9) * 90, -170 + i * 44]], 4, { line: '#C9C0AB' });
  ve(); pop();
}
export function ban_hoc(x, y) { shape(rect(x - 270, y - 26, 540, 30), { fill: '#C9A06C', lw: 7 }); for (const q of [-1, 1]) shape(rect(x + q * 230 - 13, y + 4, 26, 230), { fill: '#B58B58', lw: 6 }); }
export function chong_giay(x, y, n) { for (let i = 0; i < n; i++) shape(rect(x - 70 + hash(i) * 22, y - 14 - i * 13, 140, 13), { fill: i % 2 ? '#FBF7EA' : '#EFE8D6', lw: 4 }); }
