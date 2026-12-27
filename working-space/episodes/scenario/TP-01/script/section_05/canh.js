// Phần 5: lên hạng giáo sư quần vợt. Người yêu giả, thơ thuốc cảm, sân quần phơi quần, cụ Hồng gả con, ba chức trên danh thiếp.
// Cảnh nào cũng có doc và o() cho bản TikTok "Phần 5/8". Chữ đỏ chỉ ở câu 5 và câu 20 (đùa thêm).
import { back, clamp, ss, lerp } from '/core/lib.js';
import { push, pop, translate, rotate, scale, shape, stroke, ell, spline, rr, text } from '/styles/scifi-toon/demo/toon.js';
import { chu, chuDo, net, bong } from './giay.js';
import * as V from './do_vat.js';
import * as N from './nhan_vat.js';
import * as R from './vat_rieng.js';

const nay = (t, t0, d = .3) => t < t0 ? 0 : back((t - t0) / d, 2);
const ng = (kieu, x, y, s, t, khoa, o = {}) => N.dien({ kieu, x, y, s, t, khoa, ...o });
const K = (t, the, mat) => ({ t, the, mat });
const bat = (t, t0, x, y, ve) => { if (t < t0) return; push(); translate(x, y); scale(nay(t, t0)); ve(); pop(); };
// một người đứng, có bóng dưới chân
const dung = (kieu, x, s, t, khoa, o) => { bong(x, 946, 200); ng(kieu, x, 944, s, t, khoa, o); };
// bong bóng suy nghĩ, đuôi ở góc dưới bên trái
const may = (w, h) => { shape(ell(0, 0, w, h), { fill: '#FBF7EA', lw: 6 }); shape(ell(-w * .85, h * .9, 28, 23), { fill: '#FBF7EA', lw: 5 }); shape(ell(-w * 1.02, h * 1.3, 15, 12), { fill: '#FBF7EA', lw: 4 }); };

export function CANH({ luc, cau }) {
  const em = luc(1, 'em gái'), thoat = luc(1, 'thoát'), nho = luc(1, 'nhờ Xuân'), don = luc(1, 'thiên hạ');
  const doc = luc(2, 'quan đốc'), vai = luc(2, 'vai mới'), yeu = luc(2, 'người yêu');
  const ks = luc(3, 'khách sạn'), chuKs = luc(3, 'ông chủ'), hai = luc(3, 'hai hào'), loaT = luc(3, 'thổi loa');
  const thi = luc(4, 'thi sĩ'), tho = luc(4, 'đem thơ'), theo = luc(4, 'theo đuổi');
  const khong = luc(5, 'không biết'), thuoc = luc(5, 'thuộc');
  const ngam = luc(6, 'ngâm'), cam = luc(6, 'thuốc cảm'), nhuc = luc(6, 'nhức đầu'), dungNgay = luc(6, 'dùng ngay');
  const xin = luc(7, 'xin hàng');
  const khen = luc(8, 'khen'), tuMo = luc(8, 'Tú Mỡ'), hoi = luc(8, 'hỏi sao'), mui = luc(8, 'mùi thuốc');
  const tu = luc(9, 'tự trả lời'), truong = luc(9, 'trường thuốc'), kh = luc(9, 'khoa học');
  const san = luc(10, 'sân quần'), xong = luc(10, 'xây xong'), tram = luc(10, 'tám trăm');
  const kt = luc(11, 'khánh thành'), phoi = luc(11, 'phơi quần');
  const vu = luc(12, 'Bà vú'), goi = luc(12, 'gọi là'), ai = luc(12, 'ai chả'), phoi2 = luc(12, 'phơi quần');
  const cai = luc(13, 'cãi nhau'), tb = luc(13, 'tuyên bố'), ga = luc(13, 'gả con'), thang = luc(13, 'thằng Xuân');
  const sv = luc(14, 'sinh viên'), banh = luc(14, 'ai nỡ'), nhay = luc(14, 'nhảy'), gs = luc(14, 'giáo sư');
  const somi = luc(15, 'sơ mi'), giay = luc(15, 'giày'), haiDua = luc(15, 'hai đứa');
  const tach = luc(16, 'tách'), deNghi = luc(16, 'đề nghị'), oHan = luc(16, 'ở hẳn'), day = luc(16, 'dạy dỗ');
  const that = luc(17, 'bác sĩ'), goiX = luc(17, 'gọi Xuân'), dongNghiep = luc(17, 'đồng nghiệp'), du = luc(17, 'đủ tư cách');
  const kin = luc(18, 'nói kín'), tn = luc(18, 'tình nhân');
  const c1 = luc(19, 'nguyên sinh'), c2 = luc(19, 'giáo sư'), c3 = luc(19, 'giám đốc');
  const moi = luc(20, 'Mới'), phui = luc(20, 'phủi bụi');
  const chuyen = luc(21, 'chuyện'), nhatBanh = luc(21, 'nhặt banh'), thoiLoa = luc(21, 'thổi loa'), dangKe = luc(21, 'đang có người');

  const baPho = (t, x, khoa, s = .9) => dung(N.PHO_DOAN, x, s, t, khoa, { cam: () => R.cho_nho(-18, -272, .9) });
  // lá cờ trắng "xin hàng", cán cầm ở tay phải
  const coTrang = P => { const [x, y] = P.tp[1]; stroke([[x, y + 20], [x + 6, y - 150]], 8); shape([[x + 6, y - 150], [x + 116, y - 130], [x + 96, y - 70], [x + 10, y - 84]], { fill: '#FBF7EA', lw: 6 }); };

  return [
    // 1. Tuyết nhờ Xuân giả vờ tán tỉnh
    { tu: 0, doc: [960, 1.1],
      ve(t, o) {
        R.nha_cu_hong();
        dung(N.TUYET, o(900, 790), .98, t, [K(0, 'buong', 'buon'), K(nho, 'dua_ra', 'me'), K(don, 'vay', 'me')]);
        if (t > thoat && t < nho) bat(t, thoat, o(1300, 1180), 600, () => R.to_giay(0, 0, 290, 200, ['ĐÃ', 'DẠM HỎI'], { co: 60, a: .06 }));
        if (t > nho - .3) dung(N.XUAN_AU, lerp(o(1900, 1700), o(1260, 1170), ss((t - nho + .3) / .6)), 1, t, [K(0, 'buong', 'thuong'), K(nho + .4, 'buong', 'ngac_nhien'), K(don, 'chong_nanh', 'dac_y')]);
        if (t > don) for (const [i, x] of [o(600, 690), o(1640, 1240)].entries()) bat(t, don + i * .25, x, o(500, 260), () => { may(o(130, 100), 80); R.loa(30, 0, .6); });
      },
      chu(t, o) {
        chu('cô Tuyết', o(430, 540), o(250, 360), 100, t, .25, { giua: true });
        chu('em gái Văn Minh', o(430, 540), o(360, 470), 72, t, em, { giua: true });
        chu('giả vờ, cho người ta đồn', o(1360, 540), o(180, 590), 72, t, don, { giua: true });
      } },
    // 2. Thêm một vai
    { tu: cau(2), doc: [960, 1.1],
      ve(t, o) {
        R.nha_cu_hong();
        dung(N.XUAN_AU, o(760, 780), 1.12, t, [K(cau(2), 'buong', 'thuong'), K(doc, 'chong_nanh', 'dac_y'), K(yeu, 'vay', 'me')]);
        dung(N.TUYET, o(1220, 1180), .92, t, [K(cau(2), 'buong', 'thuong'), K(yeu, 'cam', 'me')]);
        bat(t, yeu, o(990, 990), o(330, 560), () => V.tim(0, 0, 2.4));
      },
      chu(t, o) {
        chu('quan đốc Xuân', o(400, 540), o(230, 360), 90, t, doc, { giua: true });
        chu('+ vai mới', o(1420, 540), o(230, 470), 80, t, vai, { giua: true });
        chu('người yêu giả', o(1420, 540), o(340, 590), 100, t, yeu, { giua: true });
      } },
    // 3. Ra khách sạn Bồng Lai, gặp lại ông chủ cũ
    { tu: cau(3), doc: [960, 1.05],
      ve(t, o) {
        R.ho_bong_lai(t);
        const k = ss((t - cau(3)) / 1.6);
        dung(N.TUYET, lerp(150, o(560, 600), k), .86, t, [K(cau(3), 'buong', 'me'), K(chuKs, 'buong', 'thuong')]);
        dung(N.XUAN_AU, lerp(330, o(820, 850), k), .96, t, [K(cau(3), 'vay', 'dac_y'), K(chuKs + .3, 'giat_minh', 'so'), K(hai, 'buong', 'do_nguoi')]);
        if (t > chuKs - .2) dung(N.VICTOR_BAN, lerp(o(1900, 1700), o(1360, 1290), ss((t - chuKs + .2) / .5)), .98, t, [K(cau(3), 'chong_nanh', 'dac_y'), K(loaT, 'vay', 'me')]);
        bat(t, hai, o(1090, 1070), 560, () => { V.xu(-36, 0, 36); V.xu(40, 14, 36); });
        bat(t, loaT, o(1090, 1070), 690, () => R.loa(30, 0, .8, .1));
      },
      chu(t, o) {
        chu('khách sạn Bồng Lai', o(650, 540), o(180, 360), 88, t, ks, { giua: true });
        chu('chủ cũ của Xuân', o(1430, 540), o(140, 470), 72, t, chuKs, { giua: true });
        chu('từng trả: 2 hào/ngày', o(650, 540), o(300, 575), 72, t, hai, { giua: true });
      } },
    // 4. Thi sĩ xuất hiện
    { tu: cau(4), doc: [960, 1.05],
      ve(t, o) {
        R.ho_bong_lai(t);
        dung(N.XUAN_AU, o(520, 610), .95, t, [K(cau(4), 'buong', 'thuong'), K(tho, 'buong', 'so'), K(theo, 'xiu', 'so')]);
        dung(N.TUYET, o(900, 890), .9, t, [K(cau(4), 'buong', 'thuong'), K(thi, 'buong', 'ngac_nhien')]);
        const x = lerp(o(2000, 1700), o(1360, 1260), ss((t - cau(4)) / (thi - cau(4) + .5)));
        dung(N.THI_SI, x, .98, t, [K(cau(4), 'buong', 'lo_mo'), K(tho, 'cam', 'me'), K(theo, 'vay', 'me')], { cam: () => { if (t > tho) R.to_giay(-36, -280, 120, 150, ['THƠ'], { co: 52, a: -.08 }); } });
        bat(t, theo, o(1130, 1070), 380, () => V.tim(0, 0, 2.2));
      },
      chu(t, o) {
        chu('một thi sĩ', o(1360, 540), o(180, 360), 100, t, thi, { giua: true });
        chu('theo đuổi bằng thơ', o(1360, 540), o(290, 470), 72, t, tho + .2, { giua: true });
      } },
    // 5. Không biết thơ, thuộc quảng cáo
    { tu: cau(5), doc: [960, 1.15],
      ve(t, o) {
        R.ho_bong_lai(t);
        dung(N.XUAN_AU, o(640, 700), 1.15, t, [K(cau(5), 'buong', 'so'), K(khong, 'xiu', 'buon'), K(thuoc, 'vay', 'dac_y')]);
        bat(t, khong, o(1200, 1140), o(450, 520), () => {
          may(o(290, 210), 180);
          if (t > thuoc) { R.chai_nuoc(-80, 90); R.to_giay(70, 0, 170, 220, [], { a: .06 }); }
          else for (const q of [-70, 0, 70]) shape(ell(q, 0, 16, 16), { fill: '#8D8577', lw: 4 });
        });
      },
      chu(t, o) {
        chu('thơ: không biết', o(520, 540), o(180, 360), 84, t, khong, { giua: true });
        chuDo('quảng cáo: thuộc lòng', o(1200, 540), o(820, 470), 84, t, thuoc + .1, { giua: true });
      } },
    // 6-7. Ngâm bài bán thuốc cảm; thi sĩ xin hàng
    { tu: cau(6), doc: [990, 1.05],
      ve(t, o) {
        R.ho_bong_lai(t);
        dung(N.XUAN_AU, o(560, 660), 1.05, t, [K(cau(6), 'buong', 'thuong'), K(ngam, 'gio_mot', 'me'), K(nhuc, 'gio_hai_tay', 'me'), K(dungNgay, 'vay', 'dac_y'), K(xin, 'chong_nanh', 'dac_y')]);
        dung(N.TUYET, o(960, 930), .86, t, [K(cau(6), 'buong', 'thuong'), K(nhuc, 'cam', 'ngac_nhien'), K(xin, 'vay', 'me')]);
        dung(N.THI_SI, o(1360, 1190), .96, t, [K(cau(6), 'cam', 'thuong'), K(cam, 'buong', 'ngac_nhien'), K(dungNgay, 'giat_minh', 'so'), K(xin, 'gio_mot', 'buon')],
          { cam: P => { if (t > xin) coTrang(P); } });
        bat(t, cam, o(310, 960), o(330, 300), () => R.chai_nuoc(0, 60));
      },
      chu(t, o) {
        chu('“thơ” đáp lại:', o(960, 540), o(140, 360), 72, t, ngam, { giua: true });
        chu('quảng cáo thuốc cảm', o(960, 540), o(240, 470), 88, t, cam, { giua: true });
        chu('xin hàng!', o(1640, 700), o(180, 590), 110, t, xin, { giua: true });
      } },
    // 8. Khen thơ, hỏi sao nhiều mùi thuốc
    { tu: cau(8), doc: [960, 1.15],
      ve(t, o) {
        R.ho_bong_lai(t);
        dung(N.XUAN_AU, o(680, 730), 1.08, t, [K(cau(8), 'buong', 'thuong'), K(khen, 'chong_nanh', 'dac_y'), K(mui, 'buong', 'do_nguoi')]);
        dung(N.TUYET, o(1220, 1180), 1, t, [K(cau(8), 'buong', 'thuong'), K(khen, 'vay', 'me'), K(hoi, 'cam', 'lo_mo')], { quay: -1 });
        if (t > mui) for (let i = 0; i < 3; i++) { const x = o(880, 900) + i * 50, u = ((t - mui) * .7 + i / 3) % 1, y = 640 - u * 130; stroke(spline([[x, y], [x + 22, y - 30], [x - 8, y - 62], [x + 16, y - 92]], false), 8, { line: '#8FA05A' }); }
      },
      chu(t, o) {
        chu('trào phúng như Tú Mỡ', o(960, 540), o(180, 370), 84, t, tuMo, { giua: true });
        chu('…mùi thuốc?', o(960, 540), o(285, 500), 100, t, mui, { giua: true });
      } },
    // 9. Cô tự trả lời
    { tu: cau(9), doc: [960, 1.15],
      ve(t, o) {
        R.ho_bong_lai(t);
        bat(t, truong, o(300, 960), o(420, 260), () => { rotate(-.06); R.to_giay(0, 0, o(360, 280), 190, ['TRƯỜNG', 'THUỐC'], { co: 58 }); });
        dung(N.XUAN_AU, o(680, 730), 1.08, t, [K(cau(9), 'buong', 'do_nguoi'), K(truong, 'buong', 'ngac_nhien'), K(kh, 'chong_nanh', 'dac_y')]);
        dung(N.TUYET, o(1220, 1180), 1, t, [K(cau(9), 'vay', 'me'), K(truong, 'gio_mot', 'me'), K(kh, 'cam', 'me')], { quay: -1 });
        bat(t, kh, o(960, 960), o(360, 640), () => V.tim(0, 0, 2.2));
      },
      chu(t, o) {
        chu('tự hỏi, tự đáp', o(1300, 540), o(100, 360), 84, t, tu, { giua: true });
        chu('thơ có mùi khoa học', o(960, 540), o(200, 480), 90, t, kh, { giua: true });
      } },
    // 10. Sân quần xây xong
    { tu: cau(10), doc: [960, 1.05],
      ve(t, o) {
        R.san_tu(t, 0);
        baPho(t, o(640, 690), [K(cau(10), 'buong', 'thuong'), K(xong, 'vay', 'me'), K(tram, 'buong', 'dac_y')], .95);
        bat(t, tram, o(1280, 1180), 760, () => { for (let i = 0; i < 5; i++) R.to_bac((i % 2) * 24, -i * 52, 'đ', (i % 2) * .12 - .06); });
      },
      chu(t, o) {
        chu('sân quần vợt nhà bà Phó', o(960, 540), o(200, 360), 80, t, san, { giua: true });
        chu('gần 800 bạc', o(1280, 540), o(360, 480), 100, t, tram, { giua: true });
      } },
    // 11. Khánh thành: lưới phơi quần (dải khánh thành không dùng màu đỏ của chữ đùa)
    { tu: cau(11), doc: [960, 1.05],
      ve(t, o) {
        R.san_tu(t, t > phoi ? 1 : 0);
        dung(N.VAN_MINH, o(330, 600), .9, t, [K(cau(11), 'buong', 'thuong'), K(phoi, 'giat_minh', 'ngac_nhien')]);
        baPho(t, o(1600, 1320), [K(cau(11), 'vay', 'me'), K(phoi + .3, 'buong', 'do_nguoi')]);
        if (t < phoi) stroke(spline([[o(560, 720), 700], [960, 760], [o(1360, 1190), 700]], false), 22, { line: '#E3B23C' });
      },
      chu(t, o) {
        chu('lễ khánh thành', o(960, 540), o(220, 370), 100, t, kt, { giua: true });
        chu('trên lưới: quần bà Phó', o(960, 540), o(360, 490), 80, t, phoi + .4, { giua: true });
      } },
    // 12. Bà vú giải thích
    { tu: cau(12), doc: [960, 1.05],
      ve(t, o) {
        R.san_tu(t, 1);
        dung(N.BA_VU, o(560, 640), 1.05, t, [K(cau(12), 'buong', 'thuong'), K(goi, 'dua_ra', 'thuong'), K(phoi2, 'vay', 'me')]);
        baPho(t, o(1500, 1310), [K(cau(12), 'buong', 'do_nguoi'), K(phoi2, 'xiu', 'do_nguoi')]);
        const bx = o(1030, 975), by = o(320, 360);
        bat(t, goi, bx, by, () => { rotate(-.03); R.to_giay(0, 0, o(460, 360), 160, ['SÂN QUẦN'], { co: o(92, 76) }); });
        if (t > ai) net([[bx, by + 100], [bx, 535], [bx - 24, 505], [bx, 535], [bx + 24, 505]], 10, clamp((t - ai) / .4));
      },
      chu(t, o) {
        chu('bà vú giải thích', o(420, 540), o(200, 370), 76, t, vu, { giua: true });
        chu('cứ theo tên mà làm', o(1500, 540), o(200, 490), 80, t, phoi2 + .2, { giua: true });
      } },
    // 13. Cụ Hồng tức mình gả con
    { tu: cau(13), doc: [960, 1.03],
      ve(t, o) {
        R.nha_cu_hong();
        dung(N.CU_BA, o(420, 560), .95, t, [K(cau(13), 'buong', 'thuong'), K(cai, 'chong_nanh', 'gian'), K(ga, 'giat_minh', 'ngac_nhien')]);
        dung(N.CU_HONG, o(780, 820), o(1.05, 1), t, [K(cau(13), 'buong', 'thuong'), K(cai, 'chi_tay', 'gian'), K(tb, 'gio_hai_tay', 'gian'), K(thang, 'chong_nanh', 'gian')], { quay: t < tb ? 1 : -1 });
        dung(N.TUYET, o(1170, 1100), .9, t, [K(cau(13), 'buong', 'thuong'), K(ga, 'giat_minh', 'ngac_nhien')]);
        if (t > thang - .2) dung(N.XUAN_AU, lerp(o(1950, 1700), o(1500, 1340), ss((t - thang + .2) / .5)), o(1, .92), t, [K(cau(13), 'buong', 'ngac_nhien')]);
      },
      chu(t, o) {
        chu('cãi vợ', o(420, 300), o(250, 370), 90, t, cai, { giua: true });
        chu('tức mình: gả luôn!', o(960, 540), o(140, 500), 100, t, ga, { giua: true });
      } },
    // 14. Nhảy một bước lên giáo sư
    { tu: cau(14), doc: [960, 1.03],
      ve(t, o) {
        R.san_tu(t, 0);
        const dich = o(1180, 1050), k = clamp((t - nhay) / .6), x = lerp(o(560, 660), dich, ss(k)), y = lerp(944, 760, ss(k)) - 200 * Math.sin(Math.PI * k);
        V.be(dich, 760, o(340, 260), 190);
        for (const [i, q] of [o(300, 510), o(400, 590), o(800, 800)].entries()) V.banh(q, 930 - (i % 2) * 14, 22);
        baPho(t, o(1630, 1340), [K(cau(14), 'buong', 'thuong'), K(banh, 'cam', 'buon'), K(nhay, 'giat_minh', 'ngac_nhien'), K(gs + .5, 'vay', 'me')]);
        ng(k < 1 ? N.XUAN_AU : N.XUAN_VOT, x, y, .9, t, [K(cau(14), 'buong', 'thuong'), K(banh, 'buong', 'so'), K(nhay, 'gio_hai_tay', 'me'), K(gs + .4, 'chong_nanh', 'dac_y')]);
      },
      chu(t, o) {
        chu('“sinh viên trường thuốc”', o(520, 540), o(220, 360), 80, t, sv, { giua: true });
        chu('ai nỡ bắt nhặt banh?', o(520, 540), o(340, 470), 72, t, banh, { giua: true });
        chu('hạng mới: giáo sư quần vợt', o(1260, 540), o(120, 590), o(84, 72), t, gs, { giua: true });
      } },
    // 15. Đồ giáo sư, hai đứa nhặt banh
    { tu: cau(15), doc: [960, 1.03],
      ve(t, o) {
        R.san_tu(t, 0);
        dung(N.XUAN_VOT, 960, 1.15, t, [K(cau(15), 'chong_nanh', 'dac_y'), K(haiDua, 'vay', 'dac_y')], { cam: P => { if (t < haiDua) V.vot(P.tt[1][0], P.tt[1][1], -.5); } });
        if (t > haiDua - .3) for (const [i, [tuX, denX]] of [[o(-150, 250), o(290, 610)], [o(2070, 1680), o(1680, 1310)]].entries()) {
          const x = lerp(tuX, denX, ss((t - haiDua + .3) / .8)), nhat = haiDua + 1 + i * .2;
          dung(N.NHOC, x, .7, t, [K(cau(15), 'cui_nhat', 'thuong'), K(nhat, 'cam', 'me')], { quay: i ? -1 : 1, cam: () => { if (t > nhat) V.banh(0, -262, 30); } });
        }
        // mũi tên chỉ áo và giày chỉ có ở khung ngang; khung dọc hẹp, chữ xếp phía trên đầu
        if (t > somi && o(1, 0)) net([[690, 500], [840, 610], [800, 604], [840, 610], [826, 572]], 9, clamp((t - somi) / .3));
        if (t > giay && o(1, 0)) net([[1220, 880], [1085, 920], [1122, 888], [1085, 920], [1134, 928]], 9, clamp((t - giay) / .3));
      },
      chu(t, o) {
        chu('sơ mi cộc tay', o(560, 300), o(470, 390), o(72, 64), t, somi, { giua: true });
        chu('giày vải trắng', o(1390, 770), o(880, 390), o(72, 64), t, giay, { giua: true });
        chu('có hai đứa nhặt banh riêng', o(960, 540), o(180, 520), o(84, 76), t, haiDua, { giua: true });
      } },
    // 16. Vợ chồng Văn Minh đưa Xuân sang ở hẳn nhà bà Phó.
    // Xuân "nhảy chỗ" (không đi ngang qua mặt hai người), rồi hai người bước vào giữa Xuân và Tuyết.
    { tu: cau(16), doc: [960, .94],
      ve(t, o) {
        R.phong_khach(t);
        const k = ss((t - oHan - .1) / .7), sang = t >= oHan, s = o(.9, .8);
        dung(N.VAN_MINH, lerp(o(820, 710), o(1000, 970), k), s, t, [K(cau(16), 'buong', 'lo_mo'), K(deNghi, 'dua_ra', 'me')], { quay: sang ? 1 : -1 });
        dung(N.BA_VAN_MINH, lerp(o(1070, 900), o(1250, 1150), k), o(.88, .8), t, [K(cau(16), 'buong', 'lo_mo'), K(deNghi, 'vay', 'me')]);
        dung(N.TUYET, o(1660, 1420), s, t, [K(cau(16), 'buong', 'thuong'), K(oHan, 'xiu', 'buon')]);
        const khoa = [K(cau(16), 'buong', 'thuong'), K(tach, 'buong', 'so'), K(oHan, 'buong', 'ngac_nhien'), K(day, 'chong_nanh', 'dac_y')];
        baPho(t, o(190, 500), [K(cau(16), 'buong', 'thuong'), K(oHan, 'buong', 'me')], o(.86, .76));
        if (!sang) dung(N.XUAN_VOT, o(1450, 1200), s, t, khoa);
        else bat(t, oHan, o(620, 780), 944, () => { bong(0, 2, 200); ng(N.XUAN_VOT, 0, 0, s, t, khoa); });
        bat(t, day - .2, o(380, 635), 944, () => ng(N.PHUOC, 0, 0, o(.72, .66), t, [K(cau(16), 'buong', 'thuong')]));
      },
      chu(t, o) {
        chu('mục tiêu: tách khỏi Tuyết', o(1350, 540), o(170, 370), 76, t, tach, { giua: true });
        chu('ở hẳn nhà bà Phó', o(450, 540), o(170, 480), 76, t, oHan, { giua: true });
        chu('thầy của cậu Phước', o(450, 540), o(280, 590), 76, t, day, { giua: true });
      } },
    // 17. Đốc tờ thật công nhận
    { tu: cau(17), doc: [960, 1.08],
      ve(t, o) {
        R.phong_khach(t);
        dung(N.XUAN_VOT, o(700, 720), 1.05, t, [K(cau(17), 'buong', 'so'), K(goiX, 'dua_ra', 'ngac_nhien'), K(dongNghiep, 'dua_ra', 'dac_y'), K(du, 'chong_nanh', 'dac_y')]);
        dung(N.DOC_TO, o(1140, 1180), 1.05, t, [K(cau(17), 'buong', 'thuong'), K(goiX, 'dua_ra', 'me'), K(du, 'vay', 'me')], { quay: -1 });
        bat(t, du, o(1590, 950), o(560, 290), () => { rotate(.05); R.to_giay(0, 0, o(290, 260), o(200, 160), ['ĐỦ', 'TƯ CÁCH'], { co: o(62, 52) }); });
      },
      chu(t, o) {
        chu('đốc tờ Trực Ngôn', o(1420, 540), o(170, 360), 80, t, cau(17) + .2, { giua: true });
        chu('bác sĩ thật', o(1420, 540), o(280, 470), 90, t, that, { giua: true });
        chu('“bạn đồng nghiệp”', o(500, 540), o(220, 580), 90, t, dongNghiep, { giua: true });
      } },
    // 18. Một câu kín: hai người đứng xa nhau
    { tu: cau(18), doc: [960, 1.1],
      ve(t, o) {
        R.phong_khach(t);
        dung(N.XUAN_VOT, o(500, 660), 1, t, [K(cau(18), 'buong', 'thuong'), K(tn, 'buong', 'lo_mo')]);
        baPho(t, o(1420, 1260), [K(cau(18), 'buong', 'thuong'), K(tn, 'buong', 'me')], .98);
        bat(t, tn, 960, 470, () => V.tim(0, 0, 1.8));
      },
      chu(t, o) { chu('nói kín thôi…', o(960, 540), o(250, 430), 80, t, kin, { giua: true }); } },
    // 19. Danh thiếp ba chức
    { tu: cau(19), doc: [960, 1],
      ve(t, o) {
        R.phong_khach(t);
        dung(N.XUAN_VOT, o(420, 720), o(1.15, .95), t, [K(cau(19), 'dua_ra', 'thuong'), K(c2, 'dua_ra', 'me'), K(c3, 'chong_nanh', 'dac_y')]);
        const w = o(1000, 880), h = o(560, 490);
        bat(t, cau(19), o(1260, 960), o(560, 80), () => { rotate(.012); R.to_giay(0, 0, w, h, ['']); shape(rr(40 - w / 2, 30 - h / 2, w - 80, h - 60, 20), { fill: '#FBF7EA', lw: 4 }); });
      },
      chu(t, o) {
        chu('XUÂN', o(1260, 540), o(420, 500), o(130, 120), t, cau(19) + .2, { giua: true });
        chu('nguyên sinh viên trường thuốc', o(1260, 540), o(540, 610), o(64, 58), t, c1, { giua: true });
        chu('giáo sư quần vợt', o(1260, 540), o(650, 705), o(80, 72), t, c2, { giua: true });
        chu('giám đốc hiệu Âu Hoá', o(1260, 540), o(760, 795), o(80, 72), t, c3, { giua: true });
      } },
    // 20. Hồi ức: mới hôm nào còn phủi bụi
    { tu: cau(20), doc: [975, 1.2],
      ve(t, o) {
        R.tiem_au_hoa();
        R.bo_do(1180, 900, '', '#D9A7B0');
        const q = t > phui ? Math.sin((t - phui) * 12) : 0;
        dung(N.XUAN, 800, 1.1, t, [K(cau(20), 'dua_ra', 'thuong'), K(phui, 'dua_ra', 'buon')], { cam: P => R.phat_tran(P.tp[1][0], P.tp[1][1], 1.2 + .25 * q) });
        if (t > phui) for (let i = 0; i < 6; i++) { const u = ((t - phui) * .9 + i / 6) % 1; shape(ell(1110 + (i % 3) * 60 + u * 80, 620 - u * 170 + (i % 2) * 40, 12 + u * 14, 10 + u * 12), { fill: '#D8CFB8', lw: 3 }); }
      },
      chu(t, o) {
        chu('mới hôm nào…', o(420, 540), o(280, 370), 84, t, moi, { giua: true });
        chuDo('giám đốc kiêm phủi bụi', o(960, 540), o(140, 500), o(96, 80), t, phui + .2, { giua: true });
      } },
    // 21. Câu treo: có người đang đem chuyện cũ đi kể. Lời không nói ai, nên chỉ vẽ một cái bóng.
    { tu: cau(21), doc: [960, 1.08],
      ve(t, o) {
        R.duong_pho(t);
        dung(N.XUAN_VOT, o(560, 690), 1.1, t, [K(cau(21), 'buong', 'thuong'), K(nhatBanh, 'buong', 'so'), K(dangKe, 'giat_minh', 'so')]);
        const x = o(1420, 1250);
        shape(spline([[x - 120, 960], [x - 100, 640], [x, 590], [x + 100, 640], [x + 120, 960]]), { fill: '#77706A', lw: 7 });
        shape(ell(x, 500, 92, 104), { fill: '#77706A', lw: 7 });
        text('?', x, 800, { font: '150px Hand', fill: '#FBF7EA' });
        bat(t, nhatBanh, o(1100, 1050), o(400, 370), () => {
          push(); scale(-1, 1); may(190, 120); pop();
          V.banh(-70, 0, 46);
          if (t > thoiLoa) R.loa(130, 0, .8);
        });
      },
      chu(t, o) {
        chu('chuyện cũ của Xuân…', o(560, 540), o(180, 370), 84, t, chuyen, { giua: true });
        chu('đang có người kể', o(1380, 540), o(180, 490), 84, t, dangKe, { giua: true });
      } },
  ];
}
