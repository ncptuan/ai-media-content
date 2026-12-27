// Phần 2: rớt đáy, vào bóp. Đòi lại tiền bói, sở cẩm chỉ tiêu, bản án một đồng tám, bà Phó Đoan cứu.
// Cả phần đăng riêng trên TikTok nên cảnh nào cũng có doc và đặt chữ bằng o().
import { back, clamp, ss, lerp } from '/core/lib.js';
import { push, pop, translate, rotate, scale, shape, fillOnly, stroke, ell, rect, rr } from '/styles/scifi-toon/demo/toon.js';
import { chu, chuDo, net, bong, XAM } from './giay.js';
import * as V from './do_vat.js';
import * as N from './nhan_vat.js';
import * as R from './vat_rieng.js';

const nay = (t, t0, d = .3) => t < t0 ? 0 : back((t - t0) / d, 2);
const ng = (kieu, x, y, s, t, khoa, o = {}) => N.dien({ kieu, x, y, s, t, khoa, ...o });
const K = (t, the, mat) => ({ t, the, mat });
const bat = (t, t0, x, y, ve) => { if (t < t0) return; push(); translate(x, y); scale(nay(t, t0)); ve(); pop(); };
const bien_phat = (x, y, a = 0, k = 1) => R.to_giay(x, y, 130 * k, 96 * k, ['BIÊN', 'PHẠT'], { a, co: 36 * k });
// cột chỉ tiêu trên tường: mức = 0..1
const chi_tieu = (x, y, muc) => {
  shape(rr(x - 70, y, 140, 420, 16), { fill: '#FBF7EA', lw: 8 });
  fillOnly(rect(x - 58, y + 408 - 396 * muc, 116, 396 * muc), '#D9B64A', { boil: .4 });
  for (let i = 1; i < 5; i++) stroke([[x - 70, y + i * 84], [x - 38, y + i * 84]], 4);
};

export function CANH({ luc, cau }) {
  const quay = luc(1, 'quay xe'), doi = luc(1, 'đòi lại');
  const trong = luc(2, 'Trong'), chin = luc(2, 'chín xu');
  const giang = luc(3, 'giằng co'), giai = luc(3, 'bị giải');
  const ct = luc(4, 'chỉ tiêu'), nam = luc(4, 'năm nghìn');
  const thieu = luc(5, 'không phạm'), lan = luc(5, 'phạt lẫn'), cam = luc(5, 'ông Cẩm'), truoc = luc(5, 'phạt trước'), bia = luc(6, 'không bịa');
  const doiCT = luc(7, 'đói'), khach = luc(7, 'hai vị'), toi = luc(7, 'giải tới');
  const nho = luc(8, 'lỗ mũi'), khoe = luc(8, 'khoe'), lam = luc(8, 'mười lăm');
  const khai = luc(9, 'bẩm quan'), danh = luc(9, 'đánh con');
  const cai = luc(10, 'không phải'), dinh = luc(10, 'chỉ định'), co = luc(10, 'bóp cổ');
  const ls = luc(11, 'Luật sư'), ve_ = luc(11, 'xin về');
  const ke = luc(12, 'kể khổ'), khen = luc(12, 'tương lai'), mv = luc(12, 'mất việc');
  const muoi = luc(13, 'mười năm'), mai = luc(13, 'mai sau'), ngay = luc(13, 'ngay lúc');
  const tuong = luc(14, 'khen tướng'), thua = luc(14, 'Xuân thua'), phat = luc(14, 'một đồng tám');
  const tinh = luc(15, 'Mình'), hm = luc(15, 'hai mươi'), tien = luc(15, 'tiền trong');
  const gom = luc(16, 'gom'), chuoc = luc(16, 'chuộc');
  const ba = luc(17, 'bà Phó'), giau = luc(17, 'giàu'), goa = luc(17, 'mất chồng'), vi = luc(17, 'ví thật'), o_ = luc(17, 'ô thật'), cho = luc(17, 'con chó');
  const nop = luc(18, 'nộp'), nha = luc(18, 'người nhà'), viec = luc(18, 'việc làm');
  const cong = luc(19, 'tiễn'), dan = luc(19, 'lần sau'), co_ = luc(19, 'chiếu cố');
  const con = luc(20, 'vừa hứa'), chua = luc(20, 'chưa ai');
  // Chữ đỏ nằm cuối câu: cảnh sau vào giữa câu kế để người xem kịp đọc.
  const vaoGiam = luc(8, 'phòng giam'), sangLS = luc(11, 'xong');

  // bà Phó đủ đồ: ô tí hon tay phải, ví to tay trái, chó ôm trước ngực
  const ba_pho = (t, x, khoa, { s = .95, o = 0, w = 0, c = 0, quay: q = 1 } = {}) =>
    ng(N.PHO_DOAN, x, 944, s, t, khoa, {
      quay: q,
      cam_sau: P => { if (t > o && P.tp[1][1] < -330) R.du_nho(P.tp[1][0], P.tp[1][1], 1); },
      cam: P => { if (t > w) R.vi_to(P.tt[1][0], P.tt[1][1] + 34, .75); if (t > c) R.cho_nho(-18, -272, .95); },
    });

  return [
    // 1. Quay xe đi đòi tiền
    { tu: 0, doc: [960, 1.12],
      ve(t, o) {
        R.via_he(t); R.chieu(1230, 930, 420); R.chap(1420, 940);
        const k = ss((t - quay) / .9), x = lerp(o(420, 640), o(720, 690), k);
        bong(x, 944, 200); bong(1230, 950, 220);
        ng(N.XUAN, x, 944, 1.02, t, [K(-1, 'xiu', 'buon'), K(quay, 'chong_nanh', 'gian'), K(doi, 'chi_tay', 'gian')], { quay: t < doi ? 1 : -1 });
        ng(N.THAY_SO, 1230, 940, .92, t, [K(-1, 'ngoi_bet', 'thuong'), K(doi + .2, 'ngoi_bet', 'ngac_nhien')]);
      },
      chu(t, o) {
        chu('vừa mất việc', o(420, 540), o(200, 330), 80, t, .2, { giua: true });
        chuDo('quay xe', o(820, 540), o(230, 460), 130, t, quay + .1);
        chu('trả 1 hào đây', o(1400, 540), o(250, 600), 80, t, doi + .2, { giua: true });
      } },
    // 2. Đếm tiền
    { tu: trong, doc: [960, 1.15],
      ve(t, o) {
        const x = o(700, 700); bong(x, 944, 220);
        ng(N.XUAN, x, 944, 1.15, t, [K(trong, 'buong', 'thuong'), K(trong + .5, 'dua_ra', 'lo_mo'), K(chin + .2, 'dua_ra', 'buon')]);
        shape(rr(o(1040, 930), 520, 330, 330, 24), { fill: '#FBF7EA', lw: 8 });
        for (let i = 0; i < 9; i++) bat(t, trong + .35 + i * .17, o(1110, 1000) + (i % 3) * 95, 590 + Math.floor(i / 3) * 95, () => V.xu(0, 0, 34));
      },
      chu(t, o) { chu('còn chừng 9 xu', o(1200, 540), o(300, 420), 96, t, chin, { giua: true }); } },
    // 3. Giằng co
    { tu: cau(3), doc: [960, 1.15],
      ve(t) {
        R.via_he(t);
        const r = t > giang ? 18 * Math.sin((t - giang) * 11) : 0;
        bong(720 + r, 944, 200); bong(1200 + r, 944, 200);
        ng(N.XUAN, 720 + r, 944, 1, t, [K(cau(3), 'dua_ra', 'gian'), K(giang, 'dua_ra', 'khoc')]);
        ng(N.THAY_SO, 1200 + r, 944, 1, t, [K(cau(3), 'dua_ra', 'thuong'), K(cau(3) + .7, 'dua_ra', 'gian')], { quay: -1 });
        V.xu(960 + r * 1.6, 642, 42);
      },
      chu(t, o) { chu('đòi', o(560, 320), o(220, 500), 100, t, cau(3) + .15, { giua: true }); chu('không trả', o(1360, 750), o(220, 500), 100, t, cau(3) + .8, { giua: true }); } },
    // 4. Bị giải về bóp
    { tu: giai, doc: [960, 1.05],
      ve(t, o) {
        R.cong_bop();
        const d = 160 * ss((t - giai) / 2);
        for (const [kieu, x, mat] of [[N.MIN_DO, o(420, 620), 'thuong'], [N.XUAN, o(700, 880), 'so'], [N.THAY_SO, o(960, 1150), 'buon']]) {
          bong(x + d, 944, 180); ng(kieu, x + d, 944 - 8 * Math.abs(Math.sin((t - giai) * 7 + x)), .9, t, [K(giai, kieu === N.MIN_DO ? 'chong_nanh' : 'xiu', mat)]);
        }
      },
      chu(t, o) { chu('cả hai vào bóp', o(960, 540), o(110, 420), 84, t, giai + .2, { giua: true }); } },
    // 5. Chỉ tiêu phạt
    { tu: cau(4), doc: [960, 1.15],
      ve(t, o) {
        R.bop_nen(); chi_tieu(o(1240, 1180), 380, t > nam ? .12 * clamp((t - nam) / .6) : 0);
        const x = o(760, 760); bong(x, 944, 220);
        ng(N.ONG_QUAN, x, 944, 1.05, t, [K(cau(4), 'buong', 'thuong'), K(ct, 'chi_tay', 'lo_mo'), K(nam, 'giat_minh', 'so')], { quay: -1 });
      },
      chu(t, o) {
        chu('chỉ tiêu phạt', o(1600, 540), o(420, 360), 80, t, ct, { giua: true });
        chu('5.000đ / năm', o(1600, 540), o(540, 480), 100, t, nam, { giua: true });
        chuDo('chạy KPI', o(290, 540), o(330, 580), 100, t, nam + .65);
      } },
    // 6. Phạt lẫn nhau
    { tu: cau(5), doc: [960, 1.15],
      ve(t, o) {
        R.bop_nen(); const a = o(720, 730), b = o(1200, 1190);
        bong(a, 944, 220); bong(b, 944, 220);
        ng(N.ONG_QUAN, a, 944, 1, t, [K(cau(5), 'buong', 'buon'), K(lan, 'dua_ra', 'dac_y')], { cam: P => { if (t > lan) bien_phat(P.tp[1][0] + 20, P.tp[1][1] - 30, -.1); } });
        ng(N.MIN_DO, b, 944, 1, t, [K(cau(5), 'buong', 'buon'), K(lan + .25, 'dua_ra', 'dac_y')], { quay: -1, cam: P => { if (t > lan + .25) bien_phat(P.tp[1][0] + 20, P.tp[1][1] + 70, .1); } });
      },
      chu(t, o) {
        chu('dân chưa đủ lỗi', o(960, 540), o(75, 380), 80, t, thieu, { giua: true });
        chu('phạt lẫn nhau', o(960, 540), o(160, 500), 96, t, lan + .2, { giua: true });
      } },
    // 7. Sếp bị phạt trước
    { tu: cam, doc: [960, 1.15],
      ve(t, o) {
        R.bop_nen(); const a = o(700, 720), b = o(1180, 1170);
        bong(a, 944, 220); bong(b, 944, 260);
        ng(N.ONG_QUAN, a, 944, .98, t, [K(cam, 'dua_ra', 'dac_y'), K(bia, 'dua_ra', 'me')], { cam: P => bien_phat(P.tp[1][0] + 40, P.tp[1][1] - 20, -.08, 1.2) });
        ng(N.ONG_CAM, b, 944, 1.05, t, [K(cam, 'chong_nanh', 'dac_y'), K(truoc, 'giat_minh', 'ngac_nhien'), K(bia, 'xiu', 'do_nguoi')]);
      },
      chu(t, o) {
        chu('ông Cẩm (sếp)', o(1420, 700), o(230, 400), 80, t, cam + .15, { giua: true });
        chuDo('gương mẫu đi đầu', o(960, 540), o(100, 560), 100, t, truoc + .5, { giua: true });
      } },
    // 8. Khách tới
    { tu: cau(7), doc: [960, 1.05],
      ve(t, o) {
        R.bop_nen();
        const q = o(1380, 1260); bong(q, 944, 220);
        ng(N.ONG_QUAN, q, 944, 1, t, [K(cau(7), 'xiu', 'buon'), K(khach, 'giat_minh', 'ngac_nhien'), K(toi, 'gio_hai_tay', 'me')]);
        if (t > khach) {
          const k = ss((t - khach) / .7);
          for (const [kieu, x, mat] of [[N.XUAN, o(520, 700), 'lo_mo'], [N.THAY_SO, o(800, 960), 'buon']]) {
            const v = lerp(x - 500, x, k); bong(v, 944, 180); ng(kieu, v, 944, .94, t, [K(khach, 'buong', mat)]);
          }
        }
      },
      chu(t, o) {
        chu('đang thiếu chỉ tiêu', o(1380, 540), o(200, 420), 76, t, doiCT, { giua: true });
        chuDo('khách tới!', o(510, 540), o(230, 560), 120, t, toi, { giua: true });
      } },
    // 9. Phòng giam
    { tu: vaoGiam, doc: [960, 1.15],
      ve(t, o) {
        V.phong_giam_nen();
        const sap = ss((t - vaoGiam) / .35); V.song_sat(o(sap, sap && .8 + .2 * sap));   // khung dọc: sập từ thấp hơn, không quét qua chữ "Phần N/8"   // song ở sau lưng để không che mặt
        const x = o(760, 800); bong(x, 944, 220);
        ng(N.XUAN, x, 944, 1.08, t, [K(cau(8), 'buong', 'thuong'), K(nho, 'chong_nanh', 'lo_mo'), K(khoe, 'vay', 'dac_y')]);
        // vạch đếm số lần bị bắt: ba cụm năm vạch
        if (t > khoe) for (let i = 0; i < 15; i++) {
          if (t < khoe + i * .1) break;
          const x0 = o(1070, 1000) + Math.floor(i / 5) * 120, k = i % 5;
          if (k < 4) stroke([[x0 + k * 22, 500], [x0 + k * 22 - 6, 600]], 9); else stroke([[x0 - 22, 575], [x0 + 86, 520]], 9);
        }
              },
      chu(t, o) {
        chuDo('phòng: 1 sao', o(560, 540), o(100, 420), 100, t, nho + .45, { giua: true });
        chu('khách quen: lần 15', o(1360, 540), o(300, 560), 80, t, lam, { giua: true });
      } },
    // 10. Ông thầy khai
    { tu: cau(9), doc: [960, 1.05],
      ve(t, o) {
        R.bop_nen();
        const x = o(440, 610), th = o(950, 890), q = o(1440, 1210);
        bong(x, 944, 200); bong(th, 944, 200);
        ng(N.ONG_QUAN, q, 930, .92, t, [K(cau(9), 'viet', 'thuong'), K(danh, 'viet', 'ngac_nhien')], { quay: -1 });
        R.ban_giay(q, 944);
        ng(N.XUAN, x, 944, .94, t, [K(cau(9), 'buong', 'thuong'), K(danh, 'giat_minh', 'ngac_nhien')]);
        ng(N.THAY_SO, th, 944, .94, t, [K(cau(9), 'xiu', 'buon'), K(khai, 'chi_tay', 'khoc')]);
      },
      chu(t, o) { chu('nguyên đơn', o(1010, 720), o(120, 500), 76, t, cau(9) + .2, { giua: true }); chu('bị đơn', o(440, 260), o(120, 500), 76, t, khai + .3, { giua: true }); } },
    // 11. Xuân cãi
    { tu: cau(10), doc: [960, 1.15],
      ve(t, o) {
        R.bop_nen();
        const x = o(740, 760), th = o(1250, 1180); bong(x, 944, 240); bong(th, 944, 200);
        ng(N.XUAN, x, 944, 1.15, t, [K(cau(10), 'giat_minh', 'ngac_nhien'), K(cai, 'vay', 'gian'), K(dinh, 'dua_ra', 'dac_y'), K(co + .2, 'chong_nanh', 'dac_y')]);
        ng(N.THAY_SO, th, 944, .94, t, [K(cau(10), 'buong', 'buon'), K(co + .2, 'giat_minh', 'so')]);
      },
      chu(t, o) {
        chu('không đánh!', o(420, 540), o(220, 420), 100, t, cai + .2, { giua: true });
        chuDo('tự khai thêm tội', o(1450, 540), o(230, 520), 96, t, co + .25, { giua: true });
      } },
    // 12. Luật sư (đùa thêm: người tưởng tượng)
    { tu: sangLS, doc: [960, 1.15],
      ve(t, o) {
        R.bop_nen();
        const k = ss((t - ve_ + .2) / 1.4), x = o(960, 900) + o(520, 260) * k; bong(x, 944, 220);
        ng(N.DOC_TO, x, 944 - (k > 0 && k < 1 ? 10 * Math.abs(Math.sin(t * 9)) : 0), 1.05, t,
          [K(cau(11), 'buong', 'thuong'), K(ls + .6, 'xiu', 'do_nguoi'), K(ve_, 'xiu', 'buon')], { cam: P => R.vi_to(P.tp[1][0], P.tp[1][1] + 30, .8) });
      },
      chu(t, o) {
        chu('luật sư', o(520, 540), o(300, 420), 90, t, ls, { giua: true });
        chuDo('em xin phép về', o(960, 540), o(140, 530), 110, t, ve_ + .3, { giua: true });
      } },
    // 13. Kể khổ
    { tu: cau(12), doc: [960, 1.08],
      ve(t, o) {
        R.bop_nen();
        const x = o(640, 720), q = o(1360, 1220); bong(x, 944, 220);
        ng(N.ONG_QUAN, q, 930, .95, t, [K(cau(12), 'viet', 'thuong'), K(mv, 'viet', 'lo_mo')], { quay: -1 });
        R.ban_giay(q, 944);
        ng(N.XUAN, x, 944, 1.05, t, [K(cau(12), 'buong', 'buon'), K(ke, 'vay', 'khoc'), K(khen, 'gio_hai_tay', 'me'), K(mv, 'xiu', 'khoc')]);
      },
      chu(t, o) {
        chu('bói: khá lắm', o(620, 540), o(170, 420), 90, t, khen + .4, { giua: true });
        chu('thực tế: mất việc', o(1260, 540), o(170, 560), 90, t, mv, { giua: true });
      } },
    // 14. Thầy đáp: tương lai là mai sau
    { tu: cau(13), doc: [960, 1.15],
      ve(t, o) {
        R.bop_nen();
        const th = o(1180, 1160), x = o(640, 720); bong(th, 944, 240); bong(x, 944, 200);
        ng(N.THAY_SO, th, 944, 1.1, t, [K(cau(13), 'buong', 'thuong'), K(muoi, 'chong_nanh', 'dac_y'), K(mai, 'gio_mot', 'me')]);
        ng(N.XUAN, x, 944, .94, t, [K(cau(13), 'buong', 'lo_mo'), K(ngay, 'xiu', 'do_nguoi')]);
      },
      chu(t, o) {
        chu('thâm niên: 10 năm', o(1500, 540), o(250, 420), 80, t, muoi, { giua: true });
        chuDo('hàng đặt trước', o(480, 540), o(230, 520), 110, t, ngay + .8, { giua: true });
      } },
    // 15. Bản án
    { tu: cau(14), doc: [960, 1.05],
      ve(t, o) {
        R.bop_nen();
        const x = o(440, 620), th = o(820, 865), q = o(1400, 1200); bong(x, 944, 200); bong(th, 944, 200);
        ng(N.ONG_QUAN, q, 930, .98, t, [K(cau(14), 'viet', 'thuong'), K(tuong, 'vay', 'me'), K(thua, 'chi_tay', 'gian')]);
        R.ban_giay(q, 944);
        ng(N.THAY_SO, th, 944, .92, t, [K(cau(14), 'dua_ra', 'dac_y'), K(phat, 'buong', 'thuong')]);
        ng(N.XUAN, x, 944, .94, t, [K(cau(14), 'buong', 'thuong'), K(thua, 'xiu', 'so'), K(phat, 'giat_minh', 'ngac_nhien')]);
        bat(t, phat, o(1120, 960), o(240, 250), () => R.to_giay(0, 0, 340, 230, ['PHẠT', '1 đồng 8'], { a: .06, co: 78 }));
      },
      chu(t, o) { chu('khen quan', o(700, 380), o(120, 420), 80, t, tuong, { giua: true }); chu('Xuân thua', o(420, 700), o(250, 540), 90, t, thua, { giua: true }); } },
    // 16. Chín xu đọ một đồng tám
    { tu: cau(15), doc: [960, 1.1],
      ve(t, o) {
        const a = o(780, 860), b = o(1140, 1160);
        stroke([[o(560, 720), 880], [o(1360, 1320), 880]], 6);
        V.xu(a, 862, 26);
        const k = clamp((t - hm) / .9);
        for (let i = 0; i < Math.round(20 * k); i++) V.xu(b + (i % 2) * 6, 862 - i * 25, 26);
        const x = o(380, 660); bong(x, 944, 180);
        ng(N.XUAN, x, 944, .8, t, [K(cau(15), 'buong', 'thuong'), K(hm, 'giat_minh', 'so'), K(tien, 'xiu', 'buon')]);
      },
      chu(t, o) {
        chu('trong túi', o(780, 430), o(975, 1500), 64, t, tinh, { giua: true });
        chu('tiền phạt', o(1140, 765), o(975, 1500), 64, t, tinh + .4, { giua: true });
        chu('chừng 20 lần', o(1520, 540), o(400, 420), 100, t, hm, { giua: true });
      } },
    // 17. Gom hai mươi anh Xuân
    { tu: cau(16), doc: [960, 1.05],
      ve(t) {
        for (let i = 0; i < 20; i++) {
          const x = 960 + ((i % 5) - 2) * 180, y = 344 + Math.floor(i / 5) * 200;
          if (t > gom + i * .07) ng(N.XUAN, x, y, .29, t, [K(cau(16), 'buong', 'buon'), K(chuoc, 'gio_hai_tay', 'me')]);
        }
      },
      chu(t, o) {
        chu('20 anh Xuân', o(300, 540), o(400, 390), 90, t, gom + .5, { giua: true });
        chuDo('chuộc 1 anh', o(1630, 540), o(640, 510), 100, t, chuoc + .6, { giua: true });
      } },
    // 18. Bà Phó Đoan bước vào
    { tu: cau(17), doc: [960, 1.1],
      ve(t, o) {
        R.bop_nen();
        const x = o(520, 660); bong(x, 944, 200);
        ng(N.XUAN, x, 944, .92, t, [K(cau(17), 'xiu', 'buon'), K(ba, 'buong', 'ngac_nhien')]);
        const k = ss((t - cau(17)) / .9), b = lerp(o(1800, 1600), o(1120, 1100), k); bong(b, 944, 260);
        ba_pho(t, b, [K(cau(17), 'buong', 'thuong'), K(o_, 'gio_mot', 'dac_y')], { s: 1, o: o_, w: vi, c: cho });
      },
      chu(t, o) {
        chu('bà Phó Đoan', o(1550, 540), o(260, 390), 96, t, ba, { giua: true });
        chu('giàu', o(1550, 540), o(390, 500), 80, t, giau, { giua: true });
        chu('đã mất chồng', o(1550, 540), o(500, 600), 72, t, goa, { giua: true });
      } },
    // 19. Nộp phạt, nhận người nhà, cho việc làm
    { tu: cau(18), doc: [960, 1.05],
      ve(t, o) {
        R.bop_nen();
        const x = o(520, 600), b = o(930, 885), q = o(1420, 1220);
        bong(x, 944, 200); bong(b, 944, 260);
        ng(N.ONG_QUAN, q, 930, .95, t, [K(cau(18), 'viet', 'thuong'), K(nop + .4, 'gio_hai_tay', 'me'), K(nha, 'viet', 'me')], { quay: -1 });
        R.ban_giay(q, 944);
        ng(N.XUAN, x, 944, .94, t, [K(cau(18), 'xiu', 'buon'), K(nha, 'buong', 'ngac_nhien'), K(viec, 'gio_hai_tay', 'me')]);
        ba_pho(t, b, [K(cau(18), 'dua_ra', 'dac_y'), K(nha, 'chong_nanh', 'dac_y')]);
        if (t > nop && t < nha) R.to_bac(b + o(230, 200), 660, '1đ8', -.1);
      },
      chu(t, o) {
        chu('nộp đủ tiền', o(1420, 540), o(250, 360), 80, t, nop, { giua: true });
        chu('người nhà', o(930, 540), o(110, 480), 90, t, nha, { giua: true });
        chuDo('tuyển dụng tại bóp', o(420, 540), o(260, 620), 90, t, viec + .7, { giua: true });
      } },
    // 20. Tiễn khách ra cổng
    { tu: cau(19), doc: [960, 1.05],
      ve(t, o) {
        R.cong_bop();
        const d = o(110, 70) * ss((t - cau(19)) / 3), x = o(440, 670) - d, b = o(780, 940) - d, q = o(1380, 1260);
        bong(x, 944, 200); bong(b, 944, 240); bong(q, 944, 220);
        ng(N.XUAN, x, 944, .94, t, [K(cau(19), 'buong', 'dac_y'), K(co_ + .3, 'giat_minh', 'do_nguoi')]);
        ba_pho(t, b, [K(cau(19), 'gio_mot', 'dac_y')], { s: .92 });
        ng(N.ONG_QUAN, q, 944, .98, t, [K(cau(19), 'vay', 'me'), K(dan, 'dua_ra', 'me')], { quay: -1 });
      },
      chu(t, o) {
        chu('tiễn tận cổng', o(960, 540), o(110, 380), 76, t, cong, { giua: true });
        chuDo('hẹn gặp lại quý khách', o(1500, 540), o(130, 540), 80, t, co_ + .45, { giua: true });
      } },
    // 21. Câu treo: việc bà Phó hứa là việc gì
    { tu: con, doc: [960, 1.1],
      ve(t, o) {
        R.duong_pho(t);
        const x = o(680, 730), b = o(1200, 1170); bong(x, 944, 200); bong(b, 944, 240);
        ng(N.XUAN, x, 944, 1, t, [K(con, 'buong', 'ngac_nhien'), K(chua, 'xiu', 'do_nguoi')]);
        ba_pho(t, b, [K(con, 'gio_mot', 'dac_y')]);
        bat(t, con + .2, o(930, 950), o(190, 180), () => R.to_giay(0, 0, 360, 230, ['VIỆC LÀM', '? ? ?'], { a: -.05, co: 68 }));
      } },
  ];
}
