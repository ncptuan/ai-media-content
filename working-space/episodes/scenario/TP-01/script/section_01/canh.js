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
  const dep = luc(23, 'số đẹp'), truoc = luc(23, 'cái đến trước'), tn = luc(23, 'thất nghiệp');

  // bậc thang của khung leo hạng
  const thang = (t) => {
    for (let i = 0; i < 5; i++) { const x = 660 + i * 210, h = 90 + i * 130; if (t > cau(7) + i * .12) shape(rect(x, 944 - h, 210, h), { fill: i === 4 ? '#E9D08A' : '#EAE2CC', lw: 7 }); }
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
    { tu: 0,
      ve(t) {
        R.khan_dai(t, 0); V.san_quan_vot(); V.bang_ty_so(330, 470, '7', t < thua ? '8' : '9');
        if (t < thua) V.banh(1300 - 420 * t, 900 - 260 * Math.abs(Math.cos(t * 4.2)), 24); else V.banh(760, 920, 24);
        bong(900, 944, 240); bong(1500, 944, 220);
        ng(N.QUAN_QUAN_XIEM, 1500, 944, .92, t, [K(0, 'buong', 'thuong'), K(thua, 'gio_hai_tay', 'me')]);
        ng(N.XUAN_DON_VUA, 900, 944, 1.05, t, [K(-1, 'giat_minh', 'so'), K(thua, 'xiu', 'buon')], { cam_sau: P => V.vot(P.tp[1][0], P.tp[1][1], 2.6) });
      },
      chu(t) { chu('hơn 3.000 người xem', 960, 76, 76, t, .5, { giua: true }); } },
    // 2. Bị la ó
    { tu: cau(2),
      ve(t) {
        R.khan_dai(t, t > lao ? 1 : 0); V.be(960, 800, 260, 144);
        ng(N.XUAN_DON_VUA, 960, 800, .86, t, [K(cau(2), 'xiu', 'buon'), K(lao + .2, 'giat_minh', 'so'), K(duoi, 'xiu', 'buon')]);
        V.dam_dong(t, t > lao ? 1 : 0);
      },
      chu(t) { chu('“Về nhà bò!”', 340, 82, 92, t, duoi, { giua: true, nghieng: -.05 }); } },
    // 3. Cũng đám đông đó hô vạn tuế
    { tu: cau(3), cat: 1,
      ve(t) {
        R.khan_dai(t, t > ho ? 1 : 0); V.be(960, 800, 260, 144);
        ng(N.XUAN_DON_VUA, 960, 800, .86, t, [K(cau(3), 'xiu', 'buon'), K(luc(3, 'đám đông'), 'buong', 'lo_mo'), K(ho, 'giat_minh', 'ngac_nhien')]);
        V.dam_dong(t, ss((t - ho + .1) / .3));
      },
      chu(t) { chu('“Sự đại bại vạn tuế!”', 960, 74, 92, t, ho, { giua: true, nhanh: .05 }); } },
    // 4. Vĩ nhân
    { tu: cau(4),
      ve(t) {
        bong(960, 944, 340); V.be(960, 800, 280, 144);
        ng(N.XUAN_DON_VUA, 960, 800, 1, t, [K(cau(4), 'buong', 'do_nguoi'), K(vn, 'chong_nanh', 'dac_y')],
          { cam: () => { if (t > vn) { push(); translate(4, -500); scale(nay(t, vn, .35)); V.vong_nguyet_que(t); pop(); } } });
        V.dam_dong(t, 1);
      },
      chu(t) { chu('vĩ nhân', 420, 280, 140, t, vn, { giua: true }); chu('(vừa thua xong)', 1500, 300, 72, t, vn + .7, { giua: true }); } },
    // 5. Câu hỏi lớn: cái cân lệch ngược
    { tu: cau(5),
      ve(t) {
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
      chu(t) { chu('Vì sao?', 960, 220, 150, t, viSao, { giua: true }); } },
    // 6. Tên và truyện
    { tu: cau(6),
      ve(t) {
        bong(620, 944, 260);
        ng(N.XUAN, 620, 944, 1.1, t, [K(cau(6), 'chong_nanh', 'thuong'), K(ten, 'vay', 'dac_y'), K(sd, 'chong_nanh', 'lo_mo')]);
        const k = nay(t, sd - .1, .35); if (k > 0) V.sach_bia(1360, 610 + 700 * (1 - k), 1.3, .06);
      },
      chu(t) { chu('Xuân Tóc Đỏ', 620, 150, 130, t, ten, { giua: true }); } },
    // 7. Đường leo rank
    { tu: cau(7),
      ve(t) {
        thang(t);
        ng(N.XUAN, 440, 944, .8, t, [K(cau(7), 'buong', 'thuong'), K(leo, 'vay', 'dac_y')]);
        if (t > leo) { push(); translate(1600, 280); scale(nay(t, leo)); V.vong_nguyet_que(t); V.huy_chuong(0, -20, 1.2); pop(); }
      },
      chu(t) { chu('nhặt banh', 765, 905, 52, t, cau(7) + .4, { giua: true }); chu('vĩ nhân', 1605, 440, 70, t, leo, { giua: true }); chuDo('leo rank', 640, 230, 150, t, leo + .1); } },
    // 8. Tuổi thơ: không đùa, không chữ đỏ
    { tu: cau(8),
      ve(t) {
        nha_bac(); bong(960, 944, 190);
        ng(N.XUAN_NHO, 960, 944, .72, t, [K(cau(8), 'buong', 'thuong'), K(moCoi, 'xiu', 'buon'), K(day, 'cam', 'buon')],
          { cam: P => { if (t > day) V.chong_giay(0, -250, 5); } });
      },
      chu(t) { chu('mồ côi', 520, 360, 90, t, moCoi, { giua: true }); chu('9 tuổi', 1400, 360, 90, t, chin, { giua: true }); chu('ở như đầy tớ', 960, 140, 80, t, day, { giua: true }); } },
    { tu: khen,
      ve(t) {
        nha_bac(); bong(960, 944, 160);
        ng(N.DAN, 440, 944, .98, t, [K(khen, 'buong', 'thuong'), K(khen2, 'chong_nanh', 'dac_y')], { quay: -1 });
        ng(N.BA_VU, 680, 944, .92, t, [K(khen, 'buong', 'thuong'), K(khen2 + .3, 'cam', 'me')]);
        ng(N.DAN, 1470, 944, .98, t, [K(khen, 'buong', 'thuong'), K(khen2 + .5, 'dua_ra', 'dac_y')], { quay: -1 });
        ng(N.XUAN_NHO, 1030, 944, .66, t, [K(khen, 'xiu', 'buon')]);
      },
      chu(t) { chu('họ hàng khen nhà bác', 960, 150, 80, t, khen2, { giua: true }); } },
    // 9. Bị đuổi: chỉ thấy đứa trẻ đi khỏi cửa
    { tu: cau(10),
      ve(t) {
        R.duong_pho(t);
        shape(rect(160, 360, 640, 585), { fill: '#E4D9C4', lw: 7 }); shape([[120, 360], [480, 230], [840, 360]], { fill: '#C9A98A', lw: 7 });
        shape(rect(330, 440, 300, 505), { fill: '#D9C7AC', lw: 7 }); shape(rect(370, 480, 220, 465), { fill: t > duoiDi ? '#B58B58' : '#6E675A', lw: 7 });
        const k = ss((t - duoiDi) / 2), x = 860 + 420 * k;
        bong(x, 944, 150);
        ng(N.XUAN_NHO, x, 944, .72, t, [K(cau(10), 'xiu', 'so'), K(duoiDi, 'xiu', 'buon')]);
      },
      chu(t) { chu('bị đuổi', 1360, 250, 100, t, duoiDi, { giua: true }); } },
    // 10. Ngủ đầu hè
    { tu: cau(11),
      ve(t) {
        R.via_he(t); bong(820, 950, 240);
        ng(N.XUAN_NHO, 820, 950, .8, t, [K(cau(11), 'ngoi_bet', 'buon'), K(sau, 'ngoi_bet', 'lo_mo'), K(ca + .5, 'ngoi_bet', 'nham')]);
        bat(t, sau, 1100, 915, () => R.qua_sau(0, 0, 1.3));
        bat(t, ca, 1320, 915, () => R.con_ca(0, 0, 1.3));
      },
      chu(t) { chu('ngủ đầu hè', 820, 260, 90, t, luc(11, 'ngủ'), { giua: true }); chu('cá Hồ Gươm', 1320, 780, 60, t, ca, { giua: true }); } },
    // 11. Đủ nghề
    { tu: cau(12),
      ve(t) {
        R.via_he(t); bong(960, 944, 220);
        ng(N.XUAN, 960, 944, 1.05, t, [K(cau(12), 'cam', 'thuong'), K(bao, 'gio_mot', 'me'), K(rap, 'vay', 'dac_y')],
          { cam: P => { if (t < bao) { shape(spline([[-80, -290], [80, -290], [52, -214], [-52, -214]]), { fill: '#C9A06C', lw: 6 }); for (let i = 0; i < 9; i++) shape(ell(-56 + i * 14, -298 - (i % 2) * 12, 13, 10), { fill: '#D9B64A', lw: 3 }); } else if (t < rap) R.to_giay(P.tp[1][0], P.tp[1][1] - 50, 150, 110, ['BÁO'], { a: .12, co: 52 }); } });
      },
      chu(t) { chu('lạc rang', 460, 330, 80, t, lac, { giua: true }); chu('bán báo', 1460, 330, 80, t, bao, { giua: true }); chu('chạy hiệu rạp hát', 960, 140, 80, t, rap, { giua: true }); } },
    { tu: tau,
      ve(t) {
        R.toa_tau(t); bong(960, 944, 220);
        ng(N.XUAN, 960, 944, 1.05, t, [K(tau, 'gio_mot', 'dac_y')], { cam: P => R.chai_nuoc(P.tp[1][0], P.tp[1][1] + 40) });
      },
      chu(t) { chu('bán thuốc trên tàu', 960, 160, 84, t, tau + .2, { giua: true }); } },
    // 12. Thổi loa, và hai thứ cần nhớ
    { tu: loaT,
      ve(t) {
        R.rap_hat(); bong(420, 944, 230);
        ng(N.XUAN_HE, 420, 944, 1, t, [K(loaT, 'cam_loa', 'me'), K(nho1, 'cam_loa', 'dac_y')], { cam: () => R.loa(-40, -410, 1, .12) });
      },
      chu(t) {
        const vong = (x, y, rx, ry, t0) => net(Array.from({ length: 33 }, (_, i) => [x + rx * Math.cos(i / 32 * 6.5 - 2), y + ry * Math.sin(i / 32 * 6.5 - 2)]), 9, clamp((t - t0) / .4));
        vong(262, 535, 92, 100, nho1); vong(960, 330, 250, 90, nho2);
        chu('cái loa', 180, 240, 80, t, nho1, { giua: true }); chu('nhớ hai thứ này', 1570, 180, 70, t, nho2 + .2, { giua: true });
      } },
    // 13. Lên bậc: nhặt banh
    { tu: cau(14),
      ve(t) {
        V.san_quan_vot();
        for (let i = 0; i < 6; i++) if (!(i < 2 && t > nam)) V.banh(560 + i * 170, 925, 22);
        bong(900, 944, 220);
        ng(N.XUAN, 900, 944, 1.05, t, [K(cau(14), 'buong', 'thuong'), K(bac, 'vay', 'dac_y'), K(banh, 'cui_nhat', 'thuong'), K(nam, 'cam', 'lo_mo')],
          { cam: () => { if (t > nam) { V.banh(-20, -272, 24); V.banh(24, -270, 24); } } });
      },
      chu(t) { the_chu(t, banh, 'hạng: nhặt banh', 960, 190, 640, 90); chu('chừng 1 năm', 1440, 420, 76, t, nam, { giua: true }); } },
    // 14. Ông thầy số ở vỉa hè
    { tu: cau(15),
      ve(t) {
        R.via_he(t);
        R.mia(150, 940);
        if (t > chieuT) R.chieu(960, 930, 900);
        bong(660, 950, 220);
        ng(N.XUAN, 660, 940, .92, t, [K(cau(15), 'ngoi_bet', 'thuong'), K(gia, 'ngoi_bet', 'lo_mo'), K(mot, 'chia_xu', 'dac_y')]);
        ng(N.THAY_SO, 1260, 940, .92, t, [K(cau(15), 'ngoi_bet', 'thuong'), K(gia, 'ngoi_bet', 'dac_y'), K(mot, 'ngoi_bet', 'do_nguoi')], { quay: 1 });
        if (t > oT) R.o_den(1500, 930, .28);
        R.chap(1030, 940);
      },
      chu(t) {
        chu('ông thầy số', 1260, 250, 76, t, thay, { giua: true });
        chu('2 hào', 850, 250, 100, t, gia, { giua: true });
        if (t > mot) { net([[740, 250], [965, 240]], 9, clamp((t - mot) / .2)); chu('1 hào', 850, 370, 110, t, mot + .15, { giua: true }); }
      } },
    // 15. Xem tướng
    { tu: cau(16),
      ve(t) {
        R.via_he(t); bong(760, 944, 260);
        ng(N.XUAN, 760, 1000, 1.25, t, [K(cau(16), 'buong', 'thuong'), K(tran, 'buong', 'ngac_nhien'), K(kha, 'chong_nanh', 'dac_y'), K(toc, 'buong', 'buon')]);
        ng(N.THAY_SO, 1420, 944, .98, t, [K(cau(16), 'buong', 'thuong'), K(tran, 'chi_tay', 'lo_mo'), K(toc, 'chi_tay', 'buon')]);
      },
      chu(t) {
        const mui = (x0, y0, x1, y1, t0) => { if (t < t0) return; net([[x0, y0], [x1, y1]], 6, clamp((t - t0) / .2)); };
        chu('trán', 340, 360, 80, t, tran, { giua: true }); mui(440, 360, 700, 375, tran);
        chu('quai hàm', 340, 560, 80, t, ham, { giua: true }); mui(480, 550, 690, 505, ham);
        chu('hậu vận khá', 1300, 140, 90, t, kha, { giua: true });
        chu('tóc: chưa đen', 370, 180, 80, t, toc + .2, { giua: true }); mui(600, 200, 710, 265, toc + .2);
      } },
    { tu: cau(17),
      ve(t) {
        R.via_he(t); bong(700, 944, 240);
        ng(N.XUAN, 700, 944, 1.1, t, [K(cau(17), 'chong_nanh', 'dac_y'), K(goi, 'buong', 'do_nguoi')]);
        const y = [360, 500, 640], s = ['trán', 'hàm', 'tóc đen'];
        shape(rr(1100, 260, 500, 480, 16), { fill: '#FBF7EA', lw: 8 });
        for (let i = 0; i < 3; i++) {
          shape(rect(1160, y[i] - 40, 80, 80), { fill: '#fff', lw: 6 }); chu(s[i], 1290, y[i], 80, t, cau(17) + .15 * i);
          if (i < 2) net([[1170, y[i]], [1195, y[i] + 28], [1262, y[i] - 46]], 12, clamp((t - cau(17) - .3 - .25 * i) / .2));
          else if (t > goi) { net([[1170, y[i] - 30], [1232, y[i] + 30]], 12, clamp((t - goi) / .15)); net([[1232, y[i] - 30], [1170, y[i] + 30]], 12, clamp((t - goi - .15) / .15)); }
        }
      },
      chu(t) { chuDo('số đẹp bản dùng thử', 960, 150, 100, t, goi + .25, { giua: true }); } },
    // 16. Quẻ tiếng tăm
    { tu: cau(18),
      ve(t) {
        R.via_he(t); R.chieu(520, 930, 420); bong(520, 950, 220);
        ng(N.THAY_SO, 520, 944, 1, t, [K(cau(18), 'buong', 'thuong'), K(tieng, 'gio_mot', 'me'), K(giang, 'gio_hai_tay', 'me')]);
        bong(1400, 944, 220);
        ng(N.XUAN, 1400, 944, 1, t, [K(cau(18), 'buong', 'thuong'), K(tieng, 'buong', 'ngac_nhien'), K(giang, 'gio_hai_tay', 'me')]);
        bat(t, tieng, 960, 330, () => { R.to_giay(0, 0, 440, 230, ['TIẾNG TĂM', 'khắp nước'], { a: -.04, co: 72 }); });
      },
      chu(t) { chu('quẻ đầu tiên', 960, 130, 76, t, cau(18) + .2, { giua: true }); } },
    // 17. Người nghe đang nhặt banh
    { tu: cau(19),
      ve(t) {
        V.san_quan_vot(); for (let i = 0; i < 9; i++) V.banh(330 + i * 160 + (i % 2) * 40, 915 + (i % 3) * 14, 22);
        bong(960, 944, 240);
        ng(N.XUAN, 960, 944, 1.15, t, [K(cau(19), 'cui_nhat', 'me'), K(nghe, 'cam', 'do_nguoi')], { cam: () => V.banh(0, -272, 26) });
      },
      chu(t) { chuDo('phạm vi hiện tại: sân banh', 960, 180, 100, t, nghe + .25, { giua: true }); } },
    // 18. Giấc mơ nghề nghiệp
    { tu: cau(20),
      ve(t) {
        V.san_quan_vot(); bong(360, 944, 220);
        ng(N.XUAN, 360, 944, 1, t, [K(cau(20), 'buong', 'thuong'), K(mo, 'chong_nanh', 'me'), K(chim, 'gio_hai_tay', 'me')]);
        if (t > mo) {
          dot(520, 440, 16); dot(580, 390, 26);
          shape(spline([[640, 300], [800, 160], [1150, 120], [1520, 140], [1800, 260], [1790, 620], [1600, 800], [1200, 830], [800, 790], [640, 600]]), { fill: '#FBF7EA', lw: 8 });
          if (t > chim) ng(CHIM, 1210, 750, .78, t, [K(chim, 'vay', 'dac_y')], { cam_sau: P => V.vot(P.tt[1][0], P.tt[1][1], -.8) });
          if (t > giao) ng(GIAO, 1560, 750, .78, t, [K(giao, 'gio_mot', 'me')], { cam_sau: P => V.vot(P.tp[1][0], P.tp[1][1], .5) });
          if (t > bau) { shape(spline([[800, 750], [815, 560], [860, 500], [850, 440], [890, 400], [935, 440], [925, 500], [970, 560], [985, 750]]), { fill: '#E2DAC6', line: XAM, lw: 6 }); }
        }
      },
      chu(t) {
        if (t > bau) chu('?', 892, 650, 130, t, bau, { giua: true });
        chu('ông bầu', 892, 280, 66, t, bau + .1, { giua: true });
        chu('Chim', 1210, 240, 76, t, chim, { giua: true }); chu('Giao', 1560, 240, 76, t, giao, { giua: true });
      } },
    // 19. Bị bắt quả tang (không vẽ cô đầm, không vẽ cảnh nhìn)
    { tu: cau(21),
      ve(t) {
        V.san_quan_vot();
        shape(rect(1330, 380, 340, 564), { fill: '#D9C3A4', lw: 7 }); shape([[1300, 380], [1500, 290], [1700, 380]], { fill: '#C9A98A', lw: 7 });
        shape(rect(1390, 460, 220, 484), { fill: '#9FB7C9', lw: 6 }); for (const x of [1440, 1500, 1560]) stroke(spline([[x, 466], [x - 12, 700], [x, 938]], false), 4); bong(900, 944, 240);
        ng(N.XUAN, 900, 944, 1.1, t, [K(cau(21), 'buong', 'thuong'), K(bat_, 'giat_minh', 'so'), K(tat, 'giat_minh', 'nham'), K(mv, 'xiu', 'buon')]);
        if (t > tat && t < mv) { const p = []; for (let i = 0; i < 16; i++) { const r = i % 2 ? 34 : 80, a = i * Math.PI / 8; p.push([1030 + Math.cos(a) * r, 440 + Math.sin(a) * r]); } shape(p, { fill: '#F0D98A', lw: 6 }); }
        if (t > ml) { const k = clamp((t - ml) / .9); R.to_bac(1060 + 200 * k, 700 - 480 * k, 'lương', .5 * k); }
      },
      chu(t) { chu('bắt quả tang!', 420, 200, 96, t, bat_, { giua: true }); the_chu(t, mv, 'mất việc', 420, 430, 420, 80, -.07); the_chu(t, ml + .1, 'mất lương tháng', 440, 640, 560, 72, .05); } },
    // 20. Chốt: số đẹp chưa tới, thất nghiệp tới trước
    { tu: cau(23),
      ve(t) {
        R.via_he(t); bong(960, 950, 260);
        ng(N.XUAN, 960, 950, 1.1, t, [K(cau(23), 'ngoi_bet', 'thuong'), K(truoc, 'ngoi_bet', 'lo_mo'), K(tn, 'ngoi_bet', 'do_nguoi')]);
        bat(t, dep, 420, 480, () => R.to_giay(0, 0, 380, 220, ['số đẹp'], { a: -.05, co: 90 }));
        bat(t, tn, 1500, 480, () => R.to_giay(0, 0, 460, 220, ['thất nghiệp'], { a: .05, co: 84 }));
      },
      chu(t) { chuDo('đang giao…', 420, 690, 90, t, tn + .15, { giua: true }); chuDo('đã nhận hàng', 1500, 690, 90, t, tn + .45, { giua: true }); } },
  ];
}
