// Phần 4: từ "sinh viên trường thuốc" tới "quan đốc". Cụ Hồng, cụ tổ ốm, Xuân đọc vẹt, thuốc Thánh, lời ông phán dặn.
// Không có khúc Shorts nên chỉ có khung ngang. Không đùa về cái chết, về đạo; ba câu cuối gần như đứng yên, không chữ đỏ.
import { back, clamp, ss, lerp } from '/core/lib.js';
import { push, pop, translate, rotate, scale, shape, stroke, ell, spline, rr } from '/styles/scifi-toon/demo/toon.js';
import { chu, chuDo, net, bong } from './giay.js';
import * as V from './do_vat.js';
import * as N from './nhan_vat.js';
import * as R from './vat_rieng.js';

const nay = (t, t0, d = .3) => t < t0 ? 0 : back((t - t0) / d, 2);
const ng = (kieu, x, y, s, t, khoa, o = {}) => N.dien({ kieu, x, y, s, t, khoa, ...o });
const K = (t, the, mat) => ({ t, the, mat });
const bat = (t, t0, x, y, ve) => { if (t < t0) return; push(); translate(x, y); scale(nay(t, t0)); ve(); pop(); };
const the_chu = (t, t0, s, x, y, w, co = 64, a = -.04) => bat(t, t0, x, y, () => { rotate(a); shape(rr(-w / 2, -co * .9, w, co * 1.8, 10), { fill: '#FBF7EA', lw: 6 }); chu(s, 0, co * .08, co, t, t0, { giua: true }); });
// một người đứng, có bóng dưới chân
const dung = (kieu, x, s, t, khoa, o) => { bong(x, 946, 210); ng(kieu, x, 944, s, t, khoa, o); };
// cụ tổ trên giường
const cu_to = (x, t, khoa) => R.nguoi_tren_giuong(x, () => ng(N.CU_TO, x, 1060, .95, t, khoa));
// bong bóng suy nghĩ
const may = (w, h) => { shape(ell(0, 0, w, h), { fill: '#FBF7EA', lw: 6 }); shape(ell(-w * .95, h * .75, 34, 28), { fill: '#FBF7EA', lw: 5 }); shape(ell(-w * 1.15, h * 1.15, 18, 15), { fill: '#FBF7EA', lw: 4 }); };

export function CANH({ luc, cau }) {
  const bp = luc(1, 'bà Phó'), cuH = luc(1, 'cụ Hồng'), bo = luc(1, 'bố của'), tim = luc(1, 'tìm con');
  const tuoi = luc(2, 'năm mươi'), he = luc(2, 'mùa hè'), ao = luc(2, 'áo bông'), gia = luc(2, 'già lắm');
  const chi = luc(3, 'chí lớn'), co = luc(3, 'cụ cố');
  const biet = luc(4, 'biết rồi'), kho = luc(4, 'khổ lắm'), noi = luc(4, 'nói mãi');
  const cuTo = luc(5, 'cụ tổ'), ong = luc(5, 'ông nội'), om = luc(5, 'đang ốm');
  const giay = luc(6, 'làm giấy'), cc = luc(6, 'công chứng'), chiKhi = luc(6, 'chỉ khi'), chia = luc(6, 'được chia'), noc = luc(6, 'mấy chục');
  const than = luc(7, 'than'), tam = luc(7, 'tám mươi'), song = luc(7, 'sống mãi');
  const chen = luc(8, 'chen vào'), suyen = luc(8, 'suyễn'), da = luc(8, 'đau dạ dày'), tron = luc(8, 'trơn');
  const hoi = luc(9, 'mặc đồ'), mn = luc(9, 'mặt nạ'), loaT = luc(9, 'thổi loa'), vua = luc(9, 'ông vua');
  const cai = luc(10, 'cái loa');
  const doLoi = luc(11, 'đỡ lời'), sv = luc(11, 'sinh viên'), ban = luc(11, 'bạn con');
  const dau = luc(12, 'đậu'), thi = luc(12, 'khỏi thi');
  const tin = luc(13, 'tin thuốc'), den = luc(13, 'đền Bia'), xin = luc(13, 'đi xin'), laX = luc(13, 'là Xuân');
  const chai = luc(14, 'một chai'), la = luc(14, 'mấy lá');
  const khoi = luc(15, 'khỏi hẳn'), cong = luc(15, 'công tính');
  const doc = luc(16, 'quan đốc'), moi = luc(16, 'mời được'), han = luc(16, 'hân hạnh');
  const oan = luc(17, 'oán'), cuu = luc(17, 'cứu sống');
  const noiRa = luc(18, 'không nói'), bang = luc(18, 'bằng trường'), mom = luc(18, 'bằng mồm'), quai = luc(19, 'mắc quai');
  const dan = luc(20, 'dặn thêm'), nho = luc(20, 'ngài nhớ'), truoc = luc(20, 'trước mặt'), hay = luc(20, 'hay cụ tổ');
  const tinh = luc(21, 'Ông tính'), tien = luc(21, 'ai cũng');
  const giet = luc(22, 'giết người'), doa = luc(22, 'doạ'), hua = luc(22, 'hứa');

  const nha = t => R.phong_khach(t);   // phòng khách nhà bà Phó
  const ba_pho = (t, x, khoa, s = .9) => dung(N.PHO_DOAN, x, s, t, khoa, { cam: () => R.cho_nho(-18, -272, .9) });

  return [
    // 1. Cụ Hồng đến tìm con
    { tu: 0,
      ve(t) {
        nha(t);
        dung(N.VAN_MINH, 720, .9, t, [K(0, 'buong', 'thuong'), K(cuH, 'buong', 'ngac_nhien')]);
        dung(N.BA_VAN_MINH, 990, .9, t, [K(0, 'buong', 'thuong'), K(tim, 'buong', 'ngac_nhien')]);
        ba_pho(t, 370, [K(0, 'buong', 'thuong'), K(bp, 'buong', 'me')]);
        if (t > cuH - .4) dung(N.CU_HONG, lerp(1900, 1470, ss((t - cuH + .4) / 1.2)), .92, t, [K(0, 'buong', 'thuong'), K(tim, 'gio_mot', 'thuong')]);
      },
      chu(t) {
        chu('nhà bà Phó', 380, 220, 80, t, bp, { giua: true });
        chu('cụ Hồng', 1470, 160, 90, t, cuH, { giua: true });
        chu('bố của Văn Minh', 1470, 260, 68, t, bo, { giua: true });
      } },
    // 2. Mùa hè mặc áo bông
    { tu: cau(2),
      ve(t) {
        nha(t);
        bat(t, he, 1500, 300, () => { shape(ell(0, 0, 90, 90), { fill: '#E9CF72', lw: 7 }); for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5 + t * .6; stroke([[Math.cos(a) * 115, Math.sin(a) * 115], [Math.cos(a) * 165, Math.sin(a) * 165]], 9, { line: '#D9A441' }); } });
        dung(N.CU_HONG, 960, 1.15, t, [K(cau(2), 'buong', 'thuong'), K(ao, 'cam', 'lo_mo'), K(gia, 'xiu', 'nham')], { cam: () => { if (t > gia) stroke([[70, -240], [96, -6]], 14); } });
        if (t > ao) for (let i = 0; i < 3; i++) { const u = ((t - ao) * .8 + i / 3) % 1, x = [830, 1095, 800][i], y = 420 + i * 60 + u * 120; shape(spline([[x, y - 26], [x + 14, y], [x, y + 12], [x - 14, y]]), { fill: '#BFE3EE', lw: 5 }); }
      },
      chu(t) {
        chu('chưa đến 50 tuổi', 420, 260, 84, t, tuoi, { giua: true });
        chu('giữa mùa hè', 1500, 560, 76, t, he, { giua: true });
        chu('vẫn mặc áo bông', 420, 400, 76, t, ao, { giua: true });
      } },
    // 3. Chí lớn: được làm cụ cố
    { tu: cau(3),
      ve(t) {
        nha(t);
        dung(N.CU_HONG, 560, 1.15, t, [K(cau(3), 'xiu', 'thuong'), K(co, 'cam', 'me')]);
        bat(t, chi, 1250, 400, () => may(420, 250));
        the_chu(t, co, 'CỤ CỐ', 1250, 430, 400, 120);
      },
      chu(t) {
        chu('chí lớn cả đời', 1250, 290, 76, t, chi, { giua: true });
        chuDo('rank mơ ước', 1250, 580, 80, t, co + .6, { giua: true });
      } },
    // 4. Biết rồi, khổ lắm, nói mãi
    { tu: cau(4),
      ve(t) {
        nha(t);
        dung(N.CU_HONG, 650, 1.1, t, [K(cau(4), 'buong', 'thuong'), K(biet, 'gio_mot', 'nham'), K(noi, 'vay', 'nham')]);
        dung(N.VAN_MINH, 1550, .95, t, [K(cau(4), 'dua_ra', 'ngac_nhien'), K(kho, 'buong', 'do_nguoi'), K(noi, 'xiu', 'buon')], { quay: -1 });
        the_chu(t, biet, 'Biết rồi!', 1080, 240, 400, 80);
        the_chu(t, kho, 'Khổ lắm!', 1170, 420, 400, 80, .05);
        the_chu(t, noi, 'Nói mãi!', 1060, 600, 400, 80);
      },
      chu(t) { chu('câu cửa miệng', 320, 200, 72, t, cau(4) + .3, { giua: true }); } },
    // 5. Cụ tổ đang ốm
    { tu: cau(5),
      ve(t) {
        nha(t);
        cu_to(960, t, [K(cau(5), 'buong', 'lo_mo'), K(om, 'xiu', 'nham')]);
      },
      chu(t) {
        chu('cụ tổ', 420, 330, 110, t, cuTo, { giua: true });
        chu('ông nội Văn Minh', 420, 450, 72, t, ong, { giua: true });
        chu('đang ốm', 1500, 380, 96, t, om, { giua: true });
      } },
    // 6. Tờ giấy ở chưởng khế
    { tu: cau(6),
      ve(t) {
        nha(t);
        cu_to(480, t, [K(cau(6), 'buong', 'thuong')]);
        bat(t, giay, 1300, 540, () => R.to_giay(0, 0, 520, 620, [], { a: .03 }));
        bat(t, cc, 1460, 750, () => { shape(ell(0, 0, 70, 70), { fill: '#E6C3A8', lw: 6 }); shape(ell(0, 0, 46, 46), { fill: '#E2B7A6', lw: 4 }); });
      },
      chu(t) {
        chu('giấy chưởng khế', 1300, 140, 84, t, giay + .2, { giua: true });
        chu('≈ công chứng', 1300, 990, 68, t, cc, { giua: true });
      } },
    // 7. Cụ mất mới được chia
    { tu: chiKhi,
      ve(t) {
        nha(t);
        shape(rr(200, 420, 1520, 500, 24), { fill: '#FBF7EA', lw: 8 });
        for (let i = 0; i < 12; i++) bat(t, i < 2 ? chiKhi + .2 + i * .15 : noc + (i - 2) * .09, 390 + (i % 6) * 228, 640 + Math.floor(i / 6) * 230, () => R.nha_nho(0, 0, 1.15));
        if (t > chia) for (let i = 0; i < 6; i++) V.xu(390 + i * 228, 690, 26);
      },
      chu(t) {
        chu('cụ mất → con cháu mới được chia', 960, 190, 80, t, chiKhi + .2, { giua: true });
        chu('tiền lợi: mấy chục nóc nhà', 960, 320, 72, t, noc, { giua: true });
      } },
    // 8. Cụ Hồng than
    { tu: cau(7),
      ve(t) {
        nha(t);
        dung(N.VAN_MINH, 640, .95, t, [K(cau(7), 'buong', 'thuong'), K(song, 'buong', 'do_nguoi')]);
        dung(N.CU_HONG, 1080, 1, t, [K(cau(7), 'buong', 'buon'), K(than, 'gio_hai_tay', 'buon'), K(song, 'xiu', 'buon')]);
        ba_pho(t, 1550, [K(cau(7), 'buong', 'thuong')]);
      },
      chu(t) {
        chu('“Ốm nặng lắm…”', 500, 220, 80, t, than + .2, { giua: true });
        chu('hơn 80 tuổi', 1430, 180, 90, t, tam, { giua: true });
        chu('“…mà cứ sống mãi”', 1430, 290, 76, t, song, { giua: true });
      } },
    // 9. Xuân chen vào
    { tu: cau(8),
      ve(t) {
        nha(t);
        dung(N.VAN_MINH, 1300, .9, t, [K(cau(8), 'buong', 'thuong'), K(chen + .3, 'giat_minh', 'ngac_nhien'), K(tron, 'buong', 'do_nguoi')]);
        dung(N.CU_HONG, 1620, .92, t, [K(cau(8), 'buong', 'buon'), K(chen + .5, 'buong', 'ngac_nhien')]);
        const x = lerp(-150, 620, ss((t - cau(8)) / (chen - cau(8) + .4)));
        dung(N.XUAN_AU, x, 1.1, t, [K(cau(8), 'buong', 'thuong'), K(chen, 'gio_hai_tay', 'dac_y'), K(suyen, 'gio_mot', 'me'), K(da, 'vay', 'me'), K(tron, 'chong_nanh', 'dac_y')]);
        the_chu(t, suyen, 'suyễn', 900, 200, 300, 72);
        the_chu(t, da, 'đau dạ dày', 990, 350, 440, 72, .05);
      },
      chu(t) { chu('trơn như cái máy', 420, 160, 80, t, tron, { giua: true }); } },
    // 10. Hồi ức: thổi loa cho vua thuốc
    { tu: cau(9),
      ve(t) {
        R.duong_pho(t);
        const q = Math.sin((t - cau(9)) * 8);
        dung(N.XUAN_HE, 760, 1.15, t, [K(cau(9), 'buong', 'thuong'), K(mn, 'gio_mot', 'me'), K(loaT, 'cam_loa', 'me')],
          { cam: P => { if (t > mn && t < loaT) R.mat_na(P.tp[1][0] + 10, P.tp[1][1] - 30, .9); if (t > loaT) R.loa(-40, -410, 1.1, .1 + .06 * q); } });
        if (t > vua - .2) dung(N.VICTOR_BAN, lerp(1900, 1450, ss((t - vua + .2) / .5)), 1, t, [K(cau(9), 'chong_nanh', 'dac_y')]);
      },
      chu(t) {
        chu('hồi ức: đồ hề Sác-lô', 360, 190, 76, t, hoi, { giua: true });
        chu('ông vua thuốc lậu', 1450, 260, 72, t, vua, { giua: true });
      } },
    // 11. Cái loa cần nhớ
    { tu: cau(10),
      ve(t) {
        R.duong_pho(t);
        bat(t, cau(10), 1040, 560, () => R.loa(0, 0, 2.4, .08));
        if (t > cai) net(Array.from({ length: 37 }, (_, i) => [890 + 340 * Math.cos(i / 36 * 6.6 - 2), 560 + 230 * Math.sin(i / 36 * 6.6 - 2)]), 10, clamp((t - cai) / .4));
      },
      chu(t) { chu('cái loa đây!', 960, 220, 110, t, cai, { giua: true }); } },
    // 12. Văn Minh đỡ lời
    { tu: cau(11),
      ve(t) {
        nha(t);
        dung(N.XUAN_AU, 520, 1, t, [K(cau(11), 'chong_nanh', 'dac_y'), K(sv, 'buong', 'ngac_nhien'), K(ban, 'buong', 'do_nguoi')]);
        dung(N.VAN_MINH, lerp(1200, 900, ss((t - cau(11)) / .5)), 1, t, [K(cau(11), 'buong', 'so'), K(doLoi, 'vay', 'me')]);
        dung(N.CU_HONG, 1520, .95, t, [K(cau(11), 'buong', 'thuong'), K(sv, 'buong', 'ngac_nhien'), K(ban + .3, 'cam', 'me')]);
      },
      chu(t) {
        chu('“Sinh viên trường thuốc,', 960, 100, 76, t, sv, { giua: true });
        chu('bạn con.”', 960, 195, 76, t, ban, { giua: true });
      } },
    // 13. Đậu khỏi thi
    { tu: cau(12),
      ve(t) {
        nha(t);
        dung(N.XUAN_AU, 560, 1.2, t, [K(cau(12), 'buong', 'thuong'), K(dau, 'chong_nanh', 'dac_y'), K(thi + .2, 'vay', 'me')]);
        bat(t, dau, 1280, 520, () => { rotate(.04); R.to_giay(0, 0, 640, 360, ['SINH VIÊN', 'TRƯỜNG THUỐC'], { co: 76 }); });
      },
      chu(t) {
        chu('hạng mới', 1280, 240, 90, t, dau, { giua: true });
        chuDo('điểm thi: khỏi thi', 1280, 820, 100, t, thi + .1, { giua: true });
      } },
    // 14. Thuốc Thánh đền Bia
    { tu: cau(13),
      ve(t) {
        if (t < xin) { nha(t); cu_to(700, t, [K(cau(13), 'buong', 'thuong'), K(tin, 'cam', 'me')]); return; }
        R.den_bia(t);
        const x = lerp(1180, 800, ss((t - xin) / 1.4));
        bong(x, 946, 210);
        ng(N.XUAN_AU, x, 944 - (t < xin + 1.4 ? 8 * Math.abs(Math.sin(t * 9)) : 0), 1, t, [K(xin, 'cam', 'thuong'), K(laX, 'cam', 'me')], { cam: () => R.chai_nuoc(0, -210) });
      },
      chu(t) {
        chu('thuốc Thánh đền Bia', 700, 220, 84, t, den, { giua: true });
        chu('người đi xin: Xuân', 700, 340, 72, t, laX, { giua: true });
      } },
    // 15. Trong thuốc có gì
    { tu: cau(14),
      ve(t) {
        nha(t);
        shape(rr(330, 260, 1260, 650, 24), { fill: '#FBF7EA', lw: 8 });
        bat(t, chai, 660, 740, () => { scale(2.2); R.chai_nuoc(0, 0); });
        bat(t, la, 1250, 720, () => R.la_thai_lai(0, 0, 2.6));
      },
      chu(t) {
        chu('“THUỐC”', 960, 180, 100, t, cau(14) + .1, { giua: true });
        chu('1 chai nước ruộng', 660, 850, 68, t, chai, { giua: true });
        chu('mấy lá thài lài', 1250, 850, 68, t, la, { giua: true });
      } },
    // 16. Cụ tổ khỏi hẳn
    { tu: cau(15),
      ve(t) {
        nha(t);
        if (t < khoi) cu_to(760, t, [K(cau(15), 'buong', 'lo_mo')]);
        else dung(N.CU_TO, 760, 1.05, t, [K(khoi, 'gio_hai_tay', 'me'), K(cong, 'chi_tay', 'me')], { quay: -1 });
        dung(N.XUAN_AU, 1330, 1.05, t, [K(cau(15), 'buong', 'so'), K(khoi, 'buong', 'ngac_nhien'), K(cong + .2, 'chong_nanh', 'dac_y')]);
        bat(t, cong + .2, 1620, 360, () => V.huy_chuong(0, 0, 2.2));
      },
      chu(t) {
        chu('khỏi hẳn!', 400, 200, 120, t, khoi, { giua: true });
        chu('công của: Xuân', 1350, 170, 90, t, cong, { giua: true });
      } },
    // 17. Quan đốc
    { tu: cau(16),
      ve(t) {
        nha(t);
        dung(N.XUAN_AU, 960, 1.05, t, [K(cau(16), 'chong_nanh', 'dac_y'), K(moi, 'buong', 'dac_y'), K(han, 'vay', 'me')]);
        R.ban_an(960, 790);
        dung(N.DAN, 420, .9, t, [K(cau(16), 'buong', 'thuong'), K(moi, 'dua_ra', 'me')]);
        dung(N.BA_VU, 1500, .9, t, [K(cau(16), 'buong', 'thuong'), K(han, 'cam', 'me')]);
        the_chu(t, doc, 'hạng mới: quan đốc', 960, 180, 760, 84);
      },
      chu(t) { chu('“Hân hạnh quá!”', 420, 330, 72, t, han, { giua: true }); } },
    // 18. Văn Minh oán
    { tu: cau(17),
      ve(t) {
        nha(t);
        dung(N.VAN_MINH, 420, 1.1, t, [K(cau(17), 'buong', 'thuong'), K(oan, 'chong_nanh', 'gian')]);
        dung(N.CU_TO, 1120, .95, t, [K(cau(17), 'buong', 'thuong'), K(cuu, 'gio_hai_tay', 'me')]);
        dung(N.XUAN_AU, 1550, 1, t, [K(cau(17), 'buong', 'thuong'), K(cuu + .3, 'vay', 'me')]);
      },
      chu(t) {
        chu('Văn Minh: oán', 420, 170, 90, t, oan, { giua: true });
        chu('tội: cứu sống ông nội', 1330, 200, 76, t, cuu, { giua: true });
      } },
    // 19. Há miệng mắc quai: cái quai da nối miệng Văn Minh với tấm bằng
    { tu: cau(18),
      ve(t) {
        nha(t);
        dung(N.VAN_MINH, 560, 1.2, t, [K(cau(18), 'buong', 'gian'), K(noiRa, 'cam', 'so'), K(mom, 'buong', 'ngac_nhien'), K(quai, 'gio_hai_tay', 'so')]);
        bat(t, bang, 1350, 500, () => { rotate(.03); R.to_giay(0, 0, 600, 340, ['BẰNG', 'TRƯỜNG THUỐC'], { co: 72 }); });
        if (t > quai) net(Array.from({ length: 24 }, (_, i) => { const u = i / 23; return [lerp(552, 1055, u), lerp(412, 520, u) + 170 * Math.sin(u * Math.PI)]; }), 20, clamp((t - quai) / .3), '#6B4A2E');
      },
      chu(t) {
        chu('người cấp: Văn Minh', 1350, 220, 76, t, bang + .4, { giua: true });
        chuDo('con dấu: cái mồm', 1350, 800, 96, t, mom + .1, { giua: true });
      } },
    // 20. Ông phán dặn thêm
    { tu: cau(20),
      ve(t) {
        nha(t);
        dung(N.XUAN_AU, 700, 1.1, t, [K(cau(20), 'buong', 'thuong'), K(truoc, 'buong', 'do_nguoi')]);
        dung(N.ONG_PHAN, lerp(1500, 1120, ss((t - cau(20)) / 1.2)), 1.05, t, [K(cau(20), 'buong', 'thuong'), K(nho, 'cam_loa', 'lo_mo')]);
      },
      chu(t) {
        chu('ông phán dặn thêm', 1420, 180, 76, t, dan, { giua: true });
        chu('nói trước cụ Hồng', 440, 180, 72, t, truoc, { giua: true });
        chu('hay cụ tổ', 440, 280, 72, t, hay, { giua: true });
      } },
    // 21. Ông phán tính trước
    { tu: cau(21),
      ve(t) {
        nha(t);
        dung(N.ONG_PHAN, 960, 1.2, t, [K(cau(21), 'cam', 'lo_mo')]);
      },
      chu(t) {
        chu('ông phán tính trước', 420, 300, 76, t, tinh, { giua: true });
        chu('ai cũng có tiền', 1500, 300, 76, t, tien, { giua: true });
      } },
    // 22. Xuân nhận lời
    { tu: cau(22),
      ve(t) {
        nha(t);
        dung(N.XUAN_AU, 720, 1.15, t, [K(cau(22), 'buong', 'so'), K(doa, 'buong', 'buon'), K(hua, 'xiu', 'buon')]);
        dung(N.ONG_PHAN, 1260, 1.05, t, [K(cau(22), 'buong', 'thuong'), K(doa, 'chi_tay', 'gian'), K(hua + .3, 'buong', 'thuong')]);
      },
      chu(t) {
        chu('“Thế là giết người!”', 380, 180, 76, t, giet, { giua: true });
        chu('doạ: mất việc', 1530, 180, 76, t, doa, { giua: true });
        chu('Xuân hứa làm', 990, 180, 72, t, hua, { giua: true });
      } },
  ];
}
