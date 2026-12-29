// TP-02, phần 1: Ông nội không cho con ra ngoài. Mốc giờ lấy từ chữ được đọc.
import { back, clamp, ss } from '/core/lib.js';
import { push, pop, translate, scale, shape, fillOnly, stroke, ell, spline, rr } from '/styles/scifi-toon/demo/toon.js';
import { chu, chuDo, net, bong, NHAT } from './giay.js';
import * as N from './nhan_vat.js';
import * as V from './vat_rieng.js';

const nay = (t, t0, d = .3) => t < t0 ? 0 : back((t - t0) / d, 2);
const di = (t, t0, a, b, d = .6) => a + (b - a) * ss((t - t0) / d);
// vẽ thứ gì đó bật lên quanh điểm (x, y)
const bat = (t, t0, x, y, ve) => { const k = nay(t, t0); if (k <= 0) return; push(); translate(x, y); scale(k); translate(-x, -y); ve(); pop(); };
const k_ = (t, the, mat) => ({ t, the, mat });
const bong_nghi = (x, y, rx, ry, dx, dy) => {   // bong bóng ý nghĩ, hai chấm dẫn về phía (dx, dy)
  shape(ell(x + dx * 1.35, y + dy * 1.35, 14, 12), { fill: '#FBF7EA', lw: 5 }); shape(ell(x + dx, y + dy, 26, 22), { fill: '#FBF7EA', lw: 5 });
  shape(ell(x, y, rx, ry), { fill: '#FBF7EA', lw: 6 });
};
// một đàn con thu nhỏ, đứng từ x0, cách nhau dx
const dan_con = (t, ds, x0, dx, y, s, mat, the = 'xiu') => ds.forEach((kieu, i) =>
  N.dien({ kieu, x: x0 + i * dx, y: y + (i % 2) * 14, s, t, khoa: [k_(0, the, mat)] }));

export function CANH({ luc, cau }) {
  const nuot = luc(1, 'nuốt'), da = luc(2, 'cục đá');
  const cro = luc(3, 'Cronus'), zeus = luc(3, 'Zeus'), lat = luc(3, 'lật ghế');
  const vs = cau(4), khong = luc(5, 'không ai');
  const tp = luc(6, 'Thần phả'), hes = luc(6, 'Hesiod'), lui = luc(7, 'lùi về'), ong = luc(7, 'ông nội');
  const hm = luc(8, 'Hỗn Mang'), dat = luc(8, 'Đất'), ba = luc(9, 'bà nội');
  const sinh = luc(10, 'Trời'), saoo = luc(10, 'đầy sao'), phu = luc(10, 'phủ kín'), chong = luc(11, 'ông chồng'), chan = luc(11, 'cái chăn');
  const mh = luc(12, 'mười hai'), titan = luc(12, 'Titan'), ut = luc(13, 'Cronus'), ghet = luc(13, 'ghét cha');
  const mm = luc(14, 'một mắt'), tt = luc(14, 'trăm tay'), nho = cau(15);
  const giau = luc(17, 'giấu'), vui = luc(18, 'vui'), ren = luc(19, 'đau');
  const liem = luc(20, 'lưỡi liềm'), hoi = luc(20, 'ai dám'), so = cau(21), nhan = luc(22, 'Cronus'), dut = luc(23, 'đứa út');
  const cam = luc(24, 'cầm'), chua = luc(25, 'chưa biết');

  return [
    // 1. Câu 1-5: điện trên mây. Nuốt cục đá, rồi giới thiệu cha con và câu hỏi lớn
    { tu: 0, doc: [960, 1.12],
      ve(t, o) {
        V.cung_dien();
        const x = di(t, cau(3), 960, o(620, 690));
        V.ghe(960, 920, .9);
        bong(x, 944, 260);
        N.dien({ kieu: N.CRONUS_VUA, x, y: 944, s: 1.05, t,
          khoa: [k_(0, 'cam', 'me'), k_(nuot, 'dua_mieng', 'me'), k_(da - .35, 'om_bung', 'thuong'), k_(da, 'om_bung', 'do_nguoi'), k_(cau(3), 'chong_nanh', 'dac_y'), k_(lat, 'giat_minh', 'so'), k_(vs, 'buong', 'gian'), k_(khong, 'buong', 'do_nguoi')],
          cam: P => { if (t < da - .35) V.da_ta((P.tt[1][0] + P.tp[1][0]) / 2, P.tt[1][1] - 6, .95); } });
        if (t < nuot + .2) bat(t, .15, o(1340, 1220), 470, () => { const bx = o(1340, 1220); bong_nghi(bx, 470, 120, 110, -110, 110); V.be_ta(bx, 490, 1.05); });
        if (t > da && t < cau(3)) bat(t, da, o(1340, 1250), 600, () => { const bx = o(1340, 1250); bong_nghi(bx, 600, 145, 135, -150, 80); V.da_ta(bx, 625, 1.6); });
        if (t > zeus - .3) {
          const zx = di(t, zeus - .3, 2150, o(1330, 1240), .45); bong(zx, 944, 240);
          N.dien({ kieu: N.ZEUS, x: zx, y: 944, s: 1.0, t,
            khoa: [k_(0, 'chong_nanh', 'thuong'), k_(lat, 'chi_tay', 'quyet'), k_(vs, 'chong_nanh', 'thuong'), k_(khong, 'chong_nanh', 'dac_y')] });
        }
      },
      chu(t, o) {
        if (t < nuot + .2) { const [x, y, c] = o([1340, 270, 72], [800, 430, 72]); chu('con trai?', x, y, c, t, luc(1, 'con trai'), { giua: true }); }
        if (t < cau(3)) { const [x, y, c] = o([420, 330, 100], [540, 420, 120]); chu('một cục đá', x, y, c, t, da + .1, { giua: true }); }
        if (t > cau(3) && t < vs) {
          const [a, b, d] = o([620, 170, 84], [320, 440, 84]); chu('Cronus', a, b, d, t, cro, { giua: true });
          const [e, f, h] = o([1330, 170, 84], [760, 440, 84]); chu('Zeus', e, f, h, t, zeus, { giua: true });
        }
        const [x, y, c] = o([960, 160, 92], [540, 440, 92]);
        if (t < khong) chu('Vì sao phải lật?', x, y, c, t, vs, { giua: true });
        chu('Sao sau đó hết lật?', x, y, c, t, khong, { giua: true });
      } },
    // 2. Câu 6-7: nguồn, rồi lùi ba đời
    { tu: cau(6), doc: [960, .86],
      ve(t, o) {
        const bx = o(560, 960), by = o(560, 330);
        bat(t, cau(6) + .1, bx, by, () => {
          shape(rr(bx - 250, by - 170, 500, 340, 16), { fill: '#FBF1D6', lw: 8 });
          for (const q of [-266, 266]) shape(rr(bx + q - 26, by - 196, 52, 392, 24), { fill: '#C9A06C', lw: 7 });
          chu('Thần phả', bx, by - 40, 96, t, tp, { giua: true }); chu('Hesiod', bx, by + 80, 72, t, hes, { giua: true });
        });
        const ds = o([[1590, N.ZEUS], [1290, N.CRONUS_VUA], [990, N.TROI]], [[1360, N.ZEUS], [960, N.CRONUS_VUA], [560, N.TROI]]);
        ds.forEach(([x, kieu], i) => {
          const t0 = [cau(7), lui, ong][i]; if (t < t0) return;
          bat(t, t0, x, 920, () => {
            bong(x, 944, 180);
            N.dien({ kieu, x, y: 944, s: i === 2 ? .68 : .72, t, khoa: [k_(0, 'buong', ['thuong', 'thuong', 'dac_y'][i])] });
          });
          if (i) net([[x + (i === 2 ? 270 : 260), 1000], [x + 150, 1018], [x + 60, 1000]], 8, clamp((t - t0) / .4));
        });
      },
      chu(t, o) { const [u, v, w] = o([560, 100, 76], [540, 440, 92]); chu('thần thoại Hy Lạp', u, v, w, t, luc(6, 'thần thoại'), { giua: true }); const [x, y, c] = o([990, 340, 80], [320, 620, 72]); chu('ông nội', x, y, c, t, ong + .15, { giua: true }); } },
    // 3. Câu 8-9: Hỗn Mang rồi tới Đất
    { tu: cau(8), chuyen: 'lat', doc: [960, 1.05],
      ve(t) {
        V.hon_mang(t, 960, 540);
        if (t > dat) bat(t, dat, 960, 930, () => {
          bong(960, 944, 280);
          N.dien({ kieu: N.DAT, x: 960, y: 944, s: 1.05, t, khoa: [k_(0, 'buong', 'thuong'), k_(ba, 'vay', 'dac_y')] });
        });
      },
      chu(t, o) {
        const [x, y, c] = o([960, 100, 100], [540, 440, 110]);
        if (t < dat) chu('Hỗn Mang', x, y, c, t, hm, { giua: true });
        chu('Đất', x, y, c, t, dat, { giua: true });
        const [a, b, d] = o([1430, 420, 72], [540, 560, 76]); chu('bà nội của Zeus', a, b, d, t, ba, { giua: true });
      } },
    // 4. Câu 10-11: Đất sinh Trời làm... chăn
    { tu: cau(10), doc: [960, 1],
      ve(t, o) {
        if (t > saoo) V.troi_sao(t, 70);
        V.mat_dat();
        const dx = o(700, 750), tx = o(1240, 1190);
        bong(dx, 944, 280);
        N.dien({ kieu: N.DAT, x: dx, y: 944, s: 1.0, t,
          khoa: [k_(0, 'gio_hai_tay', 'dac_y'), k_(phu, 'buong', 'thuong'), k_(chan, 'buong', 'me')] });
        if (t > sinh) {
          const y = di(t, sinh, -60, 944, .7); if (y > 900) bong(tx, 944, 320);
          N.dien({ kieu: N.TROI, x: tx, y, s: .96, t,
            khoa: [k_(0, 'gio_hai_tay', 'ngac_nhien'), k_(sinh + .8, 'buong', 'thuong'), k_(phu, 'dua_ra', 'thuong'), k_(chong, 'buong', 'ngac_nhien'), k_(chan, 'xiu', 'do_nguoi')] });
        }
        if (t > chan) {   // cái chăn đầy sao trùm ngang Đất, kéo từ phía Trời sang
          const k = ss((t - chan) / .35), x1 = tx - 110, x0 = x1 - (x1 - (dx - 210)) * k;
          shape(spline([[x0, 640], [x0 + (x1 - x0) * .35, 610], [x0 + (x1 - x0) * .7, 650], [x1, 620], [x1 + 14, 780], [x1, 935], [(x0 + x1) / 2, 915], [x0, 940], [x0 - 16, 790]]), { fill: '#4F5F86', lw: 8 });
          if (k > .5) for (let i = 0; i < 10; i++) { const x = x0 + (x1 - x0) * ((i * .097 + .07) % 1), y = 690 + (i * 73 % 200); stroke([[x - 14, y], [x + 14, y]], 6, { line: '#F0D98A' }); stroke([[x, y - 14], [x, y + 14]], 6, { line: '#F0D98A' }); }
        }
      },
      chu(t, o) {
        if (t < chan) { const [x, y, c] = o([1240, 100, 92], [760, 440, 92]); chu('Trời', x, y, c, t, sinh + .3, { giua: true }); }
        const [a, b, d] = o([960, 160, 108], [540, 440, 112]); chuDo('chồng kiêm chăn', a, b, d, t, chan + .15, { giua: true });
      } },
    // 5. Câu 12-15: đàn con
    { tu: cau(12), chuyen: 'lat', doc: [960, .9],
      ve(t, o) {
        V.troi_sao(t, 30); V.mat_dat();
        if (t < mh) {
          [[N.DAT, o(760, 780), 'vay', 'dac_y'], [N.TROI, o(1180, 1150), 'buong', 'thuong']].forEach(([kieu, x, the, mat]) => { bong(x, 944, 260); N.dien({ kieu, x, y: 944, s: .85, t, khoa: [k_(0, the, mat)] }); });
        } else if (t < mm) {
          // mười một đứa đứng hai hàng phía sau, út bước ra trước
          for (let i = 0; i < 11; i++) {
            const hang = i < 6 ? 0 : 1, x = hang ? o(590, 548) + (i - 6) * o(175, 140) : o(500, 480) + i * o(170, 135), y = hang ? 930 : 710, t0 = mh + i * .08;
            bat(t, t0, x, y, () => N.dien({ kieu: N.TITAN[i % 3], x, y, s: hang ? .38 : .33, t, khoa: [k_(0, 'buong', 'thuong'), k_(ghet, 'buong', 'ngac_nhien')] }));
          }
          const cx = o(1590, 1325);
          if (t > mh + .9) bat(t, mh + .9, cx, 930, () => {
            const s = di(t, ut, .46, .92, .35); bong(cx, 944, 420 * s);
            N.dien({ kieu: N.CRONUS, x: cx, y: 944, s, t, khoa: [k_(0, 'buong', 'thuong'), k_(ut, 'chong_nanh', 'quyet'), k_(ghet, 'chong_nanh', 'gian')] });
          });
        } else {
          if (o(0, 1)) shape(spline([[520, 700], [640, 655], [960, 640], [1280, 655], [1400, 700], [960, 715]]), { fill: '#DDE0C4', line: NHAT, lw: 6 });
          [0, 1, 2].forEach(i => { const x = o(330 + i * 180, 760 + i * 200), y = o(944, 670); bat(t, mm + i * .1, x, y - 14, () => { bong(x, y, 150); N.dien({ kieu: N.MOT_MAT[i], x, y, s: o(.62, .52), t, khoa: [k_(0, 'buong', 'thuong')] }); }); });
          [0, 1, 2].forEach(i => { const x = o(1010 + i * 315, 580 + i * 380); bat(t, tt + i * .12, x, 930, () => N.dien({ kieu: N.TRAM_TAY[i], x, y: 944, s: o(.55, .46), t, khoa: [k_(0, 'buong', 'thuong'), k_(nho, 'gio_hai_tay', 'dac_y')] })); });
        }
      },
      chu(t, o) {
        if (t < mm) {
          const [x, y, c] = o([960, 160, 110], [540, 440, 120]); chu(t < titan ? '12 đứa con' : '12 Titan', x, y, c, t, t < titan ? mh : titan, { giua: true });
          const [a, b, d] = o([1590, 300, 72], [780, 620, 76]); chu('út: Cronus', a, b, d, t, ut, { giua: true });
        } else {
          if (t < nho) { const [x, y, c] = o([510, 330, 72], [540, 620, 68]); chu('một mắt', x, y, c, t, mm, { giua: true }); const [a, b, d] = o([1325, 220, 72], [540, 440, 76]); chu('trăm tay, 50 đầu', a, b, d, t, tt, { giua: true }); }
          const [e, f, h] = o([1390, 180, 92], [540, 440, 92]); chu('nhớ ba ông này', e, f, h, t, nho + .2, { giua: true });
        }
      } },
    // 6. Câu 16-18: đoạn khổ. Các con bị giấu trong lòng Đất. Không chữ đỏ, ít chuyển động.
    { tu: cau(16), doc: [960, .82],
      ve(t) {
        V.long_dat();
        dan_con(t, [N.TITAN[0], N.MOT_MAT[1], N.CRONUS, N.TITAN[1], N.TITAN[2]], 640, 160, 900, .42, 'buon');
        if (t > giau) {
          fillOnly(spline([[330, 940], [360, 640], [960, 560], [1560, 650], [1600, 940]]), 'rgba(40,32,40,.28)', { boil: .2 });
        }
        N.dien({ kieu: N.TROI, x: 560, y: 285, s: .4, t,
          khoa: [k_(0, 'buong', 'thuong'), k_(cau(17), 'buong', 'gian'), k_(giau, 'dua_ra', 'gian'), k_(vui, 'chong_nanh', 'dac_y')] });
      },
      chu(t, o) { const [x, y, c] = o([1220, 100, 72], [540, 560, 72]); chu('không được thấy ánh sáng', x, y, c, t, luc(17, 'không cho'), { giua: true }); } },
    // 7. Câu 19: người mẹ
    { tu: cau(19), doc: [960, 1.1],
      ve(t, o) {
        const dx = o(660, 740), vx = o(1270, 1210);
        V.mat_dat(); bong(dx, 944, 300);
        N.dien({ kieu: N.DAT, x: dx, y: 944, s: 1.15, t, khoa: [k_(0, 'om_bung', 'buon'), k_(ren, 'om_bung', 'khoc')] });
        // khung tròn: bên trong lòng Đất, đàn con đang bị nhốt
        stroke([[dx + 70, 700], [vx - 180, 620]], 5, { line: NHAT });
        shape(ell(vx, 600, 220, 210), { fill: '#B9AC96', lw: 8 });
        dan_con(t, [N.TITAN[1], N.CRONUS, N.MOT_MAT[2]], vx - 110, 110, 730, .38, 'buon');
      } },
    // 8. Câu 20-23: lưỡi liềm, ai dám, đứa út nhận
    { tu: cau(20), doc: [940, .9],
      ve(t, o) {
        V.long_dat();
        const gx = o(500, 590);
        bong(gx, 930, 240);
        N.dien({ kieu: N.DAT, x: gx, y: 930, s: .95, t,
          khoa: [k_(0, 'buong', 'buon'), k_(liem, 'gio_mot', 'quyet'), k_(nhan, 'dua_ra', 'quyet'), k_(dut, 'dua_ra', 'thuong')],
          cam: P => { if (t > liem && t < cam) V.liem(P.tp[1][0], P.tp[1][1], .15, 1.05); } });
        dan_con(t, [N.TITAN[0], N.TITAN[1], N.MOT_MAT[0], N.TITAN[2]], o(1070, 1020), o(150, 100), 905, .5, t < hoi ? 'buon' : 'so', t < so ? 'buong' : 'xiu');
        const cx = di(t, nhan, o(1650, 1390), o(780, 820), .5);
        bong(cx, 944, 200);
        N.dien({ kieu: N.CRONUS, x: cx, y: 944, s: .8, t,
          khoa: [k_(0, 'xiu', 'buon'), k_(so, 'xiu', 'so'), k_(nhan, 'gio_mot', 'quyet'), k_(dut, 'chong_nanh', 'dac_y')] });
      },
      chu(t, o) {
        if (t < so) { const [x, y, c] = o([960, 120, 96], [540, 520, 100]); chu('ai dám?', x, y, c, t, hoi, { giua: true }); }
        const [a, b, d] = o([1150, 130, 100], [540, 520, 104]); chuDo('út gánh hết', a, b, d, t, dut + .25, { giua: true });
      } },
    // 9. Câu 24-25: Cronus cầm liềm nấp sẵn, ông Trời chưa biết gì
    { tu: cau(24), doc: [960, 1.05],
      ve(t, o) {
        V.troi_sao(t, 40); V.mat_dat();
        const cx = o(590, 710), tx = o(1350, 1230);
        N.dien({ kieu: N.CRONUS, x: cx, y: 944, s: 1.05, t,
          khoa: [k_(0, 'buong', 'quyet'), k_(cam, 'gio_mot', 'quyet')],
          cam: P => { if (t > cam) V.liem(P.tp[1][0] + 12, P.tp[1][1], .6, 1.1); } });
        V.bui_cay(cx - 30, 950, 1.2);
        bong(tx, 944, 320);
        N.dien({ kieu: N.TROI, x: tx, y: 944, s: .96, t, khoa: [k_(0, 'chong_nanh', 'me'), k_(chua, 'vay', 'me')] });
      },
      chu(t, o) { const [x, y, c] = o([1350, 150, 80], [760, 440, 80]); chu('chưa biết gì', x, y, c, t, chua, { giua: true }); } },
  ];
}
