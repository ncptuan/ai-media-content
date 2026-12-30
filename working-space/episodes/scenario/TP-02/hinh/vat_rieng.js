// Đồ vật và nơi chốn riêng của TP-02. Nơi chốn vẽ nhạt (R4.3), mặt đất ở y = 944.
// Đồ cầm tay: toạ độ là chỗ tay nắm, gọi trong cam/cam_sau của dien() thì dùng P.tt[1], P.tp[1].
import { g, getM, push, pop, translate, rotate, scale, shape, fillOnly, stroke, ell, arc, spline, rect, rr, noodle, dot, text } from '/styles/scifi-toon/demo/toon.js';
import { NHAT, XAM } from './giay.js';

const L = { line: NHAT }, F = c => `${c}px Hand`;
const nhat = (p, fill = '#E8E1CE', lw = 6) => shape(p, { fill, line: NHAT, lw });
const dat = (mau = '#E2DAC6') => { fillOnly([[60, 1000], [1860, 1000], [1780, 880], [140, 880]], mau, { boil: .5 }); stroke([[140, 880], [1780, 880]], 4, L); };
const sao = (x, y, r, fill = '#E9CF72') => { const p = []; for (let i = 0; i < 8; i++) { const k = i % 2 ? r * .4 : r, a = i * Math.PI / 4; p.push([x + Math.cos(a) * k, y + Math.sin(a) * k]); } shape(p, { fill, line: NHAT, lw: 3 }); };
const may = (x, y, s = 1, fill = '#EDE8DA') => { push(); translate(x, y); scale(s); nhat(spline([[-120, 20], [-90, -22], [-44, -18], [-12, -56], [44, -48], [62, -16], [112, -18], [124, 22], [0, 34]]), fill, 5); pop(); };

// ======== đồ vật ========
export function liem(x, y, a = 0, s = 1) {   // liềm đá lửa xám, lưỡi răng cưa; (x, y) là chỗ nắm cán
  push(); translate(x, y); rotate(a); scale(s); shape(rr(-9, -96, 18, 130, 8), { fill: '#8C5A36', lw: 5 });
  const p = [...arc(-62, -92, 74, 96, -Math.PI * .98, 0, 18)]; for (let i = 0; i <= 8; i++) { const k = i / 8; p.push([12 - k * 138, -92 - Math.sin(k * Math.PI) * 52 + (i % 2 ? 15 : 0)]); }
  shape(p, { fill: '#A9ADB0', lw: 6 }); pop();
}
const quan = () => { shape(spline([[-46, -34], [0, -52], [46, -34], [56, 40], [30, 82], [0, 92], [-30, 82], [-56, 40]]), { fill: '#F4F1E8', lw: 6 }); stroke(spline([[-52, 6], [0, 40], [48, -4]], false), 4); stroke(spline([[-46, 48], [6, 66], [52, 30]], false), 4); };
export function be_ta(x, y, s = 1, khoc = 0) {   // em bé quấn tã; khoc = 1 thì há miệng khóc
  push(); translate(x, y); scale(s); quan(); shape(ell(0, -58, 36, 34), { fill: '#EBC5A0', lw: 6 }); stroke([[-6, -90], [2, -104], [12, -94]], 4);
  stroke(arc(-13, -60, 8, 5, 0, Math.PI, 8), 4); stroke(arc(15, -60, 8, 5, 0, Math.PI, 8), 4);
  if (khoc) shape(ell(1, -42, 9, 11), { fill: '#4A1A2A', lw: 4 }); else stroke(arc(1, -46, 9, 6, .2, Math.PI - .2, 8), 4); pop();
}
export function da_ta(x, y, s = 1) {   // cục đá quấn tã: gói y như em bé, thò ra là đá
  push(); translate(x, y); scale(s); quan(); shape([[-34, -38], [-42, -68], [-20, -96], [12, -100], [38, -80], [40, -46], [6, -38]], { fill: '#8D8a84', lw: 6 }); stroke([[-16, -82], [-4, -68], [-12, -56]], 4); stroke([[18, -84], [28, -66]], 3); pop();
}
export function ta_trong(x, y, s = 1) { push(); translate(x, y); scale(s); shape(spline([[-58, 50], [-30, 24], [6, 36], [40, 22], [62, 54], [30, 70], [-4, 58], [-38, 70]]), { fill: '#F4F1E8', lw: 5 }); stroke(spline([[-34, 48], [4, 54], [40, 42]], false), 3.5); pop(); }
export function da_tang(x, y, s = 1, a = 0) { push(); translate(x, y); rotate(a); scale(s); shape([[-62, 10], [-48, -42], [-4, -58], [46, -40], [64, 8], [30, 46], [-34, 42]], { fill: '#A8A39A', lw: 6, shade: () => fillOnly([[10, -70], [90, -70], [90, 60], [30, 60]], '#8D8a84', { boil: .4 }) }); stroke([[-26, -20], [-6, -6], [-14, 16]], 4); pop(); }
export function khien(x, y, s = 1) { push(); translate(x, y); scale(s); shape(ell(0, 0, 80, 80), { fill: '#C9963F', lw: 8 }); shape(ell(0, 0, 52, 52), { fill: '#E3B23C', lw: 5 }); shape(ell(0, 0, 15, 15), { fill: '#8C5A36', lw: 5 }); pop(); }
export function giao(x, y, a = 0) { push(); translate(x, y); rotate(a); shape(rect(-6, -200, 12, 260), { fill: '#A9713F', lw: 4 }); shape([[-18, -196], [0, -256], [18, -196], [0, -184]], { fill: '#A9ADB0', lw: 5 }); pop(); }
export function chuong_am(x, y, t, s = 1) { push(); translate(x, y); scale(s); const k = 1 + .08 * Math.sin(t * 14); for (let i = 0; i < 7; i++) { const a = -Math.PI + i * Math.PI / 6; stroke([[Math.cos(a) * 60 * k, Math.sin(a) * 60 * k], [Math.cos(a) * 104 * k, Math.sin(a) * 104 * k]], 8); } pop(); }   // tia ồn
export function binh_sua(x, y, s = 1) { push(); translate(x, y); scale(s); shape(spline([[-26, 40], [-30, -20], [-12, -38], [-14, -56], [14, -56], [12, -38], [30, -20], [26, 40]]), { fill: '#FBF7EA', lw: 6 }); shape(ell(0, -64, 12, 12), { fill: '#C9828C', lw: 4 }); pop(); }
export function ly_thuoc(x, y, t, s = 1) { push(); translate(x, y); scale(s); shape([[-34, -60], [34, -60], [20, 0], [6, 6], [6, 34], [30, 42], [-30, 42], [-6, 34], [-6, 6], [-20, 0]], { fill: '#C9963F', lw: 6 }); fillOnly([[-28, -52], [28, -52], [20, -30], [-20, -30]], '#8FA05A', { boil: .5 }); for (const k of [0, 1, 2]) { const v = (t * 40 + k * 30) % 90; shape(ell(-14 + k * 14 + 5 * Math.sin(t * 3 + k), -76 - v, 8, 8), { fill: '#D6DDD0', lw: 3 }); } pop(); }
export function set(x, y, a = 0, s = 1) {   // lưỡi tầm sét, cầm ở giữa
  push(); translate(x, y); rotate(a); scale(s); shape([[18, -130], [-42, 4], [-4, 0], [-30, 128], [46, -26], [6, -20], [52, -130]], { fill: '#F0D24A', lw: 6 }); pop();
}
export function chop(x, y1, y2, s = 1) {   // tia chớp từ trên xuống
  const h = y2 - y1; push(); translate(x, y1); shape([[0, 0], [-30 * s, h * .52], [6 * s, h * .48], [-24 * s, h], [44 * s, h * .38], [10 * s, h * .42], [38 * s, 0]], { fill: '#F0D98A', lw: 5 }); pop();
}
export function sam(x, y, t, s = 1) { may(x, y, s, '#B7BDC4'); stroke([[x - 60 * s, y + 54 * s], [x - 40 * s, y + (80 + 8 * Math.sin(t * 20)) * s], [x - 18 * s, y + 58 * s]], 6); }
export function de_dong(x, y, s = 1, a = 0) { push(); translate(x, y); rotate(a); scale(s); shape([[-96, -40], [62, -40], [96, -20], [50, -8], [30, 4], [34, 34], [62, 46], [62, 60], [-62, 60], [-62, 46], [-34, 34], [-30, 4], [-50, -10], [-96, -20]], { fill: '#B07A45', lw: 7 }); pop(); }
export function cong_dong(x, y, k = 1, s = 1) {   // cổng đồng; k = 1 là đóng kín; (x, y) là chân cổng
  push(); translate(x, y); scale(s); shape([[-300, 0], [-300, -420], ...arc(0, -420, 300, 130, Math.PI, Math.PI * 2, 24), [300, 0], [250, 0], [250, -400], [-250, -400], [-250, 0]], { fill: '#8C5A36', lw: 8 });
  for (const q of [-1, 1]) { const w = 250 * (.25 + .75 * k), x0 = q * 250; shape(rect(Math.min(x0, x0 - q * w), -400, w, 400), { fill: '#B07A45', lw: 7 }); for (let j = -350; j < -20; j += 90) for (let i = 1; i < 4; i++) dot(x0 - q * w * i / 4, j, 8); }
  pop();
}
export function dinh_ba(x, y, a = 0, s = 1) { push(); translate(x, y); rotate(a); scale(s); shape(rect(-7, -200, 14, 290), { fill: '#B07A45', lw: 4 }); stroke([[-48, -268], [-48, -204], [48, -204], [48, -268]], 13); stroke([[0, -204], [0, -286]], 13); pop(); }
export function riu(x, y, a = 0, s = 1) { push(); translate(x, y); rotate(a); scale(s); shape(rr(-9, -150, 18, 190, 8), { fill: '#A9713F', lw: 5 }); shape([[6, -150], [34, -156], [76, -202], [94, -168], [100, -130], [92, -92], [72, -62], [36, -108], [6, -112]], { fill: '#A9ADB0', lw: 6 }); pop(); }
export function thanh_tham(x, y, chu_ = '?', a = 0) { push(); translate(x, y); rotate(a); shape(rect(-16, -150, 32, 160), { fill: '#D9C48E', lw: 5 }); shape(rr(-70, -250, 140, 104, 10), { fill: '#FBF7EA', lw: 6 }); text(chu_, 0, -182, { font: F(52) }); pop(); }   // thăm: TRỜI, BIỂN, ÂM PHỦ
export function ghe(x, y, s = 1, mau = '#C9963F') {   // chiếc ghế của vua các thần; (x, y) là chân ghế, mặt ghế ở y - 200*s
  push(); translate(x, y); scale(s);
  shape(spline([[-130, -200], [-140, -520], [-80, -590], [0, -610], [80, -590], [140, -520], [130, -200]], false), { fill: mau, lw: 8 }); shape(ell(0, -510, 40, 40), { fill: '#F0D98A', lw: 5 });
  shape(rr(-170, -220, 340, 52, 14), { fill: mau, lw: 8 }); for (const q of [-150, 150]) { shape(rect(q - 18, -170, 36, 170), { fill: mau, lw: 7 }); shape(rr(q - 34, -300, 68, 40, 16), { fill: mau, lw: 6 }); stroke([[q, -262], [q, -220]], 12); }
  pop();
}
export function goi_dua(x, y, s = 1) { push(); translate(x, y); scale(s); shape(spline([[-40, 34], [-46, -10], [-14, -24], [-22, -48], [22, -48], [14, -24], [46, -10], [40, 34]]), { fill: '#D8CDB0', lw: 6 }); stroke([[-18, -24], [18, -24]], 6); pop(); }   // túi gân lấy lại: chỉ vẽ cái túi buộc kín
export function ran(x0, y0, x1, y1, t, i, to = 1) {   // một cổ rắn từ (x0, y0) tới đầu ở (x1, y1)
  const lac = 16 * Math.sin(t * 3 + i * 1.7), hx = x1 + lac, hy = y1 + lac * .5, q = x1 < x0 ? -1 : 1;
  const c = spline([[x0, y0], [(x0 + hx) / 2 - q * 40 * to, (y0 + hy) / 2 + lac], [hx, hy]], false);
  stroke(c, 26 * to); stroke(c, 16 * to, { line: '#7E8F5A' });
  shape(ell(hx, hy, 30 * to, 22 * to), { fill: '#8FA05A', lw: 5 }); dot(hx - 9 * to, hy - 5 * to, 5 * to); dot(hx + 11 * to, hy - 5 * to, 5 * to);
  stroke([[hx + q * 28 * to, hy + 6 * to], [hx + q * 48 * to, hy + 10 * to], [hx + q * 58 * to, hy + 2 * to]], 3, { line: '#D9822B' });
}
export function typhoeus(x, y, t, s = 1) {   // quái vật trăm đầu rắn mọc từ vai, mắt có lửa
  push(); translate(x, y); scale(s);
  for (let i = 0; i < 22; i++) { const a = Math.PI * (.94 + i / 21 * 1.12), r = i % 2 ? 440 : 330, q = i < 11 ? -1 : 1; ran(q * 130, -330, r * Math.cos(a) * 1.15, -350 + r * Math.sin(a) * .95, t, i, i % 2 ? .85 : 1); }
  shape(spline([[-250, 0], [-200, -250], [-150, -360], [-60, -350], [60, -350], [150, -360], [200, -250], [250, 0]]), { fill: '#6F7F55', lw: 9, shade: () => fillOnly(rect(-260, -370, 130, 380), '#596842', { boil: .4 }) });
  shape(ell(0, -390, 88, 82), { fill: '#8FA05A', lw: 8 });
  for (const q of [-34, 34]) { shape(spline([[q - 24, -398], [q - 6, -430 - 8 * Math.sin(t * 11 + q)], [q + 4, -410], [q + 20, -434], [q + 24, -396], [q, -384]]), { fill: '#E9963A', lw: 4 }); dot(q, -398, 7); }
  shape(spline([[-42, -354], [0, -366], [42, -354], [24, -328], [-24, -328]]), { fill: '#4A1A2A', lw: 6 });
  pop();
}
export function lua(x, y, t, s = 1) { push(); translate(x, y); scale(s); const k = Math.sin(t * 9 + x); shape(spline([[-40, 0], [-30, -40], [-8, -30], [-4 + 8 * k, -84], [18, -40], [34, -54], [40, 0]]), { fill: '#E9963A', lw: 5 }); fillOnly(spline([[-18, -4], [0, -44 - 6 * k], [18, -4]]), '#F0D98A', { boil: .4 }); pop(); }
export function nguoi_nho(x, y, s, ve) { push(); translate(x, y); scale(s); ve(); pop(); }   // thu nhỏ cả một nhóm quanh gốc (x, y)

// ======== nơi chốn ========
export function troi_sao(t, y = 80) {   // trời phủ sao phía trên
  fillOnly(spline([[20, y + 190], [300, y + 60], [960, y - 30], [1620, y + 60], [1900, y + 190], [1900, -40], [20, -40]]), '#CBD1E0', { boil: .5 });
  for (let i = 0; i < 16; i++) sao(150 + i * 108, y + 40 + (i * 53 % 90) - 40 * Math.sin(i / 15 * Math.PI), 13 + (i % 3) * 4 + 2 * Math.sin(t * 3 + i));
}
export function mat_dat() {   // đồi đất thuở đầu
  nhat(spline([[60, 900], [360, 720], [640, 820], [980, 690], [1320, 830], [1600, 740], [1860, 900]], false), '#DDE0C4'); dat('#D9D7B8');
}
export function hon_mang(t, x = 960, y = 520) {   // Hỗn Mang: xoáy nhạt
  for (let j = 0; j < 4; j++) { const p = []; for (let i = 0; i <= 30; i++) { const a = i / 30 * 4.4 + j * Math.PI / 2 + t * .5, r = 30 + i * 13; p.push([x + Math.cos(a) * r, y + Math.sin(a) * r * .6]); } stroke(spline(p, false), 12, L); }
}
export function long_dat() {   // chỗ kín trong lòng Đất: hang đất tối, mặt đất ở phía trên
  stroke(spline([[60, 190], [500, 150], [960, 200], [1420, 150], [1860, 190]], false), 6, L);
  nhat(spline([[150, 940], [130, 620], [260, 380], [600, 290], [960, 270], [1340, 300], [1680, 400], [1800, 640], [1770, 940]]), '#B9AC96', 8);
  nhat(spline([[240, 940], [240, 660], [360, 460], [960, 370], [1560, 470], [1690, 680], [1680, 940]]), '#CDC2AC', 5);
  for (let i = 0; i < 12; i++) nhat(ell(200 + i * 140, 240 + (i * 37 % 50), 16, 11), '#D8CDB4', 3);
}
export function bui_cay(x, y, s = 1) { push(); translate(x, y); scale(s); shape(spline([[-190, 6], [-176, -70], [-128, -64], [-104, -138], [-48, -118], [0, -184], [46, -120], [108, -142], [126, -68], [178, -74], [190, 6]]), { fill: '#C6CC9E', lw: 6 }); for (const [a, b] of [[-96, -46], [-12, -92], [78, -50], [6, -30]]) stroke([[a - 16, b - 14], [a, b], [a + 16, b - 16]], 4); pop(); }   // chỗ phục kích, vẽ sau nhân vật để che chân
export function cung_dien() {   // điện trên mây: cột đá
  for (const x of [260, 500, 1420, 1660]) { nhat(rect(x - 38, 300, 76, 580), '#E8E1CE'); nhat(rect(x - 60, 270, 120, 34), '#DDD3BC'); for (const q of [-14, 14]) stroke([[x + q, 320], [x + q, 860]], 3, L); }
  nhat([[180, 270], [960, 120], [1740, 270]], '#E4DBC6'); dat();
}
export function bien_cret(t) {   // đảo Crete: biển phía trước, núi rậm rừng, hang sâu bên phải
  nhat(spline([[420, 880], [800, 520], [1100, 300], [1340, 420], [1540, 340], [1800, 880]], false), '#D5D9BC');
  for (let i = 0; i < 18; i++) { const x = 720 + (i * 137 % 960), y = 560 + (i * 71 % 250); nhat([[x - 34, y + 40], [x, y - 36], [x + 34, y + 40]], '#C3CB9C', 4); }
  nhat(spline([[1240, 880], [1270, 700], [1390, 640], [1510, 700], [1540, 880]], false), '#8D8577');
  dat('#E6DCC0');
  nhat(rect(100, 988, 1720, 100), '#D3E0DE');
  for (let i = 0; i < 12; i++) { const x = 160 + i * 140 + 10 * Math.sin(t * 2 + i), y = 1010 + (i % 3) * 22; stroke([[x, y], [x + 54, y]], 4, L); }
}
export function hang_sau() {   // trong hang trên núi
  nhat(spline([[140, 940], [150, 520], [380, 250], [760, 180], [1180, 190], [1560, 270], [1770, 540], [1780, 940]]), '#C9BEA8', 8);
  nhat(spline([[330, 940], [360, 600], [580, 390], [960, 330], [1340, 400], [1570, 610], [1600, 940]]), '#E2DAC6', 5);
  for (const [x, h] of [[520, 90], [760, 60], [1180, 80], [1430, 56]]) nhat([[x - 30, 300], [x, 300 + h], [x + 30, 300]], '#C9BEA8', 4);
  dat('#D8CFB8');
}
export function trong_bung(t) {   // "trong bụng": một căn phòng tròn ấm, không vẽ nội tạng
  nhat(ell(960, 610, 640, 390), '#E9CFC0', 9); nhat(ell(960, 620, 580, 340), '#F1DED0', 4);
  for (let i = 0; i < 7; i++) { const x = 480 + i * 160, y = 340 + (i % 3) * 40 + 8 * Math.sin(t * 2 + i); nhat(ell(x, y, 14, 14), '#E9CFC0', 3); }
  stroke([[500, 900], [1420, 900]], 6, L);
}
export function nui(x, y, w, h, mau = '#E4DBC6', tuyet = 1) { nhat(spline([[x - w / 2, y], [x - w * .18, y - h * .72], [x, y - h], [x + w * .2, y - h * .7], [x + w / 2, y]], false), mau); if (tuyet) nhat([[x - w * .08, y - h * .88], [x, y - h], [x + w * .09, y - h * .87], [x + w * .03, y - h * .83], [x - w * .02, y - h * .88]], '#FBF7EA', 4); }
export function hai_nui() { dat(); nui(450, 880, 660, 440, '#DDD3BC', 0); nui(1470, 880, 660, 440, '#D6DDD0'); text('OTHRYS', 450, 390, { font: F(56), fill: XAM }); text('OLYMPUS', 1470, 390, { font: F(56), fill: XAM }); }
export function parnassus() { nui(1180, 880, 1200, 640); dat('#D9D7B8'); }
export function olympus(t) { nui(960, 940, 1500, 520, '#E4DBC6'); for (const [x, y, s] of [[330, 560, 1], [1580, 600, 1.2], [780, 300, .7]]) may(x + 14 * Math.sin(t + x), y, s); dat(); }
export function tiec(x, y) { shape(ell(x, y, 330, 46), { fill: '#C9A06C', lw: 7 }); for (const q of [-170, 170]) stroke([[x + q, y + 40], [x + q, y + 180]], 16); for (const q of [-190, -60, 70, 200]) { shape(ell(x + q, y - 14, 52, 18), { fill: '#FBF7EA', lw: 5 }); shape(spline([[x + q - 32, y - 20], [x + q, y - 54], [x + q + 32, y - 20]]), { fill: '#E9CF72', lw: 4 }); } shape(spline([[x - 16, y - 20], [x - 26, y - 70], [x - 8, y - 92], [x - 10, y - 108], [x + 16, y - 108], [x + 14, y - 92], [x + 32, y - 70], [x + 22, y - 20]]), { fill: '#C9963F', lw: 5 }); }   // rượu tiên, đồ ăn thần
export function song_styx(t) { nhat(rect(100, 882, 1720, 110), '#C6D6E0'); for (let i = 0; i < 14; i++) { const x = 150 + i * 120 + 14 * Math.sin(t * 2 + i), y = 910 + (i % 3) * 24; stroke([[x, y], [x + 30, y - 8], [x + 60, y]], 4, L); } }
export function tartarus(t) {   // đáy sâu dưới âm phủ: vách đá tối
  fillOnly(rect(80, 150, 1760, 830), '#B8B2B8', { boil: .5 });
  for (let r = 0; r < 5; r++) for (let i = 0; i < 7; i++) { const x = 180 + i * 220 + (r % 2) * 100, y = 230 + r * 140; stroke([[x, y], [x + 70, y + 12], [x + 110, y - 4]], 5, L); }
  dat('#A8A2A8');
}
export function mat_cat_sau(t) {   // mặt cắt đất xuống Tartarus, để đo cái đe rơi (x giữa 960)
  stroke([[140, 210], [1780, 210]], 7); for (let j = 0; j < 3; j++) nhat(rect(140, 214 + j * 190, 1640, 190), ['#E2D8C2', '#D3C8B4', '#C4BAAC'][j], 3); nhat(rect(140, 784, 1640, 190), '#A8A2A8', 5);
  fillOnly(rect(850, 214, 220, 570), '#EFE8D6', { boil: .5 }); stroke([[850, 214], [850, 784]], 5); stroke([[1070, 214], [1070, 784]], 5);
}
