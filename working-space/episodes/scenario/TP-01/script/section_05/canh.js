// Phần 5: lên hạng giáo sư quần vợt. Người yêu giả, thơ thuốc cảm, sân quần phơi quần, cụ Hồng gả con, ba chức trên danh thiếp.
// Câu 1-10 nằm trong khúc Shorts "Thơ thuốc cảm" nên có doc và đặt chỗ bằng o(). Chữ đỏ chỉ ở câu 5 và câu 20 (đùa thêm).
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
        if (t > don) for (const [i, x] of [o(600, 600), o(1640, 1350)].entries()) bat(t, don + i * .25, x, o(500, 370), () => { may(o(130, 100), 80); R.loa(30, 0, .6); });
      },
      chu(t, o) {
        chu('cô Tuyết', o(430, 540), o(250, 250), 100, t, .25, { giua: true });
        chu('em gái Văn Minh', o(430, 540), o(360, 370), 72, t, em, { giua: true });
        chu('giả vờ, cho người ta đồn', o(1360, 540), o(180, 500), 72, t, don, { giua: true });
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
        chu('quan đốc Xuân', o(500, 540), o(230, 260), 90, t, doc, { giua: true });
        chu('+ vai mới', o(1420, 540), o(230, 380), 80, t, vai, { giua: true });
        chu('người yêu giả', o(1420, 540), o(340, 490), 100, t, yeu, { giua: true });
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
        chu('khách sạn Bồng Lai', o(650, 540), o(180, 260), 88, t, ks, { giua: true });
        chu('chủ cũ của Xuân', o(1430, 540), o(140, 390), 72, t, chuKs, { giua: true });
        chu('từng trả: 2 hào/ngày', o(650, 540), o(300, 500), 72, t, hai, { giua: true });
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
        chu('một thi sĩ', o(1360, 540), o(180, 260), 100, t, thi, { giua: true });
        chu('theo đuổi bằng thơ', o(1360, 540), o(290, 390), 72, t, tho + .2, { giua: true });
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
        chu('thơ: không biết', o(520, 540), o(180, 260), 84, t, khong, { giua: true });
        chuDo('quảng cáo: thuộc lòng', o(1200, 540), o(820, 390), 84, t, thuoc + .1, { giua: true });
      } },
    // 6-7. Ngâm bài bán thuốc cảm; thi sĩ xin hàng
    { tu: cau(6), doc: [960, 1.08],
      ve(t, o) {
        R.ho_bong_lai(t);
        dung(N.XUAN_AU, o(560, 640), 1.05, t, [K(cau(6), 'buong', 'thuong'), K(ngam, 'gio_mot', 'me'), K(nhuc, 'gio_hai_tay', 'me'), K(dungNgay, 'vay', 'dac_y'), K(xin, 'chong_nanh', 'dac_y')]);
        dung(N.TUYET, o(960, 950), .86, t, [K(cau(6), 'buong', 'thuong'), K(nhuc, 'cam', 'ngac_nhien'), K(xin, 'vay', 'me')]);
        dung(N.THI_SI, o(1360, 1270), .96, t, [K(cau(6), 'cam', 'thuong'), K(cam, 'buong', 'ngac_nhien'), K(dungNgay, 'giat_minh', 'so'), K(xin, 'gio_mot', 'buon')],
          { cam: P => { if (t > xin) coTrang(P); } });
        bat(t, cam, o(310, 960), o(330, 300), () => R.chai_nuoc(0, 60));
      },
      chu(t, o) {
        chu('“thơ” đáp lại:', o(960, 540), o(140, 250), 72, t, ngam, { giua: true });
        chu('quảng cáo thuốc cảm', o(960, 540), o(240, 360), 88, t, cam, { giua: true });
        chu('xin hàng!', o(1510, 700), o(240, 500), 110, t, xin, { giua: true });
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
        chu('trào phúng như Tú Mỡ', o(960, 540), o(180, 280), 84, t, tuMo, { giua: true });
        chu('…mùi thuốc?', o(960, 540), o(300, 450), 100, t, mui, { giua: true });
      } },
    // 9. Cô tự trả lời
    { tu: cau(9), doc: [960, 1.15],
      ve(t, o) {
        R.ho_bong_lai(t);
        bat(t, truong, o(300, 960), o(420, 380), () => { rotate(-.06); R.to_giay(0, 0, o(360, 280), 190, ['TRƯỜNG', 'THUỐC'], { co: 58 }); });
        dung(N.XUAN_AU, o(680, 730), 1.08, t, [K(cau(9), 'buong', 'do_nguoi'), K(truong, 'buong', 'ngac_nhien'), K(kh, 'chong_nanh', 'dac_y')]);
        dung(N.TUYET, o(1220, 1180), 1, t, [K(cau(9), 'vay', 'me'), K(truong, 'gio_mot', 'me'), K(kh, 'cam', 'me')], { quay: -1 });
        bat(t, kh, o(960, 960), o(360, 640), () => V.tim(0, 0, 2.2));
      },
      chu(t, o) {
        chu('tự hỏi, tự đáp', o(1300, 540), o(100, 260), 84, t, tu, { giua: true });
        chu('thơ có mùi khoa học', o(960, 540), o(200, 400), 90, t, kh, { giua: true });
      } },
    // 10. Sân quần xây xong
    { tu: cau(10), doc: [960, 1.05],
      ve(t, o) {
        R.san_tu(t, 0);
        baPho(t, o(640, 690), [K(cau(10), 'buong', 'thuong'), K(xong, 'vay', 'me'), K(tram, 'buong', 'dac_y')], .95);
        bat(t, tram, o(1280, 1180), 760, () => { for (let i = 0; i < 5; i++) R.to_bac((i % 2) * 24, -i * 52, '$', (i % 2) * .12 - .06); });
      },
      chu(t, o) {
        chu('sân quần vợt nhà bà Phó', o(960, 540), o(200, 280), 80, t, san, { giua: true });
        chu('gần 800 bạc', o(1280, 540), o(360, 450), 100, t, tram, { giua: true });
      } },
    // 11. Khánh thành: lưới phơi quần
    { tu: cau(11),
      ve(t) {
        R.san_tu(t, t > phoi ? 1 : 0);
        dung(N.VAN_MINH, 330, .9, t, [K(cau(11), 'buong', 'thuong'), K(phoi, 'giat_minh', 'ngac_nhien')]);
        baPho(t, 1600, [K(cau(11), 'vay', 'me'), K(phoi + .3, 'buong', 'do_nguoi')]);
        if (t < phoi) stroke(spline([[560, 700], [960, 760], [1360, 700]], false), 22, { line: '#B3261E' });
      },
      chu(t) {
        chu('lễ khánh thành', 960, 220, 100, t, kt, { giua: true });
        chu('trên lưới: quần bà Phó', 960, 360, 80, t, phoi + .4, { giua: true });
      } },
    // 12. Bà vú giải thích
    { tu: cau(12),
      ve(t) {
        R.san_tu(t, 1);
        dung(N.BA_VU, 560, 1.05, t, [K(cau(12), 'buong', 'thuong'), K(goi, 'dua_ra', 'thuong'), K(phoi2, 'vay', 'me')]);
        baPho(t, 1500, [K(cau(12), 'buong', 'do_nguoi'), K(phoi2, 'xiu', 'do_nguoi')]);
        bat(t, goi, 1030, 320, () => { rotate(-.03); R.to_giay(0, 0, 460, 160, ['SÂN QUẦN'], { co: 92 }); });
        if (t > ai) net([[1030, 420], [1030, 535], [1006, 505], [1030, 535], [1054, 505]], 10, clamp((t - ai) / .4));
      },
      chu(t) {
        chu('bà vú giải thích', 420, 200, 76, t, vu, { giua: true });
        chu('cứ theo tên mà làm', 1500, 200, 80, t, phoi2 + .2, { giua: true });
      } },
    // 13. Cụ Hồng tức mình gả con
    { tu: cau(13),
      ve(t) {
        R.nha_cu_hong();
        dung(N.CU_BA, 420, .95, t, [K(cau(13), 'buong', 'thuong'), K(cai, 'chong_nanh', 'gian'), K(ga, 'giat_minh', 'ngac_nhien')]);
        dung(N.CU_HONG, 780, 1.05, t, [K(cau(13), 'buong', 'thuong'), K(cai, 'chi_tay', 'gian'), K(tb, 'gio_hai_tay', 'gian'), K(thang, 'chong_nanh', 'gian')], { quay: t < tb ? 1 : -1 });
        dung(N.TUYET, 1170, .9, t, [K(cau(13), 'buong', 'thuong'), K(ga, 'giat_minh', 'ngac_nhien')]);
        if (t > thang - .2) dung(N.XUAN_AU, lerp(1950, 1500, ss((t - thang + .2) / .5)), 1, t, [K(cau(13), 'buong', 'ngac_nhien')]);
      },
      chu(t) {
        chu('cãi vợ', 420, 250, 90, t, cai, { giua: true });
        chu('tức mình: gả luôn!', 960, 140, 100, t, ga, { giua: true });
      } },
    // 14. Nhảy một bước lên giáo sư
    { tu: cau(14),
      ve(t) {
        R.san_tu(t, 0);
        const k = clamp((t - nhay) / .6), x = lerp(560, 1180, ss(k)), y = lerp(944, 760, ss(k)) - 200 * Math.sin(Math.PI * k);
        V.be(1180, 760, 340, 190);
        for (const [i, q] of [300, 400, 800].entries()) V.banh(q, 930 - (i % 2) * 14, 22);
        baPho(t, 1630, [K(cau(14), 'buong', 'thuong'), K(banh, 'cam', 'buon'), K(nhay, 'giat_minh', 'ngac_nhien'), K(gs + .5, 'vay', 'me')]);
        ng(k < 1 ? N.XUAN_AU : N.XUAN_VOT, x, y, .9, t, [K(cau(14), 'buong', 'thuong'), K(banh, 'buong', 'so'), K(nhay, 'gio_hai_tay', 'me'), K(gs + .4, 'chong_nanh', 'dac_y')]);
      },
      chu(t) {
        chu('“sinh viên trường thuốc”', 520, 220, 80, t, sv, { giua: true });
        chu('ai nỡ bắt nhặt banh?', 520, 340, 72, t, banh, { giua: true });
        chu('hạng mới: giáo sư quần vợt', 1260, 120, 84, t, gs, { giua: true });
      } },
    // 15. Đồ giáo sư, hai đứa nhặt banh
    { tu: cau(15),
      ve(t) {
        R.san_tu(t, 0);
        dung(N.XUAN_VOT, 960, 1.15, t, [K(cau(15), 'chong_nanh', 'dac_y'), K(haiDua, 'vay', 'dac_y')], { cam: P => { if (t < haiDua) V.vot(P.tt[1][0], P.tt[1][1], -.5); } });
        if (t > haiDua - .3) for (const [i, [tuX, denX]] of [[-150, 290], [2070, 1680]].entries()) {
          const x = lerp(tuX, denX, ss((t - haiDua + .3) / .8)), nhat = haiDua + 1 + i * .2;
          dung(N.NHOC, x, .7, t, [K(cau(15), 'cui_nhat', 'thuong'), K(nhat, 'cam', 'me')], { quay: i ? -1 : 1, cam: () => { if (t > nhat) V.banh(0, -262, 30); } });
        }
        if (t > somi) net([[690, 500], [840, 610], [800, 604], [840, 610], [826, 572]], 9, clamp((t - somi) / .3));
        if (t > giay) net([[1220, 880], [1085, 920], [1122, 888], [1085, 920], [1134, 928]], 9, clamp((t - giay) / .3));
      },
      chu(t) {
        chu('sơ mi cộc tay', 560, 470, 72, t, somi, { giua: true });
        chu('giày vải trắng', 1390, 880, 72, t, giay, { giua: true });
        chu('có hai đứa nhặt banh riêng', 960, 180, 84, t, haiDua, { giua: true });
      } },
    // 16. Vợ chồng Văn Minh đưa Xuân sang ở hẳn nhà bà Phó
    { tu: cau(16),
      ve(t) {
        R.phong_khach(t);
        const k = ss((t - oHan) / 1.2);
        dung(N.VAN_MINH, 820, .9, t, [K(cau(16), 'buong', 'lo_mo'), K(deNghi, 'dua_ra', 'me')], { quay: -1 });
        dung(N.BA_VAN_MINH, 1070, .88, t, [K(cau(16), 'buong', 'lo_mo'), K(deNghi, 'vay', 'me')]);
        dung(N.TUYET, 1660, .9, t, [K(cau(16), 'buong', 'thuong'), K(oHan, 'xiu', 'buon')]);
        dung(N.XUAN_VOT, lerp(1390, 560, k), .96, t, [K(cau(16), 'buong', 'thuong'), K(tach, 'buong', 'so'), K(oHan, 'buong', 'ngac_nhien'), K(day, 'chong_nanh', 'dac_y')]);
        baPho(t, 190, [K(cau(16), 'buong', 'thuong'), K(oHan, 'buong', 'me')], .86);
        if (t > day - .2) dung(N.PHUOC, 370, .72, t, [K(cau(16), 'buong', 'thuong')]);
      },
      chu(t) {
        chu('mục tiêu: tách khỏi Tuyết', 1350, 170, 76, t, tach, { giua: true });
        chu('ở hẳn nhà bà Phó', 450, 170, 76, t, oHan, { giua: true });
        chu('thầy của cậu Phước', 450, 280, 76, t, day, { giua: true });
      } },
    // 17. Đốc tờ thật công nhận
    { tu: cau(17),
      ve(t) {
        R.phong_khach(t);
        dung(N.XUAN_VOT, 700, 1.05, t, [K(cau(17), 'buong', 'so'), K(goiX, 'dua_ra', 'ngac_nhien'), K(dongNghiep, 'dua_ra', 'dac_y'), K(du, 'chong_nanh', 'dac_y')]);
        dung(N.DOC_TO, 1140, 1.05, t, [K(cau(17), 'buong', 'thuong'), K(goiX, 'dua_ra', 'me'), K(du, 'vay', 'me')], { quay: -1 });
        bat(t, du, 1590, 560, () => { rotate(.05); R.to_giay(0, 0, 290, 200, ['ĐỦ', 'TƯ CÁCH'], { co: 62 }); });
      },
      chu(t) {
        chu('đốc tờ Trực Ngôn', 1420, 170, 80, t, cau(17) + .2, { giua: true });
        chu('bác sĩ thật', 1420, 280, 90, t, that, { giua: true });
        chu('“bạn đồng nghiệp”', 500, 220, 90, t, dongNghiep, { giua: true });
      } },
    // 18. Một câu kín: hai người đứng xa nhau
    { tu: cau(18),
      ve(t) {
        R.phong_khach(t);
        dung(N.XUAN_VOT, 500, 1, t, [K(cau(18), 'buong', 'thuong'), K(tn, 'buong', 'lo_mo')]);
        baPho(t, 1420, [K(cau(18), 'buong', 'thuong'), K(tn, 'buong', 'me')], .98);
        bat(t, tn, 960, 470, () => V.tim(0, 0, 1.8));
      },
      chu(t) { chu('nói kín thôi…', 960, 250, 80, t, kin, { giua: true }); } },
    // 19. Danh thiếp ba chức
    { tu: cau(19),
      ve(t) {
        R.phong_khach(t);
        dung(N.XUAN_VOT, 420, 1.15, t, [K(cau(19), 'dua_ra', 'thuong'), K(c2, 'dua_ra', 'me'), K(c3, 'chong_nanh', 'dac_y')]);
        bat(t, cau(19), 1260, 560, () => { rotate(.012); R.to_giay(0, 0, 1000, 560, ['']); shape(rr(-460, -250, 920, 500, 20), { fill: '#FBF7EA', lw: 4 }); });
      },
      chu(t) {
        chu('XUÂN', 1260, 420, 130, t, cau(19) + .2, { giua: true });
        chu('nguyên sinh viên trường thuốc', 1260, 540, 64, t, c1, { giua: true });
        chu('giáo sư quần vợt', 1260, 650, 80, t, c2, { giua: true });
        chu('giám đốc hiệu Âu Hoá', 1260, 760, 80, t, c3, { giua: true });
      } },
    // 20. Hồi ức: mới hôm nào còn phủi bụi
    { tu: cau(20),
      ve(t) {
        R.tiem_au_hoa();
        R.bo_do(1180, 900, '', '#D9A7B0');
        const q = t > phui ? Math.sin((t - phui) * 12) : 0;
        dung(N.XUAN, 800, 1.1, t, [K(cau(20), 'dua_ra', 'thuong'), K(phui, 'dua_ra', 'buon')], { cam: P => R.phat_tran(P.tp[1][0], P.tp[1][1], 1.2 + .25 * q) });
        if (t > phui) for (let i = 0; i < 6; i++) { const u = ((t - phui) * .9 + i / 6) % 1; shape(ell(1110 + (i % 3) * 60 + u * 80, 620 - u * 170 + (i % 2) * 40, 12 + u * 14, 10 + u * 12), { fill: '#D8CFB8', lw: 3 }); }
      },
      chu(t) {
        chu('mới hôm nào…', 420, 280, 84, t, moi, { giua: true });
        chuDo('giám đốc kiêm phủi bụi', 960, 140, 96, t, phui + .2, { giua: true });
      } },
  ];
}
