// Đồ vật và nơi chốn riêng của TP-01. Nơi chốn vẽ nhạt (R4.3), mặt đất ở y = 944.
// Đồ cầm tay: toạ độ là chỗ tay nắm, gọi trong cam/cam_sau của dien() thì dùng P.tt[1], P.tp[1].
// Sân quần công, phòng giam, sách, huy chương, xu, đám đông, bục: lấy ở do_vat.js.
import { g, getM, push, pop, translate, rotate, scale, shape, fillOnly, stroke, ell, arc, spline, rect, rr, noodle, dot, text } from '/styles/scifi-toon/demo/toon.js';
import { NHAT, XAM } from './giay.js';

const L = { line: NHAT }, F = c => `${c}px Hand`;
const nhat = (p, fill = '#E8E1CE', lw = 6) => shape(p, { fill, line: NHAT, lw });
const dat = (mau = '#E2DAC6') => { fillOnly([[60, 1000], [1860, 1000], [1780, 880], [140, 880]], mau, { boil: .5 }); stroke([[140, 880], [1780, 880]], 4, L); };

// ======== đồ vật ========
export function loa(x, y, s = 1, a = 0) {   // loa tôn, miệng loe về bên trái
  push(); translate(x, y); rotate(a); scale(s);
  shape([[10, -16], [-150, -64], [-150, 64], [10, 16]], { fill: '#C9B37A', lw: 7 });
  shape(ell(-150, 0, 20, 64), { fill: '#8C7A4C', lw: 6 }); shape(rr(6, -20, 26, 40, 8), { fill: '#77706A', lw: 5 }); pop();
}
export function du_nho(x, y, s = 1) {   // dù tí hon của bà Phó (c006)
  push(); translate(x, y); scale(s); stroke([[0, 0], [0, -200]], 7);
  shape([...arc(0, -190, 72, 56, Math.PI, Math.PI * 2, 20), [36, -176], [0, -190], [-36, -176]], { fill: '#E2B7A6', lw: 6 }); pop();
}
export function vi_to(x, y, s = 1) { push(); translate(x, y); scale(s); stroke(arc(0, 0, 36, 34, Math.PI, Math.PI * 2), 8); shape(rr(-74, 0, 148, 108, 16), { fill: '#8C5A36', lw: 7 }); stroke([[-74, 30], [74, 30]], 5); dot(0, 30, 10); pop(); }
export function cho_nho(x, y, s = 1) {
  push(); translate(x, y); scale(s);
  shape(ell(0, 0, 46, 32), { fill: '#F4EBDD', lw: 6 }); shape(ell(-38, -28, 28, 26), { fill: '#F4EBDD', lw: 6 });
  for (const q of [-58, -20]) shape(ell(q, -44, 10, 19), { fill: '#A9713F', lw: 4 });
  dot(-48, -30, 4); dot(-30, -30, 4); dot(-58, -18, 6); stroke(spline([[42, -10], [66, -30], [58, -48]], false), 6); pop();
}
export function chieu(x, y, w = 340) { shape([[x - w / 2 + 30, y - 30], [x + w / 2 - 30, y - 30], [x + w / 2, y + 26], [x - w / 2, y + 26]], { fill: '#DCC88F', lw: 6 }); for (let i = -w / 2 + 50; i < w / 2 - 30; i += 34) stroke([[x + i, y - 24], [x + i * 1.08, y + 20]], 2, { line: XAM }); }
export function chap(x, y) { shape(rr(x - 56, y - 62, 112, 62, 8), { fill: '#7A4A30', lw: 6 }); stroke([[x - 56, y - 40], [x + 56, y - 40]], 4); shape(ell(x, y - 40, 9, 9), { fill: '#C99A2B', lw: 4 }); }
export function o_den(x, y, a = .2) { push(); translate(x, y); rotate(a); stroke([[0, 0], [0, -250]], 7); shape(spline([[0, -246], [20, -150], [12, -70], [0, -52], [-12, -70], [-20, -150]]), { fill: '#3A3633', lw: 5 }); pop(); }
export function mia(x, y) { for (let i = 0; i < 6; i++) { push(); translate(x + i * 24, y); rotate((i - 2.5) * .05); shape(rect(-8, -250, 16, 250), { fill: '#B7B56A', lw: 4 }); for (const k of [-190, -125, -60]) stroke([[-8, k], [8, k]], 3); pop(); } stroke([[x - 30, y - 80], [x + 150, y - 80]], 9); }
export function phat_tran(x, y, a = 0) { push(); translate(x, y); rotate(a); shape(rect(-6, -90, 12, 120), { fill: '#A9713F', lw: 4 }); for (const k of [-2, -1, 0, 1, 2]) shape(noodle([0, -86], [k * 34, -172 + Math.abs(k) * 14], k * 10, 24, 8), { fill: '#B58B58', lw: 4 }); pop(); }
// tờ giấy có chữ: biên phạt, hợp đồng, giấy chưởng khế, truyền đơn, danh thiếp, bài quảng cáo, nghị định
export function to_giay(x, y, w, h, dong = [], { a = 0, co = 46, mau = '#FBF7EA' } = {}) {
  push(); translate(x, y); rotate(a); shape(rect(-w / 2, -h / 2, w, h), { fill: mau, lw: 6 });
  if (dong.length) dong.forEach((d, i) => text(d, 0, (i - (dong.length - 1) / 2) * co * 1.15 + co * .3, { font: F(co) }));
  else for (let j = -h / 2 + 22; j < h / 2 - 10; j += 22) stroke([[-w / 2 + 16, j], [w / 2 - 16, j]], 3, { line: XAM });
  pop();
}
export function to_bac(x, y, so = '5đ', a = 0, gap = 0) { push(); translate(x, y); rotate(a); const w = gap ? 60 : 130, h = gap ? 40 : 70; shape(rect(-w / 2, -h / 2, w, h), { fill: '#B9CDA8', lw: 5 }); text(so, 0, 14, { font: F(gap ? 34 : 46) }); pop(); }
export function chai_nuoc(x, y) { shape(spline([[x - 34, y], [x - 36, y - 90], [x - 12, y - 120], [x - 12, y - 150], [x + 12, y - 150], [x + 12, y - 120], [x + 36, y - 90], [x + 34, y]]), { fill: '#CBD8DA', lw: 6, shade: () => fillOnly(rect(x - 36, y - 62, 72, 62), '#C2B98A', { boil: .4 }) }); shape(rect(x - 14, y - 166, 28, 18), { fill: '#A9713F', lw: 4 }); }
export function la_thai_lai(x, y, s = 1) { push(); translate(x, y); scale(s); for (const a of [-.9, -.2, .5, 1.2]) { push(); rotate(a); shape(spline([[0, 0], [-18, -36], [0, -76], [18, -36]]), { fill: '#8FA05A', lw: 4 }); stroke([[0, -4], [0, -62]], 2.5); pop(); } pop(); }
export function mat_na(x, y, s = 1) { push(); translate(x, y); scale(s); shape(ell(0, 0, 50, 62), { fill: '#F7F3E6', lw: 6 }); for (const q of [-18, 18]) dot(q, -14, 7); shape([[-28, 20], [0, 12], [28, 20], [0, 28]], { fill: '#3A3633', lw: 3 }); pop(); }
export function may_anh(x, y, s = 1, loe = 0) { push(); translate(x, y); scale(s); shape(rr(-60, -40, 120, 86, 10), { fill: '#4A4440', lw: 6 }); shape(ell(0, 4, 30, 30), { fill: '#CBD8DA', lw: 6 }); shape(rect(20, -62, 30, 22), { fill: '#77706A', lw: 5 }); if (loe > 0) for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; stroke([[35 + Math.cos(a) * 26, -74 + Math.sin(a) * 26], [35 + Math.cos(a) * (26 + 44 * loe), -74 + Math.sin(a) * (26 + 44 * loe)]], 6, { line: '#E3B23C' }); } pop(); }
export function khan_tay(x, y, a = 0) { push(); translate(x, y); rotate(a); shape(spline([[-30, -10], [26, -18], [38, 30], [4, 56], [-24, 30]]), { fill: '#FBF7EA', lw: 5 }); stroke([[-14, 2], [22, 34]], 3, { line: XAM }); pop(); }
export function ken(x, y, a = 0) { push(); translate(x, y); rotate(a); shape([[0, -7], [130, -10], [180, -44], [180, 44], [130, 10], [0, 7]], { fill: '#D9B64A', lw: 6 }); for (const k of [44, 70, 96]) dot(k, -18, 6); pop(); }
export function vong_hoa(x, y, s = 1) {
  push(); translate(x, y); scale(s); for (const q of [-60, 60]) stroke([[q * .6, 60], [q * 1.4, 210]], 9);
  shape(ell(0, 0, 118, 130), { fill: '#8FA05A', lw: 7 }); shape(ell(0, 0, 58, 66), { fill: '#F4EFE4', lw: 6 });
  for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; shape(ell(Math.cos(a) * 88, Math.sin(a) * 98, 20, 20), { fill: i % 2 ? '#FBF7EA' : '#E2B7A6', lw: 4 }); }
  shape([[-18, 118], [18, 118], [34, 190], [8, 172], [0, 196]], { fill: '#F4F1E8', lw: 4 }); pop();
}
export function bo_do(x, y, ten, mau = '#D9A7B0', vien = 0) {   // áo treo trên ma-nơ-canh, có biển tên (Lời hứa, Chinh phục, Dậy thì, Ngây thơ)
  stroke([[x, y - 40], [x, y]], 9); shape(ell(x, y, 80, 14), { fill: '#A9713F', lw: 5 });
  shape(ell(x, y - 302, 30, 34), { fill: '#E9E1CD', lw: 6 });
  shape(spline([[x - 24, y - 268], [x - 62, y - 244], [x - 44, y - 170], [x - 82, y - 40], [x, y - 28], [x + 82, y - 40], [x + 44, y - 170], [x + 62, y - 244], [x + 24, y - 268], [x, y - 250]]), { fill: mau, lw: 7 });
  if (vien) stroke(spline([[x - 80, y - 44], [x, y - 32], [x + 80, y - 44]], false), 11);
  if (ten) { shape(rr(x - 100, y + 24, 200, 66, 8), { fill: '#FBF7EA', lw: 5 }); text(ten, x, y + 72, { font: F(48) }); }
}
export function xe_hoi(x, y, s = 1) {   // xe hơi bà Phó; nóc xe ở y - 320*s
  push(); translate(x, y); scale(s);
  shape(spline([[-200, -170], [-160, -310], [-120, -320], [130, -320], [170, -300], [210, -170]]), { fill: '#6F7B88', lw: 8 });
  for (const q of [[-160, -130], [20, 150]]) shape(rect(q[0], -295, q[1] - 10 - (q[0] > 0 ? 20 : 0), 100), { fill: '#CBD8DA', lw: 6 });
  shape(rr(-300, -186, 600, 126, 40), { fill: '#6F7B88', lw: 8 }); shape(ell(-290, -150, 18, 24), { fill: '#F0D98A', lw: 5 });
  for (const q of [-190, 190]) { shape(ell(q, -56, 62, 62), { fill: '#3A3633', lw: 7 }); shape(ell(q, -56, 24, 24), { fill: '#D8CFB8', lw: 5 }); } pop();
}
export function xe_keo(x, y, s = 1) { push(); translate(x, y); scale(s); shape(spline([[-80, -130], [-90, -250], [-40, -280], [-20, -130]]), { fill: '#5B4D42', lw: 6 }); shape(rect(-86, -140, 170, 34), { fill: '#8C5A36', lw: 6 }); stroke([[60, -110], [210, -70]], 9); shape(ell(-30, -62, 62, 62), { fill: '#EFE8D6', lw: 9 }); for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3; stroke([[-30, -62], [-30 + 58 * Math.cos(a), -62 + 58 * Math.sin(a)]], 4); } pop(); }
export function cuon_giay(x, y, mo = 0) {   // "bản đồ" của vua Xiêm: chỉ là cuộn giấy, KHÔNG vẽ lãnh thổ (R10.7)
  if (mo > 0) { shape(rect(x - 130 * mo, y - 70, 260 * mo, 140), { fill: '#EFE3C0', lw: 6 }); text('?', x, y + 26, { font: F(84), fill: XAM }); }
  for (const q of [-1, 1]) shape(rr(x + q * (130 * mo + 14) - 16, y - 82, 32, 164, 14), { fill: '#D9C48E', lw: 6 });
}

export function qua_sau(x, y, s = 1) { push(); translate(x, y); scale(s); for (const [a, b] of [[-26, 0], [18, 6], [-2, -30]]) shape(ell(a, b, 24, 22), { fill: '#A8A862', lw: 5 }); stroke([[-2, -52], [8, -72]], 5); pop(); }
export function con_ca(x, y, s = 1) { push(); translate(x, y); scale(s); shape(spline([[-70, 0], [-30, -30], [30, -22], [52, 0], [30, 22], [-30, 30]]), { fill: '#A9B7BC', lw: 6 }); shape([[48, 0], [92, -30], [84, 0], [92, 30]], { fill: '#8C9AA0', lw: 5 }); dot(-40, -6, 6); pop(); }
export function xe_dam_ma(x, y, s = 1) {   // xe tang có mui; không vẽ quan tài hay người mất
  push(); translate(x, y); scale(s); for (const q of [-140, 140]) stroke([[q, -130], [q, -280]], 9);
  shape([[-200, -270], [0, -350], [200, -270]], { fill: '#D8D3C6', lw: 7 }); shape(rect(-180, -270, 360, 34), { fill: '#F4F1E8', lw: 6 });
  shape(rr(-190, -140, 380, 70, 12), { fill: '#77706A', lw: 7 }); for (const q of [-120, 120]) { shape(ell(q, -54, 54, 54), { fill: '#EFE8D6', lw: 9 }); dot(q, -54, 10); } pop();
}

// (phần 4) người ngồi dựa giường: ve() vẽ người tại (x, 1060), phần dưới eo nằm trong chăn
export function nguoi_tren_giuong(x, ve) {
  shape(rr(x - 210, 560, 420, 330, 40), { fill: '#B58B58', lw: 7 });
  shape(rr(x - 130, 640, 260, 190, 60), { fill: '#FBF7EA', lw: 6 });
  push(); g.save(); g.setTransform(...getM()); g.beginPath(); g.rect(x - 400, 0, 800, 850); g.clip(); ve(); g.restore(); pop();
  shape(spline([[x - 280, 852], [x - 120, 826], [x + 80, 842], [x + 290, 830], [x + 300, 944], [x - 290, 944]]), { fill: '#C9A9A0', lw: 7 });
  stroke([[x - 270, 892], [x + 280, 884]], 5); for (const q of [-260, 260]) stroke([[x + q, 944], [x + q, 990]], 18);
}
export function nha_nho(x, y, s = 1) {   // một nóc nhà cho thuê
  push(); translate(x, y); scale(s); shape(rect(-55, -90, 110, 90), { fill: '#E8E1CE', lw: 6 }); shape([[-70, -90], [0, -150], [70, -90]], { fill: '#B5715E', lw: 6 }); shape(rect(-16, -50, 32, 50), { fill: '#8C5A36', lw: 4 }); pop();
}

// ======== nơi chốn ========
export function den_bia(t) {   // đền Bia: tấm bia đá bên ruộng nước; vẽ nghiêm, không đùa
  dat('#D9D7B8'); nhat(rect(150, 760, 800, 120), '#D3E0DE');
  for (let i = 0; i < 9; i++) { const x = 200 + i * 86, y = 800 + (i % 3) * 26; for (const q of [-1, 0, 1]) stroke([[x + q * 6, y], [x + q * 18 + 2 * Math.sin(t * 2 + i), y - 34]], 4, L); }
  nhat(rect(1340, 800, 340, 80), '#DDD3BC'); shape(spline([[1400, 800], [1400, 420], [1510, 340], [1620, 420], [1620, 800]], false), { fill: '#C9C3B5', lw: 7 }); text('ĐỀN BIA', 1510, 500, { font: F(56), fill: XAM });
  for (let j = 0; j < 4; j++) stroke([[1450, 570 + j * 52], [1570, 570 + j * 52]], 4, L);
}
export function via_he(t) {   // vỉa hè gần sân quần: tường thấp, cây sấu
  dat(); stroke([[140, 800], [1780, 800]], 5, L); for (let x = 180; x < 1760; x += 96) stroke([[x, 800], [x, 880]], 3, L);
  nhat(rect(1600, 330, 44, 550), '#DDD3BC'); for (const [a, b, r] of [[1620, 300, 130], [1520, 350, 90], [1710, 360, 90]]) nhat(ell(a, b, r, r * .8), '#DFE2C8');
}
export function bop_nen() {   // trong bóp: tường, biển, bàn viên quản đặt riêng bằng ban_giay()
  dat(); nhat(rr(760, 190, 400, 110, 8), '#EAE2CC'); text('SỞ CẨM', 960, 270, { font: F(76), fill: XAM });
  for (const x of [240, 1480]) { nhat(rect(x, 370, 200, 270), '#CBD8DA'); stroke([[x + 100, 370], [x + 100, 640]], 5, L); }
}
export function ban_giay(x, y) { shape(rect(x - 230, y - 250, 460, 34), { fill: '#C9A06C', lw: 7 }); shape(rect(x - 200, y - 216, 400, 216), { fill: '#B58B58', lw: 7 }); }
export function bien_au_hoa(x, y, s = 1) {   // biển hiệu chữ "tân thời": chữ A là miếng tam giác (c031)
  push(); translate(x, y); scale(s); shape(rr(-270, -80, 540, 160, 10), { fill: '#3F4E68', lw: 8 });
  const tg = (a, lat) => { shape(lat ? [[a - 40, -44], [a + 40, -44], [a, 46]] : [[a - 40, 46], [a + 40, 46], [a, -44]], { fill: '#F0D98A', lw: 5 }); };
  tg(-190, false); tg(-95, true); text('HOÁ', 100, 36, { font: F(104), fill: '#FBF6E8' }); pop();
}
export function tiem_au_hoa() {   // mặt trong tiệm: tủ kính, kệ vải
  dat(); nhat(rect(200, 260, 520, 620), '#DDE6E4'); stroke([[460, 260], [460, 880]], 6, L); stroke([[250, 340], [330, 300]], 5, L);
  for (let j = 0; j < 3; j++) { stroke([[1320, 380 + j * 160], [1730, 380 + j * 160]], 7, L); for (let i = 0; i < 5; i++) nhat(rr(1340 + i * 76, 300 + j * 160, 60, 80, 8), ['#E2D2C4', '#D6DDD0', '#E6DDBB'][(i + j) % 3], 4); }
}
export function phong_khach(t) {   // nhà bà Phó: quạt trần, ghế dài, khung ảnh
  dat('#E4D9C4'); stroke([[960, 40], [960, 150]], 8, L);
  for (let i = 0; i < 3; i++) { const a = t * 3 + i * Math.PI * 2 / 3; nhat(spline([[960, 162], [960 + Math.cos(a) * 190, 162 + Math.sin(a) * 34 - 14], [960 + Math.cos(a) * 200, 162 + Math.sin(a) * 34 + 14]]), '#DDD3BC', 4); }
  for (const x of [300, 1460]) { nhat(rect(x, 300, 170, 210)); nhat(ell(x + 85, 390, 36, 46), '#D8CDB4', 4); }
  nhat(rr(620, 610, 680, 150, 40), '#D9C3B4'); nhat(rr(590, 730, 740, 110, 30), '#D2B8A8'); for (const x of [630, 1270]) stroke([[x, 840], [x, 884]], 14, L);
}
export function ho_bong_lai(t) {   // khách sạn Bồng Lai bên hồ
  nhat(rect(140, 640, 1640, 240), '#D3E0DE'); for (let i = 0; i < 14; i++) { const x = 200 + i * 112, y = 690 + (i % 3) * 56 + 4 * Math.sin(t * 2 + i); stroke([[x, y], [x + 54, y]], 4, L); }
  nhat(rect(1260, 340, 420, 300)); nhat([[1230, 340], [1470, 220], [1710, 340]], '#DCC9B0'); for (const x of [1300, 1420, 1540]) nhat(rect(x, 420, 80, 130), '#CBD8DA', 4); text('Bồng Lai', 1470, 326, { font: F(58), fill: XAM });
  dat();
}
export function san_tu(t, phoi) {   // sân quần nhà bà Phó; phoi = 1 thì dây phơi quần
  dat('#E3E3CB'); for (const x of [240, 1680]) stroke([[x, 880], [x, 520]], 9, L); stroke([[240, 540], [960, 566], [1680, 540]], 7, L);
  for (let x = 280; x < 1660; x += 46) stroke([[x, 560], [x, 760]], 2, L);
  if (phoi) for (let i = 0; i < 5; i++) { const x = 420 + i * 260, y = 560, w = 6 * Math.sin(t * 2 + i); shape([[x - 60, y], [x + 60, y], [x + 70 + w, y + 180], [x + 16 + w, y + 180], [x, y + 60], [x - 16 + w, y + 180], [x - 70 + w, y + 180]], { fill: ['#8E9BA8', '#D9A7B0', '#F4F1E8', '#B9AE8C', '#7C9A92'][i], lw: 6 }); }
}
export function nha_cu_hong() {   // gian nhà cụ Hồng: cột, hoành, phản
  dat(); for (const x of [300, 1620]) nhat(rect(x - 30, 200, 60, 680), '#D9C7AC'); nhat(rect(700, 210, 520, 120), '#E2D2B4'); for (const x of [820, 960, 1100]) nhat(ell(x, 270, 34, 34), '#D9C48E', 4);
  nhat(rect(640, 700, 640, 70), '#D9C3A4'); for (const x of [680, 1220]) nhat(rect(x, 770, 30, 110), '#CDB491', 4);
}
export function duong_pho(t) {   // phố: dãy nhà ống (đám ma, đón vua, đường đi)
  for (let i = 0; i < 6; i++) { const x = 150 + i * 280, h = 300 + (i * 97 % 3) * 60; nhat(rect(x, 800 - h, 250, h), ['#E8E1CE', '#E4DBC6', '#E9DFCB'][i % 3]); nhat([[x - 14, 800 - h], [x + 125, 740 - h], [x + 264, 800 - h]], '#DCC9B0'); nhat(rect(x + 86, 660, 78, 140), '#D8CDB4', 4); nhat(rect(x + 50, 840 - h, 60, 70), '#CBD8DA', 4); nhat(rect(x + 140, 840 - h, 60, 70), '#CBD8DA', 4); }
  dat();
}
export function co_day(t, y = 250) {   // dây cờ đuôi nheo đón vua (không vẽ quốc kỳ)
  stroke(spline([[140, y], [960, y + 60], [1780, y]], false), 4, L);
  for (let i = 1; i < 14; i++) { const x = 140 + i * 117, v = y + 60 * Math.sin(i / 14 * Math.PI); shape([[x - 26, v], [x + 26, v], [x + 4 * Math.sin(t * 4 + i), v + 62]], { fill: ['#E9CF72', '#9FB7C9', '#D9A7B0'][i % 3], lw: 4 }); }
}
export function tong_cuc() { dat(); nhat(rect(520, 260, 880, 620)); nhat([[490, 260], [960, 120], [1430, 260]], '#DCC9B0'); text('TỔNG CỤC THỂ THAO', 960, 350, { font: F(70), fill: XAM }); for (const x of [580, 740, 1110, 1270]) nhat(rect(x, 420, 70, 460), '#DDD3BC', 4); }
export function cao_lau() {   // hiệu cao lâu: đèn lồng; vách ngăn vẽ riêng bằng vach()
  dat(); for (const x of [330, 1590]) { stroke([[x, 60], [x, 190]], 5, L); nhat(ell(x, 260, 72, 76), '#E6C3A8'); for (const q of [-30, 0, 30]) stroke([[x + q, 196], [x + q * 1.5, 260], [x + q, 324]], 3, L); }
}
export function vach(x) { shape(rect(x - 20, 300, 40, 650), { fill: '#B58B58', lw: 7 }); for (let y = 340; y < 900; y += 80) stroke([[x - 20, y], [x + 20, y]], 4); }
export function ban_an(x, y) { shape(ell(x, y, 250, 40), { fill: '#C9A06C', lw: 7 }); for (const q of [-120, 120]) stroke([[x + q, y + 34], [x + q, y + 190]], 16); for (const q of [-130, 0, 130]) { shape(ell(x + q, y - 12, 50, 18), { fill: '#FBF7EA', lw: 5 }); shape(spline([[x + q - 30, y - 18], [x + q, y - 44], [x + q + 30, y - 18]]), { fill: '#D9A441', lw: 4 }); } }
export function so_mat_tham() {   // phòng giữ người, sàn gỗ
  for (let i = 0; i < 9; i++) stroke([[960 + (i - 4) * 150, 820], [960 + (i - 4) * 220, 1000]], 3, L); stroke([[160, 820], [1760, 820]], 4, L);
  nhat(rect(1380, 300, 180, 150), '#CBD8DA'); for (const x of [1425, 1470, 1515]) stroke([[x, 300], [x, 450]], 6, L);
}
export function khan_dai(t, ho = 0) {   // khán đài sân Rollandes Varreau, ở phía sau người chơi
  nhat(rect(150, 190, 1620, 40), '#DCC9B0'); text('ROLLANDES VARREAU', 960, 172, { font: F(58), fill: XAM });
  for (let h = 0; h < 3; h++) { nhat(rect(170, 340 + h * 90, 1580, 22), '#DDD3BC', 4); for (let i = 0; i < 24; i++) { const x = 210 + i * 65 + (h % 2) * 30, y = 312 + h * 90 - ho * 16 * Math.abs(Math.sin(t * 9 + i * 1.7 + h)); nhat(ell(x, y, 19, 22), ['#D8CDB4', '#CFC4AB', '#E2D2C4'][(i + h) % 3], 4); if (ho > .3 && (i + h) % 2) stroke([[x - 16, y + 24], [x - 30, y - 30]], 6, L); } }
}
export function rap_hat() {   // cửa rạp hát (phần 1, c004)
  dat(); nhat(rect(560, 250, 800, 630), '#E4DBC6'); nhat([[530, 250], [960, 110], [1390, 250]], '#DCC9B0'); text('RẠP HÁT', 960, 350, { font: F(80), fill: XAM });
  nhat(rect(830, 560, 260, 320), '#C9A9A0'); stroke([[960, 560], [960, 880]], 5, L); for (const x of [610, 1170]) nhat(rect(x, 460, 140, 220), '#FBF7EA', 4);
}
export function toa_tau(t) {   // trong toa xe lửa: cửa sổ, cảnh chạy lùi (phần 1, c004)
  dat('#D9CFB8'); for (const x of [260, 780, 1300]) { nhat(rr(x, 280, 360, 300, 30), '#D3E0DE'); for (let i = 0; i < 3; i++) { const v = x + 30 + ((i * 130 - t * 160) % 300 + 300) % 300; stroke([[v, 500], [v + 26, 500]], 6, L); } }
  stroke([[140, 650], [1780, 650]], 7, L); for (const x of [330, 1590]) nhat(rr(x - 120, 690, 240, 150, 24), '#D9C3A4');
}
export function cong_bop() {   // cổng sở cẩm, chỗ ông quản tiễn khách (phần 2)
  dat(); for (const x of [620, 1300]) nhat(rect(x - 45, 300, 90, 580), '#DDD3BC'); nhat(rr(560, 200, 800, 110, 10), '#EAE2CC'); text('SỞ CẨM', 960, 282, { font: F(76), fill: XAM });
}
