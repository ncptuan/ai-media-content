// Phần 6: một câu nói và một đám tang. Đoạn lặng là câu 6-9 (cụ tổ ngã và mất): ít chuyển động, không chữ đỏ, không tiếng động vui.
// Cảnh nào cũng có doc và o() cho bản TikTok "Phần 6/8".
// Đám tang chỉ vẽ việc người sống làm: không quan tài, không huyệt, không vẽ cụ tổ sau khi mất. Chữ đỏ duy nhất ở câu 19 (đùa thêm).
import { back, clamp, ss, lerp } from '/core/lib.js';
import { g, getM, push, pop, translate, rotate, scale, shape, stroke, spline, rr } from '/styles/scifi-toon/demo/toon.js';
import { chu, chuDo, net, bong } from './giay.js';
import * as V from './do_vat.js';
import * as N from './nhan_vat.js';
import * as R from './vat_rieng.js';

const nay = (t, t0, d = .3) => t < t0 ? 0 : back((t - t0) / d, 2);
const ng = (kieu, x, y, s, t, khoa, o = {}) => N.dien({ kieu, x, y, s, t, khoa, ...o });
const K = (t, the, mat) => ({ t, the, mat });
const bat = (t, t0, x, y, ve) => { if (t < t0) return; push(); translate(x, y); scale(nay(t, t0)); ve(); pop(); };
const dung = (kieu, x, s, t, khoa, o) => { bong(x, 946, 200 * s); ng(kieu, x, 944, s, t, khoa, o); };
const G = { giua: true };

export function CANH({ luc, cau }) {
  const che = luc(1, 'chê'), haLuu = luc(1, 'hạ lưu'), voHoc = luc(1, 'vô học'), banh = luc(1, 'nhặt banh'), loaT = luc(1, 'thổi loa');
  const voCu = luc(2, 'vợ cụ'), cuBa = luc(2, 'cụ bà'), nho = luc(2, 'nhổ');
  const den = luc(3, 'đến'), may = luc(3, 'làm mình'), doi = luc(3, 'đòi');
  const vao = luc(4, 'bước vào');
  const thue = luc(5, 'món tiền'), thua = luc(5, 'thưa'), moc = luc(5, 'mọc sừng');
  const nghe = luc(6, 'nghe'), nga = luc(6, 'ngã');
  const van = luc(7, 'van'), thuThat = luc(8, 'thú thật'), chay = luc(8, 'bỏ chạy');
  const mat = luc(9, 'cụ mất');
  const oLai = luc(10, 'những người'), tron = luc(11, 'trốn'), thieu = luc(11, 'thiếu'), danh = luc(12, 'to thêm');
  const caoPho = luc(13, 'cáo phó'), ken = luc(13, 'phường kèn'), xe = luc(13, 'xe đám');
  const boi = luc(14, 'thằng bồi'), so = luc(14, 'một nghìn'), biet = luc(14, 'biết rồi');
  const boDo = luc(15, 'bộ Ngây'), vien = luc(15, 'viền'), thienHa = luc(15, 'thiên hạ'), dungTen = luc(15, 'đúng như');
  const e = luc(16, 'đang ế'), thueM = luc(16, 'được thuê'), suong = luc(16, 'sướng');
  const xuan = luc(17, 'Xuân'), sau = luc(17, 'sáu xe'), hoa = luc(17, 'hai vòng');
  const thot = luc(18, 'thốt'), mayMa = luc(18, 'may mà');
  const homNao = luc(19, 'định nhổ'), nayCam = luc(19, 'nay cảm');
  const tuTan = luc(20, 'Tú Tân'), tao = luc(20, 'tạo dáng'), chup = luc(20, 'chụp');
  const chia = luc(21, 'chia thêm'), dang = luc(21, 'đáng tiền'), hun = luc(21, 'hùn vốn');
  const hut = luc(22, 'hứt'), dui = luc(22, 'dúi'), gap = luc(22, 'gấp tư');
  const traDu = luc(23, 'trả đủ');
  const conChuyen = luc(23, 'còn chuyện'), thang = luc(23, 'thằng nhặt'), chuaGo = luc(23, 'chưa gỡ');

  // sư ngồi trên xe: chỉ vẽ phần trên mặt ghế
  const xeSu = (x, y, t) => {
    push(); g.save(); g.setTransform(...getM()); g.beginPath(); g.rect(x - 100, 0, 200, y - 74); g.clip();
    ng(N.SU, x - 16, y + 56, .5, t, [K(0, 'cam', 'nham')]); g.restore(); pop();
    R.xe_keo(x, y, .55);
  };

  return [
    // 1. Bà vợ ông thợ may mách: người ta chê Xuân
    { tu: 0, doc: [960, 1.05],
      ve(t, o) {
        R.tiem_au_hoa();
        dung(N.BA_TYPN, o(560, 700), 1.05, t, [K(0, 'dua_ra', 'me'), K(banh, 'vay', 'me')]);
        dung(N.XUAN_AU, o(1140, 1200), 1.1, t, [K(0, 'vay', 'dac_y'), K(che, 'buong', 'thuong'), K(haLuu, 'buong', 'ngac_nhien'), K(banh, 'buong', 'so'), K(loaT + .5, 'chong_nanh', 'gian')], { quay: -1 });
        bat(t, banh + .1, o(1440, 920), o(660, 700), () => { V.banh(0, 0, 40); V.banh(80, 24, 34); });
        bat(t, loaT + .1, o(1640, 1000), o(800, 850), () => R.loa(0, 0, .9));
      },
      chu(t, o) {
        if (t < che) {
          chu('Xuân Tóc Đỏ', o(500, 540), o(180, 430), 88, t, .2, G);
          chu('giáo sư quần vợt', o(1140, 540), o(130, 560), 80, t, .9, G);
        }
        chu('người ta chê:', o(460, 540), o(205, 390), 80, t, che, G);
        chu('hạ lưu', o(930, 310), o(200, 520), 92, t, haLuu, G);
        chu('vô học', o(1420, 770), o(270, 520), 92, t, voHoc, G);
        chu('nhặt banh', o(1570, 540), o(450, 640), 84, t, banh, G);
        chu('thổi loa bán thuốc', o(1560, 540), o(570, 760), 68, t, loaT, G);
      } },
    // 2. Cụ bà định nhổ vào mặt
    { tu: cau(2), doc: [940, .98],
      ve(t, o) {
        R.tiem_au_hoa();
        dung(N.XUAN_AU, o(520, 670), 1.1, t, [K(cau(2), 'buong', 'so'), K(nho, 'giat_minh', 'ngac_nhien'), K(nho + .8, 'chong_nanh', 'gian')]);
        bat(t, cuBa, o(1330, 1210), 610, () => shape(rr(o(-270, -230), -310, o(540, 460), 650, 130), { fill: '#FBF7EA', lw: 7 }));
        if (t > cuBa) ng(N.CU_BA, o(1330, 1210), 940, .98, t, [K(cau(2), 'buong', 'thuong'), K(nho, 'chi_tay', 'gian')]);
      },
      chu(t, o) {
        chu('cụ bà = vợ cụ Hồng', o(1330, 540), o(200, 420), 72, t, voCu, G);
        chu('“nhổ vào mặt!”', o(620, 540), o(150, 570), 92, t, nho, G);
      } },
    // 3. Xuân đến tận nhà đòi được nhổ
    { tu: cau(3), doc: [950, 1.05],
      ve(t, o) {
        R.nha_cu_hong();
        dung(N.CU_BA, o(480, 670), .98, t, [K(cau(3), 'buong', 'thuong'), K(may, 'giat_minh', 'ngac_nhien'), K(doi, 'cam', 'so')]);
        const x = lerp(o(2000, 1750), o(1200, 1220), ss((t - cau(3)) / Math.max(.6, may - cau(3))));
        dung(N.XUAN_AU, x, 1.1, t, [K(cau(3), 'buong', 'gian'), K(may, 'gio_hai_tay', 'khoc'), K(doi, 'chi_tay', 'gian'), K(doi + 1, 'chong_nanh', 'gian')]);
      },
      chu(t, o) {
        chu('đến tận nhà', o(1560, 540), o(170, 390), 84, t, den, G);
        chu('làm mình làm mẩy', o(1560, 540), o(280, 500), 76, t, may, G);
        chu('“cứ ra mà nhổ!”', o(500, 540), o(230, 640), 92, t, doi + .5, G);
      } },
    // 4-5. Vợ chồng ông phán bước vào; câu "mọc sừng"
    { tu: cau(4), doc: [890, .87],
      ve(t, o) {
        R.nha_cu_hong();
        const k = ss((t - cau(4)) / Math.max(.5, vao - cau(4) + .3));
        dung(N.VO_PHAN, lerp(-260, o(250, 415), k), o(.9, .82), t, [K(cau(4), 'buong', 'thuong'), K(moc, 'giat_minh', 'ngac_nhien')]);
        dung(N.ONG_PHAN, lerp(-60, o(580, 590), k), o(.98, .88), t, [K(cau(4), 'buong', 'thuong'), K(thua, 'buong', 'ngac_nhien'), K(moc, 'giat_minh', 'ngac_nhien')]);
        dung(N.XUAN_AU, o(1150, 920), o(1.02, .94), t, [K(cau(4), 'chong_nanh', 'gian'), K(thue, 'buong', 'lo_mo'), K(thua, 'chi_tay', 'dac_y'), K(moc, 'chi_tay', 'gian')]);
        dung(N.CU_BA, o(1450, 1190), o(.86, .8), t, [K(cau(4), 'cam', 'so'), K(moc, 'giat_minh', 'ngac_nhien')]);
        dung(N.CU_TO, o(1710, 1370), o(.9, .82), t, [K(cau(4), 'buong', 'thuong'), K(moc, 'buong', 'do_nguoi')]);
        if (t < thua) bat(t, thue, o(1190, 930), o(190, 240), () => { shape(rr(-150, -80, 300, 160, 70), { fill: '#FBF7EA', lw: 6 }); R.to_bac(0, 0, '5đ', -.06); });
      },
      chu(t, o) {
        chu('vợ chồng ông phán', o(420, 540), o(230, 390), 76, t, cau(4) + .3, G);
        if (t < thua) chu('món tiền thuê…', o(1560, 540), o(200, 520), 72, t, thue, G);
        chu('“thưa ngài…', o(1190, 540), o(90, 520), 84, t, thua, G);
        chu('…chồng mọc sừng!”', o(1190, 540), o(200, 640), 96, t, moc, G);
      } },
    // 6. Cụ tổ ngã xuống (lặng)
    { tu: cau(6), doc: [960, 1.3],
      ve(t, o) {
        R.nha_cu_hong();
        const k = ss((t - nga) / 1.4);
        bong(960, 946, 240);
        push(); translate(960 + 40 * k, 944); rotate(.3 * k);
        ng(N.CU_TO, 0, 0, 1.08, t, [K(cau(6), 'buong', 'thuong'), K(nghe, 'buong', 'do_nguoi'), K(nga, 'xiu', 'nham')]);
        pop();
      } },
    // 7-8. Cụ bà van quan đốc; Xuân thú thật rồi chạy
    { tu: cau(7), doc: [950, 1.1],
      ve(t, o) {
        R.nha_cu_hong();
        dung(N.CU_BA, o(620, 730), 1.05, t, [K(cau(7), 'buong', 'so'), K(van, 'cam', 'khoc'), K(chay, 'gio_mot', 'so')]);
        const k = ss((t - chay) / 1.1);
        dung(N.XUAN_AU, lerp(o(1260, 1180), 2100, k), 1.05, t, [K(cau(7), 'buong', 'so'), K(thuThat, 'xiu', 'buon'), K(chay, 'giat_minh', 'so')], { quay: t < chay ? 1 : -1 });
      },
      chu(t, o) {
        chu('“xin quan đốc cứu!”', o(540, 500), o(130, 440), 80, t, van, G);
        chu('“tôi không biết thuốc”', o(1330, 580), o(130, 580), 80, t, thuThat + .3, G);
      } },
    // 9. Ba hôm sau (lặng)
    { tu: cau(9), doc: [950, 1.2],
      ve(t, o) {
        R.nha_cu_hong();
        dung(N.CU_BA, o(720, 770), .98, t, [K(cau(9), 'xiu', 'buon')]);
        dung(N.CU_HONG, o(1180, 1140), 1.02, t, [K(cau(9), 'xiu', 'buon')]);
      },
      chu(t, o) {
        chu('ba hôm sau', o(960, 540), o(80, 450), 84, t, cau(9), G);
        chu('cụ tổ mất', o(960, 540), o(170, 560), 72, t, mat, G);
      } },
    // 10-12. Người ở lại: Xuân trốn, thiên hạ đi tìm, danh càng to
    { tu: cau(10), doc: [960, .95],
      ve(t, o) {
        R.duong_pho(t);
        dung(N.DAN, o(560, 540), .92, t, [K(cau(10), 'buong', 'thuong'), K(thieu, 'vay', 'so'), K(danh, 'gio_hai_tay', 'me')]);
        dung(N.HOI_VIEN, o(900, 830), .95, t, [K(cau(10), 'buong', 'thuong'), K(thieu, 'giat_minh', 'so'), K(danh, 'gio_mot', 'me')]);
        if (t > tron - .2) {
          dung(N.XUAN_AU, lerp(o(1900, 1750), o(1570, 1320), ss((t - tron + .2) / .7)), .95, t, [K(cau(10), 'cam', 'so'), K(danh, 'cam', 'ngac_nhien')]);
          R.vach(lerp(o(1990, 1800), o(1480, 1220), ss((t - tron + .2) / .5)));
        }
        const to = 1 + .35 * ss((t - danh) / .4);
        bat(t, thieu, o(730, 790), o(230, 270), () => { scale(to); R.to_giay(0, 0, 500, 120, ['ĐỐC TỜ XUÂN?'], { co: 68 }); });
      },
      chu(t, o) {
        if (t < thieu) chu('còn những người ở lại', o(960, 540), o(200, 420), 80, t, oLai, G);
        chu('Xuân trốn biệt', o(1540, 540), o(250, 530), 76, t, tron, G);
        chu('thiếu nó là thiếu tất cả', o(730, 540), o(100, 420), 72, t, thieu + .3, G);
        chu('danh càng to thêm', o(1540, 540), o(370, 640), 72, t, danh, G);
      } },
    // 13. Con cháu lo đám
    { tu: cau(13), doc: [960, .9],
      ve(t, o) {
        R.duong_pho(t);
        dung(N.VAN_MINH, o(360, 520), .95, t, [K(cau(13), 'buong', 'thuong'), K(caoPho, 'cam', 'me')], { cam: () => { if (t > caoPho) R.to_giay(0, -268, 190, 130, ['CÁO', 'PHÓ'], { co: 50, a: -.06 }); } });
        if (t > ken - .2) dung(N.DAN, o(900, 880), .95, t, [K(cau(13), 'cam_loa', 'me')], { cam: P => R.ken(P.tt[1][0] + 30, P.tt[1][1], Math.PI - .15) });
        if (t > xe - .2) R.xe_dam_ma(lerp(o(2150, 1900), o(1470, 1320), ss((t - xe + .2) / .7)), 944, 1);
      },
      chu(t, o) {
        chu('cáo phó', o(360, 270), o(240, 620), 88, t, caoPho, G);
        chu('phường kèn', o(850, 540), o(340, 500), 88, t, ken, G);
        chu('xe đám ma', o(1470, 790), o(440, 720), 88, t, xe, G);
      } },
    // 14. Thằng bồi đếm câu (hồi cụ tổ còn ốm)
    { tu: cau(14), doc: [960, 1.05],
      ve(t, o) {
        R.nha_cu_hong();
        dung(N.CU_HONG, o(580, 710), 1.08, t, [K(cau(14), 'buong', 'nham'), K(so, 'buong', 'lo_mo'), K(biet, 'gio_mot', 'gian')]);
        dung(N.BOI, o(1360, 1190), 1.02, t, [K(cau(14), 'buong', 'thuong'), K(boi, 'viet', 'lo_mo'), K(biet + .8, 'viet', 'do_nguoi')], { cam: () => R.to_giay(0, -240, 130, 150, [], { a: .05 }) });
        const n = Math.round(1872 * clamp((t - so) / 1.6));
        bat(t, so, o(1660, 1190), o(360, 210), () => R.to_giay(0, 0, 340, 170, [o(String(n), n + ' câu')], { co: o(110, 88) }));
        bat(t, biet, o(580, 960), o(165, 45), () => shape(rr(-390, -90, 780, 170, 80), { fill: '#FBF7EA', lw: 6 }));
      },
      chu(t, o) {
        chu('hồi cụ tổ còn ốm', o(1320, 540), o(90, 400), 64, t, cau(14) + .2, G);
        chu('“biết rồi, khổ lắm,', o(580, 540), o(135, 500), 70, t, biet, G);
        chu('nói mãi!”', o(580, 540), o(205, 570), 70, t, biet + .8, G);
        if (o(true, false)) chu('câu đã đếm', 1660, 500, 60, t, so + 1, G);
      } },
    // 15. Tuyết mặc bộ "Ngây thơ" viền đen
    { tu: cau(15), doc: [960, .95],
      ve(t, o) {
        R.duong_pho(t);
        dung(N.TUYET_DAM_MA, o(900, 930), 1.12, t, [K(cau(15), 'buong', 'buon'), K(vien, 'cam', 'buon'), K(thienHa, 'vay', 'buon')]);
        bat(t, boDo, o(330, 550), 800, () => R.bo_do(0, 0, 'Ngây thơ', '#F4F1E8', t > vien ? 1 : 0));
        if (t > thienHa - .2) for (const [i, x] of o([1420, 1680], [1250, 1420]).entries()) dung(i ? N.BA_TYPN : N.DAN, x, .86, t, [K(cau(15), 'buong', 'thuong'), K(thienHa + .3 + i * .2, 'buong', 'ngac_nhien'), K(dungTen, 'vay', 'lo_mo')]);
      },
      chu(t, o) {
        chu('+ viền đen', o(520, 540), o(230, 420), 88, t, vien, G);
        chu('để thiên hạ thấy:', o(1480, 540), o(220, 540), 72, t, thienHa, G);
        chu('vẫn “ngây thơ”', o(1480, 540), o(340, 650), 88, t, dungTen, G);
      } },
    // 16. Min Đơ, Min Toa: đang ế thì được thuê
    { tu: cau(16), doc: [960, 1.1],
      ve(t, o) {
        R.duong_pho(t);
        dung(N.MIN_DO, o(640, 730), 1.05, t, [K(cau(16), 'buong', 'thuong'), K(e, 'xiu', 'buon'), K(thueM, 'giat_minh', 'ngac_nhien'), K(suong, 'gio_hai_tay', 'me')]);
        dung(N.MIN_TOA, o(1280, 1190), 1.05, t, [K(cau(16), 'buong', 'thuong'), K(e, 'xiu', 'lo_mo'), K(thueM, 'dua_ra', 'ngac_nhien'), K(suong, 'vay', 'me')]);
        if (t < thueM) bat(t, e, 960, 560, () => R.to_giay(0, 0, 240, 190, ['PHẠT:', '0'], { co: 62, a: -.05 }));
        bat(t, thueM, 960, 560, () => { R.to_bac(0, 0, 'đ', -.1); R.to_bac(16, -56, 'đ', .1); });
      },
      chu(t, o) {
        chu('Min Đơ', o(500, 270), o(260, 620), 84, t, cau(16) + .3, G);
        chu('Min Toa', o(1420, 800), o(260, 620), 84, t, cau(16) + .9, G);
        if (t < thueM) chu('ế: không ai để phạt', o(960, 540), o(130, 450), 76, t, e, G);
        chu('được thuê giữ trật tự!', o(960, 540), o(130, 450), 76, t, thueM, G);
      } },
    // 17-18. Xuân tới với sáu xe sư và hai vòng hoa
    { tu: cau(17), doc: [960, .9],
      ve(t, o) {
        R.duong_pho(t);
        for (let i = 0; i < 6; i++) { const t0 = sau + i * .13; if (t > t0) xeSu(lerp(2100, o(520 + i * 250, 810 + (i % 3) * 160), ss((t - t0) / .6)), o(800, i < 3 ? 690 : 900), t); }
        bat(t, hoa, o(210, 500), o(720, 640), () => R.vong_hoa(0, 0, 1));
        bat(t, hoa + .25, o(1730, 1420), o(720, 640), () => R.vong_hoa(0, 0, 1));
        dung(N.XUAN_AU, o(660, 600), 1.02, t, [K(cau(17), 'buong', 'thuong'), K(xuan, 'vay', 'dac_y'), K(mayMa, 'chong_nanh', 'dac_y')]);
        if (t > thot - .3) dung(N.CU_BA, lerp(o(2050, 1800), o(1420, 1340), ss((t - thot + .3) / .6)), 1.05, t, [K(cau(17), 'buong', 'ngac_nhien'), K(mayMa, 'cam', 'me')]);
      },
      chu(t, o) {
        chu('6 xe sư', o(1260, 780), o(150, 450), 96, t, sau, G);
        chu('2 vòng hoa', o(480, 300), o(150, 450), 96, t, hoa, G);
        chu('“may mà ông đã nghĩ hộ!”', o(1360, 540), o(240, 600), 72, t, mayMa, G);
      } },
    // 19. Hôm nào / nay
    { tu: cau(19), doc: [960, 1],
      ve(t, o) {
        R.duong_pho(t);
        for (const x of o([520, 1400], [720, 1200])) shape(rr(x - o(340, 225), 200, o(680, 450), 760, 30), { fill: '#FBF7EA', lw: 7 });
        dung(N.CU_BA, o(520, 720), .95, t, [K(cau(19), 'buong', 'thuong'), K(homNao, 'chi_tay', 'gian')]);
        if (t > nayCam - .2) dung(N.CU_BA, o(1400, 1200), .95, t, [K(cau(19), 'cam', 'thuong'), K(nayCam, 'cam', 'me')], { cam: () => V.tim(0, -262, 2) });
      },
      chu(t, o) {
        chu('hôm nào', o(520, 300), o(260, 830), 76, t, cau(19), G);
        chu('nay', o(1400, 780), o(260, 830), 76, t, nayCam, G);
        chuDo('quay xe cực gắt', o(960, 540), o(110, 600), 100, t, nayCam + .5, G);
      } },
    // 20. Cậu Tú Tân bắt tạo dáng
    { tu: cau(20), doc: [960, .85],
      ve(t, o) {
        R.duong_pho(t);
        dung(N.VAN_MINH, o(920, 860), .92, t, [K(cau(20), 'buong', 'buon'), K(tao, 'chong_nanh', 'buon'), K(chup, 'vay', 'buon')]);
        dung(N.BA_VAN_MINH, o(1240, 1150), .9, t, [K(cau(20), 'buong', 'buon'), K(tao + .3, 'cam', 'buon'), K(chup + .2, 'chong_nanh', 'buon')]);
        dung(N.ONG_PHAN, o(1580, 1430), .95, t, [K(cau(20), 'buong', 'buon'), K(tao + .6, 'gio_mot', 'khoc')]);
        const loe = t > chup ? Math.max(0, 1 - (t - chup) / .5) : 0;
        dung(N.TU_TAN, o(380, 470), 1.05, t, [K(cau(20), 'cam', 'thuong'), K(tao, 'chi_tay', 'me'), K(chup, 'cam', 'me')], { quay: -1, cam: () => R.may_anh(-20, -290, 1, loe) });
      },
      chu(t, o) {
        chu('lúc hạ huyệt', o(960, 540), o(130, 420), 80, t, cau(20) + .2, G);
        chu('cậu Tú Tân', o(380, 250), o(250, 690), 76, t, tuTan, G);
        chu('“tạo dáng vào!”', o(1240, 620), o(280, 550), 84, t, tao, G);
      } },
    // 21. Ông phán tính tiền lãi
    { tu: cau(21), doc: [960, 1],
      ve(t, o) {
        R.duong_pho(t);
        dung(N.ONG_PHAN, o(560, 690), 1.1, t, [K(cau(21), 'buong', 'buon'), K(chia, 'buong', 'lo_mo'), K(dang, 'chong_nanh', 'dac_y'), K(hun, 'dua_ra', 'me')]);
        dung(N.XUAN_AU, o(1380, 1230), 1.05, t, [K(cau(21), 'buong', 'thuong'), K(hun, 'buong', 'ngac_nhien')]);
        bat(t, chia, o(970, 955), 640, () => { for (let i = 0; i < 6; i++) R.to_bac((i % 2) * 24, -i * 46, 'đ', (i % 2) * .12 - .06); });
      },
      chu(t, o) {
        chu('được hứa: vài nghìn đồng', o(960, 540), o(130, 420), 80, t, chia, G);
        chu('câu kia đáng tiền!', o(330, 370), o(230, 560), 72, t, dang, G);
        chu('hùn vốn đi buôn?', o(1610, 720), o(230, 680), 72, t, hun, G);
      } },
    // 22. Khóc và dúi tờ năm đồng
    { tu: cau(22), doc: [962, 1.2],
      ve(t, o) {
        R.duong_pho(t);
        dung(N.ONG_PHAN, 760, 1.15, t, [K(cau(22), 'cam', 'khoc'), K(dui, 'dua_ra', 'khoc')]);
        dung(N.XUAN_AU, 1165, 1.15, t, [K(cau(22), 'buong', 'do_nguoi'), K(dui, 'dua_ra', 'ngac_nhien'), K(gap, 'dua_ra', 'dac_y')], { quay: -1 });
        bat(t, dui + .15, 962, 590, () => { scale(1.4); R.to_bac(0, 0, '5đ', -.1, 1); });
      },
      chu(t, o) {
        chu('hứt… hứt…', o(460, 350), o(250, 540), 96, t, hut, G);
        chu('tờ 5 đồng gấp tư', o(1420, 660), o(250, 660), 76, t, gap, G);
      } },
    // 23. Trả đủ
    { tu: cau(23), doc: [960, 1],
      ve(t, o) {
        R.duong_pho(t);
        dung(N.XUAN_AU, o(620, 900), 1.2, t, [K(cau(23), 'gio_mot', 'thuong'), K(traDu, 'gio_mot', 'dac_y')], { cam: P => R.to_bac(P.tp[1][0] + 20, P.tp[1][1] - 24, '5đ', -.1) });
        bat(t, cau(23) + .1, o(1340, 960), o(500, 0), () => R.to_giay(0, 0, 580, 360, [], { a: .02 }));
        bat(t, cau(23) + .1, o(1340, 960), o(500, 0), () => shape(rr(-270, -160, 540, 320, 16), { fill: '#FBF7EA', lw: 4 }));
      },
      chu(t, o) {
        chu('đưa trước: 5 đồng', o(1340, 540), o(420, 480), 64, t, cau(23) + .2, G);
        chu('còn nợ: 5 đồng', o(1340, 540), o(510, 570), 64, t, cau(23) + .7, G);
        chu('TRẢ ĐỦ', o(1340, 540), o(620, 680), 100, t, traDu, G);
      } },
    // 24. Còn chuyện cô Tuyết thì chưa gỡ xong
    { tu: conChuyen, doc: [960, 1.05],
      ve(t, o) {
        R.duong_pho(t);
        dung(N.XUAN_AU, o(560, 660), 1.1, t, [K(conChuyen, 'buong', 'ngac_nhien'), K(chuaGo, 'xiu', 'so')]);
        dung(N.TUYET, o(1360, 1260), 1.02, t, [K(conChuyen, 'buong', 'buon'), K(chuaGo, 'cam', 'buon')]);
        // mối tơ vò giữa hai người
        bat(t, conChuyen + .2, 960, 660, () => stroke(spline([[o(-260, -190), 40], [-120, -10], [30, -80], [90, 0], [-20, 60], [-90, -20], [10, -50], [70, 50], [-40, 20], [40, -30], [120, 40], [o(260, 190), 20]], false), 7));
      },
      chu(t, o) {
        chu('cô Tuyết', o(1360, 800), o(190, 560), 84, t, conChuyen + .2, G);
        chu('thằng nhặt banh', o(560, 340), o(190, 450), 76, t, thang, G);
        chu('chưa gỡ xong', o(960, 540), o(90, 690), 88, t, chuaGo, G);
      } },
  ];
}
