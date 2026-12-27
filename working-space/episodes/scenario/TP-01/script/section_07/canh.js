// Phần 7: lên hạng tài tử quần vợt. Hai ông vua và cuộn "bản đồ" vẽ nghiêm: không chữ đỏ, không tiếng vui, không vẽ lãnh thổ (R10.7).
// Chữ đỏ chỉ ở câu 2, 5, 19 (đùa thêm). Phần này không có khúc Shorts nên chỉ có khung ngang.
import { back, ss, lerp } from '/core/lib.js';
import { push, pop, translate, rotate, scale, shape, stroke, ell, rr } from '/styles/scifi-toon/demo/toon.js';
import { chu, chuDo, net, bong, XAM } from './giay.js';
import * as V from './do_vat.js';
import * as N from './nhan_vat.js';
import * as R from './vat_rieng.js';

const nay = (t, t0, d = .3) => t < t0 ? 0 : back((t - t0) / d, 2);
const ng = (kieu, x, y, s, t, khoa, o = {}) => N.dien({ kieu, x, y, s, t, khoa, ...o });
const K = (t, the, mat) => ({ t, the, mat });
const bat = (t, t0, x, y, ve) => { if (t < t0) return; push(); translate(x, y); scale(nay(t, t0)); ve(); pop(); };
const dung = (kieu, x, s, t, khoa, o) => { bong(x, 946, 200 * s); ng(kieu, x, 944, s, t, khoa, o); };
const troi = (t, t0, d, a, b) => lerp(a, b, ss((t - t0) / d));
const G = { giua: true };
const don = (x, y, a = 0) => R.to_giay(x, y, 92, 66, [], { a });   // một xấp truyền đơn
// áo sơ mi trắng cụt tay: "đảng phục" trong lời đồn
const ao_cut = () => {
  shape([[-70, -120], [-160, -76], [-128, -4], [-84, -24], [-88, 130], [88, 130], [84, -24], [128, -4], [160, -76], [70, -120], [0, -92]], { fill: '#FBF7EA', lw: 8 });
  stroke([[-36, -106], [0, -62], [36, -106]], 6);
  for (const y of [-30, 20, 70]) shape(ell(0, y, 7, 7), { fill: '#3A3633', lw: 2 });
};
const the_trang = (x, y, w, h) => shape(rr(x - w / 2, y - h / 2, w, h, 40), { fill: '#FBF7EA', lw: 6 });

export function CANH({ luc, cau }) {
  const damT = luc(1, 'Đám tang'), lo = luc(1, 'lo cho'), banh = luc(1, 'nhặt banh');
  const doiCR = luc(2, 'đổi chú'), nang = luc(2, 'nâng cấp');
  const tc = luc(3, 'Tổng cục'), ghi = luc(3, 'ghi tên');
  const baoChi = luc(4, 'Báo chí'), hyVong = luc(4, 'hy vọng'), bau = luc(4, 'ông bầu');
  const trongMo = luc(5, 'trong mơ'), chuCu = luc(5, 'ông chủ cũ');
  const vo = luc(6, 'vỗ vai'), hua = luc(6, 'hứa'), catNhac = luc(6, 'cất nhắc');
  const quen = luc(7, 'không quên'), moi = luc(7, 'mời'), caoLau = luc(7, 'cao lâu');
  const haiVua = luc(8, 'hai vị'), vuaTa = luc(8, 'vua nước'), vuaXiem = luc(8, 'vua Xiêm'), giai = luc(8, 'giải quần');
  const banDo = luc(9, 'bản đồ'), hoanh = luc(9, 'Hoành Sơn');
  const benKia = luc(10, 'bên kia'), hut = luc(10, 'chồng hụt'), truyen = luc(10, 'truyền đơn'), vaoTu = luc(10, 'vào tù'), loGiai = luc(10, 'lỡ giải');
  const matTham = luc(11, 'mật thám'), vanTue = luc(11, 'vạn tuế'), cuBat = luc(11, 'cứ bắt');
  const kem = luc(12, 'kém xa'), hai = luc(12, 'anh Hải'), thu = luc(12, 'anh Thụ');
  const ru = luc(13, 'rủ'), giong = luc(13, 'giống hệt'), quan = luc(13, 'quần trắng'), soMi = luc(13, 'sơ mi'), mu = luc(13, 'mũ trắng'), dang = luc(13, 'cho ra');
  const muon = luc(14, 'mượn'), than = luc(14, 'thân mật');
  const boVao = luc(15, 'bị bỏ'), chia = luc(15, 'chia làm'), nhet = luc(15, 'nhét sang'), traLai = luc(15, 'như trả');
  const linh = luc(16, 'lỉnh đi'), ho = luc(16, 'hô vạn'), ap = luc(16, 'ập tới'), batGiu = luc(16, 'bị bắt'), chong = luc(16, 'chống Xiêm');
  const danTinh = luc(17, 'Dân tình'), tom = luc(17, 'vừa tóm'), dangAo = luc(17, 'đảng');
  const sang = luc(18, 'Sáng'), san = luc(18, 'sàn gỗ'), rep = luc(18, 'rệp'), giuAi = luc(18, 'đang giữ');
  const khoi = luc(19, 'khỏi đánh'), moiMinh = luc(19, 'mỗi mình');

  return [
    // 1. Văn Minh lo: em gái lấy thằng nhặt banh
    { tu: 0,
      ve(t) {
        R.nha_cu_hong();
        dung(N.XUAN_VOT, 430, 1.08, t, [K(0, 'cam', 'thuong'), K(banh, 'cam', 'ngac_nhien')], { cam: () => { V.banh(-30, -270, 36); V.banh(34, -262, 32); } });
        dung(N.VAN_MINH, 1050, 1.02, t, [K(0, 'xiu', 'buon'), K(lo, 'buong', 'so'), K(banh - .3, 'chi_tay', 'so')]);
        dung(N.TUYET, 1500, 1.02, t, [K(0, 'buong', 'buon'), K(banh, 'cam', 'ngac_nhien')]);
      },
      chu(t) {
        chu('đám tang xong', 960, 100, 76, t, damT + .2, G);
        chu('tiếng của em gái!', 1500, 230, 76, t, lo, G);
        chu('thằng nhặt banh', 430, 220, 84, t, banh, G);
      } },
    // 2. Không đổi chú rể, nâng cấp chú rể
    { tu: cau(2),
      ve(t) {
        R.nha_cu_hong();
        const k = ss((t - nang) / .9);
        if (t > nang) { push(); translate(1360, 760 - 180 * k); shape([[-70, 100], [-70, -80], [-140, -80], [0, -250], [140, -80], [70, -80], [70, 100]], { fill: '#C9DCA8', lw: 8 }); pop(); }
        dung(N.VAN_MINH, 560, 1.05, t, [K(cau(2), 'chong_nanh', 'lo_mo'), K(nang, 'vay', 'dac_y')]);
        dung(N.XUAN_VOT, 1040, 1.1 + .08 * k, t, [K(cau(2), 'buong', 'so'), K(nang, 'giat_minh', 'ngac_nhien'), K(nang + .9, 'chong_nanh', 'dac_y')]);
      },
      chu(t) {
        chu('đổi chú rể', 500, 130, 84, t, doiCR, G);
        if (t > nang - .15) net([[300, 135], [700, 115]], 12, (t - nang + .15) / .3);
        chuDo('chú rể 2.0', 1420, 210, 108, t, nang + .2, G);
      } },
    // 3. Ghi tên ở Tổng cục thể thao
    { tu: cau(3),
      ve(t) {
        R.tong_cuc();
        const x = troi(t, cau(3), 1.2, -120, 560);
        dung(N.VAN_MINH, x + 300, 1, t, [K(cau(3), 'buong', 'thuong'), K(ghi, 'viet', 'dac_y')], { cam: () => { if (t > ghi) R.to_giay(0, -238, 130, 150, [], { a: .05 }); } });
        dung(N.XUAN_VOT, x, 1.05, t, [K(cau(3), 'buong', 'thuong'), K(tc, 'buong', 'ngac_nhien'), K(ghi + .5, 'gio_mot', 'dac_y')], { cam: P => { if (t > ghi + .5) V.vot(P.tp[1][0], P.tp[1][1], .25); } });
        bat(t, ghi, 1520, 620, () => R.to_giay(0, 0, 400, 240, ['TÀI TỬ', 'XUÂN'], { co: 76, a: .04 }));
      },
      chu(t) {
        chu('ghi tên!', 1520, 420, 80, t, ghi, G);
      } },
    // 4. Báo chí chụp ảnh
    { tu: cau(4),
      ve(t) {
        R.tong_cuc();
        const loe = k => { const d = (t - baoChi - k) % 1.1; return d > 0 ? Math.max(0, 1 - d / .35) : 0; };
        dung(N.DAN, 260, .95, t, [K(cau(4), 'cam', 'thuong')], { quay: -1, cam: () => R.may_anh(0, -280, .95, loe(0)) });
        dung(N.XUAN_VOT, 800, 1.12, t, [K(cau(4), 'buong', 'ngac_nhien'), K(hyVong, 'chong_nanh', 'dac_y')]);
        dung(N.VAN_MINH, 1180, .98, t, [K(cau(4), 'buong', 'thuong'), K(bau, 'vay', 'me')]);
        dung(N.DAN, 1660, .95, t, [K(cau(4), 'cam', 'thuong')], { cam: () => R.may_anh(0, -280, .95, loe(.55)) });
        bat(t, hyVong, 800, 130, () => R.to_giay(0, 0, 560, 200, ['HY VỌNG', 'BẮC KỲ'], { co: 76, a: -.04 }));
      },
      chu(t) {
        chu('ông bầu', 1330, 270, 88, t, bau, G);
      } },
    // 5. Ông bầu trong mơ: ông chủ cũ
    { tu: cau(5),
      ve(t) {
        R.tong_cuc();
        dung(N.XUAN_VOT, 620, 1.15, t, [K(cau(5), 'chong_nanh', 'dac_y'), K(chuCu, 'chong_nanh', 'lo_mo')]);
        dung(N.VAN_MINH, 1100, 1.05, t, [K(cau(5), 'buong', 'me'), K(chuCu, 'xiu', 'do_nguoi')]);
        bat(t, chuCu, 1550, 320, () => { the_trang(0, 0, 560, 230); R.bien_au_hoa(0, 0, .85); });
      },
      chu(t) {
        chu('ông bầu trong mơ', 560, 200, 80, t, trongMo, G);
        chuDo('sếp cũ, vai mới', 960, 90, 92, t, chuCu + .15, G);
      } },
    // 6. Xuân vỗ vai, hứa cất nhắc
    { tu: cau(6),
      ve(t) {
        R.tong_cuc();
        const v = t > vo && t < vo + 1.3 ? 14 * Math.abs(Math.sin((t - vo) * 7)) : 0;
        dung(N.VAN_MINH, 1010, 1.02, t, [K(cau(6), 'buong', 'thuong'), K(vo, 'xiu', 'do_nguoi'), K(catNhac, 'cam', 'lo_mo')]);
        bong(760, 946, 230);
        ng(N.XUAN_VOT, 760, 944 - v, 1.15, t, [K(cau(6), 'buong', 'thuong'), K(vo, 'dua_ra', 'dac_y'), K(hua, 'dua_ra', 'me')]);
      },
      chu(t) {
        chu('vỗ vai', 1380, 420, 80, t, vo + .2, G);
        chu('“sẽ cất nhắc anh”', 600, 190, 92, t, catNhac, G);
        chu('đường công danh ↑', 1500, 260, 72, t, catNhac + .8, G);
      } },
    // 7. Mời ông thầy số đi ăn
    { tu: cau(7),
      ve(t) {
        R.cao_lau();
        ng(N.THAY_SO, 660, 944, 1.05, t, [K(cau(7), 'buong', 'thuong'), K(moi, 'buong', 'ngac_nhien'), K(caoLau, 'gio_hai_tay', 'me')]);
        ng(N.XUAN_VOT, 1260, 944, 1.05, t, [K(cau(7), 'buong', 'thuong'), K(quen, 'vay', 'me'), K(moi, 'chi_tay', 'dac_y'), K(caoLau, 'chong_nanh', 'dac_y')]);
        R.ban_an(960, 760);
      },
      chu(t) {
        chu('nhớ ơn thầy', 500, 200, 80, t, quen, G);
        chu('hiệu cao lâu', 1420, 200, 80, t, caoLau, G);
      } },
    // 8. Hà Nội sắp đón hai vua (vẽ nghiêm)
    { tu: cau(8),
      ve(t) {
        R.duong_pho(t); R.co_day(t, 160);
        if (t > vuaTa - .2) dung(N.VUA_TA, 560, 1.02, t, [K(cau(8), 'buong', 'thuong')]);
        if (t > vuaXiem - .2) dung(N.VUA_XIEM, 1100, 1.02, t, [K(cau(8), 'buong', 'thuong')]);
        bat(t, giai, 1600, 700, () => { V.vot(-20, 60, -.35); V.banh(80, 20, 42); });
      },
      chu(t) {
        chu('trong truyện', 320, 90, 72, t, cau(8) + .2, G);
        chu('đón hai vị vua', 960, 90, 80, t, haiVua, G);
        chu('vua nước nhà', 560, 1010, 64, t, vuaTa, G);
        chu('vua Xiêm', 1100, 1010, 64, t, vuaXiem, G);
        chu('giải quần vợt', 1590, 480, 72, t, giai, G);
      } },
    // 9. Cuộn "bản đồ" đòi đất
    { tu: cau(9),
      ve(t) {
        R.duong_pho(t);
        push(); translate(1120, 580); scale(2); R.cuon_giay(0, 0, ss((t - cau(9)) / Math.max(.6, banDo - cau(9) + .4))); pop();
        dung(N.DAN, 440, 1.05, t, [K(cau(9), 'buong', 'thuong'), K(banDo, 'buong', 'so'), K(hoanh, 'giat_minh', 'ngac_nhien')]);
      },
      chu(t) {
        chu('“bản đồ” của Xiêm', 1120, 250, 80, t, banDo, G);
        chu('đòi tới dãy Hoành Sơn', 1120, 870, 76, t, hoanh, G);
      } },
    // 10. Bên kia vách: người chồng hụt bàn gài truyền đơn
    { tu: cau(10),
      ve(t) {
        R.cao_lau();
        ng(N.XUAN_VOT, 620, 944, 1.05, t, [K(cau(10), 'buong', 'thuong'), K(benKia, 'buong', 'lo_mo'), K(truyen, 'buong', 'ngac_nhien'), K(vaoTu, 'giat_minh', 'so')]);
        ng(N.CHONG_HUT, 1260, 944, 1, t, [K(cau(10), 'buong', 'thuong'), K(hut, 'buong', 'gian'), K(truyen, 'dua_ra', 'lo_mo'), K(loGiai, 'chong_nanh', 'dac_y')]);
        ng(N.DAN, 1680, 944, .95, t, [K(cau(10), 'buong', 'thuong'), K(truyen + .4, 'buong', 'lo_mo'), K(loGiai, 'vay', 'me')]);
        R.ban_an(1480, 760); R.ban_an(390, 760); R.vach(930);
        bat(t, truyen, 1480, 600, () => R.to_giay(0, 0, 200, 140, ['TRUYỀN', 'ĐƠN'], { co: 46, a: -.08 }));
      },
      chu(t) {
        chu('chồng hụt của Tuyết', 1270, 160, 72, t, hut, G);
        chu('nhét vào túi nó', 1270, 260, 72, t, truyen + .4, G);
        chu('vào tù → lỡ giải', 650, 180, 80, t, vaoTu, G);
      } },
    // 11. Mật thám: ai hô cũng bắt
    { tu: cau(11),
      ve(t) {
        R.cao_lau();
        ng(N.XUAN_VOT, 540, 944, 1.05, t, [K(cau(11), 'buong', 'so'), K(vanTue, 'buong', 'lo_mo'), K(cuBat, 'buong', 'ngac_nhien')]);
        ng(N.MAT_THAM, 1250, 944, 1, t, [K(cau(11), 'buong', 'lo_mo'), K(vanTue, 'dua_ra', 'thuong'), K(cuBat, 'chong_nanh', 'dac_y')]);
        ng(N.MAT_THAM, 1630, 944, 1, t, [K(cau(11), 'buong', 'thuong'), K(cuBat, 'chi_tay', 'gian')]);
        R.ban_an(1440, 760); R.vach(900);
      },
      chu(t) {
        chu('mật thám', 1270, 160, 84, t, matTham, G);
        chu('“vạn tuế” kiểu gì?', 1270, 260, 72, t, vanTue, G);
        chu('cứ bắt!', 540, 220, 100, t, cuBat, G);
      } },
    // 12. Xuân kém xa hai nhà vô địch
    { tu: cau(12),
      ve(t) {
        V.san_quan_vot();
        dung(N.XUAN_VOT, 420, .9, t, [K(cau(12), 'buong', 'thuong'), K(kem, 'xiu', 'buon'), K(thu + .5, 'xiu', 'lo_mo')]);
        for (const [k, x, t0] of [[N.HAI, 1100, hai], [N.THU, 1520, thu]]) if (t > t0 - .2) dung(k, x, 1.15, t, [K(cau(12), 'buong', 'thuong'), K(t0, 'gio_mot', 'dac_y')], { cam: P => V.vot(P.tp[1][0], P.tp[1][1], .25) });
      },
      chu(t) {
        chu('kém xa', 420, 260, 96, t, kem, G);
        chu('anh Hải', 1040, 140, 80, t, hai, G);
        chu('anh Thụ', 1500, 140, 80, t, thu, G);
      } },
    // 13. Mặc giống hệt nhau
    { tu: cau(13),
      ve(t) {
        R.duong_pho(t); R.co_day(t, 190);
        dung(N.XUAN_DON_VUA, 960, 1.08, t, [K(cau(13), 'buong', 'thuong'), K(ru, 'vay', 'me'), K(dang, 'chong_nanh', 'dac_y')]);
        for (const [k, x, d] of [[N.HAI, 520, 0], [N.THU, 1400, .15]]) if (t > giong + d) dung(k, x, 1.08, t, [K(cau(13), 'buong', 'thuong'), K(giong + d + .1, 'buong', 'ngac_nhien'), K(dang + d, 'chong_nanh', 'dac_y')]);
      },
      chu(t) {
        chu('quần trắng', 470, 140, 80, t, quan, G);
        chu('sơ mi cộc tay', 960, 140, 80, t, soMi, G);
        chu('mũ trắng', 1450, 140, 80, t, mu, G);
      } },
    // 14. Mượn khăn tay
    { tu: cau(14),
      ve(t) {
        R.duong_pho(t);
        dung(N.HAI, 520, 1.1, t, [K(cau(14), 'buong', 'thuong'), K(than, 'buong', 'me')]);
        dung(N.THU, 1400, 1.1, t, [K(cau(14), 'buong', 'thuong'), K(than, 'buong', 'me')]);
        dung(N.XUAN_DON_VUA, 960, 1.1, t, [K(cau(14), 'buong', 'thuong'), K(muon, 'gio_hai_tay', 'me'), K(than, 'cam', 'dac_y')]);
        const k = ss((t - muon - .1) / .8), y = lerp(590, 650, k) - 150 * Math.sin(k * Math.PI);
        R.khan_tay(lerp(540, 915, k), y, -.2);
        R.khan_tay(lerp(1380, 1005, k), y, .2);
      },
      chu(t) {
        chu('mượn khăn tay', 960, 90, 84, t, muon, G);
        chu('cho thân mật', 960, 180, 72, t, than, G);
      } },
    // 15. Bị gài, chia đôi, nhét sang túi hai anh
    { tu: cau(15),
      ve(t) {
        R.duong_pho(t);
        dung(N.HAI, 500, 1.1, t, [K(cau(15), 'buong', 'thuong'), K(traLai, 'buong', 'me')]);
        dung(N.THU, 1420, 1.1, t, [K(cau(15), 'buong', 'thuong'), K(traLai, 'buong', 'me')]);
        dung(N.XUAN_DON_VUA, 960, 1.1, t, [K(cau(15), 'buong', 'thuong'), K(boVao + .5, 'buong', 'so'), K(chia, 'cam', 'lo_mo'), K(nhet, 'gio_hai_tay', 'lo_mo'), K(traLai, 'chong_nanh', 'dac_y')]);
        if (t < chia) { if (t > boVao) don(troi(t, boVao, .6, 1900, 1010), 660, .15); }
        else {
          const k = ss((t - nhet) / .7), y = lerp(640, 670, k) - 150 * Math.sin(k * Math.PI);
          don(lerp(905, 525, k), y, -.15); don(lerp(1015, 1395, k), y, .15);
        }
      },
      chu(t) {
        if (t < chia) chu('bị gài truyền đơn', 960, 90, 80, t, boVao, G);
        else chu('chia làm hai', 960, 90, 92, t, chia, G);
        chu('như trả lại mùi soa', 960, 185, 76, t, traLai, G);
      } },
    // 16. Hô vạn tuế, cảnh binh ập tới
    { tu: cau(16),
      ve(t) {
        R.duong_pho(t);
        const di = ss((t - linh) / 1);
        if (di < 1) dung(N.XUAN_DON_VUA, lerp(440, -220, di), 1.02, t, [K(cau(16), 'buong', 'lo_mo'), K(linh, 'buong', 'dac_y')], { quay: -1 });
        dung(N.HAI, 780, 1.05, t, [K(cau(16), 'buong', 'thuong'), K(ho, 'gio_hai_tay', 'me'), K(ap + .3, 'giat_minh', 'ngac_nhien'), K(batGiu, 'xiu', 'so')]);
        dung(N.THU, 1100, 1.05, t, [K(cau(16), 'buong', 'thuong'), K(ap + .3, 'giat_minh', 'ngac_nhien'), K(batGiu, 'xiu', 'so')]);
        if (t > ap - .2) {
          dung(N.MIN_DO, troi(t, ap - .2, .5, 2100, 1440), 1.05, t, [K(cau(16), 'chi_tay', 'gian'), K(chong, 'gio_mot', 'gian')], { cam: P => { if (t > chong) don(P.tp[1][0], P.tp[1][1] - 20, .1); } });
          dung(N.MIN_TOA, troi(t, ap, .5, 2250, 1740), 1.02, t, [K(cau(16), 'buong', 'gian')]);
        }
      },
      chu(t) {
        chu('“vạn tuế!”', 780, 230, 96, t, ho, G);
        chu('khám túi!', 1590, 230, 80, t, ap + .3, G);
        chu('truyền đơn chống Xiêm', 1100, 120, 76, t, chong, G);
      } },
    // 17. Lời đồn: đảng sơ mi trắng cụt tay
    { tu: cau(17),
      ve(t) {
        R.duong_pho(t);
        dung(N.DAN, 340, 1.05, t, [K(cau(17), 'dua_ra', 'lo_mo'), K(tom, 'vay', 'so'), K(dangAo, 'giat_minh', 'ngac_nhien')]);
        dung(N.BA_TYPN, 640, 1, t, [K(cau(17), 'buong', 'thuong'), K(tom, 'buong', 'ngac_nhien'), K(dangAo, 'cam', 'so')]);
        dung(N.HOI_VIEN, 1640, 1, t, [K(cau(17), 'buong', 'thuong'), K(tom + .4, 'cam', 'so'), K(dangAo + .5, 'chi_tay', 'ngac_nhien')]);
        bat(t, dangAo, 1140, 520, () => { the_trang(0, 0, 460, 400); scale(1.15); ao_cut(); });
      },
      chu(t) {
        chu('dân tình đồn…', 480, 190, 80, t, danTinh, G);
        chu('tóm 2 tay quá khích', 960, 90, 72, t, tom, G);
        chu('“đảng sơ mi cụt tay”', 1140, 250, 80, t, dangAo, G);
      } },
    // 18. Sáng thi đấu: hai quán quân vẫn nằm ở sở mật thám
    { tu: cau(18),
      ve(t) {
        R.so_mat_tham();
        ng(N.MAT_THAM, 960, 830, .85, t, [K(cau(18), 'buong', 'lo_mo'), K(giuAi - .4, 'cam', 'ngac_nhien')], { cam: () => { if (t > giuAi - .4) R.to_giay(0, -238, 120, 140, [], { a: .06 }); } });
        for (const [k, x, q] of [[N.HAI, 820, -1], [N.THU, 1100, 1]]) {
          push(); translate(x, 885); rotate(q * Math.PI / 2);
          ng(k, 0, 0, .8, t, [K(cau(18), 'buong', 'nham'), K(rep, 'giat_minh', 'so'), K(giuAi, 'buong', 'do_nguoi')]);
          pop();
        }
        if (t > rep) for (let i = 0; i < 14; i++) {
          const x = 330 + i * 92 + 18 * Math.sin(t * 3 + i * 2), y = 966 + (i % 3) * 18;
          for (const d of [-8, 0, 8]) stroke([[x + d, y - 13], [x - d, y + 13]], 2, { line: XAM });
          shape(ell(x, y, 12, 9), { fill: '#7A4A30', lw: 3 });
        }
      },
      chu(t) {
        chu('sáng thi đấu', 420, 180, 84, t, sang, G);
        chu('sở mật thám', 960, 120, 72, t, san - .9, G);
        chu('sàn gỗ đầy rệp', 420, 300, 72, t, rep, G);
        chu('“mấy người này là ai?”', 1440, 260, 68, t, giuAi, G);
      } },
    // 19. Sân còn mỗi mình Xuân
    { tu: cau(19),
      ve(t) {
        R.khan_dai(t); V.san_quan_vot();
        dung(N.XUAN_VOT, 960, 1.15, t, [K(cau(19), 'chong_nanh', 'lo_mo'), K(khoi, 'chong_nanh', 'dac_y'), K(moiMinh, 'gio_mot', 'me')], { cam: P => V.vot(P.tp[1][0], P.tp[1][1], .3) });
      },
      chu(t) {
        chu('sân còn 1 người', 440, 660, 80, t, moiMinh, G);
        chuDo('đối thủ: 0', 1490, 660, 108, t, moiMinh + .5, G);
      } },
  ];
}
