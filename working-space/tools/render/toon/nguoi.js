// Bộ nhân vật: một khung xương, đổi tóc, áo, nét mặt, tư thế. Mỗi nhân vật là một "kieu" cố định cho cả tập (luật R4.1).
// nguoi({x, y, s, quay, kieu, khoa, t}) với khoa = [{t, the, mat}, ...]: từ giây t đổi sang tư thế và nét mặt đó.
import { clamp, lerp, back, hash } from '/core/lib.js';
import { push, pop, translate, rotate, scale, shape, fillOnly, stroke, ell, arc, spline, rect, noodle, dot, zoom, S, INK } from '/styles/scifi-toon/demo/toon.js';
import { SO } from './giay.js';
import { eye } from '/styles/scifi-toon/demo/chars.js';

// ---- nét mặt: mi = mí trên che bao nhiêu, nhin = hướng con ngươi, may = [độ cao, độ chau], mieng = {o: há, cuoi: nhếch, lech}
export const MAT = {
  thuong:     { mi: .2, nhin: [-.3, 0], may: [0, 0], mieng: { o: 0, cuoi: .3, lech: 0 } },
  dac_y:      { mi: .3, nhin: [-.6, .25], may: [8, .2], mieng: { o: .34, cuoi: 1, lech: .3 } },
  ngac_nhien: { mi: 0, nhin: [-.1, 0], may: [22, -.1], mieng: { o: .75, cuoi: -.2, lech: 0 }, nguoi: 4 },
  so:         { mi: 0, nhin: [.2, .1], may: [12, -.6], mieng: { o: .22, cuoi: -.9, lech: 0 }, nguoi: 3.5, mohoi: 1 },
  do_nguoi:   { mi: .06, nhin: [0, 0], may: [4, 0], mieng: { o: 0, cuoi: 0, lech: 0 }, nguoi: 3.5 },
  buon:       { mi: .34, nhin: [-.2, .6], may: [2, -.55], mieng: { o: 0, cuoi: -.9, lech: 0 } },
  lo_mo:      { mi: .46, nhin: [-.75, .35], may: [2, .1], mieng: { o: 0, cuoi: 0, lech: -.5 } },
  me:         { nham: 1, may: [12, -.2], mieng: { o: .3, cuoi: 1, lech: 0 } },
};
// ---- tư thế: tay = [khuỷu, cổ tay] tính từ gốc chân; tay trái là tay phía trái khung hình
export const THE = {
  buong:      { tt: [[-74, -290], [-72, -212]], tp: [[74, -290], [72, -212]], dau: 0, nga: 0, cao: 0 },
  xiu:        { tt: [[-66, -280], [-56, -196]], tp: [[66, -280], [58, -196]], dau: .12, nga: .05, cao: 10 },
  chong_nanh: { tt: [[-108, -272], [-54, -216]], tp: [[108, -272], [54, -216]], dau: -.09, nga: 0, cao: 0 },
  vay:        { tt: [[-108, -272], [-54, -216]], tp: [[116, -312], [130, -392]], dau: -.09, nga: 0, cao: 0 },
  gio_hai_tay:{ tt: [[-122, -352], [-116, -448]], tp: [[122, -352], [116, -448]], dau: -.03, nga: 0, cao: -6 },
  giat_minh:  { tt: [[-112, -318], [-104, -388]], tp: [[112, -318], [104, -388]], dau: .04, nga: -.05, cao: -12 },
  ngoi_bet:   { tt: [[-78, -190], [-20, -132]], tp: [[78, -190], [40, -122]], dau: .08, nga: 0, cao: 96, ngoi: 1 },
  chia_xu:    { tt: [[-78, -190], [-20, -132]], tp: [[104, -210], [150, -238]], dau: -.05, nga: 0, cao: 96, ngoi: 1 },
  viet:       { tt: [[-84, -268], [-46, -226]], tp: [[88, -262], [34, -226]], dau: .1, nga: .05, cao: 0 },
};
const troi = (a, b, k) => Array.isArray(a) ? a.map((v, i) => troi(v, b[i], k)) : lerp(a, b, k);

export const tay = (pts, w, mau) => { const c = spline(pts, false); stroke(c, w * zoom() + 14, { boil: .4 }); S.sid--; stroke(c, w * zoom(), { boil: .4, line: mau }); };
export function ban_tay(x, y, a, r, mau, xoe = false) {
  push(); translate(x, y); rotate(a);
  if (!xoe) { shape(ell(0, 0, r, r * .95), { fill: mau, lw: 6 }); for (const k of [-.4, 0, .4]) stroke([[r * .35, k * r], [r * .8, k * r]], 3.5); }
  else {
    for (const k of [-.75, 0, .75]) shape(noodle([0, k * r * .5], [r * 1.45, k * r * 1.05], 0, r * .72, r * .62), { fill: mau, lw: 6 });
    shape(noodle([0, 0], [r * .3, -r * 1.35], 0, r * .7, r * .62), { fill: mau, lw: 6 });
    fillOnly(ell(0, 0, r * .95, r * .85), mau); stroke(arc(0, 0, r * .98, r * .88, 1.9, 4.2), 6);
  }
  pop();
}
function mieng(cx, cy, mw, { o, cuoi, lech }) {
  const hw = mw / 2, k = mw * .22, a = [cx - hw, cy - cuoi * k + lech * k], b = [cx + hw, cy - cuoi * k - lech * k];
  const q = (p, c, r) => spline([p, [(p[0] + 2 * c[0] + r[0]) / 4, (p[1] + 2 * c[1] + r[1]) / 4], r], false, 8);
  if (o < .07) { stroke(q(a, [cx, cy + cuoi * k * 1.4], b), 7); return; }
  const h = o * mw * .62, w = hw * (o > .6 ? .62 : 1), A = [cx - w, a[1]], B = [cx + w, b[1]];
  shape([...q(A, [cx, cy - h * .3 + cuoi * k * .4], B), ...q(B, [cx, cy + h * 1.3 + cuoi * k * .6], A)], { fill: '#4A1A2A', lw: 6, shade: () => { if (cuoi > 0) fillOnly(rect(cx - hw * 1.2, cy - h * 1.4, hw * 2.4, h * 1.4 + 6), '#fff', { boil: .3 }); } });
}
// ---- tóc
export const TOC = {   // tập cần kiểu tóc, dáng hay nét mặt khác thì thêm vào TOC, THE, MAT từ hinh/nhan_vat.js của tập
  vuot: (m, d) => {   // vuốt ngược, chỏm nhọn: Xuân
    shape(spline([[-82, -34], [-96, -92], [-58, -136], [-8, -128], [30, -162], [58, -132], [96, -136], [88, -98], [112, -78], [92, -44], [88, -10], [66, -52], [10, -70], [-44, -62]]), { fill: m, lw: 7, shade: () => fillOnly(spline([[60, -140], [120, -110], [96, 0], [66, -50]]), d, { boil: .4 }) });
    stroke(spline([[-60, -84], [-20, -108], [30, -112]], false), 4); stroke(spline([[-20, -80], [20, -92], [56, -88]], false), 4);
  },
  uon: (m, d) => shape(spline([[-84, 30], [-108, -10], [-100, -70], [-66, -118], [0, -134], [66, -118], [102, -70], [110, -8], [92, 34], [78, 6], [74, -36], [30, -62], [-10, -48], [-52, -58], [-74, -20]]), { fill: m, lw: 7, shade: () => fillOnly(spline([[60, -130], [130, -60], [100, 50], [70, -30]]), d, { boil: .4 }) }),
  moi: (m, d) => shape(spline([[-84, -4], [-98, -70], [-60, -122], [10, -132], [74, -112], [98, -60], [88, 0], [72, -34], [40, -30], [4, -44], [-30, -26], [-62, -36]]), { fill: m, lw: 7, shade: () => fillOnly(spline([[56, -130], [120, -90], [92, 10], [64, -30]]), d, { boil: .4 }) }),
};
export function nguoi({ x, y, s = 1, quay = 1, kieu, khoa, t, cam, cam_sau }) {
  let i = khoa.length - 1; while (i > 0 && khoa[i].t > t) i--;
  if (SO.bat) for (const c of khoa) if (c.t <= t) SO.viec.add(+c.t.toFixed(2));
  const k = khoa[i], tr = khoa[Math.max(0, i - 1)], dt = t - k.t;
  const e = i ? back(dt / .28, 1.6) : 1, A = THE[tr.the], B = THE[k.the], P = {};
  for (const n of ['tt', 'tp', 'dau', 'nga', 'cao']) P[n] = troi(A[n], B[n], e);
  const M = MAT[k.mat], nay = i && dt < .16 && tr.mat !== k.mat ? 1 + .07 * Math.sin(dt / .16 * Math.PI) : 1;   // đầu nảy nhẹ khi đổi mặt
  const da = kieu.da, dad = kieu.dad, tho = Math.sin(t * 2.2 + x) * 1.6;
  push(); translate(x, y); scale(s * quay, s); translate(0, P.cao);
  // chân
  if (B.ngoi && e > .5) {
    for (const q of [-1, 1]) { tay([[q * 26, -150], [q * 84, -160], [q * 60, -112]], 34, kieu.chan ? kieu.quan : da); shape(spline([[q * 60 - 26, -96], [q * 60 - 24, -118], [q * 60 + 8, -120], [q * 60 + 32, -104], [q * 60 + 30, -95]]), { fill: kieu.giay || da, lw: 6 }); }
  } else for (const q of [-1, 1]) {
    const f = q > 0 ? 40 : -46; tay([[q * 26, -170], [(q * 26 + f) / 2, -100], [f, -22 - P.cao]], kieu.chan ? 36 : 28, kieu.chan ? kieu.quan : da);
    shape(spline([[f - 18, 2 - P.cao], [f - 14, -22 - P.cao], [f + 14, -22 - P.cao], [f + 44, -6 - P.cao], [f + 44, 3 - P.cao]]), { fill: kieu.giay || da, lw: 6 });
  }
  rotate(P.nga); translate(0, tho);
  const vt = [-42, -342], vp = [42, -342], tm = kieu.tay_ao ? kieu.ao : da;
  const canh_tay = (v, [kh, co]) => { tay([v, kh, co], 27, da); if (kieu.tay_ao) tay([v, [(v[0] + kh[0]) / 2 + (kh[0] - v[0]) * .12, (v[1] + kh[1]) / 2]], 33, tm); };
  if (cam_sau) cam_sau(P);
  canh_tay(vt, P.tt); canh_tay(vp, P.tp);
  // thân
  if (kieu.vay) shape(spline([[-34, -376], [-56, -350], [-46, -280], [-50, -230], [-92, -120], [0, -108], [92, -120], [50, -230], [46, -280], [56, -350], [34, -376], [0, -356]]), { fill: kieu.ao, lw: 7, shade: () => fillOnly(rect(-110, -380, 60, 280), kieu.aod, { boil: .4 }) });
  else {
    shape(spline([[-56, -238], [58, -238], [66, -170], [62, kieu.chan ? -140 : -118], [8, -122], [2, -150], [-6, -122], [-64, kieu.chan ? -140 : -118], [-66, -180]]), { fill: kieu.quan, lw: 7 });
    shape(spline([[-34, -376], [-60, -350], [-58, -290], [-56, -226], [0, -220], [58, -226], [62, -300], [58, -352], [34, -376], [0, kieu.tay_ao ? -368 : -350]]), { fill: kieu.ao, lw: 7, shade: () => fillOnly(rect(-90, -380, 48, 170), kieu.aod, { boil: .4 }) });
    if (kieu.tay_ao) { stroke([[-26, -374], [0, -344], [26, -374]], 5); for (const yy of [-318, -284, -250]) dot(0, yy, 3.5); }
    if (kieu.va) { stroke([[-20, -262], [6, -266], [8, -240], [-18, -238], [-20, -262]], 3.5); stroke([[18, -318], [34, -300]], 3.5); }
  }
  shape(noodle([2, -362], [6, -400], 0, 30, 30), { fill: da, lw: 6 });
  // đầu
  push(); translate(4, -474); rotate(P.dau); scale(nay, 2 - nay);
  shape(ell(84, 8, 14, 22), { fill: da, lw: 6 });
  shape(spline([[-30, -94], [40, -94], [80, -50], [84, 20], [54, 78], [4, 106], [-44, 84], [-78, 24], [-78, -46]]), { fill: da, lw: 7, shade: () => { fillOnly(spline([[100, -60], [56, 0], [44, 70], [0, 112], [110, 110]]), dad, { boil: .4 }); if (kieu.ma) { fillOnly(ell(-52, 38, 15, 9), '#E79A86', { boil: .3 }); fillOnly(ell(40, 40, 17, 9), '#E79A86', { boil: .3 }); } } });
  TOC[kieu.toc](kieu.mau_toc, kieu.mau_tocd);
  const chop = !M.nham && hash(Math.floor(t * 8 + x)) > .965, ng = M.nguoi || 5.5;
  for (const [ex, rx, ry] of [[-42, 24, 25], [14, 28, 27]]) {
    if (M.nham || chop) { stroke(arc(ex, M.nham ? 6 : -2, rx * .8, ry * (M.nham ? .5 : .2), M.nham ? Math.PI * 1.1 : .3, M.nham ? Math.PI * 1.9 : Math.PI - .3, 12), 7); continue; }
    eye(ex, -4, rx, ry, { lid: M.mi, look: M.nhin, pupil: ng, skin: da });
    if (kieu.mi) stroke([[ex - rx, -12], [ex - rx - 12, -22]], 5);
  }
  const [cao, chau] = M.may, day = kieu.mi ? 5 : 9;
  stroke(spline([[-68, -34 - cao - chau * -14], [-44, -44 - cao], [-24, -32 - cao + chau * 14]], false), day);
  stroke(spline([[-8, -42 - cao + chau * 14], [18, -56 - cao], [44, -44 - cao - chau * -14]], false), day);
  stroke(spline([[-20, 6], [-34, 28], [-18, 34]], false), 5);
  mieng(-12, 58, M.mieng.o > .6 ? 58 : 66, M.mieng);
  if (M.mohoi) shape(spline([[-92, -40 + (t * 40) % 30], [-82, -20 + (t * 40) % 30], [-92, -10 + (t * 40) % 30], [-102, -20 + (t * 40) % 30]]), { fill: '#BFE3EE', lw: 5 });
  if (kieu.doi) kieu.doi(t);
  pop();
  if (cam) cam(P);
  for (const [q, h] of [[-1, P.tt], [1, P.tp]]) { const [kh, co] = h; ban_tay(co[0], co[1], Math.atan2(co[1] - kh[1], co[0] - kh[0]), 18, da, k.xoe && dt > .1); }
  pop();
}
