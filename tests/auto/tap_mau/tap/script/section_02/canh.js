import { back } from '/core/lib.js';
import { chu, chuDo, bong, DO } from './giay.js';
import { nguoi } from './nguoi.js';
import * as V from './do_vat.js';
import { XUAN_NGHEO, PHO_DOAN, ONG_QUAN } from './nhan_vat.js';
import { xe_hoi, sao, don } from './vat_rieng.js';
const nay = (t, t0, d = .3) => t < t0 ? 0 : back((t - t0) / d, 2);
export function CANH({ luc, cau }) {
  const phat = luc(1, 'một đồng tám'), xu = luc(2, 'chín xu'), hai = luc(3, 'hai mươi anh'), mot = luc(3, 'một anh Xuân'), xe = luc(4, 'xe hơi'), doan = luc(5, 'Phó Đoan'), ngu = luc(6, 'ngu'), tra = luc(7, 'một đồng tám'), viec = luc(7, 'có việc'), moi = luc(8, 'xin quý khách'), sao5 = luc(9, 'năm sao');
  return [
    { tu: 0, doc: [960, .95],
      ve(t, o) {
        V.phong_giam_nen(); bong(o(760, 800), 944, 240); bong(o(1240, 1180), 944, 240);
        nguoi({ x: o(1240, 1180), y: 944, s: 1, kieu: ONG_QUAN, t, khoa: [{ t: 0, the: 'chong_nanh', mat: 'lo_mo' }, { t: xu, the: 'chong_nanh', mat: 'ngac_nhien' }] });
        nguoi({ x: o(760, 800), y: 944, s: 1.02, kieu: XUAN_NGHEO, t, khoa: [{ t: 0, the: 'xiu', mat: 'thuong' }, { t: phat, the: 'giat_minh', mat: 'so' }, { t: xu, the: 'buong', mat: 'do_nguoi' }] });
        for (let i = 0; i < 9; i++) if (t > xu + i * .06) V.xu(o(400, 520) + (i % 3) * 58, 920 - Math.floor(i / 3) * 54, 25);
      },
      chu(t, o) { const [x, y, c] = o([300, 170, 100], [540, 380, 120]), g = { giua: c > 110 }; chu('phạt 1 đồng 8', x, y, c, t, phat, g); const [a, b, d] = o([1240, 170, 100], [540, 540, 120]); chu('có 9 xu', a, b, d, t, xu, { giua: d > 110 }); } },
    { tu: cau(3), doc: [960, .72],
      ve(t) {
        for (let i = 0; i < 20; i++) { const t0 = hai + i * .035; if (t > t0) { const k = nay(t, t0, .2); nguoi({ x: 420 + (i % 10) * 88, y: 560 + Math.floor(i / 10) * 330, s: .4 * k, kieu: XUAN_NGHEO, t: t + i, khoa: [{ t: -1, the: i % 3 ? 'buong' : 'xiu', mat: ['thuong', 'lo_mo', 'do_nguoi', 'buon'][i % 4] }] }); } }
        if (t > mot - .1) { bong(1520, 890, 200); nguoi({ x: 1520, y: 890, s: .95 * nay(t, mot - .1), kieu: XUAN_NGHEO, t, khoa: [{ t: 0, the: 'chong_nanh', mat: 'dac_y' }] }); }
      },
      chu(t, o) { const [x, y, c] = o([820, 180, 120], [540, 470, 150]); chuDo('20 = 1', x, y, c, t, mot, { giua: true }); } },
    { tu: cau(4), doc: [1010, .86],
      ve(t) {
        don(560, 900); const k = nay(t, xe, .45), x = 1900 - 760 * Math.min(1, Math.max(0, k)); if (k > 0) { bong(x, 930, 500); xe_hoi(x, 930, 1.25); }
        nguoi({ x: 560, y: 900, s: .78, kieu: XUAN_NGHEO, t, khoa: [{ t: 0, the: 'xiu', mat: 'buon' }, { t: xe, the: 'giat_minh', mat: 'ngac_nhien' }] });
        if (t > cau(5)) { const q = nay(t, cau(5), .4); bong(860, 944, 200); nguoi({ x: 860 + 200 * (1 - q), y: 944, s: .96, kieu: PHO_DOAN, t, khoa: [{ t: 0, the: 'buong', mat: 'thuong' }, { t: doan, the: 'chong_nanh', mat: 'dac_y' }] }); }
      },
      chu(t, o) { const [x, y, c] = o([860, 200, 110], [540, 430, 130]); chu('bà Phó Đoan', x, y, c, t, doan, { giua: true }); } },
    { tu: cau(6), doc: [960, 1],
      ve(t) {
        V.san_quan_vot(); bong(720, 944, 220); bong(1200, 944, 220);
        nguoi({ x: 720, y: 944, s: 1.04, kieu: PHO_DOAN, t, khoa: [{ t: 0, the: 'chong_nanh', mat: 'lo_mo' }, { t: ngu, the: 'vay', mat: 'lo_mo' }] });
        nguoi({ x: 1200, y: 944, s: 1.04, kieu: XUAN_NGHEO, t, khoa: [{ t: 0, the: 'buong', mat: 'dac_y' }, { t: ngu, the: 'xiu', mat: 'do_nguoi' }] });
      },
      chu(t, o) { const [x, y, c] = o([960, 170, 100], [540, 400, 120]); chu('mới chiều nay', x, y, c, t, cau(6), { giua: true }); } },
    { tu: cau(7), doc: [960, .86],
      ve(t) {
        don(1500, 900); for (const [x, w] of [[560, 220], [960, 220], [1330, 200]]) bong(x, 944, w);
        nguoi({ x: 560, y: 944, s: 1, kieu: PHO_DOAN, t, khoa: [{ t: 0, the: 'chong_nanh', mat: 'thuong' }, { t: tra, the: 'vay', mat: 'me' }] });
        nguoi({ x: 960, y: 944, s: 1.02, kieu: XUAN_NGHEO, t, khoa: [{ t: 0, the: 'xiu', mat: 'buon' }, { t: viec, the: 'gio_hai_tay', mat: 'me' }, { t: moi, the: 'chong_nanh', mat: 'dac_y' }] });
        nguoi({ x: 1330, y: 944, s: .98, kieu: ONG_QUAN, t, khoa: [{ t: 0, the: 'chong_nanh', mat: 'lo_mo' }, { t: tra, the: 'giat_minh', mat: 'ngac_nhien' }, { t: moi, the: 'vay', mat: 'me' }] });
        for (let i = 0; i < 5; i++) if (t > sao5 + i * .07) sao(1170 + i * 80, 268, 34 * nay(t, sao5 + i * .07, .2), DO);
      },
      chu(t, o) { const [x, y, c] = o([560, 200, 100], [540, 380, 130]); chu('trả đủ!', x, y, c, t, tra, { giua: true }); } },
  ];
}
