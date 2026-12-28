// Phần 1: hạng nhặt banh. Mở bằng trận thua, đặt câu hỏi lớn, tuổi thơ (không đùa), thầy số, mất việc.
import { back, clamp, ss, eo } from '/core/lib.js';
import { push, pop, translate, rotate, scale, shape, fillOnly, stroke, ell, spline, rect, rr, dot } from '/styles/scifi-toon/demo/toon.js';
import { chu, chuDo, net, bong, MUC, DO, NHAT, XAM } from './giay.js';
import * as V from './do_vat.js';
import * as N from './nhan_vat.js';
import * as R from './vat_rieng.js';

const nay = (t, t0, d = .3) => t < t0 ? 0 : back((t - t0) / d, 2);
const ng = (kieu, x, y, s, t, khoa, o = {}) => N.dien({ kieu, x, y, s, t, khoa, ...o });
const K = (t, the, mat) => ({ t, the, mat });
// vật bật lên tại chỗ
const bat = (t, t0, x, y, ve) => { if (t < t0) return; push(); translate(x, y); scale(nay(t, t0)); ve(); pop(); };
const the_chu = (t, t0, s, x, y, w, co = 64, a = -.04) => bat(t, t0, x, y, () => { rotate(a); shape(rr(-w / 2, -co * .9, w, co * 1.8, 10), { fill: '#FBF7EA', lw: 6 }); chu(s, 0, 0 + co * .08, co, t, t0, { giua: true }); });
// hai danh thủ trong mơ: đồ quần vợt, tóc đen
const CHIM = { ...N.XUAN_VOT, toc: 'muot', mau_toc: '#33302F', mau_tocd: '#1F1D1D' };
const GIAO = { ...CHIM, da: '#E3B88F', dad: '#C9986E', toc: 'moi' };

export function CANH({ luc, cau }) {
  const thua = luc(1, 'thua'), lao = luc(2, 'la ó'), duoi = luc(2, 'đuổi');
  const ho = luc(3, 'sự đại bại'), vn = luc(4, 'vĩ nhân');
  const viSao = luc(5, 'vì sao'), thua2 = luc(5, 'thua một trận'), vn2 = luc(5, 'vĩ nhân');
  const ten = luc(6, 'Xuân Tóc Đỏ'), sd = luc(6, 'Số Đỏ'), leo = luc(7, 'leo rank');
  const moCoi = luc(9, 'mồ côi'), chin = luc(9, 'chín tuổi'), day = luc(9, 'bị nuôi'), khen = luc(9, 'mà cả họ'), khen2 = luc(9, 'khen');
  const duoiDi = luc(10, 'bị đuổi'), sau = luc(11, 'quả sấu'), ca = luc(11, 'con cá');
  const lac = luc(12, 'lạc rang'), bao = luc(12, 'bán báo'), rap = luc(12, 'chạy hiệu'), tau = luc(12, 'bán thuốc'), loaT = luc(12, 'thổi loa');
  const nho1 = luc(13, 'cái loa'), nho2 = luc(13, 'cái rạp');
  const bac = luc(14, 'một bậc'), banh = luc(14, 'nhặt banh'), nam = luc(14, 'một năm');
  const thay = luc(15, 'ông thầy'), chieuT = luc(15, 'mang chiếu'), oT = luc(15, 'mang ô'), gia = luc(15, 'hai hào'), mot = luc(15, 'còn một');
  const tran = luc(16, 'cái trán'), ham = luc(16, 'quai hàm'), kha = luc(16, 'hậu vận'), toc = luc(16, 'tóc');
  const goi = luc(17, 'trọn gói');
  const tieng = luc(18, 'tiếng tăm'), giang = luc(18, 'giang sơn');
  const nghe = luc(19, 'nhặt banh');
  const mo = luc(20, 'giá mà'), bau = luc(20, 'ông bầu'), chim = luc(20, 'Chim'), giao = luc(20, 'Giao');
  const bat_ = luc(21, 'bắt quả tang'), tat = luc(22, 'Ăn tát'), mv = luc(22, 'mất việc'), ml = luc(22, 'mất luôn');
  const dep = luc(23, 'số đẹp'), truoc = luc(23, 'cái đến trước'), tn = luc(23, 'thất nghiệp'), hao = luc(23, 'tiền bói'), nam2 = luc(23, 'đã nằm');

  // bậc thang của khung leo hạng (khung dọc: bậc hẹp hơn)
  const thang = (t, x0, w) => {
    for (let i = 0; i < 5; i++) { const x = x0 + i * w, h = 90 + i * 130; if (t > cau(7) + i * .12) shape(rect(x, 944 - h, w, h), { fill: i === 4 ? '#E9D08A' : '#EAE2CC', lw: 7 }); }
  };

  // gian nhà bác họ: vách, cửa sổ chấn song, chõng
  const nha_bac = () => {
    const L = { line: NHAT };
    fillOnly([[60, 1000], [1860, 1000], [1780, 880], [140, 880]], '#E2DAC6', { boil: .5 }); stroke([[140, 880], [1780, 880]], 4, L);
    shape(rect(1240, 380, 260, 210), { fill: '#CBD8DA', line: NHAT, lw: 6 }); for (const x of [1305, 1370, 1435]) stroke([[x, 380], [x, 590]], 5, L);
    shape(rect(330, 760, 420, 40), { fill: '#D9C3A4', line: NHAT, lw: 6 }); for (const x of [360, 700]) shape(rect(x, 800, 22, 80), { fill: '#CDB491', line: NHAT, lw: 4 });
  };

  return [
    // 1. Trận thua
    { doc: [990, 1], tu: 0,
      ve(t, o) {
        R.khan_dai(t, 0); V.san_quan_vot(); V.bang_ty_so(o(330, 990), 470, '7', t < thua ? '8' : '9');
        if (t < thua) V.banh(1300 - 420 * t, 900 - 260 * Math.abs(Math.cos(t * 4.2)), 24); else V.banh(o(760, 660), 920, 24);
        bong(o(900, 700), 944, 240); bong(o(1500, 1280), 944, 220);
        ng(N.QUAN_QUAN_XIEM, o(1500, 1280), 944, .92, t, [K(0, 'buong', 'thuong'), K(thua, 'gio_hai_tay', 'me')]);
        ng(N.XUAN_DON_VUA, o(900, 700), 944, 1.05, t, [K(-1, 'giat_minh', 'so'), K(thua, 'xiu', 'buon')], { cam_sau: P => V.vot(P.tp[1][0], P.tp[1][1], 2.6) });
      },
      chu(t, o) { chu('hơn 3.000 người xem', o(960, 540), o(76, 450), 76, t, .5, { giua: true }); } },
    // 2. Bị la ó
    { doc: [960, 1.25], tu: cau(2),
      ve(t, o) {
        R.khan_dai(t, t > lao ? 1 : 0); V.be(960, 800, 260, 144);
        ng(N.XUAN_DON_VUA, 960, 800, .86, t, [K(cau(2), 'xiu', 'buon'), K(lao + .2, 'giat_minh', 'so'), K(duoi, 'xiu', 'buon')]);
        V.dam_dong(t, t > lao ? 1 : 0);
      },
      chu(t, o) { chu('“Về nhà bò!”', o(340, 540), o(82, 450), 92, t, duoi, { giua: true, nghieng: -.05 }); } },
    // 3. Cũng đám đông đó hô vạn tuế
    { doc: [960, 1.2], tu: cau(3), cat: 1,
      ve(t, o) {
        R.khan_dai(t, t > ho ? 1 : 0); V.be(960, 800, 260, 144);
        ng(N.XUAN_DON_VUA, 960, 800, .86, t, [K(cau(3), 'xiu', 'buon'), K(luc(3, 'đám đông'), 'buong', 'lo_mo'), K(ho, 'giat_minh', 'ngac_nhien')]);
        V.dam_dong(t, ss((t - ho + .1) / .3));
      },
      chu(t, o) { chu('“Sự đại bại vạn tuế!”', o(960, 540), o(74, 450), 92, t, ho, { giua: true, nhanh: .05 }); } },
    // 4. Vĩ nhân
    { doc: [960, 1.1], tu: cau(4),
      ve(t, o) {
        bong(960, 944, 340); V.be(960, 800, 280, 144);
        ng(N.XUAN_DON_VUA, 960, 800, 1, t, [K(cau(4), 'buong', 'do_nguoi'), K(vn, 'chong_nanh', 'dac_y')],
          { cam: () => { if (t > vn) { push(); translate(4, -500); scale(nay(t, vn, .35)); V.vong_nguyet_que(t); pop(); } } });
        V.dam_dong(t, 1);
      },
      chu(t, o) { chu('vĩ nhân', o(420, 540), o(280, 420), 140, t, vn, { giua: true }); chu('(vừa thua xong)', o(1500, 540), o(300, 540), 72, t, vn + .7, { giua: true }); } },
    // 5. Câu hỏi lớn: cái cân lệch ngược
    { doc: [960, .86], tu: cau(5),
      ve(t, o) {
        const a = .18 * nay(t, vn2, .5), cx = 960, cy = 430, W = 420;
        bong(960, 944, 320); shape(rect(cx - 12, cy, 24, 500), { fill: '#A9713F', lw: 7 }); shape(rr(cx - 150, 912, 300, 32, 8), { fill: '#A9713F', lw: 7 });
        push(); translate(cx, cy); rotate(a); shape(rr(-W - 10, -11, 2 * W + 20, 22, 10), { fill: '#C9A06C', lw: 7 }); pop();
        for (const q of [-1, 1]) {
          const x = cx + q * W * Math.cos(a), y = cy + q * W * Math.sin(a);
          stroke([[x, y], [x - 120, y + 200]], 4); stroke([[x, y], [x + 120, y + 200]], 4);
          if (q < 0 && t > thua2) { V.vot(x + 30, y + 168, 1.2); V.banh(x - 60, y + 172, 26); }
          if (q > 0 && t > vn2) { push(); translate(x, y + 172); scale(nay(t, vn2)); V.vong_nguyet_que(t); V.huy_chuong(0, -30, 1); pop(); }
          shape(spline([[x - 150, y + 200], [x + 150, y + 200], [x + 84, y + 250], [x - 84, y + 250]]), { fill: '#D8CFB8', lw: 7 });
          if (q < 0) chu('thua', x, y + 325, 80, t, thua2, { giua: true }); else chu('vĩ nhân', x, y + 325, 80, t, vn2, { giua: true });
        }
      },
      chu(t, o) { chu('Vì sao?', o(960, 540), o(220, 560), 150, t, viSao, { giua: true }); } },
    // 6. Tên và truyện
    { doc: [970, 1], tu: cau(6),
      ve(t, o) {
        bong(o(620, 720), 944, 260);
        ng(N.XUAN, o(620, 720), 944, 1.1, t, [K(cau(6), 'chong_nanh', 'thuong'), K(ten, 'vay', 'dac_y'), K(sd, 'chong_nanh', 'lo_mo')]);
        const k = nay(t, sd - .1, .35); if (k > 0) V.sach_bia(o(1360, 1180), 610 + 700 * (1 - k), o(1.3, 1.1), .06);
      },
      chu(t, o) { chu('Xuân Tóc Đỏ', o(620, 540), o(150, 450), 130, t, ten, { giua: true }); } },
    // 7. Đường leo rank
    { doc: [990, 1.05], tu: cau(7),
      ve(t, o) {
        thang(t, o(660, 700), o(210, 140));
        ng(N.XUAN, o(440, 580), 944, .8, t, [K(cau(7), 'buong', 'thuong'), K(leo, 'vay', 'dac_y')]);
        if (t > leo) { push(); translate(o(1600, 1330), o(280, 210)); scale(nay(t, leo)); V.vong_nguyet_que(t); V.huy_chuong(0, -20, 1.2); pop(); }
      },
      chu(t, o) { chu('nhặt banh', o(765, 324), o(905, 1350), o(52, 48), t, cau(7) + .4, { giua: true }); chu('vĩ nhân', o(1605, 897), o(440, 933), o(70, 52), t, leo, { giua: true }); chuDo('leo rank', o(640, 540), o(230, 500), 150, t, leo + .1, { giua: o(false, true) }); } },
    // 8. Tuổi thơ: không đùa, không chữ đỏ
    { doc: [960, 1.45], tu: cau(8),
      ve(t, o) {
        nha_bac(); bong(960, 944, 190);
        ng(N.XUAN_NHO, 960, 944, .72, t, [K(cau(8), 'buong', 'thuong'), K(moCoi, 'xiu', 'buon'), K(day, 'cam', 'buon')],
          { cam: P => { if (t > day) V.chong_giay(0, -250, 5); } });
      },
      chu(t, o) { chu('mồ côi', o(520, 290), o(360, 660), 90, t, moCoi, { giua: true }); chu('9 tuổi', o(1400, 790), o(360, 660), 90, t, chin, { giua: true }); chu('ở như đầy tớ', o(960, 540), o(140, 480), 80, t, day, { giua: true }); } },
    { doc: [930, 1.25], tu: khen,
      ve(t, o) {
        nha_bac(); bong(o(960, 940), 944, 160);
        ng(N.DAN, o(440, 650), 944, .98, t, [K(khen, 'buong', 'thuong'), K(khen2, 'chong_nanh', 'dac_y')], { quay: -1 });
        ng(N.BA_VU, o(680, 820), 944, .92, t, [K(khen, 'buong', 'thuong'), K(khen2 + .3, 'cam', 'me')]);
        ng(N.DAN, o(1470, 1210), 944, .98, t, [K(khen, 'buong', 'thuong'), K(khen2 + .5, 'dua_ra', 'dac_y')], { quay: -1 });
        ng(N.XUAN_NHO, o(1030, 1010), 944, .66, t, [K(khen, 'xiu', 'buon')]);
      },
      chu(t, o) { chu('họ hàng khen nhà bác', o(960, 540), o(150, 500), 80, t, khen2, { giua: true }); } },
    // 9. Bị đuổi: chỉ thấy đứa trẻ đi khỏi cửa
    { doc: [900, 1.15], tu: cau(10),
      ve(t, o) {
        R.duong_pho(t);
        shape(rect(160, 360, 640, 585), { fill: '#E4D9C4', lw: 7 }); shape([[120, 360], [480, 230], [840, 360]], { fill: '#C9A98A', lw: 7 });
        shape(rect(330, 440, 300, 505), { fill: '#D9C7AC', lw: 7 }); shape(rect(370, 480, 220, 465), { fill: t > duoiDi ? '#B58B58' : '#6E675A', lw: 7 });
        const k = ss((t - duoiDi) / 2), x = 860 + o(420, 300) * k;
        bong(x, 944, 150);
        ng(N.XUAN_NHO, x, 944, .72, t, [K(cau(10), 'xiu', 'so'), K(duoiDi, 'xiu', 'buon')]);
      },
      chu(t, o) { chu('bị đuổi', o(1360, 540), o(250, 500), 100, t, duoiDi, { giua: true }); } },
    // 10. Ngủ đầu hè
    { doc: [1060, 1.25], tu: cau(11),
      ve(t, o) {
        R.via_he(t); bong(820, 950, 240);
        ng(N.XUAN_NHO, 820, 950, .8, t, [K(cau(11), 'ngoi_bet', 'buon'), K(sau, 'ngoi_bet', 'lo_mo'), K(ca + .5, 'ngoi_bet', 'nham')]);
        bat(t, sau, 1100, 915, () => R.qua_sau(0, 0, 1.3));
        bat(t, ca, o(1320, 1290), 915, () => R.con_ca(0, 0, 1.3));
      },
      chu(t, o) { chu('ngủ đầu hè', o(820, 540), o(260, 500), 90, t, luc(11, 'ngủ'), { giua: true }); chu('cá Hồ Gươm', o(1320, 828), o(780, 1300), 60, t, ca, { giua: true }); } },
    // 11. Đủ nghề
    { doc: [960, 1.2], tu: cau(12),
      ve(t, o) {
        R.via_he(t); bong(960, 944, 220);
        ng(N.XUAN, 960, 944, 1.05, t, [K(cau(12), 'cam', 'thuong'), K(bao, 'gio_mot', 'me'), K(rap, 'vay', 'dac_y')],
          { cam: P => { if (t < bao) { shape(spline([[-80, -290], [80, -290], [52, -214], [-52, -214]]), { fill: '#C9A06C', lw: 6 }); for (let i = 0; i < 9; i++) shape(ell(-56 + i * 14, -298 - (i % 2) * 12, 13, 10), { fill: '#D9B64A', lw: 3 }); } else if (t < rap) R.to_giay(P.tp[1][0], P.tp[1][1] - 50, 150, 110, ['BÁO'], { a: .12, co: 52 }); } });
      },
      chu(t, o) { chu('lạc rang', o(460, 300), o(330, 610), 80, t, lac, { giua: true }); chu('bán báo', o(1460, 780), o(330, 610), 80, t, bao, { giua: true }); chu('chạy hiệu rạp hát', o(960, 540), o(140, 470), 80, t, rap, { giua: true }); } },
    { doc: [960, 1.2], tu: tau,
      ve(t, o) {
        R.toa_tau(t); bong(960, 944, 220);
        ng(N.XUAN, 960, 944, 1.05, t, [K(tau, 'gio_mot', 'dac_y')], { cam: P => R.chai_nuoc(P.tp[1][0], P.tp[1][1] + 40) });
      },
      chu(t, o) { chu('bán thuốc trên tàu', o(960, 540), o(160, 480), 84, t, tau + .2, { giua: true }); } },
    // 12. Thổi loa, và hai thứ cần nhớ
    { doc: [930, 1.05], tu: loaT,
      ve(t, o) {
        R.rap_hat(); bong(o(420, 720), 944, 230);
        ng(N.XUAN_HE, o(420, 720), 944, 1, t, [K(loaT, 'cam_loa', 'me'), K(nho1, 'cam_loa', 'dac_y')], { cam: () => R.loa(-40, -410, 1, .12) });
      },
      chu(t, o) {
        const vong = (x, y, rx, ry, t0) => net(Array.from({ length: 33 }, (_, i) => [x + rx * Math.cos(i / 32 * 6.5 - 2), y + ry * Math.sin(i / 32 * 6.5 - 2)]), 9, clamp((t - t0) / .4));
        vong(o(262, 154), o(535, 1075), 92, 100, nho1); vong(o(960, 571), o(330, 859), o(250, 210), 90, nho2);
        chu('cái loa', o(180, 220), o(240, 640), 80, t, nho1, { giua: true }); chu('nhớ hai thứ này', o(1570, 540), o(180, 460), 70, t, nho2 + .2, { giua: true });
      } },
    // 13. Lên bậc: nhặt banh
    { doc: [900, 1.2], tu: cau(14),
      ve(t, o) {
        V.san_quan_vot();
        for (let i = 0; i < 6; i++) if (!(i < 2 && t > nam)) V.banh(560 + i * 170, 925, 22);
        bong(900, 944, 220);
        ng(N.XUAN, 900, 944, 1.05, t, [K(cau(14), 'buong', 'thuong'), K(bac, 'vay', 'dac_y'), K(banh, 'cui_nhat', 'thuong'), K(nam, 'cam', 'lo_mo')],
          { cam: () => { if (t > nam) { V.banh(-20, -272, 24); V.banh(24, -270, 24); } } });
      },
      chu(t, o) { the_chu(t, banh, 'hạng: nhặt banh', o(960, 540), o(190, 450), 640, 90); chu('chừng 1 năm', o(1440, 540), o(420, 600), 76, t, nam, { giua: true }); } },
    // 14. Ông thầy số ở vỉa hè
    { doc: [970, 1.2], tu: cau(15),
      ve(t, o) {
        R.via_he(t);
        R.mia(o(150, -200), 940);
        if (t > chieuT) R.chieu(o(960, 970), 930, o(900, 720));
        bong(o(660, 740), 950, 220);
        ng(N.XUAN, o(660, 740), 940, .92, t, [K(cau(15), 'ngoi_bet', 'thuong'), K(gia, 'ngoi_bet', 'lo_mo'), K(mot, 'chia_xu', 'dac_y')]);
        ng(N.THAY_SO, o(1260, 1200), 940, .92, t, [K(cau(15), 'ngoi_bet', 'thuong'), K(gia, 'ngoi_bet', 'dac_y'), K(mot, 'ngoi_bet', 'do_nguoi')], { quay: 1 });
        if (t > oT) R.o_den(o(1500, 1325), 930, .28);
        R.chap(o(1030, 970), 940);
      },
      chu(t, o) {
        chu('ông thầy số', o(1260, 780), o(250, 720), 76, t, thay, { giua: true });
        chu('2 hào', o(850, 330), o(250, 500), 100, t, gia, { giua: true });
        if (t > mot) { net(o([[740, 250], [965, 240]], [[215, 500], [445, 490]]), 9, clamp((t - mot) / .2)); chu('1 hào', o(850, 330), o(370, 630), 110, t, mot + .15, { giua: true }); }
      } },
    // 15. Xem tướng
    { doc: [960, 1.05], tu: cau(16),
      ve(t, o) {
        R.via_he(t); bong(o(760, 860), 944, 260);
        ng(N.XUAN, o(760, 860), 1000, 1.25, t, [K(cau(16), 'buong', 'thuong'), K(tran, 'buong', 'ngac_nhien'), K(kha, 'chong_nanh', 'dac_y'), K(toc, 'buong', 'buon')]);
        ng(N.THAY_SO, o(1420, 1280), 944, .98, t, [K(cau(16), 'buong', 'thuong'), K(tran, 'chi_tay', 'lo_mo'), K(toc, 'chi_tay', 'buon')]);
      },
      chu(t, o) {
        const mui = (x0, y0, x1, y1, t0) => { if (t < t0) return; net([[x0, y0], [x1, y1]], 6, clamp((t - t0) / .2)); };
        chu('trán', o(340, 150), o(360, 700), 80, t, tran, { giua: true }); mui(...o([440, 360, 700, 375], [220, 705, 368, 885]), tran);
        chu('quai hàm', o(340, 165), o(560, 1110), 80, t, ham, { giua: true }); mui(...o([480, 550, 690, 505], [290, 1090, 358, 1048]), ham);
        chu('hậu vận khá', o(1300, 540), o(140, 460), 90, t, kha, { giua: true });
        chu('tóc: chưa đen', o(370, 790), o(180, 630), 80, t, toc + .2, { giua: true }); mui(...o([600, 200, 710, 265], [700, 670, 505, 785]), toc + .2);
      } },
    { doc: [1010, 1.05], tu: cau(17),
      ve(t, o) {
        R.via_he(t); bong(o(700, 720), 944, 240);
        ng(N.XUAN, o(700, 720), 944, 1.1, t, [K(cau(17), 'chong_nanh', 'dac_y'), K(goi, 'buong', 'do_nguoi')]);
        const y = [360, 500, 640], s = ['trán', 'hàm', 'tóc đen'];
        const bx = o(1100, 900);
        shape(rr(bx, 260, o(500, 470), 480, 16), { fill: '#FBF7EA', lw: 8 });
        for (let i = 0; i < 3; i++) {
          shape(rect(bx + 60, y[i] - 40, 80, 80), { fill: '#fff', lw: 6 }); chu(s[i], bx + 180, y[i], 80, t, cau(17) + .15 * i);
          if (i < 2) net([[bx + 70, y[i]], [bx + 95, y[i] + 28], [bx + 162, y[i] - 46]], 12, clamp((t - cau(17) - .3 - .25 * i) / .2));
          else if (t > goi) { net([[bx + 70, y[i] - 30], [bx + 132, y[i] + 30]], 12, clamp((t - goi) / .15)); net([[bx + 132, y[i] - 30], [bx + 70, y[i] + 30]], 12, clamp((t - goi - .15) / .15)); }
        }
      },
      chu(t, o) { chuDo('số đẹp bản dùng thử', o(960, 540), o(150, 500), o(100, 88), t, goi + .25, { giua: true }); } },
    // 16. Quẻ tiếng tăm
    { doc: [960, 1.05], tu: cau(18),
      ve(t, o) {
        R.via_he(t); R.chieu(o(520, 740), 930, o(420, 360)); bong(o(520, 740), 950, 220);
        ng(N.THAY_SO, o(520, 740), 944, 1, t, [K(cau(18), 'buong', 'thuong'), K(tieng, 'gio_mot', 'me'), K(giang, 'gio_hai_tay', 'me')]);
        bong(o(1400, 1180), 944, 220);
        ng(N.XUAN, o(1400, 1180), 944, 1, t, [K(cau(18), 'buong', 'thuong'), K(tieng, 'buong', 'ngac_nhien'), K(giang, 'gio_hai_tay', 'me')]);
        bat(t, tieng, 960, o(330, 130), () => { R.to_giay(0, 0, 440, 230, ['TIẾNG TĂM', 'khắp nước'], { a: -.04, co: 72 }); });
      },
      chu(t, o) { chu('quẻ đầu tiên', o(960, 540), o(130, 430), 76, t, cau(18) + .2, { giua: true }); } },
    // 17. Người nghe đang nhặt banh
    { doc: [960, 1.15], tu: cau(19),
      ve(t, o) {
        V.san_quan_vot(); for (let i = 0; i < 9; i++) V.banh(330 + i * 160 + (i % 2) * 40, 915 + (i % 3) * 14, 22);
        bong(960, 944, 240);
        ng(N.XUAN, 960, 944, 1.15, t, [K(cau(19), 'cui_nhat', 'me'), K(nghe, 'cam', 'do_nguoi')], { cam: () => V.banh(0, -272, 26) });
      },
      chu(t, o) { if (o(true, false)) chuDo('phạm vi hiện tại: sân banh', 960, 130, 100, t, nghe + .25, { giua: true });
        else { chuDo('phạm vi hiện tại:', 540, 440, 100, t, nghe + .25, { giua: true }); chuDo('sân banh', 540, 570, 120, t, nghe + .25, { giua: true }); } } },
    // 18. Giấc mơ nghề nghiệp
    { doc: [960, 1], tu: cau(20),
      ve(t, o) {
        V.san_quan_vot(); bong(o(360, 760), 944, 220);
        ng(N.XUAN, o(360, 760), 944, 1, t, [K(cau(20), 'buong', 'thuong'), K(mo, 'chong_nanh', 'me'), K(chim, 'gio_hai_tay', 'me')]);
        if (t > mo) {
          dot(o(520, 890), o(440, 400), 16); dot(o(580, 945), o(390, 345), 26);
          push(); if (o(false, true)) { translate(960, 60); scale(.74); translate(-1220, -495); }   // khung dọc: bong bóng mơ nằm trên đầu
          shape(spline([[640, 300], [800, 160], [1150, 120], [1520, 140], [1800, 260], [1790, 620], [1600, 800], [1200, 830], [800, 790], [640, 600]]), { fill: '#FBF7EA', lw: 8 });
          if (t > chim) ng(CHIM, 1210, 750, .78, t, [K(chim, 'vay', 'dac_y')], { cam_sau: P => V.vot(P.tt[1][0], P.tt[1][1], -.8) });
          if (t > giao) ng(GIAO, 1560, 750, .78, t, [K(giao, 'gio_mot', 'me')], { cam_sau: P => V.vot(P.tp[1][0], P.tp[1][1], .5) });
          if (t > bau) { shape(spline([[800, 750], [815, 560], [860, 500], [850, 440], [890, 400], [935, 440], [925, 500], [970, 560], [985, 750]]), { fill: '#E2DAC6', line: XAM, lw: 6 }); }
          pop();
        }
      },
      chu(t, o) {
        if (t > bau) chu('?', o(892, 297), o(650, 735), o(130, 96), t, bau, { giua: true });
        chu('ông bầu', o(892, 297), o(280, 461), o(66, 52), t, bau + .1, { giua: true });
        chu('Chim', o(1210, 533), o(240, 376), o(76, 60), t, chim, { giua: true }); chu('Giao', o(1560, 792), o(240, 376), o(76, 60), t, giao, { giua: true });
      } },
    // 19. Bị bắt quả tang (không vẽ cô đầm, không vẽ cảnh nhìn)
    { doc: [990, 1.05], tu: cau(21),
      ve(t, o) {
        V.san_quan_vot();
        push(); translate(o(0, -220), 0);
        shape(rect(1330, 380, 340, 564), { fill: '#D9C3A4', lw: 7 }); shape([[1300, 380], [1500, 290], [1700, 380]], { fill: '#C9A98A', lw: 7 });
        shape(rect(1390, 460, 220, 484), { fill: '#9FB7C9', lw: 6 }); for (const x of [1440, 1500, 1560]) stroke(spline([[x, 466], [x - 12, 700], [x, 938]], false), 4);
        pop(); bong(o(900, 780), 944, 240);
        ng(N.XUAN, o(900, 780), 944, 1.1, t, [K(cau(21), 'buong', 'thuong'), K(bat_, 'giat_minh', 'so'), K(tat, 'giat_minh', 'nham'), K(mv, 'xiu', 'buon')]);
        if (t > tat && t < mv) { const p = []; for (let i = 0; i < 16; i++) { const r = i % 2 ? 34 : 80, a = i * Math.PI / 8; p.push([o(1030, 910) + Math.cos(a) * r, 440 + Math.sin(a) * r]); } shape(p, { fill: '#F0D98A', lw: 6 }); }
        if (t > ml) { const k = clamp((t - ml) / .9); R.to_bac(o(1060, 1000) + o(200, 120) * k, o(700, 800) - o(480, 300) * k, 'lương', .5 * k); }
      },
      chu(t, o) { chu('bắt quả tang!', o(420, 540), o(200, 440), 96, t, bat_, { giua: true }); the_chu(t, mv, 'mất việc', o(420, 540), o(430, 560), 420, 80, -.07); the_chu(t, ml + .1, 'mất lương tháng', o(440, 540), o(640, 690), 560, 72, .05); } },
    // 20. Chốt: số đẹp chưa tới, thất nghiệp tới trước
    { doc: [960, 1.05], tu: cau(23),
      ve(t, o) {
        R.via_he(t); bong(960, 950, 260);
        ng(N.XUAN, 960, 950, 1.1, t, [K(cau(23), 'ngoi_bet', 'thuong'), K(truoc, 'ngoi_bet', 'lo_mo'), K(tn, 'ngoi_bet', 'do_nguoi')]);
        bat(t, dep, o(420, 750), o(480, 250), () => R.to_giay(0, 0, o(380, 360), 220, ['số đẹp'], { a: -.05, co: 90 }));
        bat(t, tn, o(1500, 1170), o(480, 250), () => R.to_giay(0, 0, o(460, 400), 220, ['thất nghiệp'], { a: .05, co: 84 }));
      },
      chu(t, o) { chuDo('đang giao…', o(420, 310), o(690, 580), o(90, 72), t, tn + .15, { giua: true }); chuDo('đã nhận hàng', o(1500, 760), o(690, 580), o(90, 72), t, tn + .45, { giua: true }); } },
    // 21. Một hào tiền bói ở lại với ông thầy (c013)
    { doc: [960, 1.15], tu: hao,
      ve(t, o) {
        R.via_he(t); R.chieu(o(1200, 1140), 930, 460); bong(o(640, 750), 944, 220);
        ng(N.XUAN, o(640, 750), 944, 1, t, [K(hao, 'xiu', 'buon'), K(nam2, 'xiu', 'lo_mo')]);
        ng(N.THAY_SO, o(1260, 1180), 940, .92, t, [K(hao, 'ngoi_bet', 'thuong'), K(nam2, 'ngoi_bet', 'dac_y')]);
        bat(t, hao, o(1050, 975), 905, () => V.xu(0, 0, 40));
      },
      chu(t, o) { chu('một hào: bên ông thầy', o(960, 540), o(250, 500), 96, t, nam2, { giua: true }); } },
  ];
}
