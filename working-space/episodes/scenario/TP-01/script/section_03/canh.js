// Phần 3: lên hạng nhân viên tiệm may Âu Hoá. Đổi việc lấy sân quần, biển chữ tân thời, học vẹt tên áo, hợp đồng của ông phán.
// Không có khúc Shorts nên chỉ có bố cục khung ngang. "Mọc sừng" chỉ diễn bằng nét mặt, không vẽ sừng.
import { back, clamp, ss, lerp } from '/core/lib.js';
import { push, pop, translate, rotate, scale, shape, fillOnly, stroke, ell, spline, rect, rr, dot } from '/styles/scifi-toon/demo/toon.js';
import { chu, chuDo, net, bong, MUC, NHAT, XAM } from './giay.js';
import * as N from './nhan_vat.js';
import * as R from './vat_rieng.js';

const nay = (t, t0, d = .3) => t < t0 ? 0 : back((t - t0) / d, 2);
const ng = (kieu, x, y, s, t, khoa, o = {}) => N.dien({ kieu, x, y, s, t, khoa, ...o });
const K = (t, the, mat) => ({ t, the, mat });
const bat = (t, t0, x, y, ve) => { if (t < t0) return; push(); translate(x, y); scale(nay(t, t0)); ve(); pop(); };
const the_chu = (t, t0, s, x, y, w, co = 64, a = -.04) => bat(t, t0, x, y, () => { rotate(a); shape(rr(-w / 2, -co * .9, w, co * 1.8, 10), { fill: '#FBF7EA', lw: 6 }); chu(s, 0, co * .08, co, t, t0, { giua: true }); });

// sân quần vợt thu nhỏ (thứ đổi được bằng Xuân)
const san_nho = () => {
  shape([[-190, -60], [190, -60], [240, 90], [-240, 90]], { fill: '#D9C48E', lw: 7 });
  stroke([[-150, -30], [150, -30]], 4); stroke([[-190, 60], [190, 60]], 4); stroke([[0, -30], [0, 60]], 4);
  stroke([[-215, 12], [215, 12]], 7); for (let x = -190; x < 200; x += 38) stroke([[x, -26], [x, 12]], 2.5);
};
// miếng gỗ tam giác của biển hiệu; goc = 0 thì đỉnh quay lên
const tam_giac = (x, y, goc) => { push(); translate(x, y); rotate(goc); shape([[0, -110], [105, 75], [-105, 75]], { fill: '#F0D98A', lw: 8 }); pop(); };
// con vẹt đậu vai
const vet = (t) => {
  shape(spline([[-30, 30], [-42, -16], [-18, -52], [22, -46], [34, -6], [22, 32]]), { fill: '#8FA05A', lw: 6 });
  shape([[-20, 28], [-44, 92], [0, 34]], { fill: '#738342', lw: 5 });
  shape([[-34, -30], [-70, -20], [-52, -2 + 5 * Math.abs(Math.sin(t * 9))], [-32, -8]], { fill: '#E3B23C', lw: 5 });
  dot(-12, -28, 6);
};
// tủ, kệ vải mờ phía sau và một ma-nơ-canh trơn
const tiem = () => R.tiem_au_hoa();

export function CANH({ luc, cau }) {
  const tiemT = luc(1, 'Âu Hoá'), vc = luc(1, 'vợ chồng'), bp = luc(1, 'bà Phó'), di = luc(1, 'dì');
  const gui = luc(2, 'gửi'), doi = luc(2, 'đổi lại'), san = luc(2, 'sân quần'), cung = luc(2, 'dì cháu');
  const duHoc = luc(3, 'du học'), bang = luc(3, 'không cầm'), manh = luc(3, 'bằng nào');
  const truoc = luc(4, 'Đứng'), doc = luc(4, 'không đọc'), bien = luc(4, 'biển hiệu');
  const roi = luc(5, 'cũng rối'), go = luc(5, 'miếng gỗ'), chuA = luc(5, 'chữ A'), chuU = luc(5, 'chữ U'), hoa = luc(5, 'hoa mắt');
  const viec = luc(6, 'Việc đầu tiên'), cc = luc(6, 'cải cách'), choi = luc(6, 'cầm chổi'), mnc = luc(6, 'phủi bụi');
  const ten = luc(7, 'tên riêng'), loi = luc(7, 'Lời hứa'), chinh = luc(7, 'Chinh phục'), day = luc(7, 'Dậy thì'), ngay = luc(7, 'Ngây thơ');
  const nho = luc(8, 'Nhớ'), bo = luc(8, 'bộ');
  const phui = luc(9, 'phủi bụi'), docTo = luc(9, 'đọc to'), thuoc = luc(9, 'thuộc làu'), vetT = luc(9, 'con vẹt');
  const tho = luc(10, 'thợ may'), ho = luc(10, 'hô hào'), tan = luc(10, 'tân thời'), camV = luc(10, 'nhưng cấm'), vo = luc(10, 'vợ mình');
  const ly = luc(11, 'Lý lẽ'), pn = luc(11, 'phụ nữ'), nguoiKhac = luc(11, 'người khác');
  const phan = luc(12, 'ông phán'), bd = luc(12, 'bưu điện'), re = luc(12, 'rể'), ghe = luc(12, 'ghé tiệm'), nhoN = luc(12, 'nói nhỏ');
  const khai = luc(13, 'tự khai'), sung = luc(13, 'mọc sừng'), phanBoi = luc(13, 'phản bội');
  const dat = luc(14, 'đặt hàng'), chuc = luc(14, 'một chục'), gap = luc(14, 'gặp tôi'), chiMat = luc(14, 'chỉ mặt'), cauAy = luc(14, 'đúng câu');
  const giau = luc(15, 'giấu'), boTien = luc(15, 'bỏ tiền'), tb = luc(15, 'thông báo');
  const truocN = luc(16, 'đưa trước'), conNo = luc(16, 'còn nợ'), ghiSo = luc(17, 'ghi sổ'), latDoi = luc(17, 'lát đòi');
  const may = luc(18, 'đi may'), au = luc(18, 'Âu phục');
  const tham = luc(19, 'hô thầm'), van = luc(19, 'vạn tuế'), chong = luc(19, 'chồng mọc');

  // bốn bộ đồ trên ma-nơ-canh; moc = lúc từng bộ bật lên
  const BO = [['Lời hứa', '#D9A7B0'], ['Chinh phục', '#9FB7C9'], ['Dậy thì', '#E9CF72'], ['Ngây thơ', '#F4F1E8']];

  return [
    // 1. Tiệm Âu Hoá và chủ tiệm
    { tu: 0,
      ve(t) {
        tiem(); R.bien_au_hoa(960, 180);
        bong(760, 944, 200); bong(1060, 944, 200);
        ng(N.VAN_MINH, 760, 944, .9, t, [K(0, 'buong', 'thuong'), K(vc, 'chong_nanh', 'dac_y')]);
        ng(N.BA_VAN_MINH, 1060, 944, .9, t, [K(0, 'buong', 'thuong'), K(vc + .25, 'vay', 'me')]);
        bong(330, 944, 180);
        ng(N.XUAN, 330, 944, .9, t, [K(0, 'buong', 'thuong'), K(tiemT, 'buong', 'ngac_nhien')]);
        if (t > bp - .1) { const k = ss((t - bp + .1) / .4), x = lerp(1900, 1520, k); bong(x, 944, 240); ng(N.PHO_DOAN, x, 944, .92, t, [K(0, 'buong', 'thuong'), K(di, 'vay', 'dac_y')]); }
      },
      chu(t) {
        the_chu(t, .3, 'hạng mới: tiệm may', 360, 100, 580, 66);
        chu('vợ chồng Văn Minh', 910, 305, 68, t, vc, { giua: true });
        chu('dì: bà Phó Đoan', 1560, 290, 64, t, di, { giua: true });
      } },
    // 2. Đổi Xuân lấy sân quần
    { tu: cau(2),
      ve(t) {
        tiem();
        const k = ss((t - gui) / .9), x = lerp(520, 800, k);
        bong(300, 944, 240); bong(x, 944, 180);
        ng(N.PHO_DOAN, 300, 944, .92, t, [K(cau(2), 'buong', 'thuong'), K(gui, 'dua_ra', 'dac_y'), K(cung, 'gio_mot', 'me')]);
        ng(N.XUAN, x, 944, .9, t, [K(cau(2), 'xiu', 'lo_mo'), K(doi, 'buong', 'ngac_nhien'), K(san + .6, 'xiu', 'do_nguoi')]);
        bong(1640, 944, 200);
        ng(N.VAN_MINH, 1640, 944, .9, t, [K(cau(2), 'buong', 'thuong'), K(doi, 'gio_hai_tay', 'me')]);
        bat(t, san, 1220, 620, san_nho);
        if (t > doi) { const p = clamp((t - doi) / .4); net([[900, 390], [1040, 350], [1180, 390]], 9, p); net([[1180, 450], [1040, 490], [900, 450]], 9, p); if (p >= 1) { stroke([[1145, 355], [1185, 393], [1135, 398]], 9); stroke([[935, 485], [895, 447], [945, 442]], 9); } }
      },
      chu(t) {
        chu('sân quần vợt', 1220, 800, 72, t, san, { giua: true });
        chuDo('tỉ giá: 1 Xuân = 1 sân', 960, 170, 96, t, san + 1, { giua: true });
      } },
    // 3. Du học về tay không
    { tu: cau(3),
      ve(t) {
        R.duong_pho(t);
        const k = ss((t - cau(3)) / 1), x = lerp(420, 760, k);
        bong(x, 944, 220);
        ng(N.VAN_MINH, x, 944, 1.05, t, [K(cau(3), 'dua_ra', 'dac_y'), K(bang, 'dua_ra', 'thuong'), K(manh + .5, 'dua_ra', 'do_nguoi')],
          { cam: P => { const [a, b] = P.tp[1]; shape(rr(a - 30, b + 6, 150, 110, 14), { fill: '#8C5A36', lw: 6 }); stroke([[a + 20, b + 6], [a + 24, b - 16], [a + 66, b - 16], [a + 70, b + 6]], 7); } });
        bat(t, bang, 1350, 460, () => { rotate(.03); shape(rect(-200, -150, 400, 300), { fill: '#A9713F', lw: 8 }); shape(rect(-165, -115, 330, 230), { fill: '#FBF7EA', lw: 5 }); });
      },
      chu(t) {
        chu('du học về', 760, 190, 90, t, duHoc, { giua: true });
        chu('mảnh bằng: 0', 1350, 690, 80, t, manh, { giua: true });
        chuDo('khung vẫn chờ', 1350, 190, 96, t, manh + .35, { giua: true });
      } },
    // 4. Xuân không đọc nổi biển
    { tu: cau(4),
      ve(t) {
        R.duong_pho(t);
        shape(rect(560, 330, 800, 614), { fill: '#E4D9C4', lw: 7 }); shape(rect(830, 560, 260, 384), { fill: '#CBD8DA', lw: 6 }); stroke([[960, 560], [960, 944]], 5);
        R.bien_au_hoa(960, 420, 1.25);
        bong(360, 950, 220);
        ng(N.XUAN, 360, 950, 1.05, t, [K(cau(4), 'buong', 'thuong'), K(doc, 'chong_nanh', 'lo_mo'), K(bien, 'vay', 'do_nguoi')]);
      },
      chu(t) {
        chu('đọc: …', 360, 250, 110, t, doc + .5, { giua: true });
        chu('chữ tân thời', 960, 190, 80, t, luc(4, 'tân thời'), { giua: true });
      } },
    // 5. Miếng gỗ tam giác
    { tu: cau(5),
      ve(t) {
        R.duong_pho(t);
        const goc = Math.PI * ss((t - chuU + .25) / .35) + (t > roi && t < chuA ? .5 * Math.sin((t - roi) * 6) : 0) + (t > hoa ? (t - hoa) * 5 : 0);
        bong(620, 944, 240);
        ng(N.DAN, 620, 944, 1.05, t, [K(cau(5), 'buong', 'thuong'), K(roi, 'vay', 'lo_mo'), K(go, 'dua_ra', 'thuong'), K(chuA, 'dua_ra', 'dac_y'), K(chuU, 'dua_ra', 'ngac_nhien'), K(hoa, 'gio_hai_tay', 'nham')]);
        if (t > go) tam_giac(1020, 600, goc); else R.bien_au_hoa(1250, 480, .8);
        if (t > hoa) for (const [x, y] of [[470, 340], [780, 320]]) net(Array.from({ length: 40 }, (_, i) => [x + (6 + i * 1.5) * Math.cos(i * .5 + t * 6), y + (6 + i * 1.5) * Math.sin(i * .5 + t * 6)]), 5, 1);
      },
      chu(t) {
        chu('người đóng biển', 620, 190, 72, t, cau(5) + .3, { giua: true });
        chu('= chữ A', 1420, 450, 110, t, chuA, { giua: true });
        chu('= chữ U?', 1420, 640, 110, t, chuU, { giua: true });
      } },
    // 6. Cải cách xã hội bằng chổi phất trần
    { tu: cau(6),
      ve(t) {
        tiem();
        bat(t, cc, 960, 170, () => { shape(rr(-520, -90, 1040, 180, 14), { fill: '#E9D08A', lw: 8 }); });
        R.bo_do(1330, 900, '', '#D9A7B0'); R.bo_do(1620, 900, '', '#9FB7C9');
        const x = t < choi ? 700 : lerp(700, 1040, ss((t - choi) / .8)), q = t > mnc ? Math.sin((t - mnc) * 11) : 0;
        bong(x, 944, 220);
        ng(N.XUAN, x, 944, 1, t, [K(cau(6), 'gio_hai_tay', 'me'), K(cc, 'chong_nanh', 'dac_y'), K(choi, 'dua_ra', 'thuong'), K(mnc, 'dua_ra', 'lo_mo')],
          { cam: P => { if (t > choi) R.phat_tran(P.tp[1][0] + 10, P.tp[1][1], 1.25 + .3 * q); } });
        if (t > mnc) for (let i = 0; i < 6; i++) { const u = ((t - mnc) * 1.3 + i * .17) % 1; shape(ell(1240 - u * 90 + i * 12, 640 - u * 180 + (i % 3) * 40, 9 + u * 14, 8 + u * 10), { fill: '#E2DAC6', line: NHAT, lw: 4 }); }
      },
      chu(t) { chu('CẢI CÁCH XÃ HỘI', 960, 196, 100, t, cc, { giua: true }); chuDo('mũi nhọn: bụi', 420, 440, 90, t, mnc + .9, { giua: true }); } },
    // 7. Bộ nào cũng có tên
    { tu: cau(7),
      ve(t) {
        tiem();
        const moc = [loi, chinh, day, ngay];
        for (let i = 0; i < 4; i++) {
          const x = 330 + i * 420;
          R.bo_do(x, 860, t > moc[i] ? BO[i][0] : '', BO[i][1]);
        }
        if (t > bo) net(Array.from({ length: 37 }, (_, i) => [1590 + 165 * Math.cos(i / 36 * 6.6 - 2), 720 + 260 * Math.sin(i / 36 * 6.6 - 2)]), 10, clamp((t - bo) / .4));
      },
      chu(t) {
        chu('áo có tên riêng', 960, 190, 90, t, ten, { giua: true });
        chu('nhớ bộ này!', 1500, 340, 80, t, bo + .2, { giua: true });
      } },
    // 8. Học vẹt
    { tu: cau(9),
      ve(t) {
        tiem();
        R.bo_do(1500, 900, 'Lời hứa', '#D9A7B0');
        const q = Math.sin((t - cau(9)) * 9);
        bong(900, 944, 240);
        ng(N.XUAN, 900, 944, 1.15, t, [K(cau(9), 'dua_ra', 'thuong'), K(docTo, 'dua_ra', 'me'), K(thuoc, 'dua_ra', 'dac_y')],
          { cam: P => R.phat_tran(P.tp[1][0] + 10, P.tp[1][1], 1.2 + .3 * q) });
        bat(t, vetT, 822, 515, () => vet(t));
        const bong_noi = (x, y, s, t0) => the_chu(t, t0, s, x, y, 380, 62);
        bong_noi(380, 300, 'Lời hứa!', docTo); bong_noi(330, 480, 'Chinh phục!', docTo + .5); bong_noi(410, 660, 'Dậy thì!', thuoc);
      },
      chu(t) { chuDo('bản sao: đã cài tiếng', 1180, 170, 90, t, vetT + .55, { giua: true }); } },
    // 9. Nhà mỹ thuật hô hào, trừ vợ
    { tu: cau(10),
      ve(t) {
        tiem();
        bong(640, 944, 220);
        ng(N.TYPN, 640, 944, 1, t, [K(cau(10), 'buong', 'thuong'), K(ho, 'cam_loa', 'me'), K(camV, 'chi_tay', 'gian')], { quay: t < camV ? 1 : -1, cam: () => { if (t > ho && t < camV) R.loa(-40, -410, 1, .12); } });
        R.bo_do(1000, 900, '', '#D9A7B0');
        if (t > camV - .3) { bong(1450, 944, 220); ng(N.BA_TYPN, 1450, 944, .98, t, [K(camV - .3, 'buong', 'thuong'), K(camV + .2, 'giat_minh', 'ngac_nhien'), K(vo + .4, 'xiu', 'buon')]); }
        if (t > vo) { const p = clamp((t - vo) / .3); net([[910, 560], [1090, 780]], 16, p); net([[1090, 560], [910, 780]], 16, clamp((t - vo - .15) / .3)); }
      },
      chu(t) {
        chu('ông Typn, thợ may', 640, 150, 68, t, tho, { giua: true });
        chu('“Tân thời lên!”', 300, 330, 80, t, tan, { giua: true });
        chu('vợ ông', 1450, 330, 72, t, vo, { giua: true });
      } },
    // 10. Lý lẽ: bảng quy định
    { tu: cau(11),
      ve(t) {
        tiem();
        shape(rr(720, 240, 900, 520, 18), { fill: '#FBF7EA', lw: 8 });
        stroke([[760, 385], [1580, 385]], 4); stroke([[760, 560], [1580, 560]], 4);
        if (t > pn) net([[1420, 480], [1455, 520], [1540, 420]], 16, clamp((t - nguoiKhac) / .25));
        if (t > nguoiKhac + .5) { net([[1430, 610], [1530, 710]], 16, clamp((t - nguoiKhac - .5) / .2)); net([[1530, 610], [1430, 710]], 16, clamp((t - nguoiKhac - .65) / .2)); }
        bong(380, 950, 220);
        ng(N.TYPN, 380, 950, 1.1, t, [K(cau(11), 'chong_nanh', 'thuong'), K(pn, 'vay', 'dac_y'), K(nguoiKhac + .6, 'chong_nanh', 'me')]);
      },
      chu(t) {
        chu('AI ĐƯỢC TÂN THỜI?', 1170, 340, 76, t, ly, { giua: true });
        chu('vợ người khác', 800, 495, 90, t, pn);
        chu('vợ mình', 800, 685, 90, t, nguoiKhac + .4);
      } },
    // 11. Ông phán ghé tiệm
    { tu: cau(12),
      ve(t) {
        tiem();
        bong(700, 944, 220);
        ng(N.XUAN, 700, 944, 1, t, [K(cau(12), 'dua_ra', 'thuong'), K(nhoN, 'buong', 'lo_mo')], { cam: P => { if (t < nhoN) R.phat_tran(P.tp[1][0] + 10, P.tp[1][1], 1.2); } });
        const k = ss((t - cau(12)) / 1.2), k2 = ss((t - nhoN) / .5), x = lerp(1900, 1340, k) - 260 * k2;
        bong(x, 944, 220);
        ng(N.ONG_PHAN, x, 944 - (k < 1 ? 8 * Math.abs(Math.sin(t * 9)) : 0), 1, t, [K(cau(12), 'buong', 'thuong'), K(ghe, 'xiu', 'lo_mo'), K(nhoN, 'cam_loa', 'lo_mo')]);
      },
      chu(t) {
        chu('ông phán bưu điện', 1350, 170, 76, t, bd, { giua: true });
        chu('rể nhà Văn Minh', 1350, 270, 68, t, re, { giua: true });
        chu('psst…', 890, 270, 80, t, nhoN + .3, { giua: true });
      } },
    // 12. Tự khai: chỉ nét mặt
    { tu: cau(13),
      ve(t) {
        tiem();
        bong(620, 950, 240); bong(1280, 950, 240);
        ng(N.XUAN, 620, 950, 1.15, t, [K(cau(13), 'buong', 'thuong'), K(sung, 'giat_minh', 'ngac_nhien'), K(phanBoi, 'buong', 'do_nguoi')]);
        ng(N.ONG_PHAN, 1280, 950, 1.15, t, [K(cau(13), 'xiu', 'buon'), K(khai, 'cam', 'buon')]);
      },
      chu(t) { chu('“Tôi mọc sừng.”', 1280, 100, 96, t, sung, { giua: true }); chu('= bị vợ phản bội', 1280, 190, 68, t, phanBoi, { giua: true }); } },
    // 13. Đơn đặt hàng
    { tu: cau(14),
      ve(t) {
        tiem();
        bong(520, 950, 240); bong(1450, 950, 240);
        ng(N.XUAN, 520, 950, 1.05, t, [K(cau(14), 'buong', 'lo_mo'), K(chuc, 'buong', 'ngac_nhien'), K(chiMat, 'dua_ra', 'thuong'), K(cauAy, 'dua_ra', 'dac_y')]);
        ng(N.ONG_PHAN, 1450, 950, 1.05, t, [K(cau(14), 'dua_ra', 'thuong'), K(dat, 'gio_mot', 'dac_y'), K(chiMat, 'buong', 'me')]);
        bat(t, chuc, 980, 420, () => R.to_giay(0, 0, 440, 280, ['ĐƠN HÀNG', '10 đồng'], { a: -.04, co: 80 }));
      },
      chu(t) {
        chu('hễ gặp là làm', 980, 660, 72, t, gap, { giua: true });
        chu('chỉ mặt + nói', 980, 770, 80, t, chiMat, { giua: true });
        chuDo('khách tự chọn lời', 960, 150, 90, t, cauAy + .9, { giua: true });
      } },
    // 14. Người ta giấu, ông này thông báo
    { tu: cau(15),
      ve(t) {
        R.duong_pho(t);
        stroke([[960, 250], [960, 960]], 6);
        bong(480, 944, 220); bong(1360, 944, 220);
        ng(N.DAN, 480, 944, .96, t, [K(cau(15), 'buong', 'so'), K(giau, 'cam', 'so')], { cam: () => { if (t > giau) R.to_giay(4, -430, 250, 290, [], { a: .05 }); } });
        ng(N.ONG_PHAN, 1360, 944, .96, t, [K(cau(15), 'buong', 'thuong'), K(boTien, 'gio_mot', 'dac_y'), K(tb, 'cam_loa', 'me')], { cam: () => { if (t > tb) R.loa(-40, -410, 1.1, .12); } });
        if (t > boTien && t < tb) R.to_bac(1540, 500, '10đ', .1);
      },
      chu(t) {
        chu('người ta: giấu', 480, 150, 80, t, giau, { giua: true });
        chu('ông này: thuê loa', 1420, 150, 80, t, boTien, { giua: true });
        chuDo('quảng cáo trả phí', 1420, 260, 90, t, tb + .4, { giua: true });
      } },
    // 15. Đặt cọc năm đồng, còn nợ năm đồng
    { tu: cau(16),
      ve(t) {
        tiem();
        bong(440, 950, 220); bong(1020, 950, 220);
        ng(N.XUAN, 440, 950, 1, t, [K(cau(16), 'buong', 'thuong'), K(truocN + .6, 'cam', 'me')], { cam: () => { if (t > truocN + .6) R.to_bac(0, -266, '5đ'); } });
        ng(N.ONG_PHAN, 1020, 950, 1, t, [K(cau(16), 'dua_ra', 'thuong'), K(conNo, 'xiu', 'lo_mo')], { quay: 1 });
        if (t > truocN && t <= truocN + .6) R.to_bac(lerp(960, 500, ss((t - truocN) / .6)), 640, '5đ', -.08);
        bat(t, ghiSo, 1520, 520, () => { shape(rr(-240, -230, 480, 460, 16), { fill: '#FBF7EA', lw: 8 }); for (let y = -90; y < 200; y += 75) stroke([[-200, y], [200, y]], 3, { line: XAM }); });
      },
      chu(t) {
        chu('đưa trước: 5đ', 440, 250, 76, t, truocN, { giua: true });
        chu('còn nợ: 5đ', 1020, 250, 76, t, conNo, { giua: true });
        chu('SỔ NỢ', 1520, 370, 90, t, ghiSo + .1, { giua: true });
        chuDo('phán: thiếu 5đ', 1520, 560, 72, t, latDoi + .35, { giua: true });
      } },
    // 16. May Âu phục, hô thầm
    { tu: cau(18),
      ve(t) {
        tiem();
        const moi = t > au;
        bong(960, 950, 260);
        ng(moi ? N.XUAN_AU : N.XUAN, 960, 950, 1.2, t, [K(cau(18), 'dua_ra', 'me'), K(au, 'chong_nanh', 'dac_y'), K(tham, 'cam', 'lo_mo'), K(van, 'gio_hai_tay', 'me')],
          { cam: () => { if (!moi) R.to_bac(130, -300, '5đ'); } });
        if (t > au) for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, r = 230 + 90 * clamp((t - au) / .4); if (t < au + .9) stroke([[960 + Math.cos(a) * r, 560 + Math.sin(a) * r], [960 + Math.cos(a) * (r + 60), 560 + Math.sin(a) * (r + 60)]], 8, { line: '#E3B23C' }); }
      },
      chu(t) {
        chu('5đ → Âu phục', 420, 190, 90, t, au, { giua: true });
        chu('(hô thầm)', 1480, 190, 70, t, tham, { giua: true });
        chu('“Vạn tuế!”', 1480, 310, 120, t, van, { giua: true });
        chuDo('thị trường tiềm năng', 470, 420, 76, t, chong + .8, { giua: true });
      } },
  ];
}
