// TP-02, phần 2: Lật được cha, rồi sợ con. Mốc giờ lấy từ chữ được đọc.
import { back, clamp, ss } from '/core/lib.js';
import { push, pop, translate, scale, shape, fillOnly, ell, spline, rect } from '/styles/scifi-toon/demo/toon.js';
import { chu, chuDo, bong } from './giay.js';
import * as W from './do_vat.js';
import * as N from './nhan_vat.js';
import * as V from './vat_rieng.js';

const nay = (t, t0, d = .3) => t < t0 ? 0 : back((t - t0) / d, 2);
const di = (t, t0, a, b, d = .6) => a + (b - a) * ss((t - t0) / d);
// vẽ thứ gì đó bật lên quanh điểm (x, y)
const bat = (t, t0, x, y, ve) => { const k = nay(t, t0); if (k <= 0) return; push(); translate(x, y); scale(k); translate(-x, -y); ve(); pop(); };
const k_ = (t, the, mat) => ({ t, the, mat });
// đám mây che cảnh không kể, tâm (x, y)
const may_che = (x, y, rx, ry) => {
  const p = []; for (let i = 0; i < 28; i++) { const a = i / 28 * Math.PI * 2, k = i % 2 ? 1.1 : .9; p.push([x + Math.cos(a) * rx * k, y + Math.sin(a) * ry * k]); }
  shape(spline(p), { fill: '#EDE8DA', lw: 8 });
};

export function CANH({ luc, cau }) {
  // phục kích
  const cro = luc(1, 'Cronus'), cha = luc(1, 'cha của'), liem = luc(1, 'lưỡi liềm');
  const chinh = luc(2, 'chính cha'), troi = luc(2, 'Trời'), nhot = luc(2, 'nhốt');
  const xuong = cau(3), vung = luc(3, 'vung'), ha = luc(3, 'hạ cha'), luot = luc(4, 'lướt');
  // lên ghế, lời dọa
  const song = luc(5, 'không chết'), het = luc(5, 'hết thời'), ghe = luc(6, 'Ghế'), thua = cau(7), mang = luc(7, 'mắng'), titan = luc(7, 'Titan');
  const doa = luc(8, 'dọa'), thu = luc(8, 'báo thù'), nho = cau(9), vay = cau(10), yen = luc(10, 'yên chưa');
  // nhốt lại
  const sach = luc(11, 'sách'), tha = luc(11, 'thả ra'), chinhC = luc(11, 'chính Cronus'), troiL = luc(11, 'trói'), nhotL = luc(11, 'nhốt xuống');
  const hes = cau(12), doi = luc(13, 'chính sách');
  // lời báo
  const rhea = luc(14, 'Rhea'), dat = luc(15, 'Đất'), tin = luc(15, 'một tin'), so = luc(15, 'số ông'), con = luc(15, 'con trai');
  const bome = luc(16, 'bố mẹ'), bo = luc(16, 'ông bố'), van = luc(17, 'tin');
  // đoạn khổ
  const sinh = luc(19, 'sinh con'), nuot = luc(19, 'nuốt'), ngoi = luc(19, 'giành'), nam = cau(20), had = luc(21, 'Hades'), pos = luc(22, 'Poseidon'), dau = cau(23);
  // tổng kết
  const chua = cau(24), ongnoi = luc(25, 'ông nội'), doicha = luc(25, 'đời cha'), gio = cau(26), thu6 = luc(26, 'thứ sáu');

  return [
    // 1. Câu 1-4: Cronus nấp với lưỡi liềm; Trời xuống; chuyện ra tay bị mây che
    { tu: 0, doc: [925, 1.04],
      ve(t, o) {
        V.troi_sao(t, 40); V.mat_dat();
        const tx = o(1350, 1240);
        if (t > chinh && t < xuong) bat(t, chinh, tx, 620, () => {   // trong đầu Cronus: người đang chờ
          shape(ell(tx - 280, 790, 16, 14), { fill: '#FBF7EA', lw: 5 }); shape(ell(tx - 220, 750, 28, 24), { fill: '#FBF7EA', lw: 5 });
          shape(ell(tx, 640, 200, 240), { fill: '#FBF7EA', lw: 6 });
          if (t < nhot) { N.dien({ kieu: N.TROI, x: tx, y: 850, s: .6, t, khoa: [k_(0, 'chong_nanh', 'me')] }); return; }
          N.dien({ kieu: N.TROI, x: tx, y: 690, s: .42, t, khoa: [k_(0, 'chong_nanh', 'dac_y')] });
          shape(spline([[tx - 160, 855], [tx - 130, 735], [tx, 700], [tx + 130, 735], [tx + 160, 855]]), { fill: '#B9AC96', lw: 6 });
          [-80, 0, 80].forEach((d, i) => N.dien({ kieu: N.TITAN[i], x: tx + d, y: 850, s: .22, t, khoa: [k_(0, 'xiu', 'buon')] }));
        });
        if (t > xuong) {
          const y = di(t, xuong, 60, 944, .9); if (y > 900) bong(tx, 944, 320);
          N.dien({ kieu: N.TROI, x: tx, y, s: .96, t, khoa: [k_(0, 'vay', 'me'), k_(vung, 'giat_minh', 'so')] });
        }
        const cx = di(t, vung, o(590, 710), o(850, 850), .25);
        bong(cx, 944, 220);
        N.dien({ kieu: N.CRONUS, x: cx, y: 944, s: 1.02, t,
          khoa: [k_(0, 'nup', 'quyet'), k_(liem, 'gio_mot', 'quyet'), k_(chinh, 'nup', 'thuong'), k_(nhot, 'nup', 'gian'), k_(xuong + .7, 'nup', 'quyet'), k_(vung, 'gio_mot', 'gian')],
          cam: P => V.liem(P.tp[1][0] + 8, P.tp[1][1], .5, 1.05) });
        V.bui_cay(o(560, 690), 1000, 1.35);
        if (t > ha) bat(t, ha, 960, 640, () => may_che(o(1080, 1040), 630, o(700, 540), 390));
      },
      chu(t, o) {
        if (t < chinh) {
          const [x, y, c] = o([590, 190, 92], [360, 440, 88]); chu('Cronus', x, y, c, t, cro, { giua: true });
          const [a, b, d] = o([590, 300, 64], [360, 540, 58]); chu('cha của Zeus', a, b, d, t, cha, { giua: true });
          const [e, f, h] = o([1340, 300, 64], [720, 690, 56]); chu('liềm mẹ đưa', e, f, h, t, liem, { giua: true });
        } else if (t < xuong) {
          const [x, y, c] = o([1340, 230, 76], [700, 440, 72]); chu('Trời, cha mình', x, y, c, t, troi, { giua: true });
          const [a, b, d] = o([590, 300, 68], [330, 620, 60]); chu('nhốt cả đàn con', a, b, d, t, nhot, { giua: true });
        }
        if (t > ha) { const [x, y, c] = o([960, 620, 130], [540, 1170, 120]); chu('(xin lướt)', x, y, c, t, luot, { giua: true }); }
      } },
    // 2. Câu 5-10: đổi ghế, ông Trời mắng và dọa, rồi câu hỏi nhỏ
    { tu: cau(5), chuyen: 'lat', doc: [960, 1.03],
      ve(t, o) {
        V.cung_dien();
        const gx = o(1260, 1220), tx = di(t, thua, o(620, 690), o(520, 640), .4);
        V.ghe(gx, 920, .9);
        bong(tx, 944, 300);
        N.dien({ kieu: N.TROI, x: tx, y: 944, s: .9, t, quay: t > thua && t < vay ? -1 : 1,
          khoa: [k_(0, 'xiu', 'do_nguoi'), k_(het, 'xiu', 'buon'), k_(thua, 'chi_tay', 'gian'), k_(doa, 'gio_hai_tay', 'gian'), k_(nho, 'chi_tay', 'gian'), k_(vay, 'xiu', 'buon')] });
        if (t > thua + .4 && t < vay) [0, 1, 2].forEach(i => {
          const x = o(830 + i * 125, 865 + i * 105);
          bat(t, thua + .4 + i * .12, x, 960, () => N.dien({ kieu: N.TITAN[i], x, y: 966, s: .36, t, khoa: [k_(0, 'buong', 'thuong'), k_(mang, 'xiu', 'ngac_nhien'), k_(thu, 'giat_minh', 'so')] }));
        });
        const cx = di(t, ghe, o(1020, 1030), gx, .7);
        bong(cx, 944, 240);
        N.dien({ kieu: t < ghe + .5 ? N.CRONUS : N.CRONUS_VUA, x: cx, y: 944, s: 1.0, t,
          khoa: [k_(0, 'buong', 'thuong'), k_(ghe + .5, 'chong_nanh', 'dac_y'), k_(thu, 'chong_nanh', 'do_nguoi'), k_(vay, 'chong_nanh', 'dac_y'), k_(yen, 'buong', 'thuong')] });
      },
      chu(t, o) {
        const [x, y, c] = o([620, 170, 84], [540, 440, 84]);
        const [a, b, d] = o([1260, 170, 84], [540, 560, 80]);
        if (t < ghe + .5) chu(t < het ? 'còn sống' : 'còn sống, hết thời', x, y, c, t, song, { giua: true });
        if (t > ghe + .5 && t < thua) chu('ghế đổi chủ', a, b, d, t, ghe + .5, { giua: true });
        if (t > thua && t < thu) {
          chu('bọn Titan', x, y, c, t, titan, { giua: true });
          chuDo('thua vẫn kịp đặt tên', a, b, d, t, titan + .5, { giua: true });
        }
        if (t > thu && t < vay) {
          chu('sẽ có báo thù', x, y, c, t, thu, { giua: true });
          chu('nhớ câu này', a, b, d, t, nho + .3, { giua: true });
        }
        const [e, f, h] = o([960, 170, 100], [540, 440, 100]); chu('yên chưa?', e, f, h, t, yen, { giua: true });
      } },
    // 3. Câu 11-13: bản đời sau, thả ra rồi Cronus nhốt lại
    { tu: cau(11), chuyen: 'lat', doc: [960, 1.02],
      ve(t, o) {
        V.tartarus(t);
        const gx = o(770, 790);
        [[-165, N.TRAM_TAY[0]], [0, N.MOT_MAT[1]], [165, N.TRAM_TAY[2]]].forEach(([d, kieu]) => {
          bong(gx + d, 930, 150);
          N.dien({ kieu, x: gx + d, y: 930, s: .43, t,
            khoa: [k_(0, 'xiu', 'buon'), k_(tha, 'gio_hai_tay', 'dac_y'), k_(chinhC + .3, 'buong', 'ngac_nhien'), k_(troiL, 'xiu', 'do_nguoi')] });
        });
        V.cong_dong(gx, 940, ss((t - nhotL) / .7), o(1.35, 1.15));
        if (t > chinhC) {
          const cx = di(t, chinhC, 2150, o(1420, 1290), .5);
          bong(cx, 944, 220);
          N.dien({ kieu: N.CRONUS_VUA, x: cx, y: 944, s: .9, t,
            khoa: [k_(0, 'buong', 'thuong'), k_(troiL, 'chi_tay', 'quyet'), k_(hes, 'chong_nanh', 'thuong'), k_(doi, 'chong_nanh', 'dac_y')] });
        }
      },
      chu(t, o) {
        const [x, y, c] = o([960, 95, 76], [540, 440, 80]);
        if (t < hes) chu('theo sách đời sau', x, y, c, t, sach, { giua: true });
        else if (t < cau(13)) chu('Hesiod không kể', x, y, c, t, hes + .2, { giua: true });
        chuDo('đổi sếp, chính sách cũ', x, y, c, t, luc(13, 'giữ nguyên') + .1, { giua: true });
      } },
    // 4. Câu 14-17: lấy Rhea, rồi bố mẹ tới báo tin
    { tu: cau(14), doc: [960, 1.02],
      ve(t, o) {
        V.cung_dien();
        V.ghe(960, 920, .9);
        bong(960, 944, 240);
        N.dien({ kieu: N.CRONUS_VUA, x: 960, y: 944, s: .95, t,
          khoa: [k_(0, 'chong_nanh', 'dac_y'), k_(rhea, 'buong', 'me'), k_(dat, 'buong', 'thuong'), k_(so, 'buong', 'ngac_nhien'), k_(con, 'giat_minh', 'so'), k_(bo, 'buong', 'do_nguoi'), k_(van, 'om_mat', 'so')] });
        if (t < dat) {
          const rx = di(t, rhea - .3, -200, o(620, 660), .5);
          bong(rx, 944, 220);
          N.dien({ kieu: N.RHEA, x: rx, y: 944, s: .95, t, khoa: [k_(0, 'buong', 'thuong'), k_(rhea + .4, 'vay', 'dac_y')] });
          if (t > rhea + .3) bat(t, rhea + .3, o(790, 810), 420, () => W.tim(o(790, 810), 420, 1.4));
        } else {
          const dx = di(t, dat, -200, o(500, 640), .5), tx = di(t, dat + .15, 2150, o(1420, 1280), .5);
          bong(dx, 944, 260); bong(tx, 944, 300);
          N.dien({ kieu: N.DAT, x: dx, y: 944, s: .9, t, khoa: [k_(0, 'buong', 'thuong'), k_(tin, 'dua_ra', 'thuong'), k_(bome, 'vay', 'dac_y'), k_(van, 'buong', 'thuong')] });
          N.dien({ kieu: N.TROI, x: tx, y: 944, s: .9, t, khoa: [k_(0, 'buong', 'thuong'), k_(so, 'chi_tay', 'thuong'), k_(bo, 'chong_nanh', 'dac_y')] });
        }
      },
      chu(t, o) {
        const [x, y, c] = o([960, 160, 84], [540, 440, 84]);
        if (t < dat) chu('lấy Rhea', x, y, c, t, rhea, { giua: true });
        else if (t < cau(16)) chu('con trai sẽ hạ ông', x, y, c, t, con, { giua: true });
        else {
          chuDo('cố vấn: bố mẹ ruột', x, y, c, t, bome + .5, { giua: true });
          const [a, b, d] = o([1440, 300, 68], [760, 620, 60]); chu('mới bị con hạ', a, b, d, t, bo + .4, { giua: true });
          const [e, f, h] = o([520, 300, 96], [330, 620, 84]); chuDo('tin liền', e, f, h, t, van + .5, { giua: true });
        }
      } },
    // 5. Câu 18-23: đoạn khổ. Không chữ đỏ, ít chuyển động, không vẽ cảnh nuốt
    { tu: cau(18), doc: [960, 1],
      ve(t, o) {
        V.cung_dien();
        fillOnly(rect(-800, -1400, 3600, 3200), 'rgba(60,52,70,.16)', { boil: .2 });
        const rx = o(620, 660);
        bong(rx, 944, 240);
        N.dien({ kieu: N.RHEA, x: rx, y: 944, s: 1.05, t,
          khoa: [k_(0, 'cam', 'thuong'), k_(sinh, 'cam', 'me'), k_(nuot, 'cam', 'so'), k_(ngoi, 'cam', 'buon'), k_(nam, 'xiu', 'buon'), k_(dau, 'om_mat', 'khoc')],
          cam: P => { if (t >= nam) return; const x = (P.tt[1][0] + P.tp[1][0]) / 2, y = P.tt[1][1]; if (t > sinh && t < nuot) V.be_ta(x, y - 6, .9); else if (t >= nuot) V.ta_trong(x, y - 30, 1); } });
        if (t < nam) {
          const cx = o(1300, 1270);
          V.ghe(cx, 920, .9); bong(cx, 944, 240);
          N.dien({ kieu: N.CRONUS_VUA, x: cx, y: 944, s: 1.0, t, khoa: [k_(0, 'buong', 'thuong'), k_(nuot, 'buong', 'gian')] });
        } else {
          for (let i = 0; i < 5; i++) if (t > nam + i * .15) V.ta_trong(o(900, 800) + i * o(180, 125), 885, o(1.4, 1.1));
        }
      },
      chu(t, o) {
        if (t < nam) return;
        const [x, y, c] = o([1260, 420, 92], [540, 560, 92]); chu('năm đứa con', x, y, c, t, nam + .2, { giua: true });
        const [a, b, d] = o([900, 790, 64], [430, 1370, 52]); chu('Hades', a, b, d, t, had, { giua: true });
        const [e, f, h] = o([1440, 790, 64], [844, 1370, 52]); chu('Poseidon', e, f, h, t, pos, { giua: true });
      } },
    // 6. Câu 24-26: hai đời, rồi đứa thứ sáu
    { tu: cau(24), doc: [960, 1.02],
      ve(t, o) {
        V.mat_dat();
        if (t < gio) {
          [[N.TROI, o(600, 690), .85, ongnoi, 'chong_nanh'], [N.CRONUS_VUA, o(1320, 1230), .95, doicha, 'buong']].forEach(([kieu, x, s, t0, the]) => {
            bong(x, 944, 260);
            N.dien({ kieu, x, y: 944, s, t, khoa: [k_(0, 'buong', 'thuong'), k_(t0, the, 'gian')] });
          });
        } else {
          bong(960, 944, 260);
          N.dien({ kieu: N.RHEA, x: 960, y: 944, s: 1.15, t, khoa: [k_(0, 'om_bung', 'buon'), k_(thu6, 'om_bung', 'so')] });
        }
      },
      chu(t, o) {
        if (t < gio) {
          const [x, y, c] = o([960, 140, 92], [540, 440, 92]); chu('chưa yên', x, y, c, t, chua + .2, { giua: true });
          const [a, b, d] = o([560, 280, 68], [300, 640, 58]); chu('ông nội: giấu con', a, b, d, t, ongnoi, { giua: true });
          const [e, f, h] = o([1340, 280, 68], [780, 640, 58]); chu('cha: nuốt con', e, f, h, t, doicha, { giua: true });
        } else { const [x, y, c] = o([960, 160, 108], [540, 440, 108]); chu('đứa thứ sáu', x, y, c, t, thu6, { giua: true }); }
      } },
  ];
}
