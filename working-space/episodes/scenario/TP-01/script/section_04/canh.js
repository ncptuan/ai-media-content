// Phần 4: từ "sinh viên trường thuốc" tới "quan đốc". Cụ Hồng, cụ tổ ốm, Xuân đọc vẹt, thuốc Thánh, lời ông phán dặn.
// Cả phần đăng riêng trên TikTok nên cảnh nào cũng có doc và đặt chỗ bằng o(ngang, dọc). Không đùa về cái chết, về đạo; ba câu cuối gần như đứng yên, không chữ đỏ.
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
    { tu: 0, doc: [920, .93],
      ve(t, o) {
        nha(t);
        dung(N.VAN_MINH, o(720, 750), .9, t, [K(0, 'buong', 'thuong'), K(cuH, 'buong', 'ngac_nhien')]);
        dung(N.BA_VAN_MINH, o(990, 970), .9, t, [K(0, 'buong', 'thuong'), K(tim, 'buong', 'ngac_nhien')]);
        ba_pho(t, o(370, 530), [K(0, 'buong', 'thuong'), K(bp, 'buong', 'me')]);
        if (t > cuH - .4) dung(N.CU_HONG, lerp(o(1900, 1650), o(1470, 1210), ss((t - cuH + .4) / 1.2)), .92, t, [K(0, 'buong', 'thuong'), K(tim, 'gio_mot', 'thuong')]);
      },
      chu(t, o) {
        chu('nhà bà Phó', o(380, 240), o(220, 500), 80, t, bp, { giua: true });
        chu('cụ Hồng', o(1470, 750), o(160, 640), 90, t, cuH, { giua: true });
        chu('bố của Văn Minh', o(1470, 730), o(260, 750), o(68, 62), t, bo, { giua: true });
      } },
    // 2. Mùa hè mặc áo bông
    { tu: cau(2), doc: [960, 1.1],
      ve(t, o) {
        nha(t);
        bat(t, he, o(1500, 678), o(300, 31), () => { shape(ell(0, 0, 90, 90), { fill: '#E9CF72', lw: 7 }); for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5 + t * .6; stroke([[Math.cos(a) * 115, Math.sin(a) * 115], [Math.cos(a) * 165, Math.sin(a) * 165]], 9, { line: '#D9A441' }); } });
        dung(N.CU_HONG, 960, 1.15, t, [K(cau(2), 'buong', 'thuong'), K(ao, 'cam', 'lo_mo'), K(gia, 'xiu', 'nham')], { cam: () => { if (t > gia) stroke([[70, -240], [96, -6]], 14); } });
        if (t > ao) for (let i = 0; i < 3; i++) { const u = ((t - ao) * .8 + i / 3) % 1, x = [830, 1095, 800][i], y = 420 + i * 60 + u * 120; shape(spline([[x, y - 26], [x + 14, y], [x, y + 12], [x - 14, y]]), { fill: '#BFE3EE', lw: 5 }); }
      },
      chu(t, o) {
        chu('chưa đến 50 tuổi', o(420, 710), o(260, 400), o(84, 68), t, tuoi, { giua: true });
        chu('giữa mùa hè', o(1500, 220), o(560, 710), o(76, 68), t, he, { giua: true });
        chu('vẫn mặc áo bông', o(420, 710), o(400, 520), o(76, 64), t, ao, { giua: true });
      } },
    // 3. Chí lớn: được làm cụ cố
    { tu: cau(3), doc: [960, 1],
      ve(t, o) {
        nha(t);
        dung(N.CU_HONG, o(560, 760), 1.15, t, [K(cau(3), 'xiu', 'thuong'), K(co, 'cam', 'me')]);
        bat(t, chi, o(1250, 980), o(400, 0), () => may(o(420, 380), o(250, 225)));
        the_chu(t, co, 'CỤ CỐ', o(1250, 980), o(430, 45), 400, o(120, 100));
      },
      chu(t, o) {
        chu('chí lớn cả đời', o(1250, 560), o(290, 445), 76, t, chi, { giua: true });
        chuDo('rank mơ ước', o(1250, 560), o(580, 726), 80, t, co + .6, { giua: true });
      } },
    // 4. Biết rồi, khổ lắm, nói mãi
    { tu: cau(4), doc: [960, 1],
      ve(t, o) {
        nha(t);
        dung(N.CU_HONG, o(650, 700), 1.1, t, [K(cau(4), 'buong', 'thuong'), K(biet, 'gio_mot', 'nham'), K(noi, 'vay', 'nham')]);
        dung(N.VAN_MINH, o(1550, 1220), .95, t, [K(cau(4), 'dua_ra', 'ngac_nhien'), K(kho, 'buong', 'do_nguoi'), K(noi, 'xiu', 'buon')], { quay: -1 });
        the_chu(t, biet, 'Biết rồi!', o(1080, 960), o(240, -100), 400, 80);
        the_chu(t, kho, 'Khổ lắm!', o(1170, 1100), o(420, 30), 400, 80, .05);
        the_chu(t, noi, 'Nói mãi!', o(1060, 980), o(600, 160), 400, 80);
      },
      chu(t, o) { chu('câu cửa miệng', o(320, 540), o(200, 320), 72, t, cau(4) + .3, { giua: true }); } },
    // 5. Cụ tổ đang ốm
    { tu: cau(5), doc: [960, 1.15],
      ve(t, o) {
        nha(t);
        cu_to(960, t, [K(cau(5), 'buong', 'lo_mo'), K(om, 'xiu', 'nham')]);
      },
      chu(t, o) {
        chu('cụ tổ', o(420, 540), o(330, 520), 110, t, cuTo, { giua: true });
        chu('ông nội Văn Minh', o(420, 540), o(450, 650), 72, t, ong, { giua: true });
        chu('đang ốm', o(1500, 540), o(380, 800), 96, t, om, { giua: true });
      } },
    // 6. Tờ giấy ở chưởng khế
    { tu: cau(6), doc: [960, 1],
      ve(t, o) {
        nha(t);
        cu_to(o(480, 960), t, [K(cau(6), 'buong', 'thuong')]);
        bat(t, giay, o(1300, 960), o(540, 90), () => R.to_giay(0, 0, o(520, 440), o(620, 460), [], { a: .03 }));
        bat(t, cc, o(1460, 1110), o(750, 245), () => { shape(ell(0, 0, 70, 70), { fill: '#E6C3A8', lw: 6 }); shape(ell(0, 0, 46, 46), { fill: '#E2B7A6', lw: 4 }); });
      },
      chu(t, o) {
        chu('giấy chưởng khế', o(1300, 540), o(140, 320), 84, t, giay + .2, { giua: true });
        chu('≈ công chứng', o(1300, 540), o(990, 950), 68, t, cc, { giua: true });
      } },
    // 7. Cụ mất mới được chia
    { tu: chiKhi, doc: [960, 1],
      ve(t, o) {
        nha(t);
        shape(rr(o(200, 540), o(420, 80), o(1520, 840), o(500, 850), 24), { fill: '#FBF7EA', lw: 8 });
        for (let i = 0; i < 12; i++) bat(t, i < 2 ? chiKhi + .2 + i * .15 : noc + (i - 2) * .09, o(390 + (i % 6) * 228, 720 + (i % 3) * 240), o(640 + Math.floor(i / 6) * 230, 270 + Math.floor(i / 3) * 210), () => R.nha_nho(0, 0, 1.15));
        if (t > chia) for (let i = 0; i < o(6, 3); i++) V.xu(o(390 + i * 228, 720 + i * 240), o(690, 292), o(26, 16));
      },
      chu(t, o) {
        if (o(true, false)) chu('cụ mất → con cháu mới được chia', 960, 190, 80, t, chiKhi + .2, { giua: true });
        else {
          chu('cụ mất → con cháu', 540, 390, 80, t, chiKhi + .2, { giua: true });
          chu('mới được chia', 540, 480, 80, t, chia, { giua: true });
        }
        chu('tiền lợi: mấy chục nóc nhà', o(960, 540), o(320, 570), o(72, 64), t, noc, { giua: true });
      } },
    // 8. Cụ Hồng than
    { tu: cau(7), doc: [960, 1],
      ve(t, o) {
        nha(t);
        dung(N.VAN_MINH, o(640, 690), .95, t, [K(cau(7), 'buong', 'thuong'), K(song, 'buong', 'do_nguoi')]);
        dung(N.CU_HONG, o(1080, 960), 1, t, [K(cau(7), 'buong', 'buon'), K(than, 'gio_hai_tay', 'buon'), K(song, 'xiu', 'buon')]);
        ba_pho(t, o(1550, 1230), [K(cau(7), 'buong', 'thuong')]);
      },
      chu(t, o) {
        chu('“Ốm nặng lắm…”', o(500, 540), o(220, 420), 80, t, than + .2, { giua: true });
        chu('hơn 80 tuổi', o(1430, 540), o(180, 560), 90, t, tam, { giua: true });
        chu('“…mà cứ sống mãi”', o(1430, 540), o(290, 680), 76, t, song, { giua: true });
      } },
    // 9. Xuân chen vào
    { tu: cau(8), doc: [960, 1],
      ve(t, o) {
        nha(t);
        dung(N.VAN_MINH, o(1300, 1040), .9, t, [K(cau(8), 'buong', 'thuong'), K(chen + .3, 'giat_minh', 'ngac_nhien'), K(tron, 'buong', 'do_nguoi')]);
        dung(N.CU_HONG, o(1620, 1270), .92, t, [K(cau(8), 'buong', 'buon'), K(chen + .5, 'buong', 'ngac_nhien')]);
        const x = lerp(o(-150, 250), o(620, 700), ss((t - cau(8)) / (chen - cau(8) + .4)));
        dung(N.XUAN_AU, x, 1.1, t, [K(cau(8), 'buong', 'thuong'), K(chen, 'gio_hai_tay', 'dac_y'), K(suyen, 'gio_mot', 'me'), K(da, 'vay', 'me'), K(tron, 'chong_nanh', 'dac_y')]);
        the_chu(t, suyen, 'suyễn', o(900, 840), o(200, 10), 300, 72);
        the_chu(t, da, 'đau dạ dày', o(990, 1040), o(350, 145), 440, 72, .05);
      },
      chu(t, o) { chu('trơn như cái máy', o(420, 540), o(160, 390), 80, t, tron, { giua: true }); } },
    // 10. Hồi ức: thổi loa cho vua thuốc
    { tu: cau(9), doc: [960, 1],
      ve(t, o) {
        R.duong_pho(t);
        const q = Math.sin((t - cau(9)) * 8);
        dung(N.XUAN_HE, o(760, 750), 1.15, t, [K(cau(9), 'buong', 'thuong'), K(mn, 'gio_mot', 'me'), K(loaT, 'cam_loa', 'me')],
          { cam: P => { if (t > mn && t < loaT) R.mat_na(P.tp[1][0] + 10, P.tp[1][1] - 30, .9); if (t > loaT) R.loa(-40, -410, 1.1, .1 + .06 * q); } });
        if (t > vua - .2) dung(N.VICTOR_BAN, lerp(o(1900, 1650), o(1450, 1200), ss((t - vua + .2) / .5)), 1, t, [K(cau(9), 'chong_nanh', 'dac_y')]);
      },
      chu(t, o) {
        chu('hồi ức: đồ hề Sác-lô', o(360, 540), o(190, 480), 76, t, hoi, { giua: true });
        chu('ông vua thuốc lậu', o(1450, 660), o(260, 630), 72, t, vua, { giua: true });
      } },
    // 11. Cái loa cần nhớ
    { tu: cau(10), doc: [960, 1],
      ve(t, o) {
        R.duong_pho(t);
        bat(t, cau(10), o(1040, 1110), o(560, 240), () => R.loa(0, 0, 2.4, .08));
        if (t > cai) net(Array.from({ length: 37 }, (_, i) => [o(890, 960) + 340 * Math.cos(i / 36 * 6.6 - 2), o(560, 240) + 230 * Math.sin(i / 36 * 6.6 - 2)]), 10, clamp((t - cai) / .4));
      },
      chu(t, o) { chu('cái loa đây!', o(960, 540), o(220, 480), 110, t, cai, { giua: true }); } },
    // 12. Văn Minh đỡ lời
    { tu: cau(11), doc: [960, 1],
      ve(t, o) {
        nha(t);
        dung(N.XUAN_AU, o(520, 690), 1, t, [K(cau(11), 'chong_nanh', 'dac_y'), K(sv, 'buong', 'ngac_nhien'), K(ban, 'buong', 'do_nguoi')]);
        dung(N.VAN_MINH, lerp(o(1200, 1100), o(900, 950), ss((t - cau(11)) / .5)), 1, t, [K(cau(11), 'buong', 'so'), K(doLoi, 'vay', 'me')]);
        dung(N.CU_HONG, o(1520, 1220), .95, t, [K(cau(11), 'buong', 'thuong'), K(sv, 'buong', 'ngac_nhien'), K(ban + .3, 'cam', 'me')]);
      },
      chu(t, o) {
        chu('“Sinh viên trường thuốc,', o(960, 540), o(100, 500), o(76, 72), t, sv, { giua: true });
        chu('bạn con.”', o(960, 540), o(195, 600), o(76, 72), t, ban, { giua: true });
      } },
    // 13. Đậu khỏi thi
    { tu: cau(12), doc: [960, 1],
      ve(t, o) {
        nha(t);
        dung(N.XUAN_AU, o(560, 960), o(1.2, 1.05), t, [K(cau(12), 'buong', 'thuong'), K(dau, 'chong_nanh', 'dac_y'), K(thi + .2, 'vay', 'me')]);
        bat(t, dau, o(1280, 960), o(520, 5), () => { rotate(.04); R.to_giay(0, 0, 640, o(360, 280), ['SINH VIÊN', 'TRƯỜNG THUỐC'], { co: 76 }); });
      },
      chu(t, o) {
        chu('hạng mới', o(1280, 540), o(240, 325), 90, t, dau, { giua: true });
        chuDo('điểm thi: khỏi thi', o(1280, 540), o(820, 765), o(100, 80), t, thi + .1, { giua: true });
      } },
    // 14. Thuốc Thánh đền Bia
    { tu: cau(13), doc: [960, 1],
      ve(t, o) {
        if (t < xin) { nha(t); cu_to(o(700, 960), t, [K(cau(13), 'buong', 'thuong'), K(tin, 'cam', 'me')]); return; }
        push(); translate(o(0, -290), 0); R.den_bia(t); pop();
        const x = lerp(o(1180, 1100), o(800, 790), ss((t - xin) / 1.4));
        bong(x, 946, 210);
        ng(N.XUAN_AU, x, 944 - (t < xin + 1.4 ? 8 * Math.abs(Math.sin(t * 9)) : 0), 1, t, [K(xin, 'cam', 'thuong'), K(laX, 'cam', 'me')], { cam: () => R.chai_nuoc(0, -210) });
      },
      chu(t, o) {
        chu('thuốc Thánh đền Bia', o(700, 540), o(220, 520), 84, t, den, { giua: true });
        chu('người đi xin: Xuân', o(700, 540), o(340, 650), 72, t, laX, { giua: true });
      } },
    // 15. Trong thuốc có gì
    { tu: cau(14), doc: [960, 1],
      ve(t, o) {
        nha(t);
        shape(rr(o(330, 520), o(260, 140), o(1260, 880), o(650, 690), 24), { fill: '#FBF7EA', lw: 8 });
        bat(t, chai, o(660, 740), o(740, 640), () => { scale(2.2); R.chai_nuoc(0, 0); });
        bat(t, la, o(1250, 1180), o(720, 620), () => R.la_thai_lai(0, 0, 2.6));
      },
      chu(t, o) {
        chu('“THUỐC”', o(960, 540), o(180, 560), 100, t, cau(14) + .1, { giua: true });
        chu('1 chai nước ruộng', o(660, 320), o(850, 1280), o(68, 60), t, chai, { giua: true });
        chu('mấy lá thài lài', o(1250, 750), o(850, 1280), o(68, 60), t, la, { giua: true });
      } },
    // 16. Cụ tổ khỏi hẳn
    { tu: cau(15), doc: [960, 1],
      ve(t, o) {
        nha(t);
        if (t < khoi) cu_to(o(760, 740), t, [K(cau(15), 'buong', 'lo_mo')]);
        else dung(N.CU_TO, o(760, 740), 1.05, t, [K(khoi, 'gio_hai_tay', 'me'), K(cong, 'chi_tay', 'me')], { quay: -1 });
        dung(N.XUAN_AU, o(1330, 1180), 1.05, t, [K(cau(15), 'buong', 'so'), K(khoi, 'buong', 'ngac_nhien'), K(cong + .2, 'chong_nanh', 'dac_y')]);
        bat(t, cong + .2, o(1620, 1310), o(360, 140), () => V.huy_chuong(0, 0, 2.2));
      },
      chu(t, o) {
        chu('khỏi hẳn!', o(400, 540), o(200, 470), 120, t, khoi, { giua: true });
        chu('công của: Xuân', o(1350, 540), o(170, 610), 90, t, cong, { giua: true });
      } },
    // 17. Quan đốc
    { tu: cau(16), doc: [960, 1],
      ve(t, o) {
        nha(t);
        dung(N.XUAN_AU, 960, 1.05, t, [K(cau(16), 'chong_nanh', 'dac_y'), K(moi, 'buong', 'dac_y'), K(han, 'vay', 'me')]);
        push(); translate(960, 790); scale(o(1, .75), 1); R.ban_an(0, 0); pop();
        dung(N.DAN, o(420, 640), .9, t, [K(cau(16), 'buong', 'thuong'), K(moi, 'dua_ra', 'me')]);
        dung(N.BA_VU, o(1500, 1275), .9, t, [K(cau(16), 'buong', 'thuong'), K(han, 'cam', 'me')]);
        the_chu(t, doc, 'hạng mới: quan đốc', 960, o(180, 0), 760, 84);
      },
      chu(t, o) { chu('“Hân hạnh quá!”', o(420, 320), o(330, 700), 72, t, han, { giua: true }); } },
    // 18. Văn Minh oán
    { tu: cau(17), doc: [960, 1],
      ve(t, o) {
        nha(t);
        dung(N.VAN_MINH, o(420, 690), 1.1, t, [K(cau(17), 'buong', 'thuong'), K(oan, 'chong_nanh', 'gian')]);
        dung(N.CU_TO, o(1120, 970), .95, t, [K(cau(17), 'buong', 'thuong'), K(cuu, 'gio_hai_tay', 'me')]);
        dung(N.XUAN_AU, o(1550, 1230), 1, t, [K(cau(17), 'buong', 'thuong'), K(cuu + .3, 'vay', 'me')]);
      },
      chu(t, o) {
        chu('Văn Minh: oán', o(420, 540), o(170, 500), 90, t, oan, { giua: true });
        chu('tội: cứu sống ông nội', o(1330, 540), o(200, 630), 76, t, cuu, { giua: true });
      } },
    // 19. Há miệng mắc quai: cái quai da nối miệng Văn Minh với tấm bằng
    { tu: cau(18), doc: [960, 1],
      ve(t, o) {
        nha(t);
        dung(N.VAN_MINH, o(560, 700), 1.2, t, [K(cau(18), 'buong', 'gian'), K(noiRa, 'cam', 'so'), K(mom, 'buong', 'ngac_nhien'), K(quai, 'gio_hai_tay', 'so')]);
        bat(t, bang, o(1350, 1120), o(500, 60), () => { rotate(.03); R.to_giay(0, 0, o(600, 460), o(340, 300), ['BẰNG', 'TRƯỜNG THUỐC'], { co: o(72, 60) }); });
        if (t > quai) net(Array.from({ length: 24 }, (_, i) => { const u = i / 23; return [lerp(o(552, 692), o(1055, 895), u), lerp(412, o(520, 150), u) + 170 * Math.sin(u * Math.PI)]; }), 20, clamp((t - quai) / .3), '#6B4A2E');
      },
      chu(t, o) {
        chu('người cấp: Văn Minh', o(1350, 660), o(220, 400), o(76, 70), t, bang + .4, { giua: true });
        chuDo('con dấu: cái mồm', o(1350, 690), o(800, 865), o(96, 76), t, mom + .1, { giua: true });
      } },
    // 20. Ông phán dặn thêm
    { tu: cau(20), doc: [960, 1],
      ve(t, o) {
        nha(t);
        dung(N.XUAN_AU, o(700, 720), 1.1, t, [K(cau(20), 'buong', 'thuong'), K(truoc, 'buong', 'do_nguoi')]);
        dung(N.ONG_PHAN, lerp(o(1500, 1420), o(1120, 1180), ss((t - cau(20)) / 1.2)), 1.05, t, [K(cau(20), 'buong', 'thuong'), K(nho, 'cam_loa', 'lo_mo')]);
      },
      chu(t, o) {
        chu('ông phán dặn thêm', o(1420, 540), o(180, 470), 76, t, dan, { giua: true });
        chu('nói trước cụ Hồng', o(440, 540), o(180, 590), 72, t, truoc, { giua: true });
        chu('hay cụ tổ', o(440, 540), o(280, 690), 72, t, hay, { giua: true });
      } },
    // 21. Ông phán tính trước
    { tu: cau(21), doc: [960, 1.1],
      ve(t, o) {
        nha(t);
        dung(N.ONG_PHAN, 960, 1.2, t, [K(cau(21), 'cam', 'lo_mo')]);
      },
      chu(t, o) {
        chu('ông phán tính trước', o(420, 540), o(300, 500), 76, t, tinh, { giua: true });
        chu('ai cũng có tiền', o(1500, 540), o(300, 620), 76, t, tien, { giua: true });
      } },
    // 22. Xuân nhận lời
    { tu: cau(22), doc: [960, 1],
      ve(t, o) {
        nha(t);
        dung(N.XUAN_AU, o(720, 710), 1.15, t, [K(cau(22), 'buong', 'so'), K(doa, 'buong', 'buon'), K(hua, 'xiu', 'buon')]);
        dung(N.ONG_PHAN, o(1260, 1180), 1.05, t, [K(cau(22), 'buong', 'thuong'), K(doa, 'chi_tay', 'gian'), K(hua + .3, 'buong', 'thuong')]);
      },
      chu(t, o) {
        chu('“Thế là giết người!”', o(380, 540), o(180, 480), 76, t, giet, { giua: true });
        chu('doạ: mất việc', o(1530, 540), o(180, 600), 76, t, doa, { giua: true });
        chu('Xuân hứa làm', o(990, 540), o(180, 710), 72, t, hua, { giua: true });
      } },
  ];
}
