// Cảnh của đoạn mẫu 32 giây (4 câu mở đầu TP-01). Mốc giờ lấy từ chữ được đọc, không gõ số giây tay.
import { back, clamp, ss, eo } from '/core/lib.js';
import { push, pop, translate, rotate, scale, shape, fillOnly, stroke, rect, spline, rr } from '/styles/scifi-toon/demo/toon.js';
import { chu, chuDo, net, bong, MUC, DO, NHAT } from './giay.js';
import { nguoi } from './nguoi.js';
import * as V from './do_vat.js';
const XUAN = { da: '#D9A273', dad: '#BF8557', toc: 'vuot', mau_toc: '#C8683A', mau_tocd: '#A64F28', ao: '#F7F3E6', aod: '#DAD3C0', quan: '#B9AE8C', giay: '#F7F3E6' };
const XUAN_NGHEO = { ...XUAN, ao: '#A79B84', aod: '#8B806B', quan: '#6E675A', giay: null, va: 1 };
const TUYET = { da: '#EBC5A0', dad: '#D3A67F', toc: 'uon', mau_toc: '#3B2C2A', mau_tocd: '#251A1A', ao: '#9FB7C9', aod: '#7F99AD', vay: 1, mi: 1, ma: 1, giay: '#5B4D42' };
const HOC_SINH = { da: '#E3B88F', dad: '#C9986E', toc: 'moi', mau_toc: '#33302F', mau_tocd: '#1F1D1D', ao: '#F7F3E6', aod: '#D9D3C4', quan: '#3F4E68', chan: 1, tay_ao: 1, giay: '#6E675A' };
const nay = (t, t0, d = .3) => t < t0 ? 0 : back((t - t0) / d, 2);

export function CANH({ luc, cau, het }) {
  const thua = luc(1, 'thua'), duoi = luc(7, 'mất việc');
  const hc = luc(2, 'huân chương'), ga = luc(2, 'gả con'), vn = luc(2, 'vĩ nhân'), ao = luc(3, 'Ảo');
  const ho = luc(4, 'sự đại bại'), bia = luc(5, 'không bịa'), loi = luc(6, 'lời');
  const giam = luc(7, 'phòng giam'), xu = luc(7, 'chín xu'), ten = luc(8, 'Xuân Tóc Đỏ'), sd = luc(8, 'Số Đỏ');
  const chep = luc(10, 'chép'), cuoi = luc(10, 'không kịp');
  return [
    { tu: 0, doc: [1040, .98],
      ve(t, o) {
        const X = o(960, 1020);
        V.san_quan_vot(); V.bang_ty_so(o(480, 670), 500, '7', t < thua ? '8' : '9');
        if (t < 1.6) V.banh(1500 - 760 * t, 922 - 300 * Math.abs(Math.cos(t * 4.4)) * Math.exp(-t * 1.1), 24);   // quả banh quyết định nảy qua
        const h = 150 * clamp(nay(t, vn, .35), 0, 1.1); bong(X, 944, 300);
        if (h > 2) V.be(X, 944 - h, 250, h);
        if (t > ga) { const k = nay(t, ga); bong(1390, 944, 190);
          nguoi({ x: 1390 + 500 * (1 - k), y: 944, s: .98, quay: 1, kieu: TUYET, t, khoa: [{ t: 0, the: 'buong', mat: 'me' }, { t: vn, the: 'giat_minh', mat: 'ngac_nhien' }, { t: ao, the: 'buong', mat: 'me' }] });
          if (t > ga + .35 && t < vn) V.tim(1240, 420 - 30 * Math.sin(t * 5), nay(t, ga + .35)); }
        nguoi({ x: X, y: 944 - h, s: 1.08, kieu: XUAN, t,
          khoa: [{ t: -1, the: 'xiu', mat: 'buon' }, { t: luc(2, 'được thưởng'), the: 'giat_minh', mat: 'ngac_nhien' }, { t: hc, the: 'chong_nanh', mat: 'thuong' }, { t: ga, the: 'chong_nanh', mat: 'ngac_nhien' }, { t: vn, the: 'gio_hai_tay', mat: 'me' }, { t: ao, the: 'chong_nanh', mat: 'dac_y' }],
          cam_sau: P => { if (t < luc(2, 'được thưởng')) V.vot(P.tp[1][0], P.tp[1][1], 2.7); },
          cam: () => { if (t > hc) V.huy_chuong(-26, -296, .8 * nay(t, hc)); if (t > vn + .15) { push(); translate(4, -500); scale(nay(t, vn + .15)); V.vong_nguyet_que(t); pop(); } } });
      },
      chu(t, o) { const [x, y, c] = o([1290, 200, 100], [280, 440, 140]); chuDo('ảo thật đấy!', x, y, c, t, ao); } },
    { tu: cau(4), doc: [960, 1.15],
      ve(t) {
        const k = ss((t - ho + .1) / .3); V.be(960, 690, 230, 200);
        nguoi({ x: 960, y: 690, s: .72, kieu: XUAN, t, khoa: [{ t: 0, the: 'chong_nanh', mat: 'lo_mo' }, { t: ho, the: 'gio_hai_tay', mat: 'dac_y' }], cam: () => V.huy_chuong(-26, -296, .8) });
        V.dam_dong(t, k);
      },
      chu(t, o) { const [x, y, c] = o([960, 150, 118], [540, 420, 108]); chu('“Sự đại bại vạn tuế!”', x, y, c, t, ho, { giua: true, nhanh: .05 }); } },
    { tu: cau(5), doc: [960, .78],
      ve(t) {
        V.sach_mo(960, 580, 1.45, () => {
          chu('Chương 20', 130, -175, 54, t, cau(5) + .1);
          const p = eo((t - bia) / .7); if (p > 0) fillOnly(rect(46, -62, 350 * p, 66), '#F0D98A', { boil: .5 });
          chu('Sự đại bại vạn tuế!', 52, -26, 47, t, 0); net([[52, 14], [150, 10], [260, 16], [388, 11]], 5, clamp((t - bia - .4) / .5), MUC);
        });
      },
      chu(t, o) { const [x, y, c] = o([1330, 150, 96], [600, 560, 130]); chuDo('thề luôn', x, y, c, t, bia + .3); } },
    { tu: cau(6), doc: [960, .88],
      ve(t) {
        const a = .2 * nay(t, loi, .5) - .12 * (1 - nay(t, loi, .5)) + .02 * Math.sin(t * 3), cx = 960, cy = 400, R = 430;
        bong(960, 944, 360); shape(rect(cx - 12, cy, 24, 520), { fill: '#A9713F', lw: 7 }); shape(rr(cx - 150, 912, 300, 32, 8), { fill: '#A9713F', lw: 7 });
        push(); translate(cx, cy); rotate(a); shape(rr(-R - 10, -11, 2 * R + 20, 22, 10), { fill: '#C9A06C', lw: 7 }); pop();
        for (const q of [-1, 1]) {
          const x = cx + q * R * Math.cos(a), y = cy + q * R * Math.sin(a);
          stroke([[x, y], [x - 130, y + 220]], 4); stroke([[x, y], [x + 130, y + 220]], 4);
          if (q < 0) { V.vot(x + 30, y + 185, 1.2); V.banh(x - 60, y + 188, 26); }
          else { V.huy_chuong(x - 66, y + 172, 1.15); V.tim(x + 10, y + 190, 1.1); V.xu(x + 76, y + 196, 24); }
          shape(spline([[x - 160, y + 220], [x + 160, y + 220], [x + 90, y + 272], [x - 90, y + 272]]), { fill: '#D8CFB8', lw: 7 });
          chu(q < 0 ? 'thua' : 'lời', x, y + 345, 80, t, q < 0 ? luc(6, 'thua') : loi, { giua: true });
        }
      },
      chu(t, o) { const [x, y, c] = o([960, 230, 260], [540, 470, 330]); chuDo('?', x, y, c, t, luc(6, 'kiểu gì'), { giua: true, nghieng: .08 }); } },
    { tu: cau(7), doc: [960, .92],
      ve(t) {
        V.phong_giam_nen(); bong(1026, 950, 330);
        if (t > duoi) { const k = nay(t, duoi, .25); push(); translate(560, 640); rotate(-.09); scale(1.6 - .6 * Math.min(1, k)); shape(rect(-150, -100, 300, 200), { fill: '#FBF7EA', lw: 6 }); chu('đuổi việc', 0, 6, 70, t, 0, { giua: true }); pop(); }
        nguoi({ x: 1026, y: 950, s: 1.12, kieu: XUAN_NGHEO, t, khoa: [{ t: 0, the: 'ngoi_bet', mat: 'buon' }, { t: giam, the: 'ngoi_bet', mat: 'so' }, { t: xu - .3, the: 'chia_xu', mat: 'do_nguoi' }] });
        V.song_sat(clamp(eo((t - giam) / .22)));
        for (let i = 0; i < 9; i++) { const t0 = xu + i * .07; if (t > t0) V.xu(1262 + (i % 5) * 62 + (i > 4 ? 30 : 0), 900 - (i > 4 ? 56 : 0) - 120 * (1 - clamp((t - t0) / .12)), 26); }
      },
      chu(t, o) { const [x, y, c] = o([330, 120, 92], [540, 400, 110]); chu('5 tháng trước', x, y, c, t, cau(7) + .25, { giua: c > 100 }); const [a, b, d] = o([1300, 120, 92], [540, 560, 110]); chu('9 xu', a, b, d, t, xu + .5, { giua: d > 100 }); } },
    { tu: cau(8), doc: [1055, 1],
      ve(t) {
        bong(700, 944, 240);
        nguoi({ x: 700, y: 944, s: 1.08, kieu: XUAN, t, khoa: [{ t: 0, the: 'chong_nanh', mat: 'thuong' }, { t: ten, the: 'vay', mat: 'dac_y' }, { t: sd, the: 'chong_nanh', mat: 'lo_mo' }] });
        const k = nay(t, sd - .1, .35); if (k > 0) V.sach_bia(1310, 600 + 700 * (1 - k), 1.25, .06);
      },
      chu(t, o) { const [x, y, c] = o([700, 130, 120], [540, 430, 140]); chu('Xuân Tóc Đỏ', x, y, c, t, ten, { giua: true }); } },
    { tu: cau(9), doc: [960, 1.15],
      ve(t) {
        const viet = t > chep - .5 ? Math.sin(t * 26) * 9 : 0; bong(960, 944, 560);
        nguoi({ x: 940 + viet * .2, y: 944, s: 1.22, kieu: HOC_SINH, t, khoa: [{ t: 0, the: 'viet', mat: 'thuong' }, { t: cau(10), the: 'viet', mat: 'lo_mo' }, { t: chep, the: 'viet', mat: 'so' }, { t: cuoi, the: 'viet', mat: 'do_nguoi' }],
          cam: P => stroke([[P.tp[1][0] + viet * .5, P.tp[1][1] + 6], [P.tp[1][0] + 30 + viet, P.tp[1][1] - 60]], 9) });
        V.ban_hoc(960, 700); V.chong_giay(1150, 674, Math.min(15, Math.floor(Math.max(0, t - cau(10)) * 6)));
        push(); translate(770, 640); rotate(-.08); scale(.42); V.sach_bia(0, 0, .55, 0); pop();
      },
      chu(t, o) { const [x, y, c] = o([300, 330, 74], [130, 330, 96]); ['mở bài', 'thân bài', 'kết bài'].forEach((s, i) => chu(s, x, y + i * c * 1.2, c, t, luc(10, 'dàn ý') + i * .22, { mau: DO }));
        const [a, b, d] = o([1290, 330, 92], [530, 470, 110]); chuDo('mỏi tay quá', a, b, d, t, cuoi); } },
  ];
}
