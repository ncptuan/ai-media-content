// TP-02, phần 3: Cục đá quấn tã. Mốc giờ lấy từ chữ được đọc.
import { back, ss } from '/core/lib.js';
import { push, pop, translate, scale } from '/styles/scifi-toon/demo/toon.js';
import { chu, chuDo, bong } from './giay.js';
import * as N from './nhan_vat.js';
import * as V from './vat_rieng.js';

const nay = (t, t0, d = .3) => t < t0 ? 0 : back((t - t0) / d, 2);
const di = (t, t0, a, b, d = .6) => a + (b - a) * ss((t - t0) / d);
const bat = (t, t0, x, y, ve) => { const k = nay(t, t0); if (k <= 0) return; push(); translate(x, y); scale(k); translate(-x, -y); ve(); pop(); };
const k_ = (t, the, mat) => ({ t, the, mat });
const giua = (P, dy = 0) => [(P.tt[1][0] + P.tp[1][0]) / 2, P.tt[1][1] + dy];   // chỗ giữa hai tay đang bưng
// nữ thần thứ hai: cùng bộ NU_THAN, khác tóc và áo để thành "các nữ thần"
const NU_THAN_2 = { ...N.NU_THAN, toc: 'muot', ao: '#D6DDD0', aod: '#B9C3B2' };

export function CANH({ luc, cau }) {
  // mở
  const rhea = luc(1, 'Rhea'), nam = luc(1, 'năm đứa'), sau = luc(1, 'đứa thứ sáu'), zeus = luc(1, 'Zeus'), kieuGi = luc(2, 'kiểu gì');
  // cầu cha mẹ
  const cauXin = luc(3, 'đi cầu'), dat = luc(3, 'Đất'), giau = luc(4, 'giấu con'), tra = luc(4, 'trả giá'), may = luc(4, 'mấy đứa');
  const doa = luc(5, 'dọa'), thu = luc(5, 'báo thù'), nghi = cau(6), han = luc(6, 'tới hạn');
  // Crete
  const crete = luc(7, 'Crete'), ra = luc(8, 'ra đời'), don = luc(8, 'Đất đón'), hang = luc(8, 'giấu vào');
  // hang
  const sach = luc(9, 'sách'), sua = luc(9, 'sữa'), linh = luc(10, 'lính canh'), go = luc(10, 'gõ giáo'), am = luc(10, 'ầm ầm'), on = luc(11, 'làm ồn');
  // đánh tráo
  const nua = luc(12, 'một nửa'), cho = luc(13, 'đang chờ'), dua = luc(13, 'phải đưa'), da = luc(14, 'hòn đá'), ta = luc(14, 'quấn tã'), chinh = luc(15, 'chính Rhea');
  const cam = luc(16, 'cầm lấy'), nhet = luc(16, 'nhét'), khong = luc(16, 'không hay'), bia = luc(17, 'không bịa'), so = cau(18), kiem = luc(18, 'khâu kiểm'), boqua = luc(18, 'bỏ qua');
  // kết
  const namY = luc(19, 'nằm yên'), trong = luc(20, 'trong bụng'), namCon = luc(20, 'năm đứa'), cuc = luc(20, 'cục đá'), lon = luc(21, 'đang lớn');

  return [
    // 1. Câu 1-2: Rhea bụng bầu đứng cạnh ông chồng bên ghế
    { tu: 0, doc: [960, 1.02],
      ve(t, o) {
        V.cung_dien();
        const cx = o(1310, 1270), rx = o(610, 660);
        V.ghe(cx, 920, .9); bong(cx, 944, 240); bong(rx, 944, 240);
        N.dien({ kieu: N.CRONUS_VUA, x: cx, y: 944, s: 1.0, t, khoa: [k_(0, 'chong_nanh', 'thuong'), k_(sau, 'chong_nanh', 'lo_mo'), k_(kieuGi, 'chong_nanh', 'dac_y')] });
        N.dien({ kieu: N.RHEA, x: rx, y: 944, s: 1.05, t, khoa: [k_(0, 'om_bung', 'buon'), k_(sau, 'om_bung', 'so'), k_(kieuGi, 'om_mat', 'so')] });
        for (let i = 0; i < 5; i++) { const x = o(805 + i * 82, 815 + i * 78), y = 872 + (i % 2) * 62; bat(t, nam + i * .1, x, y, () => V.ta_trong(x, y, o(1.05, .95))); }
      },
      chu(t, o) {
        const [x, y, c] = o([960, 160, 92], [540, 440, 92]);
        if (t < sau) chu('Rhea', x, y, c, t, rhea + .1, { giua: true });
        else if (t < cau(2)) chu('đứa thứ sáu: Zeus', x, y, c, t, zeus, { giua: true });
        else chu('giấu kiểu gì?', x, y, o(108, 100), t, kieuGi, { giua: true });
      } },
    // 2. Câu 3-6: cầu Đất và Trời; lời dọa cũ tới hạn
    { tu: cau(3), doc: [960, 1],
      ve(t, o) {
        V.troi_sao(t, 40); V.mat_dat();
        const rx = di(t, cau(3), -100, o(560, 590), .7), dx = o(1110, 1010), tx = o(1500, 1320);
        bong(rx, 944, 220); bong(dx, 944, 260); bong(tx, 944, 300);
        N.dien({ kieu: N.RHEA, x: rx, y: 944, s: .95, t,
          khoa: [k_(0, 'buong', 'buon'), k_(cauXin + .5, 'dua_ra', 'buon'), k_(giau, 'cam', 'so'), k_(tra, 'gio_mot', 'gian'), k_(may, 'om_mat', 'khoc'), k_(cau(5), 'buong', 'buon'), k_(han, 'buong', 'quyet')] });
        N.dien({ kieu: N.DAT, x: dx, y: 944, s: .9, t, khoa: [k_(0, 'buong', 'thuong'), k_(giau, 'buong', 'buon'), k_(tra, 'chong_nanh', 'thuong'), k_(han, 'chong_nanh', 'quyet')] });
        N.dien({ kieu: N.TROI, x: tx, y: 944, s: .88, t,
          khoa: [k_(0, 'buong', 'thuong'), k_(tra, 'xiu', 'buon'), k_(doa, 'gio_hai_tay', 'gian'), k_(nghi, 'chong_nanh', 'thuong'), k_(han, 'chong_nanh', 'dac_y')] });
      },
      chu(t, o) {
        const [x, y, c] = o([960, 140, 80], [540, 440, 80]);
        const [a, b, d] = o([960, 250, 80], [540, 560, 80]);
        if (t < cau(5)) {
          chu('cầu cha mẹ: Đất, Trời', x, y, c, t, dat, { giua: true });
          if (t > giau) chu(t < tra ? 'xin giấu con' : 'xin giấu con, đòi nợ', a, b, d, t, t < tra ? giau : tra, { giua: true });
        } else {
          chu('lời dọa cũ: báo thù', x, y, c, t, thu, { giua: true });
          chuDo('mình nghĩ: tới hạn', a, b, d, t, han, { giua: true });
        }
      } },
    // 3. Câu 7-8: sang Crete, sinh con, Đất bế vào hang
    { tu: cau(7), chuyen: 'lat', doc: [1030, 1],
      ve(t, o) {
        V.bien_cret(t);
        const rx = di(t, cau(7), o(150, 400), o(600, 660), 1), dx = t < hang ? di(t, don - .4, o(2150, 1800), o(960, 990), .6) : di(t, hang, o(960, 990), o(1390, 1340), 1.3);
        const cuaDat = t >= don + .2;
        bong(rx, 944, 220);
        N.dien({ kieu: N.RHEA, x: rx, y: 944, s: .9, t,
          khoa: [k_(0, 'buong', 'thuong'), k_(ra, 'cam', 'me'), k_(don + .2, 'dua_ra', 'buon'), k_(hang + .5, 'vay', 'buon')],
          cam: P => { if (t > ra && !cuaDat) { const [x, y] = giua(P, -6); V.be_ta(x, y, .9); } } });
        if (t > don - .4) {
          bong(dx, 944, 240);
          N.dien({ kieu: N.DAT, x: dx, y: 944, s: di(t, hang, .88, .7, 1.3), t,
            khoa: [k_(0, 'buong', 'thuong'), k_(don + .2, 'cam', 'thuong'), k_(hang + 1.2, 'cam', 'dac_y')],
            cam: P => { if (cuaDat) { const [x, y] = giua(P, -6); V.be_ta(x, y, .9); } } });
        }
      },
      chu(t, o) {
        const [x, y, c] = o([520, 170, 92], [540, 440, 92]);
        if (t < hang) chu(t < don ? 'đảo Crete' : 'Đất đón lấy', x, y, c, t, t < don ? crete : don, { giua: true });
        else chu('hang sâu, núi rậm', x, y, c, t, hang + .2, { giua: true });
      } },
    // 4. Câu 9-11: trong hang, nữ thần cho bú, lính gõ khiên
    { tu: cau(9), doc: [930, 1.01],
      ve(t, o) {
        V.hang_sau();
        const ax = o(600, 560), bx = o(830, 750);
        bong(ax, 944, 200); bong(bx, 944, 200);
        N.dien({ kieu: NU_THAN_2, x: ax, y: 944, s: .85, t,
          khoa: [k_(0, 'buong', 'thuong'), k_(sua, 'dua_ra', 'me'), k_(am, 'om_mat', 'so')],
          cam: P => { if (t > sua && t < am) V.binh_sua(P.tp[1][0] + 6, P.tp[1][1] - 4, .9); } });
        N.dien({ kieu: N.NU_THAN, x: bx, y: 944, s: .9, t,
          khoa: [k_(0, 'cam', 'me'), k_(go, 'cam', 'ngac_nhien'), k_(on, 'cam', 'do_nguoi')],
          cam: P => { const [x, y] = giua(P, -6); V.be_ta(x, y, .95, t > am ? 1 : 0); } });
        if (t > linh) [0, 1].forEach(i => {
          const x = di(t, linh + i * .2, 2150, o(1220 + i * 270, 1080 + i * 230), .7);
          const dap = t > go ? Math.max(0, Math.sin(t * 13 + i * Math.PI)) : 0;
          bong(x, 944, 200);
          N.dien({ kieu: N.LINH, x, y: 944, s: .85, t,
            khoa: [k_(0, 'cam', 'thuong'), k_(go, 'cam', 'quyet'), k_(on + .6, 'cam', 'dac_y')],
            cam: P => {
              V.khien(P.tt[1][0] - 6, P.tt[1][1] + 14, .95);
              V.giao(P.tp[1][0], P.tp[1][1], -1.62 + .3 * dap);   // cán ngang, mũi gõ vào khiên, không che mặt
              if (t > am) V.chuong_am(P.tt[1][0] - 6, P.tt[1][1] + 14, t, .95);
            } });
        });
      },
      chu(t, o) {
        const [x, y, c] = o([960, 110, 72], [540, 440, 80]);
        const [a, b, d] = o([960, 240, 88], [540, 570, 80]);
        chu('theo sách đời sau', x, y, c, t, sach, { giua: true });
        if (t > go && t < on) chu('lính gõ khiên ầm ầm', a, b, d, t, am, { giua: true });
        chuDo('bí mật kiểu ồn ào', a, b, d, t, on + .5, { giua: true });
      } },
    // 5. Câu 12-18: đánh tráo. Rhea đưa cục đá quấn tã, Cronus nhận
    { tu: cau(12), chuyen: 'lat', doc: [960, 1.02],
      ve(t, o) {
        V.cung_dien();
        const gx = o(1310, 1270), cx = di(t, cam - .2, gx, o(1130, 1140), .4);
        const rx = di(t, da - .6, -200, o(600, 640), .7), cuaVua = t >= cam, an = t >= nhet, mat = t >= khong;
        V.ghe(gx, 920, .9); bong(cx, 944, 240);
        if (t > da - .6) {
          bong(rx, 944, 220);
          N.dien({ kieu: N.RHEA, x: rx, y: 944, s: .98, t,
            khoa: [k_(0, 'cam', 'thuong'), k_(chinh, 'dua_ra', 'thuong'), k_(cam, 'buong', 'so'), k_(nhet, 'buong', 'ngac_nhien'), k_(bia, 'buong', 'lo_mo'), k_(boqua, 'chong_nanh', 'dac_y')],
            cam: P => { if (!cuaVua) { const [x, y] = t < chinh ? giua(P, -6) : [P.tp[1][0] + 10, P.tp[1][1] - 20]; V.da_ta(x, y, 1.05); } } });
        }
        N.dien({ kieu: N.CRONUS_VUA, x: cx, y: 944, s: 1.02, t,
          khoa: [k_(0, 'chong_nanh', 'dac_y'), k_(cho, 'chong_nanh', 'thuong'), k_(dua, 'chi_tay', 'quyet'), k_(cam, 'cam', 'quyet'), k_(nhet, 'dua_mieng', 'me'), k_(khong, 'chong_nanh', 'dac_y'), k_(kiem, 'chong_nanh', 'me')],
          cam: P => { if (cuaVua && !mat) { const [x, y] = giua(P, an ? 24 : -10); V.da_ta(x, y, an ? .9 : 1.05); } } });
      },
      chu(t, o) {
        const [x, y, c] = o([960, 140, 84], [540, 440, 84]);
        const [a, b, d] = o([960, 260, 80], [540, 570, 72]);
        if (t < cho) chu('mới xong một nửa', x, y, c, t, nua, { giua: true });
        else if (t < da) chu('chờ đứa thứ sáu', x, y, c, t, cho + .2, { giua: true });
        else if (t < cam) {
          chu('đá lớn, quấn tã', x, y, c, t, ta, { giua: true });
          chu('sách đời sau: Rhea đưa', a, b, d, t, chinh, { giua: true });
        } else if (t < so) {
          chu('nuốt luôn, không hay', x, y, c, t, khong, { giua: true });
          chu('(không bịa)', a, b, d, t, bia, { giua: true });
        } else {
          chu('sợ mất ghế', x, y, c, t, so + .3, { giua: true });
          chuDo('kiểm hàng: bỏ qua', a, b, o(96, 90), t, boqua, { giua: true });
        }
      } },
    // 6. Câu 19-21: bé nằm yên trên đảo; năm đứa và cục đá trong bụng
    { tu: cau(19), doc: [1100, 1],
      ve(t, o) {
        V.bien_cret(t);
        const hx = o(1390, 1200);
        if (t < lon) bat(t, cau(19), hx, 850, () => V.be_ta(hx, 850 + 4 * Math.sin(t * 2), 1.25));
        else {
          bong(hx, 944, 180);
          N.dien({ kieu: N.ZEUS_NHO, x: hx, y: 944, s: di(t, lon, .45, .66, .8), t, khoa: [k_(0, 'buong', 'thuong'), k_(lon + .5, 'chong_nanh', 'quyet')] });
        }
        if (t > trong) {
          const s = o(.58, .66), X = o(540, 1100), Y = o(500, 130);
          bat(t, trong, X, Y, () => V.nguoi_nho(X - 960 * s, Y - 610 * s, s, () => {
            V.trong_bung(t);
            [N.HESTIA, N.DEMETER, N.HERA, N.HADES, N.POSEIDON].forEach((kieu, i) => {
              if (t < namCon + i * .12) return;
              N.dien({ kieu, x: 500 + i * 180, y: 900 - (i % 2) * 40, s: .76, t, khoa: [k_(0, 'buong', 'do_nguoi')] });
            });
            bat(t, cuc, 1385, 790, () => V.da_ta(1385, 790, 1.3));
          }));
        }
      },
      chu(t, o) {
        const [x, y, c] = o([540, 140, 80], [540, 370, 80]);
        chu('5 đứa + 1 cục đá', x, y, c, t, cuc, { giua: true });
        if (t < trong) { const [a, b, d] = o([1390, 250, 80], [540, 500, 84]); chu('bé thật: nằm yên', a, b, d, t, namY, { giua: true }); }
        const [e, f, h] = o([1420, 250, 80], [540, 990, 80]); chu('một đứa đang lớn', e, f, h, t, lon, { giua: true });
      } },
  ];
}
