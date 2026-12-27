// Khung hình tĩnh thử kiểu hình (chưa phải tập 1). Bộ vẽ toon.js, eye/mouth/hand gọi thẳng từ Lemo-Opuscar (MIT), không chép vào repo.
import { hash } from '/core/lib.js';
import { init, frame, push, pop, translate, rotate, scale, shape, fillOnly, stroke, ell, arc, spline, rr, rect, noodle, dot, text, zoom, S, W, H, INK } from '/styles/scifi-toon/demo/toon.js';
import { eye, mouth } from '/styles/scifi-toon/demo/chars.js';
const RED = '#B3261E', SK1 = '#F0CFA8', SK1s = '#DDB48A', SK2 = '#D9A273', SK2s = '#BF8557';
const g = init(document.getElementById('c'));
const F = s => `${s}px Hand`;
const paper = document.createElement('canvas'); paper.width = W; paper.height = H;
{ const c = paper.getContext('2d'), d = c.createImageData(W, H);
  for (let i = 0; i < W * H; i++) { const x = i % W, y = (i / W) | 0, v = (hash(x * 12.9898 + y * 78.233) - .5) * 7 + 2.5 * Math.sin(x / 97 + Math.sin(y / 61)) ; d.data.set([244 + v, 239 + v, 228 + v, 255], i * 4); }
  c.putImageData(d, 0, 0); }
const limb = (a, b, bend, w0, w1, fill, lw = 7) => shape(noodle(a, b, bend, w0, w1), { fill, lw });
const hatch = (x, y, w, n) => { for (let i = 0; i < n; i++) { const u = x - w / 2 + i / n * w; stroke([[u, y], [u - 16, y + 13]], 3, { line: '#8d8577' }); } };
// bàn tay tròn, ngón ngắn: open = xoè, không thì nắm
const hand = (x, y, a, r, col, { fist = false } = {}) => { push(); translate(x, y); rotate(a);
  if (fist) { shape(ell(0, 0, r, r * .95), { fill: col, lw: 6 }); for (const k of [-.4, 0, .4]) stroke([[r * .35, k * r], [r * .8, k * r]], 3.5); }
  else { for (const k of [-.75, 0, .75]) shape(noodle([0, k * r * .5], [r * 1.45, k * r * 1.05], 0, r * .72, r * .62), { fill: col, lw: 6 }); shape(noodle([0, 0], [r * .3, -r * 1.35], 0, r * .7, r * .62), { fill: col, lw: 6 }); fillOnly(ell(0, 0, r * .95, r * .85), col); stroke(arc(0, 0, r * .98, r * .88, 1.9, 4.2), 6); }
  pop(); };
const ball = (x, y, r) => shape(ell(x, y, r, r), { fill: '#F7F3E6', lw: 5, shade: () => { stroke(arc(x - r * 1.1, y, r, r, -1, 1), 3); } });

// tay liền một khối: vai, khuỷu, cổ tay trên một đường cong, không lộ khớp nối
const arm = (pts, w, fill) => { const c = spline(pts, false); stroke(c, w * zoom() + 14, { boil: .4 }); S.sid--; stroke(c, w * zoom(), { boil: .4, line: fill }); };
function san() {   // sân quần vợt, nét nhạt để không tranh với nhân vật
  const L = { line: '#B9B09C' };
  fillOnly([[70, 944], [1380, 940], [1290, 800], [190, 800]], '#E3E3CB', { boil: .5 });
  stroke([[190, 800], [1290, 800]], 4, L);
  for (const x of [215, 1262]) stroke([[x, 806], [x, 560]], 9, L);
  stroke([[215, 572], [740, 590], [1262, 572]], 10, L);
  for (let x = 250; x < 1250; x += 38) stroke([[x, 588], [x, 780]], 2, L);
  for (let y = 622; y < 790; y += 36) stroke([[215, y], [1262, y]], 2, L);
}
function xuan() {   // đứng ưỡn ngực, tung banh, đắc ý
  push(); translate(800, 940); scale(1.24);
  hatch(0, 4, 230, 16);
  for (const [x, f, b] of [[-26, -46, 6], [26, 40, -6]]) { limb([x, -170], [f, -20], b, 34, 26, SK2); shape(spline([[f - 18, 2], [f - 14, -22], [f + 14, -22], [f + 44, -6], [f + 44, 3]]), { fill: SK2, lw: 6 }); }
  shape(spline([[-56, -238], [58, -238], [66, -170], [62, -118], [8, -122], [2, -150], [-6, -122], [-64, -118], [-66, -180]]), { fill: '#A79C7C', lw: 7 });
  arm([[-40, -340], [-82, -306], [-106, -258], [-84, -226], [-52, -214]], 27, SK2);
  arm([[36, -340], [84, -318], [122, -306], [134, -340], [130, -384]], 27, SK2); hand(130, -390, -1.5, 18, SK2);
  shape(spline([[-34, -376], [-60, -350], [-58, -290], [-56, -226], [0, -220], [58, -226], [66, -300], [58, -352], [34, -376], [0, -350]]), { fill: '#F7F3E6', lw: 7, shade: () => fillOnly(rect(-90, -380, 48, 170), '#DDD5C0', { boil: .4 }) });
  shape(noodle([2, -362], [6, -400], 0, 30, 30), { fill: SK2, lw: 6 });
  push(); translate(4, -474); rotate(-.09);
  shape(ell(84, 8, 14, 22), { fill: SK2, lw: 6 });
  shape(spline([[-30, -94], [40, -94], [80, -50], [84, 20], [54, 78], [4, 106], [-44, 84], [-78, 24], [-78, -46]]), { fill: SK2, lw: 7, shade: () => fillOnly(spline([[100, -60], [56, 0], [44, 70], [0, 112], [110, 110]]), SK2s, { boil: .4 }) });
  // tóc đỏ hoe, vuốt ngược
  shape(spline([[-82, -34], [-96, -92], [-58, -136], [-8, -128], [30, -162], [58, -132], [96, -136], [88, -98], [112, -78], [92, -44], [88, -10], [66, -52], [10, -70], [-44, -62]]), { fill: '#C8683A', lw: 7, shade: () => { fillOnly(spline([[60, -140], [120, -110], [96, 0], [66, -50]]), '#A64F28', { boil: .4 }); } });
  stroke(spline([[-60, -84], [-20, -108], [30, -112]], false), 4); stroke(spline([[-20, -80], [20, -92], [56, -88]], false), 4);
  eye(-42, -4, 24, 25, { lid: .3, look: [-.6, .25], pupil: 5.5, skin: SK2 }); eye(14, -4, 28, 27, { lid: .24, look: [-.6, .25], pupil: 5.5, skin: SK2 });
  stroke(spline([[-68, -34], [-44, -44], [-24, -32]], false), 9); stroke(spline([[-8, -42], [18, -58], [44, -44]], false), 9);
  stroke(spline([[-20, 4], [-36, 30], [-18, 36]], false), 5);
  mouth(-12, 56, 66, { o: .34, sm: 1, skew: .3, lw: 6, tongue: false });
  pop();
  hand(-54, -214, .1, 18, SK2, { fist: true });
  ball(136, -462, 21); stroke(arc(136, -462, 36, 40, .5, 1.1), 3, { line: '#8d8577' }); stroke(arc(136, -462, 36, 40, 2.0, 2.6), 3, { line: '#8d8577' });
  // giỏ banh
  for (const [x, y] of [[126, -76], [158, -84], [190, -76], [142, -98], [174, -100]]) ball(x, y, 19);
  shape([[98, -70], [218, -70], [204, 2], [112, 2]], { fill: '#C9A66B', lw: 6, shade: () => { for (let i = 0; i < 8; i++) { stroke([[90 + i * 18, -70], [100 + i * 14, 4]], 3); } stroke([[90, -46], [230, -46]], 3); stroke([[90, -22], [230, -22]], 3); } });
  pop();
}
function bang() {   // thang hạng; bậc giữa để trống vì chưa kể tới
  const x0 = 1450, x1 = 1800, ys = [250, 385, 520, 655, 790], tx = ['Vĩ nhân', '?', '?', 'Nhặt banh', 'Không nhà'];
  stroke([[x0, 190], [x0 - 4, 930]], 8); stroke([[x1, 190], [x1 + 4, 930]], 8);
  ys.forEach((y, i) => { if (i === 3) fillOnly(rect(x0 + 8, y - 82, x1 - x0 - 16, 78), '#EAD9A8', { boil: .5 }); stroke([[x0, y], [x1, y]], 7); text(tx[i], (x0 + x1) / 2, y - 40, { font: F(62), fill: i === 1 || i === 2 ? '#8d8577' : INK }); });
}
window.DUR = 1;
window.render = t => {
  frame(t, { amp: 1.6 }); g.drawImage(paper, 0, 0);
  san(); bang(); xuan();
  text('Xuân Tóc Đỏ, 25 tuổi', 90, 96, { font: F(92), align: 'left' });
  text('nghề nghiệp: nhặt banh', 94, 178, { font: F(58), align: 'left' });
  // nét đỏ = mình đùa thêm
  text('có tiến bộ!', 1190, 300, { font: F(66), fill: RED, rot: -.06 });
  stroke(spline([[1265, 345], [1330, 420], [1350, 520], [1432, 606]], false), 6, { line: RED }); stroke([[1392, 602], [1434, 610], [1432, 566]], 6, { line: RED });
};
document.fonts.load('60px Hand', 'Vĩ nhân đỏ tuổi').then(() => { window.READY = true; });
