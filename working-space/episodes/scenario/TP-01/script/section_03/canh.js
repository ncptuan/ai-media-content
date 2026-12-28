// Phần 3: lên hạng nhân viên tiệm may Âu Hoá. Đổi việc lấy sân quần, biển chữ tân thời, học vẹt tên áo, hợp đồng của ông phán.
// Cả phần đăng riêng trên TikTok nên cảnh nào cũng có doc và đặt chỗ bằng o(ngang, dọc).
// "Mọc sừng" chỉ diễn bằng nét mặt, không vẽ sừng.
import { back, clamp, ss, lerp } from '/core/lib.js';
import { push, pop, translate, rotate, scale, shape, fillOnly, stroke, ell, spline, rect, rr, dot } from '/styles/scifi-toon/demo/toon.js';
import { chu, chuDo, net, bong, NHAT, XAM } from './giay.js';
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
  const conLai = luc(20, 'còn lại'), chuaTra = luc(20, 'chưa trả');

  // bốn bộ đồ trên ma-nơ-canh; moc = lúc từng bộ bật lên
  const BO = [['Lời hứa', '#D9A7B0'], ['Chinh phục', '#9FB7C9'], ['Dậy thì', '#E9CF72'], ['Ngây thơ', '#F4F1E8']];

  return [
    // 1. Tiệm Âu Hoá và chủ tiệm
    { tu: 0, doc: [960, 1.05],
      ve(t, o) {
        tiem(); R.bien_au_hoa(960, 180);
        const vm = o(760, 790), bv = o(1060, 1010), xu = o(330, 560);
        bong(vm, 944, 200); bong(bv, 944, 200);
        ng(N.VAN_MINH, vm, 944, .9, t, [K(0, 'buong', 'thuong'), K(vc, 'chong_nanh', 'dac_y')]);
        ng(N.BA_VAN_MINH, bv, 944, .9, t, [K(0, 'buong', 'thuong'), K(vc + .25, 'vay', 'me')]);
        bong(xu, 944, 180);
        ng(N.XUAN, xu, 944, .9, t, [K(0, 'buong', 'thuong'), K(tiemT, 'buong', 'ngac_nhien')]);
        if (t > bp - .1) { const k = ss((t - bp + .1) / .4), x = lerp(o(1900, 1600), o(1520, 1280), k); bong(x, 944, 240); ng(N.PHO_DOAN, x, 944, .92, t, [K(0, 'buong', 'thuong'), K(di, 'vay', 'dac_y')]); }
      },
      chu(t, o) {
        the_chu(t, .3, 'hạng mới: tiệm may', o(360, 540), o(100, 385), 580, 66);
        chu('vợ chồng Văn Minh', o(910, 450), o(305, 490), 68, t, vc, { giua: true });
        chu('dì: bà Phó Đoan', o(1560, 750), o(290, 557), 64, t, di, { giua: true });
      } },
    // 2. Đổi Xuân lấy sân quần
    { tu: cau(2), doc: [960, 1],
      ve(t, o) {
        tiem();
        const k = ss((t - gui) / .9), x = lerp(o(520, 760), o(800, 880), k), pd = o(300, 580), vm = o(1640, 1340);
        bong(pd, 944, 240); bong(x, 944, 180);
        ng(N.PHO_DOAN, pd, 944, .92, t, [K(cau(2), 'buong', 'thuong'), K(gui, 'dua_ra', 'dac_y'), K(cung, 'gio_mot', 'me')]);
        ng(N.XUAN, x, 944, .9, t, [K(cau(2), 'xiu', 'lo_mo'), K(doi, 'buong', 'ngac_nhien'), K(san + .6, 'xiu', 'do_nguoi')]);
        bong(vm, 944, 200);
        ng(N.VAN_MINH, vm, 944, .9, t, [K(cau(2), 'buong', 'thuong'), K(doi, 'gio_hai_tay', 'me')]);
        bat(t, san, o(1220, 960), o(620, 150), san_nho);
        push(); translate(o(0, 60), o(0, 200));
        if (t > doi) { const p = clamp((t - doi) / .4); net([[900, 390], [1040, 350], [1180, 390]], 9, p); net([[1180, 450], [1040, 490], [900, 450]], 9, p); if (p >= 1) { stroke([[1145, 355], [1185, 393], [1135, 398]], 9); stroke([[935, 485], [895, 447], [945, 442]], 9); } }
        pop();
      },
      chu(t, o) {
        chu('sân quần vợt', o(1220, 540), o(800, 850), 72, t, san, { giua: true });
        chuDo('tỉ giá: 1 Xuân = 1 sân', o(960, 540), o(170, 420), o(96, 84), t, san + 1, { giua: true });
      } },
    // 3. Du học về tay không
    { tu: cau(3), doc: [960, 1],
      ve(t, o) {
        R.duong_pho(t);
        const k = ss((t - cau(3)) / 1), x = lerp(o(420, 560), o(760, 660), k);
        bong(x, 944, 220);
        ng(N.VAN_MINH, x, 944, 1.05, t, [K(cau(3), 'dua_ra', 'dac_y'), K(bang, 'dua_ra', 'thuong'), K(manh + .5, 'dua_ra', 'do_nguoi')],
          { cam: P => { const [a, b] = P.tp[1]; shape(rr(a - 30, b + 6, 150, 110, 14), { fill: '#8C5A36', lw: 6 }); stroke([[a + 20, b + 6], [a + 24, b - 16], [a + 66, b - 16], [a + 70, b + 6]], 7); } });
        bat(t, bang, o(1350, 1240), o(460, 420), () => { rotate(.03); shape(rect(-200, -150, 400, 300), { fill: '#A9713F', lw: 8 }); shape(rect(-165, -115, 330, 230), { fill: '#FBF7EA', lw: 5 }); });
      },
      chu(t, o) {
        chu('du học về', o(760, 320), o(190, 680), 90, t, duHoc, { giua: true });
        chu('mảnh bằng: 0', o(1350, 790), o(690, 1220), 80, t, manh, { giua: true });
        chuDo('khung vẫn chờ', o(1350, 620), o(190, 500), 96, t, manh + .35, { giua: true });
      } },
    // 4. Xuân không đọc nổi biển
    { tu: cau(4), doc: [900, .95],
      ve(t, o) {
        R.duong_pho(t);
        shape(rect(560, 330, 800, 614), { fill: '#E4D9C4', lw: 7 }); shape(rect(830, 560, 260, 384), { fill: '#CBD8DA', lw: 6 }); stroke([[960, 560], [960, 944]], 5);
        R.bien_au_hoa(960, 420, 1.25);
        const x = o(360, 500); bong(x, 950, 220);
        ng(N.XUAN, x, 950, 1.05, t, [K(cau(4), 'buong', 'thuong'), K(doc, 'chong_nanh', 'lo_mo'), K(bien, 'vay', 'do_nguoi')]);
      },
      chu(t, o) {
        chu('đọc: …', o(360, 250), o(190, 770), 110, t, doc + .5, { giua: true });
        chu('chữ tân thời', o(960, 600), o(190, 650), 80, t, luc(4, 'tân thời'), { giua: true });
      } },
    // 5. Miếng gỗ tam giác
    { tu: cau(5), doc: [960, 1.05],
      ve(t, o) {
        R.duong_pho(t);
        const goc = Math.PI * ss((t - chuU + .25) / .35) + (t > roi && t < chuA ? .5 * Math.sin((t - roi) * 6) : 0) + (t > hoa ? (t - hoa) * 5 : 0);
        const d = o(620, 700); bong(d, 944, 240);
        ng(N.DAN, d, 944, 1.05, t, [K(cau(5), 'buong', 'thuong'), K(roi, 'vay', 'lo_mo'), K(go, 'dua_ra', 'thuong'), K(chuA, 'dua_ra', 'dac_y'), K(chuU, 'dua_ra', 'ngac_nhien'), K(hoa, 'gio_hai_tay', 'nham')]);
        if (t > go) tam_giac(o(1020, 1150), 600, goc); else R.bien_au_hoa(o(1250, 1160), 480, .8);
        if (t > hoa) for (const [x, y] of [[470, 340], [780, 320]]) net(Array.from({ length: 40 }, (_, i) => [x + o(0, 80) + (6 + i * 1.5) * Math.cos(i * .5 + t * 6), y + (6 + i * 1.5) * Math.sin(i * .5 + t * 6)]), 5, 1);
      },
      chu(t, o) {
        chu('người đóng biển', o(620, 360), o(190, 500), 72, t, cau(5) + .3, { giua: true });
        chu('= chữ A', o(1420, 750), o(450, 670), 110, t, chuA, { giua: true });
        chu('= chữ U?', o(1420, 750), o(640, 830), 110, t, chuU, { giua: true });
      } },
    // 6. Cải cách xã hội bằng chổi phất trần
    { tu: cau(6), doc: [960, 1],
      ve(t, o) {
        tiem();
        bat(t, cc, 960, o(170, 180), () => { scale(o(1, .92), 1); shape(rr(-520, -90, 1040, 180, 14), { fill: '#E9D08A', lw: 8 }); });
        R.bo_do(o(1330, 1210), 900, '', '#D9A7B0'); R.bo_do(o(1620, 1390), 900, '', '#9FB7C9');
        const x = lerp(o(700, 620), o(1040, 890), ss((t - choi) / .8)), q = t > mnc ? Math.sin((t - mnc) * 11) : 0;
        bong(x, 944, 220);
        ng(N.XUAN, x, 944, 1, t, [K(cau(6), 'gio_hai_tay', 'me'), K(cc, 'chong_nanh', 'dac_y'), K(choi, 'dua_ra', 'thuong'), K(mnc, 'dua_ra', 'lo_mo')],
          { cam: P => { if (t > choi) R.phat_tran(P.tp[1][0] + 10, P.tp[1][1], 1.25 + .3 * q); } });
        if (t > mnc) for (let i = 0; i < 6; i++) { const u = ((t - mnc) * 1.3 + i * .17) % 1; shape(ell(o(1240, 1100) - u * 90 + i * 12, 640 - u * 180 + (i % 3) * 40, 9 + u * 14, 8 + u * 10), { fill: '#E2DAC6', line: NHAT, lw: 4 }); }
      },
      chu(t, o) { chu('CẢI CÁCH XÃ HỘI', o(960, 540), o(196, 746), o(100, 90), t, cc, { giua: true }); chuDo('mũi nhọn: bụi', o(420, 540), o(440, 560), 90, t, mnc + .9, { giua: true }); } },
    // 7. Bộ nào cũng có tên. Khung dọc xếp hai hàng, mỗi hàng hai bộ.
    { tu: cau(7), doc: [960, 1.1],
      ve(t, o) {
        tiem();
        const moc = [loi, chinh, day, ngay];
        const cho = i => [o(330 + i * 420, 750 + (i % 2) * 420), o(860, i < 2 ? 440 : 885)];
        for (let i = 0; i < 4; i++) R.bo_do(...cho(i), t > moc[i] ? BO[i][0] : '', BO[i][1]);
        const [x, y] = cho(3);
        if (t > bo) net(Array.from({ length: 37 }, (_, i) => [x + 165 * Math.cos(i / 36 * 6.6 - 2), y - o(140, 160) + o(260, 230) * Math.sin(i / 36 * 6.6 - 2)]), 10, clamp((t - bo) / .4));
      },
      chu(t, o) {
        chu('áo có tên riêng', o(960, 540), o(190, 380), 90, t, ten, { giua: true });
        chu('nhớ bộ này!', o(1500, 540), o(340, 500), 80, t, bo + .2, { giua: true });
      } },
    // 8. Học vẹt
    { tu: cau(9), doc: [960, 1.1],
      ve(t, o) {
        tiem();
        R.bo_do(o(1500, 1240), 900, 'Lời hứa', '#D9A7B0');
        const x = o(900, 820);
        const q = Math.sin((t - cau(9)) * 9);
        bong(x, 944, 240);
        ng(N.XUAN, x, 944, 1.15, t, [K(cau(9), 'dua_ra', 'thuong'), K(docTo, 'dua_ra', 'me'), K(thuoc, 'dua_ra', 'dac_y')],
          { cam: P => R.phat_tran(P.tp[1][0] + 10, P.tp[1][1], 1.2 + .3 * q) });
        bat(t, vetT, x - 78, 515, () => vet(t));
      },
      chu(t, o) {
        the_chu(t, docTo, 'Lời hứa!', o(380, 300), o(300, 540), 380, 62);
        the_chu(t, docTo + .5, 'Chinh phục!', o(330, 780), o(480, 540), 380, 62);
        the_chu(t, thuoc, 'Dậy thì!', o(410, 790), o(660, 675), 380, 62);
        chuDo('bản sao: đã cài tiếng', o(1180, 540), o(120, 420), o(90, 84), t, vetT + .55, { giua: true });
      } },
    // 9. Nhà mỹ thuật hô hào, trừ vợ
    { tu: cau(10), doc: [960, 1.05],
      ve(t, o) {
        tiem();
        const ong = o(640, 650), ba = o(1450, 1270), ao = o(1000, 930);
        bong(ong, 944, 220);
        ng(N.TYPN, ong, 944, 1, t, [K(cau(10), 'buong', 'thuong'), K(ho, 'cam_loa', 'me'), K(camV, 'chi_tay', 'gian')], { quay: t < camV ? 1 : -1, cam: () => { if (t > ho && t < camV) R.loa(-40, -410, 1, .12); } });
        R.bo_do(ao, 900, '', '#D9A7B0');
        if (t > camV - .3) { bong(ba, 944, 220); ng(N.BA_TYPN, ba, 944, .98, t, [K(camV - .3, 'buong', 'thuong'), K(camV + .2, 'giat_minh', 'ngac_nhien'), K(vo + .4, 'xiu', 'buon')]); }
        if (t > vo) { const p = clamp((t - vo) / .3); net([[ao - 90, 560], [ao + 90, 780]], 16, p); net([[ao + 90, 560], [ao - 90, 780]], 16, clamp((t - vo - .15) / .3)); }
      },
      chu(t, o) {
        chu('ông Typn, thợ may', o(640, 420), o(150, 500), 68, t, tho, { giua: true });
        chu('“Tân thời lên!”', o(300, 540), o(330, 660), 80, t, tan, { giua: true });
        chu('vợ ông', o(1450, 840), o(225, 750), 72, t, vo, { giua: true });
      } },
    // 10. Lý lẽ: bảng quy định
    { tu: cau(11), doc: [960, 1],
      ve(t, o) {
        tiem();
        // khung dọc: bảng treo phía trên đầu ông thợ may
        push(); translate(o(1170, 960), o(500, 40)); scale(o(1, .95)); translate(-1170, -500);
        shape(rr(720, 240, 900, 520, 18), { fill: '#FBF7EA', lw: 8 });
        stroke([[760, 385], [1580, 385]], 4); stroke([[760, 560], [1580, 560]], 4);
        if (t > pn) net([[1420, 480], [1455, 520], [1540, 420]], 16, clamp((t - nguoiKhac) / .25));
        if (t > nguoiKhac + .5) { net([[1430, 610], [1530, 710]], 16, clamp((t - nguoiKhac - .5) / .2)); net([[1530, 610], [1430, 710]], 16, clamp((t - nguoiKhac - .65) / .2)); }
        pop();
        const x = o(380, 700); bong(x, 950, 220);
        ng(N.TYPN, x, 950, 1.1, t, [K(cau(11), 'chong_nanh', 'thuong'), K(pn, 'vay', 'dac_y'), K(nguoiKhac + .6, 'chong_nanh', 'me')]);
      },
      chu(t, o) {
        chu('AI ĐƯỢC TÂN THỜI?', o(1170, 540), o(340, 448), o(76, 72), t, ly, { giua: true });
        chu('vợ người khác', o(800, 189), o(495, 595), o(90, 86), t, pn);
        chu('vợ mình', o(800, 189), o(685, 776), o(90, 86), t, nguoiKhac + .4);
      } },
    // 11. Ông phán ghé tiệm
    { tu: cau(12), doc: [960, 1.05],
      ve(t, o) {
        tiem();
        const xu = o(700, 740); bong(xu, 944, 220);
        ng(N.XUAN, xu, 944, 1, t, [K(cau(12), 'dua_ra', 'thuong'), K(nhoN, 'buong', 'lo_mo')], { cam: P => { if (t < nhoN) R.phat_tran(P.tp[1][0] + 10, P.tp[1][1], 1.2); } });
        const k = ss((t - cau(12)) / 1.2), k2 = ss((t - nhoN) / .5), x = lerp(o(1900, 1600), o(1340, 1220), k) - o(260, 220) * k2;
        bong(x, 944, 220);
        ng(N.ONG_PHAN, x, 944 - (k < 1 ? 8 * Math.abs(Math.sin(t * 9)) : 0), 1, t, [K(cau(12), 'buong', 'thuong'), K(ghe, 'xiu', 'lo_mo'), K(nhoN, 'cam_loa', 'lo_mo')]);
      },
      chu(t, o) {
        chu('ông phán bưu điện', o(1350, 540), o(170, 480), 76, t, bd, { giua: true });
        chu('rể nhà Văn Minh', o(1350, 540), o(270, 590), 68, t, re, { giua: true });
        chu('psst…', o(890, 540), o(270, 740), 80, t, nhoN + .3, { giua: true });
      } },
    // 12. Tự khai: chỉ nét mặt
    { tu: cau(13), doc: [960, 1],
      ve(t, o) {
        tiem();
        const a = o(620, 700), b = o(1280, 1220);
        bong(a, 950, 240); bong(b, 950, 240);
        ng(N.XUAN, a, 950, 1.15, t, [K(cau(13), 'buong', 'thuong'), K(sung, 'giat_minh', 'ngac_nhien'), K(phanBoi, 'buong', 'do_nguoi')]);
        ng(N.ONG_PHAN, b, 950, 1.15, t, [K(cau(13), 'xiu', 'buon'), K(khai, 'cam', 'buon')]);
      },
      chu(t, o) { chu('“Tôi mọc sừng.”', o(1280, 640), o(100, 640), 96, t, sung, { giua: true }); chu('= bị vợ phản bội', o(1280, 640), o(190, 760), 68, t, phanBoi, { giua: true }); } },
    // 13. Đơn đặt hàng
    { tu: cau(14), doc: [960, 1],
      ve(t, o) {
        tiem();
        const a = o(520, 660), b = o(1450, 1260);
        bong(a, 950, 240); bong(b, 950, 240);
        ng(N.XUAN, a, 950, 1.05, t, [K(cau(14), 'buong', 'lo_mo'), K(chuc, 'buong', 'ngac_nhien'), K(chiMat, 'dua_ra', 'thuong'), K(cauAy, 'dua_ra', 'dac_y')]);
        ng(N.ONG_PHAN, b, 950, 1.05, t, [K(cau(14), 'dua_ra', 'thuong'), K(dat, 'gio_mot', 'dac_y'), K(chiMat, 'buong', 'me')]);
        bat(t, chuc, o(980, 960), o(420, 200), () => { scale(o(1, .85)); R.to_giay(0, 0, 440, 280, ['ĐƠN HÀNG', '10 đồng'], { a: -.04, co: 80 }); });
      },
      chu(t, o) {
        chu('hễ gặp là làm', o(980, 540), o(660, 460), 72, t, gap, { giua: true });
        chu('chỉ mặt + nói', o(980, 540), o(770, 540), 80, t, chiMat, { giua: true });
        chuDo('khách tự chọn lời', o(960, 540), o(150, 380), 90, t, cauAy + .9, { giua: true });
      } },
    // 14. Người ta giấu, ông này thông báo
    { tu: cau(15), doc: [960, 1],
      ve(t, o) {
        R.duong_pho(t);
        stroke([[960, o(250, 280)], [960, 960]], 6);
        const a = o(480, 700), b = o(1360, 1220);
        bong(a, 944, 220); bong(b, 944, 220);
        ng(N.DAN, a, 944, .96, t, [K(cau(15), 'buong', 'so'), K(giau, 'cam', 'so')], { cam: () => { if (t > giau) R.to_giay(4, -430, 250, 290, [], { a: .05 }); } });
        ng(N.ONG_PHAN, b, 944, .96, t, [K(cau(15), 'buong', 'thuong'), K(boTien, 'gio_mot', 'dac_y'), K(tb, 'cam_loa', 'me')], { cam: () => { if (t > tb) R.loa(-40, -410, 1.1, .12); } });
        if (t > boTien && t < tb) R.to_bac(o(1540, 1370), o(500, 430), '10đ', .1);
      },
      chu(t, o) {
        chu('người ta: giấu', o(480, 275), o(150, 800), o(80, 64), t, giau, { giua: true });
        chu('ông này: thuê loa', o(1420, 790), o(150, 800), o(80, 64), t, boTien, { giua: true });
        chuDo('quảng cáo trả phí', o(1420, 540), o(260, 520), 90, t, tb + .4, { giua: true });
      } },
    // 15. Đặt cọc năm đồng, còn nợ năm đồng
    { tu: cau(16), doc: [960, 1],
      ve(t, o) {
        tiem();
        const a = o(440, 660), b = o(1020, 1220);
        bong(a, 950, 220); bong(b, 950, 220);
        ng(N.XUAN, a, 950, 1, t, [K(cau(16), 'buong', 'thuong'), K(truocN + .6, 'cam', 'me')], { cam: () => { if (t > truocN + .6) R.to_bac(0, -266, '5đ'); } });
        ng(N.ONG_PHAN, b, 950, 1, t, [K(cau(16), 'dua_ra', 'thuong'), K(conNo, 'xiu', 'lo_mo')], { quay: 1 });
        if (t > truocN && t <= truocN + .6) R.to_bac(lerp(o(960, 1150), o(500, 720), ss((t - truocN) / .6)), 640, '5đ', -.08);
        bat(t, ghiSo, o(1520, 960), o(520, 130), () => { scale(o(1, .8)); shape(rr(-240, -230, 480, 460, 16), { fill: '#FBF7EA', lw: 8 }); for (let y = -90; y < 200; y += 75) stroke([[-200, y], [200, y]], 3, { line: XAM }); });
      },
      chu(t, o) {
        chu('đưa trước: 5đ', o(440, 290), o(250, 350), o(76, 68), t, truocN, { giua: true });
        chu('còn nợ: 5đ', o(1020, 800), o(250, 350), o(76, 68), t, conNo, { giua: true });
        chu('SỔ NỢ', o(1520, 540), o(370, 570), 90, t, ghiSo + .1, { giua: true });
        chuDo('phán: thiếu 5đ', o(1520, 540), o(560, 708), 72, t, latDoi + .35, { giua: true });
      } },
    // 16. May Âu phục, hô thầm
    { tu: cau(18), doc: [960, 1.1],
      ve(t, o) {
        tiem();
        const moi = t > au;
        bong(960, 950, 260);
        ng(moi ? N.XUAN_AU : N.XUAN, 960, 950, 1.2, t, [K(cau(18), 'dua_ra', 'me'), K(au, 'chong_nanh', 'dac_y'), K(tham, 'cam', 'lo_mo'), K(van, 'gio_hai_tay', 'me')],
          { cam: () => { if (!moi) R.to_bac(130, -300, '5đ'); } });
        if (t > au) for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, r = 230 + 90 * clamp((t - au) / .4); if (t < au + .9) stroke([[960 + Math.cos(a) * r, 560 + Math.sin(a) * r], [960 + Math.cos(a) * (r + 60), 560 + Math.sin(a) * (r + 60)]], 8, { line: '#E3B23C' }); }
      },
      chu(t, o) {
        chu('5đ → Âu phục', o(420, 540), o(190, 420), 90, t, au, { giua: true });
        chu('(hô thầm)', o(1480, 540), o(190, 505), 70, t, tham, { giua: true });
        chu('“Vạn tuế!”', o(1480, 540), o(310, 595), 120, t, van, { giua: true });
        chuDo('thị trường tiềm năng', o(470, 540), o(420, 325), 76, t, chong + .15, { giua: true });
      } },
    // 17. Câu treo: năm đồng còn lại
    { tu: cau(20), doc: [960, 1.05],
      ve(t, o) {
        R.duong_pho(t);
        const xu = o(700, 720), p = o(1180, 1130) + o(420, 170) * ss((t - cau(20)) / 2.2);
        bong(xu, 944, 220); bong(p, 944, 220);
        ng(N.XUAN_AU, xu, 944, 1.05, t, [K(cau(20), 'buong', 'thuong'), K(conLai, 'chi_tay', 'ngac_nhien'), K(chuaTra, 'chong_nanh', 'gian')], { quay: -1 });
        ng(N.ONG_PHAN, p, 944 - (t < cau(20) + 2.2 ? 8 * Math.abs(Math.sin(t * 9)) : 0), 1, t, [K(cau(20), 'buong', 'me')]);
      },
      chu(t, o) {
        chu('còn nợ: 5đ', o(960, 540), o(190, 480), 100, t, conLai, { giua: true });
        chu('chưa trả', o(960, 540), o(310, 610), 90, t, chuaTra, { giua: true });
      } },
  ];
}
