// Phần 7: lên hạng tài tử quần vợt. Hai ông vua và cuộn "bản đồ" vẽ nghiêm: không chữ đỏ, không tiếng vui, không vẽ lãnh thổ (R10.7).
// Chữ đỏ chỉ ở câu 2, 5, 19 (đùa thêm). Cảnh nào cũng có doc và o() cho bản TikTok "Phần 7/8".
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
  const khoi = luc(19, 'khỏi đánh'), moiMinh = luc(19, 'mỗi mình'), voDich = luc(19, 'vô địch');

  return [
    // 1. Văn Minh lo: em gái lấy thằng nhặt banh
    { tu: 0, doc: [960, 0.95],
      ve(t, o) {
        R.nha_cu_hong();
        dung(N.XUAN_VOT, o(430, 600), 1.08, t, [K(0, 'cam', 'thuong'), K(banh, 'cam', 'ngac_nhien')], { cam: () => { V.banh(-30, -270, 36); V.banh(34, -262, 32); } });
        dung(N.VAN_MINH, o(1050, 960), 1.02, t, [K(0, 'xiu', 'buon'), K(lo, 'buong', 'so'), K(banh - .3, 'chi_tay', 'so')]);
        dung(N.TUYET, o(1500, 1310), 1.02, t, [K(0, 'buong', 'buon'), K(banh, 'cam', 'ngac_nhien')]);
      },
      chu(t, o) {
        chu('đám tang xong', o(960, 540), o(100, 400), 76, t, damT + .2, G);
        chu('tiếng của em gái!', o(1500, 720), o(230, 500), 76, t, lo, G);
        if (t < banh) chu('Xuân Tóc Đỏ', o(430, 290), o(220, 640), 76, t, .2, G);
        chu('thằng nhặt banh', o(430, 310), o(220, 640), o(84, 72), t, banh, G);
      } },
    // 2. Không đổi chú rể, nâng cấp chú rể
    { tu: cau(2), doc: [960, 1],
      ve(t, o) {
        R.nha_cu_hong();
        const k = ss((t - nang) / .9);
        if (t > nang) { push(); translate(o(1360, 1350), 760 - 180 * k); shape([[-70, 100], [-70, -80], [-140, -80], [0, -250], [140, -80], [70, -80], [70, 100]], { fill: '#C9DCA8', lw: 8 }); pop(); }
        dung(N.VAN_MINH, o(560, 650), 1.05, t, [K(cau(2), 'chong_nanh', 'lo_mo'), K(nang, 'vay', 'dac_y')]);
        dung(N.XUAN_VOT, o(1040, 1030), 1.1 + .08 * k, t, [K(cau(2), 'buong', 'so'), K(nang, 'giat_minh', 'ngac_nhien'), K(nang + .9, 'chong_nanh', 'dac_y')]);
      },
      chu(t, o) {
        chu('đổi chú rể', o(500, 330), o(130, 430), 84, t, doiCR, G);
        if (t > nang - .15) net(o([[300, 135], [700, 115]], [[140, 435], [520, 415]]), 12, (t - nang + .15) / .3);
        chuDo('chú rể 2.0', o(1420, 720), o(210, 540), 108, t, nang + .2, G);
      } },
    // 3. Ghi tên ở Tổng cục thể thao
    { tu: cau(3), doc: [960, 0.9],
      ve(t, o) {
        R.tong_cuc();
        const x = troi(t, cau(3), 1.2, o(-120, 160), o(560, 640));
        dung(N.VAN_MINH, x + 300, 1, t, [K(cau(3), 'buong', 'thuong'), K(ghi, 'viet', 'dac_y')], { cam: () => { if (t > ghi) R.to_giay(0, -238, 130, 150, [], { a: .05 }); } });
        dung(N.XUAN_VOT, x, 1.05, t, [K(cau(3), 'buong', 'thuong'), K(tc, 'buong', 'ngac_nhien'), K(ghi + .5, 'gio_mot', 'dac_y')], { cam: P => { if (t > ghi + .5) V.vot(P.tp[1][0], P.tp[1][1], .25); } });
        bat(t, ghi, o(1520, 960), o(620, 60), () => R.to_giay(0, 0, 400, 240, ['TÀI TỬ', 'XUÂN'], { co: 76, a: .04 }));
      },
      chu(t, o) {
        chu('ghi tên!', o(1520, 540), o(420, 480), 80, t, ghi, G);
      } },
    // 4. Báo chí chụp ảnh
    { tu: cau(4), doc: [960, 0.9],
      ve(t, o) {
        R.tong_cuc();
        const loe = k => { const d = (t - baoChi - k) % 1.1; return d > 0 ? Math.max(0, 1 - d / .35) : 0; };
        dung(N.DAN, o(260, 520), .95, t, [K(cau(4), 'cam', 'thuong')], { quay: -1, cam: () => R.may_anh(0, -280, .95, loe(0)) });
        dung(N.XUAN_VOT, o(800, 830), 1.12, t, [K(cau(4), 'buong', 'ngac_nhien'), K(hyVong, 'chong_nanh', 'dac_y')]);
        dung(N.VAN_MINH, o(1180, 1150), .98, t, [K(cau(4), 'buong', 'thuong'), K(bau, 'vay', 'me')]);
        dung(N.DAN, o(1660, 1420), .95, t, [K(cau(4), 'cam', 'thuong')], { cam: () => R.may_anh(0, -280, .95, loe(.55)) });
        bat(t, hyVong, o(800, 830), o(108, 60), () => R.to_giay(0, 0, 560, 184, ['HY VỌNG', 'BẮC KỲ'], { co: 66, a: -.04 }));
      },
      chu(t, o) {
        chu('ông bầu', o(1330, 760), o(270, 480), 88, t, bau, G);
      } },
    // 5. Ông bầu trong mơ: ông chủ cũ
    { tu: cau(5), doc: [960, 1],
      ve(t, o) {
        R.tong_cuc();
        dung(N.XUAN_VOT, o(620, 700), 1.15, t, [K(cau(5), 'chong_nanh', 'dac_y'), K(chuCu, 'chong_nanh', 'lo_mo')]);
        dung(N.VAN_MINH, o(1100, 1180), 1.05, t, [K(cau(5), 'buong', 'me'), K(chuCu, 'xiu', 'do_nguoi')]);
        bat(t, chuCu, o(1550, 960), o(320, 60), () => { the_trang(0, 0, 560, 230); R.bien_au_hoa(0, 0, .85); });
      },
      chu(t, o) {
        chu('ông bầu trong mơ', o(560, 540), o(200, 440), 80, t, trongMo, G);
        chuDo('sếp cũ, vai mới', o(960, 540), o(90, 350), 92, t, chuCu + .15, G);
      } },
    // 6. Xuân vỗ vai, hứa cất nhắc
    { tu: cau(6), doc: [960, 1.1],
      ve(t, o) {
        R.tong_cuc();
        const v = t > vo && t < vo + 1.3 ? 14 * Math.abs(Math.sin((t - vo) * 7)) : 0;
        dung(N.VAN_MINH, o(1010, 1060), 1.02, t, [K(cau(6), 'buong', 'thuong'), K(vo, 'xiu', 'do_nguoi'), K(catNhac, 'cam', 'lo_mo')]);
        bong(o(760, 810), 946, 230);
        ng(N.XUAN_VOT, o(760, 810), 944 - v, 1.15, t, [K(cau(6), 'buong', 'thuong'), K(vo, 'dua_ra', 'dac_y'), K(hua, 'dua_ra', 'me')]);
      },
      chu(t, o) {
        chu('vỗ vai', o(1380, 870), o(420, 690), 80, t, vo + .2, G);
        chu('“sẽ cất nhắc anh”', o(600, 540), o(190, 420), o(92, 88), t, catNhac, G);
        chu('đường công danh ↑', o(1500, 540), o(260, 540), 72, t, catNhac + .8, G);
      } },
    // 7. Mời ông thầy số đi ăn
    { tu: cau(7), doc: [960, 1],
      ve(t, o) {
        R.cao_lau();
        ng(N.THAY_SO, o(660, 720), 944, 1.05, t, [K(cau(7), 'buong', 'thuong'), K(moi, 'buong', 'ngac_nhien'), K(caoLau, 'gio_hai_tay', 'me')]);
        ng(N.XUAN_VOT, o(1260, 1200), 944, 1.05, t, [K(cau(7), 'buong', 'thuong'), K(quen, 'vay', 'me'), K(moi, 'chi_tay', 'dac_y'), K(caoLau, 'chong_nanh', 'dac_y')]);
        R.ban_an(960, 760);
      },
      chu(t, o) {
        chu('nhớ ơn thầy', o(500, 320), o(200, 520), 80, t, quen, G);
        chu('hiệu cao lâu', o(1420, 750), o(200, 640), 80, t, caoLau, G);
      } },
    // 8. Hà Nội sắp đón hai vua (vẽ nghiêm)
    { tu: cau(8), doc: [960, 1],
      ve(t, o) {
        R.duong_pho(t); R.co_day(t, o(160, -50));
        if (t > vuaTa - .2) dung(N.VUA_TA, o(560, 640), 1.02, t, [K(cau(8), 'buong', 'thuong')]);
        if (t > vuaXiem - .2) dung(N.VUA_XIEM, o(1100, 1280), 1.02, t, [K(cau(8), 'buong', 'thuong')]);
        bat(t, giai, o(1600, 960), 700, () => { V.vot(-20, 60, -.35); V.banh(80, 20, 42); });
      },
      chu(t, o) {
        chu('trong truyện', o(320, 540), o(90, 350), 72, t, cau(8) + .2, G);
        chu('đón hai vị vua', o(960, 540), o(90, 440), 80, t, haiVua, G);
        chu('vua nước nhà', o(560, 230), o(1010, 700), 64, t, vuaTa, G);
        chu('vua Xiêm', o(1100, 860), o(1010, 630), 64, t, vuaXiem, G);
        chu('giải quần vợt', o(1590, 540), o(480, 1120), 72, t, giai, G);
      } },
    // 9. Cuộn "bản đồ" đòi đất
    { tu: cau(9), doc: [960, 0.9],
      ve(t, o) {
        R.duong_pho(t);
        push(); translate(o(1120, 1170), 580); scale(o(2, 1.7)); R.cuon_giay(0, 0, ss((t - cau(9)) / Math.max(.6, banDo - cau(9) + .4))); pop();
        dung(N.DAN, o(440, 560), 1.05, t, [K(cau(9), 'buong', 'thuong'), K(banDo, 'buong', 'so'), K(hoanh, 'giat_minh', 'ngac_nhien')]);
      },
      chu(t, o) {
        chu('“bản đồ” của Xiêm', o(1120, 540), o(250, 500), 80, t, banDo, G);
        chu('đòi tới dãy Hoành Sơn', o(1120, 540), o(870, 640), 76, t, hoanh, G);
      } },
    // 10. Bên kia vách: người chồng hụt bàn gài truyền đơn
    { tu: cau(10), doc: [960, 0.95],
      ve(t, o) {
        R.cao_lau();
        ng(N.XUAN_VOT, o(620, 650), 944, 1.05, t, [K(cau(10), 'buong', 'thuong'), K(benKia, 'buong', 'lo_mo'), K(truyen, 'buong', 'ngac_nhien'), K(vaoTu, 'giat_minh', 'so')]);
        ng(N.CHONG_HUT, o(1260, 1140), 944, 1, t, [K(cau(10), 'buong', 'thuong'), K(hut, 'buong', 'gian'), K(truyen, 'dua_ra', 'lo_mo'), K(loGiai, 'chong_nanh', 'dac_y')]);
        ng(N.DAN, o(1680, 1370), 944, .95, t, [K(cau(10), 'buong', 'thuong'), K(truyen + .4, 'buong', 'lo_mo'), K(loGiai, 'vay', 'me')]);
        R.ban_an(o(1480, 1270), 760); R.ban_an(o(390, 440), 760); R.vach(o(930, 900));
        bat(t, truyen, o(1480, 1270), o(600, 725), () => R.to_giay(0, 0, 200, 140, ['TRUYỀN', 'ĐƠN'], { co: 46, a: -.08 }));
      },
      chu(t, o) {
        chu('chồng hụt của Tuyết', o(1270, 660), o(160, 420), 72, t, hut, G);
        chu('nhét vào túi nó', o(1270, 660), o(260, 520), 72, t, truyen + .4, G);
        chu('vào tù → lỡ giải', o(650, 420), o(180, 650), 80, t, vaoTu, G);
      } },
    // 11. Mật thám: ai hô cũng bắt
    { tu: cau(11), doc: [960, 0.95],
      ve(t, o) {
        R.cao_lau();
        ng(N.XUAN_VOT, o(540, 620), 944, 1.05, t, [K(cau(11), 'buong', 'so'), K(vanTue, 'buong', 'lo_mo'), K(cuBat, 'buong', 'ngac_nhien')]);
        ng(N.MAT_THAM, o(1250, 1140), 944, 1, t, [K(cau(11), 'buong', 'lo_mo'), K(vanTue, 'dua_ra', 'thuong'), K(cuBat, 'chong_nanh', 'dac_y')]);
        ng(N.MAT_THAM, o(1630, 1390), 944, 1, t, [K(cau(11), 'buong', 'thuong'), K(cuBat, 'chi_tay', 'gian')]);
        R.ban_an(o(1440, 1265), 760); R.vach(o(900, 880));
      },
      chu(t, o) {
        chu('mật thám', o(1270, 700), o(160, 420), 84, t, matTham, G);
        chu('“vạn tuế” kiểu gì?', o(1270, 700), o(260, 520), 72, t, vanTue, G);
        chu('cứ bắt!', o(540, 260), o(220, 670), 100, t, cuBat, G);
      } },
    // 12. Xuân kém xa hai nhà vô địch
    { tu: cau(12), doc: [960, 0.95],
      ve(t, o) {
        V.san_quan_vot();
        dung(N.XUAN_VOT, o(420, 540), .9, t, [K(cau(12), 'buong', 'thuong'), K(kem, 'xiu', 'buon'), K(thu + .5, 'xiu', 'lo_mo')]);
        for (const [k, x, t0] of [[N.HAI, o(1100, 960), hai], [N.THU, o(1520, 1280), thu]]) if (t > t0 - .2) dung(k, x, 1.15, t, [K(cau(12), 'buong', 'thuong'), K(t0, 'gio_mot', 'dac_y')], { cam: P => V.vot(P.tp[1][0], P.tp[1][1], .25) });
      },
      chu(t, o) {
        chu('kém xa', o(420, 190), o(260, 780), 96, t, kem, G);
        chu('anh Hải', o(1040, 540), o(140, 600), 80, t, hai, G);
        chu('anh Thụ', o(1500, 840), o(140, 600), 80, t, thu, G);
      } },
    // 13. Mặc giống hệt nhau
    { tu: cau(13), doc: [960, 0.95],
      ve(t, o) {
        R.duong_pho(t); R.co_day(t, o(190, 40));
        dung(N.XUAN_DON_VUA, 960, 1.08, t, [K(cau(13), 'buong', 'thuong'), K(ru, 'vay', 'me'), K(dang, 'chong_nanh', 'dac_y')]);
        for (const [k, x, d] of [[N.HAI, o(520, 640), 0], [N.THU, o(1400, 1280), .15]]) if (t > giong + d) dung(k, x, 1.08, t, [K(cau(13), 'buong', 'thuong'), K(giong + d + .1, 'buong', 'ngac_nhien'), K(dang + d, 'chong_nanh', 'dac_y')]);
      },
      chu(t, o) {
        chu('quần trắng', o(470, 540), o(140, 360), 80, t, quan, G);
        chu('sơ mi cộc tay', o(960, 540), o(140, 450), 80, t, soMi, G);
        chu('mũ trắng', o(1450, 540), o(140, 540), 80, t, mu, G);
      } },
    // 14. Mượn khăn tay
    { tu: cau(14), doc: [960, 0.95],
      ve(t, o) {
        R.duong_pho(t);
        dung(N.HAI, o(520, 640), 1.1, t, [K(cau(14), 'buong', 'thuong'), K(than, 'buong', 'me')]);
        dung(N.THU, o(1400, 1280), 1.1, t, [K(cau(14), 'buong', 'thuong'), K(than, 'buong', 'me')]);
        dung(N.XUAN_DON_VUA, 960, 1.1, t, [K(cau(14), 'buong', 'thuong'), K(muon, 'gio_hai_tay', 'me'), K(than, 'cam', 'dac_y')]);
        const k = ss((t - muon - .1) / .8), y = lerp(590, 650, k) - 150 * Math.sin(k * Math.PI);
        R.khan_tay(lerp(o(540, 660), 915, k), y, -.2);
        R.khan_tay(lerp(o(1380, 1260), 1005, k), y, .2);
      },
      chu(t, o) {
        chu('mượn khăn tay', o(960, 540), o(90, 480), 84, t, muon, G);
        chu('cho thân mật', o(960, 540), o(180, 580), 72, t, than, G);
      } },
    // 15. Bị gài, chia đôi, nhét sang túi hai anh
    { tu: cau(15), doc: [960, 0.95],
      ve(t, o) {
        R.duong_pho(t);
        dung(N.HAI, o(500, 640), 1.1, t, [K(cau(15), 'buong', 'thuong'), K(traLai, 'buong', 'me')]);
        dung(N.THU, o(1420, 1280), 1.1, t, [K(cau(15), 'buong', 'thuong'), K(traLai, 'buong', 'me')]);
        dung(N.XUAN_DON_VUA, 960, 1.1, t, [K(cau(15), 'buong', 'thuong'), K(boVao + .5, 'buong', 'so'), K(chia, 'cam', 'lo_mo'), K(nhet, 'gio_hai_tay', 'lo_mo'), K(traLai, 'chong_nanh', 'dac_y')]);
        if (t < chia) { if (t > boVao) don(troi(t, boVao, .6, o(1900, 1600), 1010), 660, .15); }
        else {
          const k = ss((t - nhet) / .7), y = lerp(640, 670, k) - 150 * Math.sin(k * Math.PI);
          don(lerp(905, o(525, 645), k), y, -.15); don(lerp(1015, o(1395, 1275), k), y, .15);
        }
      },
      chu(t, o) {
        if (t < chia) chu('bị gài truyền đơn', o(960, 540), o(90, 480), 80, t, boVao, G);
        else chu('chia làm hai', o(960, 540), o(90, 480), 92, t, chia, G);
        chu('như trả lại mùi soa', o(960, 540), o(185, 580), 76, t, traLai, G);
      } },
    // 16. Hô vạn tuế, cảnh binh ập tới
    { tu: cau(16), doc: [1080, 0.85],
      ve(t, o) {
        R.duong_pho(t);
        const di = ss((t - linh) / 1);
        if (di < 1) dung(N.XUAN_DON_VUA, lerp(o(440, 600), o(-220, 100), di), 1.02, t, [K(cau(16), 'buong', 'lo_mo'), K(linh, 'buong', 'dac_y')], { quay: -1 });
        dung(N.HAI, o(780, 800), 1.05, t, [K(cau(16), 'buong', 'thuong'), K(ho, 'gio_hai_tay', 'me'), K(ap + .3, 'giat_minh', 'ngac_nhien'), K(batGiu, 'xiu', 'so')]);
        dung(N.THU, o(1100, 1060), 1.05, t, [K(cau(16), 'buong', 'thuong'), K(ap + .3, 'giat_minh', 'ngac_nhien'), K(batGiu, 'xiu', 'so')]);
        if (t > ap - .2) {
          dung(N.MIN_DO, troi(t, ap - .2, .5, 2100, o(1440, 1340)), 1.05, t, [K(cau(16), 'chi_tay', 'gian'), K(chong, 'gio_mot', 'gian')], { cam: P => { if (t > chong) don(P.tp[1][0], P.tp[1][1] - 20, .1); } });
          dung(N.MIN_TOA, troi(t, ap, .5, 2250, o(1740, 1560)), 1.02, t, [K(cau(16), 'buong', 'gian')]);
        }
      },
      chu(t, o) {
        chu('“vạn tuế!”', o(780, 300), o(170, 580), 96, t, ho, G);
        chu('khám túi!', o(1590, 800), o(230, 580), 80, t, ap + .3, G);
        chu('truyền đơn chống Xiêm', o(1100, 540), o(75, 440), 76, t, chong, G);
      } },
    // 17. Lời đồn: đảng sơ mi trắng cụt tay
    { tu: cau(17), doc: [960, 0.9],
      ve(t, o) {
        R.duong_pho(t);
        dung(N.DAN, o(340, 560), 1.05, t, [K(cau(17), 'dua_ra', 'lo_mo'), K(tom, 'vay', 'so'), K(dangAo, 'giat_minh', 'ngac_nhien')]);
        dung(N.BA_TYPN, o(640, 820), 1, t, [K(cau(17), 'buong', 'thuong'), K(tom, 'buong', 'ngac_nhien'), K(dangAo, 'cam', 'so')]);
        dung(N.HOI_VIEN, o(1640, 1360), 1, t, [K(cau(17), 'buong', 'thuong'), K(tom + .4, 'cam', 'so'), K(dangAo + .5, 'chi_tay', 'ngac_nhien')]);
        bat(t, dangAo, o(1140, 960), o(520, 90), () => { scale(o(1, .75)); the_trang(0, 0, 460, 400); scale(1.15); ao_cut(); });
      },
      chu(t, o) {
        chu('dân tình đồn…', o(480, 320), o(190, 360), 80, t, danTinh, G);
        chu('tóm 2 tay quá khích', o(960, 540), o(90, 450), 72, t, tom, G);
        chu('“đảng sơ mi cụt tay”', o(1140, 540), o(250, 540), 80, t, dangAo, G);
      } },
    // 18. Sáng thi đấu: hai quán quân vẫn nằm ở sở mật thám
    { tu: cau(18), doc: [960, 0.75],
      ve(t, o) {
        R.so_mat_tham();
        ng(N.MAT_THAM, 960, 830, .85, t, [K(cau(18), 'buong', 'lo_mo'), K(giuAi - .4, 'cam', 'ngac_nhien')], { cam: () => { if (t > giuAi - .4) R.to_giay(0, -238, 120, 140, [], { a: .06 }); } });
        for (const [k, x, q] of [[N.HAI, o(820, 870), -1], [N.THU, o(1100, 1050), 1]]) {
          push(); translate(x, 885); rotate(q * Math.PI / 2);
          ng(k, 0, 0, o(.8, .7), t, [K(cau(18), 'buong', 'nham'), K(rep, 'giat_minh', 'so'), K(giuAi, 'buong', 'do_nguoi')]);
          pop();
        }
        if (t > rep) for (let i = 0; i < 14; i++) {
          const x = o(330 + i * 92, 420 + i * 80) + 18 * Math.sin(t * 3 + i * 2), y = o(966, 950) + (i % 3) * o(18, 12);
          for (const d of [-8, 0, 8]) stroke([[x + d, y - 13], [x - d, y + 13]], 2, { line: XAM });
          shape(ell(x, y, 12, 9), { fill: '#7A4A30', lw: 3 });
        }
      },
      chu(t, o) {
        chu('sáng thi đấu', o(420, 540), o(180, 360), 84, t, sang, G);
        chu('sở mật thám', o(960, 540), o(120, 460), 72, t, san - .9, G);
        chu('sàn gỗ đầy rệp', o(420, 540), o(300, 560), 72, t, rep, G);
        chu('“mấy người này là ai?”', o(1440, 540), o(260, 670), 68, t, giuAi, G);
      } },
    // 19. Né được hai anh, còn nhà vô địch Xiêm bên kia lưới
    { tu: cau(19), doc: [960, .95],
      ve(t, o) {
        R.khan_dai(t); V.san_quan_vot();
        dung(N.XUAN_VOT, o(620, 740), 1.15, t, [K(cau(19), 'chong_nanh', 'lo_mo'), K(khoi, 'chong_nanh', 'dac_y'), K(moiMinh, 'gio_mot', 'me'), K(voDich + .2, 'giat_minh', 'so')], { cam: P => { if (t < voDich + .2) V.vot(P.tp[1][0], P.tp[1][1], .3); } });
        if (t > voDich - .2) dung(N.QUAN_QUAN_XIEM, o(1300, 1190), 1.1, t, [K(cau(19), 'gio_mot', 'dac_y')], { quay: -1, cam: P => V.vot(P.tp[1][0], P.tp[1][1], .25) });
      },
      chu(t, o) {
        chu('sân còn 1 mình', o(620, 540), o(100, 420), 80, t, moiMinh, G);
        chu('vô địch Xiêm', o(1300, 540), o(100, 520), 80, t, voDich, G);
        chuDo('né được 2 kèo', o(960, 540), o(705, 640), o(76, 96), t, voDich + .5, G);
      } },
  ];
}
