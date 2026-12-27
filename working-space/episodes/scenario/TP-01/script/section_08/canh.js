// Phần 8: hạng cuối, vĩ nhân. Trận đấu với nhà vô địch Xiêm, lệnh phải thua, diễn văn trên nóc xe, phần thưởng, câu hỏi cuối.
// Cảnh nào cũng có doc và o() cho bản TikTok "Phần 8/8". Chữ đỏ chỉ ở câu 21, 27, 29 (đùa thêm).
// Vua Xiêm, lệnh của chính phủ, chuyện chiến tranh vẽ nghiêm: không chữ đỏ, không tiếng vui, không vẽ lãnh thổ (R10.7).
import { back, ss, lerp } from '/core/lib.js';
import { push, pop, translate, rotate, scale, shape, stroke, ell, spline, rect, rr } from '/styles/scifi-toon/demo/toon.js';
import { chu, chuDo, XAM, NHAT, bong } from './giay.js';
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
const vot = P => V.vot(P.tp[1][0], P.tp[1][1], .25);
// hàng rào cuối sân
const rao = x => { for (let i = 0; i < 11; i++) shape(rect(x - 40 + i * 40, 520 + (i % 2) * 8, 16, 420), { fill: '#C9A06C', lw: 5 }); for (const y of [580, 840]) shape(rect(x - 56, y, 450, 20), { fill: '#B58B58', lw: 5 }); };
// xe hơi bà Phó, Xuân đứng trên nóc (nóc ở y - 320 * .9)
const XE = 1000, NOC = XE - 288;
// đám đông hạ thấp 70 px để còn thấy chiếc xe hơi Xuân đứng lên
const dam_dong = (t, ho) => { push(); translate(0, 70); V.dam_dong(t, ho); pop(); };
const tren_xe = (t, x, khoa) => { R.xe_hoi(x, XE, .9); ng(N.XUAN_DON_VUA, x, NOC, .9, t, khoa); };
const chim = (x, y, t) => {   // chim câu giấy
  push(); translate(x, y + 8 * Math.sin(t * 3)); shape(spline([[-70, 10], [-20, -24], [40, -20], [70, -40], [86, -22], [58, 14], [0, 28]]), { fill: '#FBF7EA', lw: 6 });
  shape([[-16, -14], [6, -86 - 14 * Math.sin(t * 6)], [34, -12]], { fill: '#FBF7EA', lw: 5 }); stroke([[84, -22], [108, -14]], 5); pop();
};
const ve_vao = (x, y, a) => { push(); translate(x, y); rotate(a); shape(rr(-210, -110, 420, 220, 16), { fill: '#EFE3C0', lw: 8 }); stroke([[140, -106], [140, 106]], 4, { line: XAM }); pop(); };

export function CANH({ luc, cau }) {
  const nguoiXem = luc(1, 'ba nghìn'), veRe = luc(1, 'vé hạng'), lan = luc(2, 'ba mươi'), trong = luc(2, 'trong người');
  const nhat = luc(3, 'nhặt banh'), voDich = luc(3, 'nhà vô địch'), sec1 = luc(3, 'sáu một'), thua2 = luc(4, 'thua');
  const yeu = luc(5, 'yếu thế'), vua = luc(5, 'vua Xiêm'), banDo = luc(5, 'bản đồ');
  const lenh = luc(6, 'ra lệnh'), thuaNgay = luc(6, 'phải thua'), bu = luc(6, 'được bù');
  const thang = luc(7, 'thắng Xiêm'), chien = luc(7, 'chiến tranh');
  const goi = luc(8, 'thua đi'), nhuong = luc(8, 'nhường'), chet = luc(8, 'được thì');
  const bay7 = luc(9, 'bảy đều'), bay8 = luc(9, 'bảy tám');
  const lop = luc(10, 'lốp'), hang = luc(10, 'hàng rào'), chin = luc(11, 'bảy chín');
  const no = luc(12, 'nổ'), quoc = luc(12, 'quốc'), bo = luc(12, 'về nhà');
  const treo = luc(13, 'trèo'), nhac = luc(13, 'nhắc');
  const kem = luc(14, 'không phải');
  const hySinh = luc(15, 'hy sinh'), danhVong = luc(15, 'danh vọng'), hoaBinh = luc(15, 'hoà bình');
  const mi16 = luc(16, 'mi'), nan = luc(16, 'nạn');
  const goiMi = luc(17, 'là mi'), phuc = luc(17, 'càng bị');
  const phuc2 = luc(17, 'phục');
  const loaT = luc(18, 'thổi loa'), rap = luc(18, 'rạp hát'), sanLon = luc(18, 'sân lớn');
  const ho = luc(19, 'Xuân Tóc'), van19 = luc(19, 'vạn tuế'), daiBai = luc(20, 'đại bại');
  const khongAi = luc(21, 'không ai');
  const dacThang = luc(22, 'thua một'), viNhan = luc(22, 'vĩ nhân'), anhHung = luc(22, 'anh hùng');
  const thuong = luc(23, 'thưởng'), boiTinh = luc(23, 'Bắc'), nghiDinh = luc(23, 'nghị định');
  const ga = luc(24, 'gả');
  const moiHoi = luc(25, 'mời'), chui = luc(25, 'câu chửi'), tuDien = luc(25, 'tự điển');
  const haLuu = luc(27, 'hạ lưu'), tuVung = luc(27, 'từ vựng');
  const thay = luc(28, 'thầy số'), thang5 = luc(28, 'năm tháng'), doan = luc(28, 'đoán');
  const hao = luc(29, 'hào'), re = luc(29, 'rẻ');
  const phan = luc(30, 'Ông phán'), chuc = luc(30, 'chúc'), chungThuy = luc(30, 'chung thủy');
  const viSao = luc(31, 'vì sao'), thanhVN = luc(31, 'vĩ nhân');
  const can = luc(32, 'chính phủ'), ke = luc(32, 'biết kể'), suHS = luc(32, 'sự hy sinh');
  const cao = luc(33, 'leo cao'), keo = luc(33, 'kéo nó'), loi = luc(33, 'được lợi');
  const baChu = luc(34, 'Bà chủ'), tiem = luc(34, 'tiệm may'), opn = luc(34, 'ông phán'), cp = luc(34, 'chính phủ');
  const khon = luc(35, 'khôn'), dungLuc = luc(35, 'đúng lúc'), canNo = luc(35, 'cần nó');

  return [
    // 1. Sân đông, vé ba đồng
    { tu: 0, doc: [960, 1.02],
      ve(t, o) {
        R.khan_dai(t); V.san_quan_vot();
        dung(N.XUAN_DON_VUA, o(620, 700), 1.05, t, [K(0, 'gio_mot', 'thuong'), K(nguoiXem, 'gio_mot', 'ngac_nhien')], { cam: vot });
        dung(N.QUAN_QUAN_XIEM, o(1320, 1220), 1.05, t, [K(0, 'gio_mot', 'thuong'), K(veRe, 'gio_mot', 'dac_y')], { cam: vot });
      },
      chu(t, o) {
        chu('hơn 3.000 người xem', o(540, 540), o(90, 400), 80, t, nguoiXem, G);
        chu('vé rẻ nhất: 3 đồng', o(1390, 540), o(90, 510), 80, t, veRe, G);
      } },
    // 2. Một vé so với tiền trong người hôm vào bóp
    { tu: cau(2), doc: [960, 1.02],
      ve(t, o) {
        dung(N.XUAN, o(400, 660), 1.15, t, [K(cau(2), 'buong', 'thuong'), K(lan, 'buong', 'ngac_nhien'), K(trong, 'xiu', 'buon')]);
        bat(t, cau(2) + .2, o(1380, 1080), o(480, 200), () => ve_vao(0, 0, .06));
        for (let i = 0; i < 9; i++) if (t > trong + i * .08) V.xu(o(690, 1080) + (i % 3) * 62, 900 - Math.floor(i / 3) * 46, 30);
      },
      chu(t, o) {
        chu('1 vé: 3 đồng', o(1350, 642), o(505, 770), 72, t, cau(2) + .5, G);
        chu('gấp 33 lần!', o(1350, 540), o(230, 470), 104, t, lan, G);
        chu('tiền hôm vào bóp', o(760, 720), o(720, 1250), 68, t, trong, G);
        chu('(mình tính ra)', o(1380, 540), o(700, 580), 64, t, lan + .5, { giua: true, mau: XAM });
      } },
    // 3. Séc một 6-1, séc hai thua
    { tu: cau(3), doc: [960, 1.02],
      ve(t, o) {
        R.khan_dai(t, t > sec1 && t < thua2 ? .7 : 0); V.san_quan_vot();
        V.bang_ty_so(960, o(380, 420), t > sec1 - .1 ? '6' : '0', t > sec1 - .1 ? '1' : '0');
        dung(N.XUAN_DON_VUA, o(520, 600), o(1.05, .95), t, [K(cau(3), 'gio_mot', 'thuong'), K(sec1, 'gio_mot', 'me'), K(thua2, 'xiu', 'buon')], { cam: vot });
        dung(N.QUAN_QUAN_XIEM, o(1400, 1300), o(1.05, .95), t, [K(cau(3), 'gio_mot', 'thuong'), K(sec1, 'xiu', 'so'), K(thua2, 'gio_mot', 'dac_y')], { cam: vot });
      },
      chu(t, o) {
        chu('thằng nhặt banh ngày nào', o(520, 540), o(90, 390), 76, t, nhat, G);
        chu('gặp vô địch Xiêm', o(1420, 540), o(90, 490), 76, t, voDich, G);
        chu('séc 1: thắng', o(700, 540), o(1030, 590), 76, t, sec1, G);
        chu('séc 2: thua', o(1220, 540), o(1030, 690), 76, t, thua2, G);
      } },
    // 4. Vua Xiêm lôi bản đồ ra ngắm (nghiêm)
    { tu: cau(5), doc: [960, 1.02],
      ve(t, o) {
        R.khan_dai(t); V.san_quan_vot();
        dung(N.QUAN_QUAN_XIEM, o(480, 650), .95, t, [K(cau(5), 'xiu', 'buon')]);
        if (t > vua - .3) dung(N.VUA_XIEM, o(1340, 1055), 1.08, t, [K(cau(5), 'buong', 'thuong'), K(banDo, 'dua_ra', 'lo_mo')], { cam: () => { if (t > banDo) { push(); translate(262, -300); scale(.65); R.cuon_giay(0, 0, ss((t - banDo) / .6)); pop(); } } });
      },
      chu(t, o) {
        chu('đối thủ yếu thế', o(460, 540), o(90, 370), 76, t, yeu, G);
        chu('vua Xiêm', o(1420, 540), o(90, 470), 76, t, vua, G);
        chu('ngắm “bản đồ” đòi đất', o(960, 540), o(1030, 570), 76, t, banDo, G);
      } },
    // 5. Chính phủ Tây lẫn ta ra lệnh
    { tu: cau(6), doc: [960, 1.02],
      ve(t, o) {
        R.tong_cuc();
        dung(N.QUAN_HAU, o(440, 640), 1.05, t, [K(cau(6), 'buong', 'thuong'), K(lenh, 'dua_ra', 'gian')]);
        dung(N.QUAN_TA, o(1480, 1280), 1.05, t, [K(cau(6), 'buong', 'thuong'), K(lenh, 'chi_tay', 'gian')]);
        bat(t, thuaNgay, 960, o(640, 420), () => R.to_giay(0, 0, o(420, 340), 230, ['PHẢI THUA', 'NGAY'], { co: 72, a: -.04 }));
      },
      chu(t, o) {
        chu('trong truyện', o(280, 540), o(90, 380), 68, t, cau(6) + .2, G);
        chu('lệnh từ cả Tây lẫn ta', o(1100, 540), o(90, 490), 80, t, lenh, G);
        chu('bù hậu hĩ', o(960, 540), o(860, 600), 76, t, bu, G);
      } },
    // 6. Thắng thì sinh chiến tranh (nghiêm)
    { tu: cau(7), doc: [960, 1.02],
      ve(t, o) {
        V.san_quan_vot();
        dung(N.XUAN_DON_VUA, o(560, 660), 1.1, t, [K(cau(7), 'gio_mot', 'thuong'), K(chien - .2, 'buong', 'so')], { cam: P => { if (t < chien - .2) vot(P); } });
        push(); translate(o(1340, 1240), 600); scale(o(1.3, 1)); R.cuon_giay(0, 0, ss((t - cau(7)) / 1.2)); pop();
      },
      chu(t, o) {
        chu('thắng quần vợt…', o(560, 540), o(150, 420), 84, t, thang, G);
        chu('…sợ chiến tranh', o(1340, 540), o(300, 540), 84, t, chien, G);
      } },
    // 7. Ông bầu gọi: thua đi
    { tu: cau(8), doc: [960, 1.02],
      ve(t, o) {
        R.khan_dai(t); V.san_quan_vot();
        dung(N.VAN_MINH, o(520, 680), 1.08, t, [K(cau(8), 'cam_loa', 'so'), K(chet, 'gio_hai_tay', 'so')], { cam: P => { if (t < chet) R.loa(P.tt[1][0], P.tt[1][1], .7, 3.14); } });
        dung(N.XUAN_DON_VUA, o(1300, 1240), 1.08, t, [K(cau(8), 'gio_mot', 'thuong'), K(goi + .3, 'giat_minh', 'ngac_nhien'), K(chet, 'buong', 'so')], { cam: P => { if (t < goi + .3) vot(P); } });
      },
      chu(t, o) {
        chu('“thua đi!”', o(400, 540), o(90, 370), 100, t, goi, G);
        chu('“nhường đi!”', o(960, 540), o(90, 480), 100, t, nhuong, G);
        chu('“được thì chết!”', o(1510, 540), o(90, 590), 92, t, chet, G);
      } },
    // 8. Bảng tỉ số 7-7 rồi 7-8
    { tu: cau(9), doc: [960, 1.05],
      ve(t, o) {
        R.khan_dai(t); V.san_quan_vot();
        V.bang_ty_so(960, o(360, 400), '7', t > bay8 - .1 ? '8' : '7');
        dung(N.XUAN_DON_VUA, o(500, 660), 1, t, [K(cau(9), 'gio_mot', 'lo_mo'), K(bay8, 'xiu', 'lo_mo')], { cam: vot });
        dung(N.QUAN_QUAN_XIEM, o(1420, 1230), 1, t, [K(cau(9), 'gio_mot', 'so'), K(bay8, 'gio_mot', 'dac_y')], { cam: vot });
      },
      chu(t, o) {
        chu('đang 7 đều', o(420, 540), o(90, 400), 80, t, bay7, G);
        chu('rồi 7 – 8', o(1500, 540), o(90, 510), 80, t, bay8, G);
      } },
    // 9. Quả lốp cuối vào hàng rào (lặng)
    { tu: cau(10), doc: [960, 1.02],
      ve(t, o) {
        V.san_quan_vot();
        const hx = o(1360, 1065), k = ss((t - lop) / Math.max(.6, hang - lop + .3));
        rao(hx);
        dung(N.XUAN_DON_VUA, o(520, 680), 1.1, t, [K(cau(10), 'gio_mot', 'lo_mo'), K(lop, 'gio_hai_tay', 'lo_mo'), K(chin, 'xiu', 'buon')], { cam: P => { if (t < chin) vot(P); } });
        V.banh(lerp(o(680, 840), hx + 100, k), lerp(480, 800, k) - 250 * Math.sin(k * Math.PI), 30);
      },
      chu(t, o) {
        chu('lốp… vào hàng rào', o(960, 540), o(120, 420), 80, t, hang, G);
        chu('thua 7 – 9', o(960, 540), o(250, 550), 108, t, chin, G);
      } },
    // 10. Khán đài nổ tung
    { tu: cau(12), doc: [960, 1.02],
      ve(t) {
        R.khan_dai(t, ss((t - no) / .3));
        dung(N.XUAN_DON_VUA, 960, 1, t, [K(cau(12), 'xiu', 'buon'), K(quoc, 'giat_minh', 'so')]);
        dam_dong(t, .8 * ss((t - no) / .3));
      },
      chu(t, o) {
        chu('“quốc sỉ!”', o(440, 540), o(250, 420), 116, t, quoc, G);
        chu('“về nhà bò!”', o(1470, 540), o(250, 560), 108, t, bo, G);
      } },
    // 11. Trèo lên nóc xe, ông bầu nhắc bài
    { tu: cau(13), doc: [960, 1.02],
      ve(t, o) {
        R.duong_pho(t);
        const len = ss((t - treo) / .7), x = o(820, 880);
        R.xe_hoi(x, XE, .9);
        ng(N.XUAN_DON_VUA, x, lerp(944, NOC, len) - 90 * Math.sin(len * Math.PI), .9, t, [K(cau(13), 'gio_hai_tay', 'so'), K(treo + .8, 'buong', 'lo_mo')]);
        dung(N.PHO_DOAN, o(300, 560), .8, t, [K(cau(13), 'buong', 'ngac_nhien')]);
        if (t > nhac - .5) dung(N.VAN_MINH, troi(t, nhac - .5, .5, o(2100, 1700), o(1320, 1310)), .95, t, [K(cau(13), 'cam', 'lo_mo'), K(nhac, 'chi_tay', 'lo_mo')], { cam: () => R.to_giay(0, -225, 130, 100, [], { a: .08 }) });
      },
      chu(t, o) {
        chu('nóc xe bà Phó', o(330, 540), o(160, 420), 72, t, treo, G);
        chu('ông bầu nhắc bài', o(1420, 540), o(260, 530), 72, t, nhac, G);
      } },
    // 12. Ông bầu mào đầu
    { tu: cau(14), doc: [960, 1.02],
      ve(t, o) {
        R.duong_pho(t);
        tren_xe(t, o(1330, 1180), [K(cau(14), 'chong_nanh', 'thuong'), K(kem, 'chong_nanh', 'dac_y')]);
        dung(N.VAN_MINH, o(600, 680), 1.2, t, [K(cau(14), 'cam_loa', 'thuong'), K(kem, 'vay', 'dac_y')], { cam: P => { if (t < kem) R.loa(P.tt[1][0], P.tt[1][1], .7, 3.14); } });
        dam_dong(t, 0);
      },
      chu(t, o) {
        chu('“thua không phải vì kém”', o(620, 540), o(130, 450), 84, t, kem, G);
      } },
    // 13. Diễn văn: hy sinh để giữ hoà bình
    { tu: cau(15), doc: [960, 1.02],
      ve(t, o) {
        R.duong_pho(t);
        tren_xe(t, 960, [K(cau(15), 'chong_nanh', 'dac_y'), K(hySinh, 'gio_mot', 'me'), K(hoaBinh, 'gio_hai_tay', 'me')]);
        if (t > hoaBinh) { chim(o(1420, 1290), 520, t); chim(o(500, 630), 560, t + 1); }
        dam_dong(t, 0);
      },
      chu(t, o) {
        chu('“ta đã hy sinh”', o(440, 540), o(220, 370), 92, t, hySinh, G);
        chu('“danh vọng riêng”', o(1480, 540), o(220, 470), 88, t, danhVong, G);
        chu('“giữ hoà bình”', o(1480, 540), o(350, 565), 92, t, hoaBinh, G);
      } },
    // 14. "tránh cho mi"
    { tu: cau(16), doc: [960, 1.1],
      ve(t) {
        R.duong_pho(t);
        tren_xe(t, 960, [K(cau(16), 'chi_tay', 'dac_y')]);
        dam_dong(t, 0);
      },
      chu(t, o) {
        chu('“mi”', o(460, 290), o(300, 570), 200, t, mi16, { giua: true, nay: true });
        chu('“tránh nạn chiến tranh!”', o(1460, 540), o(260, 400), 80, t, nan, G);
      } },
    // 15. Bị gọi là mi càng phục
    { tu: cau(17), doc: [960, 1.02],
      ve(t) {
        R.duong_pho(t);
        tren_xe(t, 960, [K(cau(17), 'chong_nanh', 'dac_y'), K(phuc2, 'vay', 'me')]);
        dam_dong(t, ss((t - phuc) / .5));
      },
      chu(t, o) {
        chu('mấy nghìn người = “mi”', o(450, 540), o(260, 400), 76, t, goiMi, G);
        chu('càng phục!', o(1480, 540), o(260, 530), 108, t, phuc2, G);
      } },
    // 16. Cái mồm từng thổi loa: hồi ức đồ hề, rồi sân lớn
    { tu: cau(18), doc: [960, 1.02],
      ve(t, o) {
        R.khan_dai(t, t > sanLon ? .5 : 0);
        shape(ell(o(520, 700), 690, o(330, 250), 300), { fill: '#EFE8D6', line: NHAT, lw: 7 });
        ng(N.XUAN_HE, o(590, 760), 944, .85, t, [K(cau(18), 'cam_loa', 'thuong'), K(rap, 'cam_loa', 'dac_y')], { cam: P => R.loa(P.tt[1][0] - 8, P.tt[1][1], .7) });
        dung(N.XUAN_DON_VUA, o(1380, 1230), 1.05, t, [K(cau(18), 'buong', 'thuong'), K(sanLon, 'gio_hai_tay', 'me')]);
      },
      chu(t, o) {
        chu('hồi thổi loa', o(520, 540), o(90, 400), 76, t, loaT, G);
        chu('giờ ra sân lớn', o(1390, 540), o(90, 520), 80, t, sanLon, G);
      } },
    // 17. Đám đông hô vạn tuế
    { tu: cau(19), doc: [960, 1.02],
      ve(t) {
        R.duong_pho(t);
        tren_xe(t, 960, [K(cau(19), 'chong_nanh', 'dac_y'), K(van19, 'gio_hai_tay', 'me')]);
        dam_dong(t, ss((t - ho + .2) / .4));
      },
      chu(t, o) {
        chu('“Xuân Tóc Đỏ vạn tuế!”', o(450, 540), o(230, 420), 72, t, ho, G);
        chu('“Sự đại bại vạn tuế!”', o(1480, 540), o(230, 540), 72, t, daiBai, G);
      } },
    // 18. Lần này không ai bị bắt
    { tu: cau(21), doc: [960, 1.02],
      ve(t, o) {
        R.duong_pho(t);
        dung(N.MIN_DO, o(620, 710), 1.08, t, [K(cau(21), 'buong', 'lo_mo'), K(khongAi, 'vay', 'me')]);
        dung(N.MIN_TOA, o(1300, 1210), 1.08, t, [K(cau(21), 'buong', 'lo_mo'), K(khongAi + .2, 'gio_hai_tay', 'me')]);
      },
      chu(t, o) {
        chu('lần này: không ai bị bắt', o(960, 540), o(100, 420), 80, t, khongAi, G);
        chuDo('vạn tuế hợp pháp', o(960, 540), o(220, 560), 104, t, khongAi + 1, G);
      } },
    // 19. Cụ Hồng khen con rể
    { tu: cau(22), doc: [960, 1.02],
      ve(t, o) {
        R.nha_cu_hong();
        dung(N.CU_HONG, o(720, 750), 1.1, t, [K(cau(22), 'buong', 'thuong'), K(dacThang, 'vay', 'me'), K(anhHung, 'gio_hai_tay', 'me')]);
        dung(N.CU_BA, o(1230, 1180), 1.05, t, [K(cau(22), 'buong', 'thuong'), K(viNhan, 'cam', 'ngac_nhien')]);
      },
      chu(t, o) {
        chu('“thua một cách đắc thắng”', o(960, 540), o(90, 400), o(84, 76), t, dacThang, G);
        chu('“vĩ nhân”', o(360, 540), o(250, 520), 96, t, viNhan, G);
        chu('“anh hùng cứu quốc”', o(1560, 540), o(220, 630), 72, t, anhHung, G);
      } },
    // 20. Tin thưởng huy chương, nghị định chưa thảo
    { tu: cau(23), doc: [960, 1.02],
      ve(t, o) {
        R.tong_cuc();
        dung(N.QUAN_HAU, o(360, 590), 1.02, t, [K(cau(23), 'dua_ra', 'thuong')]);
        dung(N.XUAN_DON_VUA, o(820, 920), 1.02, t, [K(cau(23), 'buong', 'thuong'), K(boiTinh, 'gio_hai_tay', 'me'), K(nghiDinh, 'buong', 'do_nguoi')]);
        dung(N.VAN_MINH, o(1180, 1250), .98, t, [K(cau(23), 'buong', 'thuong'), K(boiTinh, 'vay', 'me'), K(nghiDinh, 'buong', 'lo_mo')]);
        bat(t, boiTinh, o(1610, 740), o(430, 195), () => V.huy_chuong(0, 0, 3));
        bat(t, nghiDinh, o(1610, 1150), o(700, 195), () => R.to_giay(0, 0, 300, 210, [], { a: .05 }));
      },
      chu(t, o) {
        chu('tin: thưởng Bắc đẩu bội tinh', o(640, 540), o(100, 420), 72, t, thuong, G);
        chu('nghị định: chưa thảo', o(1560, 540), o(890, 500), 64, t, nghiDinh + .2, G);
      } },
    // 21. Cụ Hồng nhận lời gả Tuyết
    { tu: cau(24), doc: [960, 1.02],
      ve(t, o) {
        R.nha_cu_hong();
        dung(N.CU_HONG, o(500, 610), 1.05, t, [K(cau(24), 'buong', 'thuong'), K(cau(24) + .5, 'vay', 'dac_y')]);
        dung(N.XUAN_DON_VUA, o(1030, 960), 1.05, t, [K(cau(24), 'buong', 'thuong'), K(ga, 'buong', 'ngac_nhien')]);
        dung(N.TUYET, o(1450, 1300), 1.02, t, [K(cau(24), 'buong', 'thuong'), K(ga, 'cam', 'me')]);
        bat(t, ga, o(1240, 1130), o(280, 330), () => V.tim(0, 0, 2.6));
      },
      chu(t, o) {
        chu('nhận lời gả cô Tuyết', o(700, 540), o(100, 440), 84, t, ga, G);
      } },
    // 22. Hội Khai trí Tiến đức: ghi câu chửi vào tự điển (không đọc câu chửi)
    { tu: cau(25), doc: [960, 1.02],
      ve(t, o) {
        R.nha_cu_hong();
        dung(N.HOI_VIEN, o(520, 650), 1.1, t, [K(cau(25), 'dua_ra', 'me'), K(chui, 'viet', 'dac_y')]);
        dung(N.XUAN_DON_VUA, o(940, 1020), 1.08, t, [K(cau(25), 'buong', 'thuong'), K(moiHoi, 'buong', 'ngac_nhien'), K(tuDien, 'chong_nanh', 'dac_y')]);
        bat(t, chui, o(1480, 1200), o(520, 140), () => V.sach_mo(0, 0, o(.55, .4), () => { for (let i = 0; i < 3; i++) stroke([[50, -120 + i * 70], [110, -150 + i * 70], [160, -115 + i * 70], [220, -145 + i * 70], [300, -125 + i * 70]], 8); }));
      },
      chu(t, o) {
        chu('Hội Khai trí Tiến đức', o(560, 540), o(100, 400), 76, t, moiHoi, G);
        chu('xin vào tự điển', o(1480, 540), o(280, 520), 76, t, tuDien, G);
      } },
    // 23. Từ "hạ lưu" tới xin từ vựng
    { tu: cau(26), doc: [960, 1.02],
      ve(t, o) {
        R.nha_cu_hong();
        dung(N.HOI_VIEN, o(620, 700), 1.15, t, [K(cau(26), 'buong', 'thuong'), K(haLuu, 'buong', 'gian'), K(tuVung, 'dua_ra', 'me')]);
        dung(N.XUAN_DON_VUA, o(1260, 1220), 1.15, t, [K(cau(26), 'buong', 'lo_mo'), K(haLuu, 'xiu', 'buon'), K(tuVung, 'chong_nanh', 'dac_y')]);
      },
      chu(t, o) {
        chu('trước: “hạ lưu”', o(520, 540), o(130, 400), 88, t, haLuu, G);
        chu('giờ: xin từ vựng', o(1380, 540), o(130, 520), 88, t, tuVung, G);
        chuDo('chuyên gia từ vựng', o(960, 540), o(232, 650), o(104, 90), t, tuVung + .45, G);
      } },
    // 24. Ông thầy số: tôi đoán rồi nhé
    { tu: cau(28), doc: [960, 1.02],
      ve(t, o) {
        R.via_he(t);
        R.chieu(o(600, 720), 960, 380);
        dung(N.THAY_SO, o(600, 720), 1.12, t, [K(cau(28), 'buong', 'thuong'), K(doan, 'vay', 'dac_y'), K(hao, 'dua_ra', 'me')]);
        dung(N.XUAN_DON_VUA, o(1260, 1210), 1.08, t, [K(cau(28), 'buong', 'thuong'), K(thang5, 'buong', 'ngac_nhien'), K(re, 'chong_nanh', 'me')]);
        bat(t, hao, o(920, 970), 600, () => V.xu(0, 0, 54));
      },
      chu(t, o) {
        chu('ông thầy số', o(420, 540), o(200, 400), 76, t, thay, G);
        chu('“5 tháng trước đoán rồi”', o(960, 540), o(90, 510), 80, t, thang5, G);
        chu('1 hào', o(920, 550), o(490, 1040), 76, t, hao, G);
        chuDo('lãi đậm!', o(1450, 540), o(180, 650), 112, t, re + .2, G);
      } },
    // 25. Ông phán chúc mừng
    { tu: cau(30), doc: [960, 1.02],
      ve(t, o) {
        R.nha_cu_hong();
        dung(N.ONG_PHAN, o(560, 620), 1.08, t, [K(cau(30), 'buong', 'thuong'), K(chuc, 'cam', 'me')]);
        dung(N.XUAN_DON_VUA, o(1060, 960), 1.05, t, [K(cau(30), 'buong', 'thuong'), K(chungThuy, 'buong', 'do_nguoi')]);
        dung(N.TUYET, o(1460, 1300), 1, t, [K(cau(30), 'buong', 'thuong'), K(chungThuy, 'cam', 'ngac_nhien')]);
      },
      chu(t, o) {
        chu('ông phán thay mặt…', o(560, 540), o(200, 420), 76, t, phan, G);
        chu('chúc vợ chung thủy', o(1280, 540), o(110, 540), 84, t, chungThuy, G);
      } },
    // 26. Vì sao thua mà thành vĩ nhân?
    { tu: cau(31), doc: [960, 1.02],
      ve(t, o) {
        V.san_quan_vot();
        V.bang_ty_so(o(400, 700), o(450, 560), '7', '9');
        dung(N.XUAN_DON_VUA, o(960, 1160), 1.15, t, [K(cau(31), 'buong', 'thuong'), K(thanhVN, 'chong_nanh', 'dac_y')]);
      },
      chu(t, o) {
        chu('thua…', o(400, 540), o(220, 420), 100, t, viSao, G);
        chu('…mà thành vĩ nhân?', o(1460, 540), o(300, 550), 80, t, thanhVN, G);
      } },
    // 27. Trận thua đúng thứ chính phủ cần, kể thành hy sinh
    { tu: cau(32), doc: [960, 1.02],
      ve(t, o) {
        R.tong_cuc();
        dung(N.QUAN_HAU, o(360, 590), 1.02, t, [K(cau(32), 'buong', 'thuong'), K(can, 'vay', 'me')]);
        dung(N.XUAN_DON_VUA, o(1180, 990), 1.08, t, [K(cau(32), 'buong', 'thuong'), K(ke, 'chong_nanh', 'dac_y')]);
        dung(N.VAN_MINH, o(1600, 1330), 1, t, [K(cau(32), 'buong', 'thuong'), K(ke, 'cam_loa', 'dac_y')], { cam: P => { if (t > ke) R.loa(P.tt[1][0], P.tt[1][1], .7, 3.14); } });
        bat(t, ke, o(760, 960), o(600, 110), () => R.to_giay(0, 0, 340, 210, [t > suHS ? 'HY SINH' : 'THUA'], { co: 84, a: -.05 }));
      },
      chu(t, o) {
        chu('đúng thứ đang cần', o(420, 540), o(180, 420), 76, t, can, G);
        chu('trận thua → sự hy sinh', o(1240, 540), o(180, 540), 80, t, suHS, G);
      } },
    // 28. Ai kéo nó lên cũng được lợi
    { tu: cau(33), doc: [1000, 0.75],
      ve(t, o) {
        const k = ss((t - cao) / 1.2), y = lerp(944, 720, k);
        if (k > .02) V.be(960, y, 300, 944 - y);
        ng(N.XUAN_DON_VUA, 960, y, .85, t, [K(cau(33), 'buong', 'thuong'), K(keo, 'gio_hai_tay', 'me'), K(cp, 'chong_nanh', 'dac_y')]);
        for (const [kieu, x, t0] of [[N.PHO_DOAN, o(260, 450), baChu], [N.TYPN, o(560, 650), tiem], [N.ONG_PHAN, o(1360, 1270), opn], [N.QUAN_HAU, o(1660, 1500), cp]]) if (t > t0 - .15) dung(kieu, x, .92, t, [K(cau(33), 'buong', 'thuong'), K(t0 + .1, 'gio_hai_tay', 'dac_y')]);
      },
      chu(t, o) {
        chu('theo mình:', o(260, 540), o(180, 400), 72, t, cau(33) + .2, G);
        chu('ai kéo cũng được lợi', o(960, 540), o(72, 520), 84, t, loi - .4, G);
        chu('bà chủ', o(260, 150), o(310, 970), 68, t, baChu, G);
        chu('tiệm may', o(560, 300), o(310, 890), 68, t, tiem, G);
        chu('ông phán', o(1360, 730), o(310, 970), 68, t, opn, G);
        chu('chính phủ', o(1660, 890), o(310, 890), 68, t, cp, G);
      } },
    // 29. Câu hỏi cho người xem
    { tu: cau(35), doc: [960, 1.02],
      ve(t, o) {
        V.san_quan_vot();
        dung(N.XUAN_DON_VUA, 960, 1.2, t, [K(cau(35), 'buong', 'thuong'), K(khon, 'chong_nanh', 'dac_y'), K(dungLuc, 'buong', 'ngac_nhien'), K(canNo + .3, 'buong', 'lo_mo')]);
      },
      chu(t, o) {
        chu('theo bạn?', o(960, 540), o(80, 370), 96, t, cau(35) + .1, G);
        chu('khôn thật?', o(440, 540), o(400, 470), 100, t, khon, G);
        chu('hay gặp đúng lúc?', o(1500, 540), o(400, 570), 88, t, dungLuc, G);
      } },
  ];
}
