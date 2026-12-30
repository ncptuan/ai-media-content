// TP-02, phần 5: Mười năm không ai thắng. Mốc giờ lấy từ chữ được đọc.
import { back, ss } from '/core/lib.js';
import { push, pop, translate, scale, shape, rect, stroke, text } from '/styles/scifi-toon/demo/toon.js';
import { chu, chuDo, bong, XAM, NHAT } from './giay.js';
import * as N from './nhan_vat.js';
import * as V from './vat_rieng.js';

const nay = (t, t0, d = .3) => t < t0 ? 0 : back((t - t0) / d, 2);
const di = (t, t0, a, b, d = .6) => a + (b - a) * ss((t - t0) / d);
const bat = (t, t0, x, y, ve) => { const k = nay(t, t0); if (k <= 0) return; push(); translate(x, y); scale(k); translate(-x, -y); ve(); pop(); };
const k_ = (t, the, mat) => ({ t, the, mat });
const nguoi_ = (kieu, x, s, t, khoa, y = 944) => { bong(x, y, 220 * s); N.dien({ kieu, x, y, s, t, khoa }); };

export function CANH({ luc, cau }) {
  // tuyển quân
  const cha = luc(1, 'phe của cha'), titan = luc(1, 'Titan'), goi = cau(2), giu = luc(2, 'giữ nguyên'), phong = luc(3, 'được phong'), tin = luc(4, 'tin tuyển'), thang = luc(4, 'thăng chức');
  // Styx
  const styx = luc(5, 'Styx'), con = luc(5, 'các con'), thuong = cau(6), the_ = luc(6, 'thề bằng'), loi = luc(7, 'có lợi');
  // mười năm
  const nui = luc(8, 'ngọn núi'), oly = luc(8, 'Olympus'), danh = cau(9), muoi = cau(10), hoa = luc(10, 'không bên'), lop1 = luc(11, 'lớp một'), cap3 = luc(11, 'cấp ba'), tiso = luc(11, 'tỉ số');
  // thiếu gì
  const thieu = luc(12, 'thiếu'), ba = luc(13, 'ba ông'), chuZ = luc(13, 'chú của'), giam = luc(13, 'bị giam'), thang2 = luc(14, 'thắng');
  // khổ
  const troi = luc(16, 'Trời'), ghen = luc(16, 'ghen'), lau = luc(17, 'rất lâu');
  // tiệc
  const len = luc(18, 'đưa'), nhoVa = cau(19), ruou = luc(20, 'rượu tiên'), nho = luc(20, 'nhớ ơn'), toiGio = luc(22, 'tới giờ'), nhan = luc(23, 'đứng ra');
  // ra trận
  const tran = luc(24, 'ra trận'), hoaMai = cau(25), tay300 = luc(25, 'ba trăm');

  return [
    // 1. Câu 1-4: phe cha đứng đó; rồi treo bảng tuyển quân
    { tu: 0, doc: [960, 1],
      ve(t, o) {
        V.olympus(t);
        nguoi_(N.ZEUS, o(420, 560), o(.95, .62), t, [k_(0, 'buong', 'thuong'), k_(cha, 'chong_nanh', 'quyet'), k_(goi, 'vay', 'thuong'), k_(giu, 'chi_tay', 'dac_y'), k_(tin, 'chong_nanh', 'dac_y')]);
        if (t < goi + .5) {   // phe của cha
          const d = di(t, goi - .1, 0, 1100, .6);
          nguoi_(N.CRONUS_VUA, o(1270, 1040) + d, o(.95, .64), t, [k_(0, 'buong', 'thuong'), k_(cha, 'chong_nanh', 'gian')]);
          [0, 1].forEach(i => { const x = o(1520 + i * 200, 1230 + i * 150); if (t > titan + i * .15) bat(t, titan + i * .15, x, 944, () => nguoi_(N.TITAN[i], x + d, o(.78, .54), t, [k_(0, 'chong_nanh', 'gian')])); });
        } else {
          [0, 1, 2].forEach(i => nguoi_(N.THAN[i], di(t, goi + .5 + i * .2, 2200, o(1380 + i * 190, 1040 + i * 160), .7), o(.74, .55), t,
            [k_(0, 'buong', 'thuong'), k_(giu + i * .12, 'buong', 'ngac_nhien'), k_(phong + i * .12, 'gio_hai_tay', 'dac_y'), k_(tin + .3, 'buong', 'thuong'), k_(thang + i * .1, 'vay', 'dac_y')]));
          const by = o(250, 150), w = o(560, 600), h = o(340, 270);
          bat(t, goi + .2, 960, by + h / 2, () => { if (!o(0, 1)) stroke([[960, by + h], [960, 944]], 18); shape(rect(960 - w / 2, by, w, h), { fill: '#FBF7EA', lw: 8 }); });
        }
      },
      chu(t, o) {
        if (t < goi + .5) { const [x, y, c] = o([960, 160, 88], [540, 440, 80]); if (t < goi) chu('giờ đánh phe của cha', x, y, c, t, cha, { giua: true }); return; }
        chu('TUYỂN QUÂN', o(960, 540), o(325, 775), o(80, 68), t, goi + .5, { giua: true });
        chu('giữ nguyên chức cũ', o(960, 540), o(430, 861), o(56, 52), t, giu, { giua: true });
        chu('chưa có chức: được phong', o(960, 540), o(520, 937), o(48, 46), t, phong, { giua: true });
        chuDo('cam kết thăng chức!', o(960, 540), o(150, 560), o(96, 72), t, thang + .2, { giua: true });
      } },
    // 2. Câu 5-7: Styx đến đầu tiên, dắt theo các con
    { tu: cau(5), doc: [960, 1],
      ve(t, o) {
        V.song_styx(t);
        [0, 1, 2].forEach(i => { if (t > con - .5) nguoi_(N.STYX_CON, di(t, con - .5 + i * .15, -250, o(200 + i * 150, 510 + i * 90), .7), o(.5, .42), t,
          [k_(0, 'buong', 'thuong'), k_(con + .4 + i * .1, 'vay', 'dac_y'), k_(thuong, 'buong', 'thuong')]); });
        nguoi_(N.STYX, di(t, cau(5), -200, o(720, 830), .9), o(.9, .66), t,
          [k_(0, 'buong', 'thuong'), k_(styx, 'vay', 'dac_y'), k_(con, 'buong', 'thuong'), k_(thuong, 'buong', 'ngac_nhien'), k_(the_, 'chong_nanh', 'dac_y')]);
        nguoi_(N.ZEUS, o(1150, 1270), o(.9, .62), t,
          [k_(0, 'buong', 'thuong'), k_(styx + .3, 'vay', 'dac_y'), k_(con + .5, 'buong', 'thuong'), k_(thuong, 'dua_ra', 'thuong'), k_(the_, 'buong', 'thuong'), k_(loi, 'chong_nanh', 'dac_y')]);
        if (t > thuong + .3) [0, 1].forEach(i => { if (i && o(0, 1)) return; nguoi_(N.THAN[i], di(t, thuong + .3 + i * .2, 2200, o(1450 + i * 220, 1070), .7), o(.76, .55), t,
          [k_(0, 'buong', 'thuong'), k_(the_ + i * .15, 'gio_mot', 'quyet')]); });
      },
      chu(t, o) {
        const [x, y, c] = o([960, 130, 88], [540, 440, 80]);
        const [a, b, d] = o([960, 250, 92], [540, 570, 80]);
        if (t < thuong) chu('Styx đến đầu tiên', x, y, c, t, styx, { giua: true });
        else chu('thề bằng nước sông Styx', x, y, c, t, the_, { giua: true });
        chuDo('ưu đãi đến sớm', a, b, d, t, loi, { giua: true });
      } },
    // 3. Câu 8-11: hai núi, mười năm đá bay, tỉ số vẫn hoà
    { tu: cau(8), chuyen: 'lat', doc: [960, 1],
      ve(t, o) {
        if (!o(0, 1)) V.hai_nui();
        else {
          V.nui(660, 880, 500, 320, '#DDD3BC', 0); V.nui(1260, 880, 500, 320, '#D6DDD0'); stroke([[420, 944], [1500, 944]], 4, { line: NHAT });
          text('OTHRYS', 660, 525, { font: '48px Hand', fill: XAM }); text('OLYMPUS', 1260, 525, { font: '48px Hand', fill: XAM });
        }
        [0, 1].forEach(i => { if (t > nui + i * .15) nguoi_(N.TITAN[i], o(220 + i * 230, 540 + i * 125), o(.74, .5), t,
          [k_(0, 'chong_nanh', 'gian'), k_(danh + i * .1, 'nem', 'gian'), k_(danh + 1 + i * .1, 'gio_hai_tay', 'gian'), k_(muoi + i * .1, 'nem', 'gian'), k_(hoa + i * .1, 'xiu', 'me'), k_(tiso, 'buong', 'lo_mo')]); });
        nguoi_(N.ZEUS, o(1420, 1220), o(.82, .56), t,
          [k_(0, 'buong', 'thuong'), k_(oly, 'chong_nanh', 'quyet'), k_(danh, 'chi_tay', 'gian'), k_(muoi + .6, 'gio_hai_tay', 'gian'), k_(hoa, 'xiu', 'me'), k_(tiso, 'buong', 'do_nguoi')]);
        if (t > oly) nguoi_(N.HADES, o(1650, 1340), o(.66, .44), t, [k_(0, 'buong', 'thuong'), k_(danh + .2, 'nem', 'gian'), k_(hoa, 'xiu', 'me')]);
        if (t > danh && t < lop1) [0, 1, 2].forEach(i => {   // đá bay qua lại, không trúng ai
          const p = ((t - danh) * .8 + i / 3) % 1, q = i % 2 ? 1 - p : p;
          V.da_tang(o(620, 730) + q * o(600, 360), o(520, 600) - Math.sin(p * Math.PI) * o(180, 90), o(.7, .5), p * 6 * (i % 2 ? -1 : 1));
        });
        if (t > lop1) {   // người đi học lớn dần
          const x = o(940, 950), s = o(.4, .34) + o(.36, .26) * ss((t - lop1 - .3) / Math.max(.5, cap3 - lop1));
          bat(t, lop1, x, 944, () => nguoi_(N.THAN[0], x, s, t, [k_(0, 'cam', 'thuong'), k_(cap3, 'cam', 'do_nguoi')]));
        }
      },
      chu(t, o) {
        const [x, y, c] = o([960, 140, 84], [540, 420, 80]);
        const [a, b, d] = o([960, 260, 84], [540, 700, 80]);
        if (t < danh) { chu('hai phe, hai núi', x, y, c, t, nui, { giua: true }); return; }
        if (t < lop1) {
          chu(t < muoi ? 'khai chiến' : 'mười năm tròn', x, y, c, t, t < muoi ? danh : muoi, { giua: true });
          chu('0 : 0', a, b, o(130, 110), t, hoa, { giua: true });
        } else {
          chu(t < cap3 ? 'vào lớp 1' : 'lớp 1 → cấp 3', x, y, c, t, t < cap3 ? lop1 : cap3, { giua: true });
          chuDo('tỉ số: vẫn hoà', a, b, d, t, luc(11, 'vẫn hoà'), { giua: true });
        }
      } },
    // 4. Câu 12-14: Đất chỉ ra người còn thiếu
    { tu: cau(12), doc: [960, 1],
      ve(t, o) {
        V.olympus(t);
        nguoi_(N.ZEUS, o(400, 560), o(.95, .62), t,
          [k_(0, 'buong', 'lo_mo'), k_(thieu, 'vay', 'ngac_nhien'), k_(cau(13) + .5, 'buong', 'thuong'), k_(giam, 'buong', 'ngac_nhien'), k_(thang2, 'chong_nanh', 'quyet')]);
        nguoi_(N.DAT, di(t, cau(13) - .2, 2200, o(1530, 1340), .7), o(.95, .6), t,
          [k_(0, 'buong', 'thuong'), k_(ba, 'chi_tay', 'thuong'), k_(thang2, 'chong_nanh', 'thuong')]);
        if (t > ba) {
          const s = o(.42, .36), Y = o(610, 300);
          bat(t, ba, 960, Y, () => V.nguoi_nho(960 - 960 * s, Y - 610 * s, s, () => {
            V.long_dat();
            [0, 1, 2].forEach(i => N.dien({ kieu: N.TRAM_TAY[i], x: 500 + i * 460, y: 930, s: .8, t, khoa: [k_(0, 'xiu', 'buon')] }));
          }));
        }
      },
      chu(t, o) {
        const [x, y, c] = o([960, 160, 88], [540, 440, 80]);
        const [a, b, d] = o([960, 280, 72], [540, 560, 68]);
        if (t < ba) chu('còn thiếu gì?', x, y, c, t, thieu, { giua: true });
        else {
          chu(t < thang2 ? 'ba ông trăm tay' : 'có họ mới thắng', x, y, c, t, t < thang2 ? ba : thang2, { giua: true });
          chu(t < giam ? 'cũng là chú của Zeus' : 'đang bị giam dưới đất', a, b, d, t, t < giam ? chuZ : giam, { giua: true });
        }
      } },
    // 5. Câu 15-17: đoạn khổ, ít chuyển động, không chữ đỏ
    { tu: cau(15), doc: [960, 1],
      ve(t, o) {
        V.long_dat();
        if (t > troi && t < cau(17)) nguoi_(N.TROI, o(430, 610), o(.82, .54), t, [k_(0, 'buong', 'thuong'), k_(ghen, 'chong_nanh', 'gian')]);
        [0, 1, 2].forEach(i => nguoi_(N.TRAM_TAY[i], o(900 + i * 330, 840 + i * 205), o(.62, .43), t,
          [k_(0, 'xiu', 'buon'), k_(cau(17) + i * .15, 'buong', 'buon'), k_(lau + i * .2, 'xiu', 'nham')]));
      },
      chu(t, o) {
        const [x, y, c] = o([960, 100, 72], [540, 440, 72]);
        if (t < cau(17)) chu(t < ghen ? 'bị chính cha giam' : 'vì cha ghen với con', x, y, c, t, t < ghen ? troi : ghen, { giua: true });
        else chu('rất lâu dưới đất', x, y, c, t, lau, { giua: true });
      } },
    // 6. Câu 18-23: đưa lên, đãi tiệc, một người nhận lời
    { tu: cau(18), doc: [960, 1],
      ve(t, o) {
        V.cung_dien();
        nguoi_(N.ZEUS, o(360, 590), o(.95, .62), t,
          [k_(0, 'chi_tay', 'quyet'), k_(len + .9, 'buong', 'thuong'), k_(nhoVa, 'buong', 'me'), k_(ruou, 'dua_ra', 'dac_y'), k_(nho, 'vay', 'me'), k_(cau(21), 'chong_nanh', 'dac_y'), k_(nhan, 'buong', 'ngac_nhien'), k_(nhan + .9, 'vay', 'dac_y')]);
        if (t < nhoVa + .4) [[N.HERA, o(150, 500)], [N.HADES, o(590, 690)]].forEach(([kieu, x]) => nguoi_(kieu, x, o(.66, .44), t, [k_(0, 'dua_ra', 'quyet'), k_(len + .9, 'buong', 'thuong')]));
        [0, 1, 2].forEach(i => {
          const buoc = i === 1 ? ss((t - nhan) / .5) : 0;
          const x = o(880 + i * 340, 860 + i * 205);
          if (t > len - .2 + i * .15) bat(t, len - .2 + i * .15, x, 944, () => nguoi_(N.TRAM_TAY[i], x, o(.64, .43) * (1 + .22 * buoc), t,
            [k_(0, 'xiu', 'buon'), k_(len + .8 + i * .1, 'buong', 'ngac_nhien'), k_(ruou + i * .12, 'cam', 'dac_y'), k_(nho + i * .1, 'buong', 'thuong'), i === 1 ? k_(nhan, 'gio_mot', 'quyet') : k_(nhan + .4, 'buong', 'ngac_nhien')]));
        });
        if (t > ruou - .2) { const x = o(1220, 1065), y = o(790, 810); bat(t, ruou - .2, x, y, () => { push(); translate(x, y); scale(o(1.25, .9), o(1, .9)); V.tiec(0, 0); pop(); }); }
      },
      chu(t, o) {
        const [x, y, c] = o([960, 140, 84], [540, 440, 80]);
        const [a, b, d] = o([960, 260, 84], [540, 560, 72]);
        if (t < nhoVa) chu('lên tới nơi', x, y, c, t, len + .6, { giua: true });
        else if (t < nho) chu(t < ruou ? 'tới đoạn nhờ vả' : 'rượu tiên, đồ ăn thần', x, y, c, t, t < ruou ? nhoVa : ruou, { giua: true });
        else if (t < cau(23)) {
          chu('“nhớ ơn thả ra nha”', x, y, c, t, nho, { giua: true });
          chuDo('công thức xài tới giờ', a, b, d, t, toiGio, { giua: true });
        } else chu('một ông nhận lời', x, y, c, t, nhan, { giua: true });
      } },
    // 7. Câu 24-25: ba ông trăm tay ra trận
    { tu: cau(24), chuyen: 'lat', doc: [960, 1],
      ve(t, o) {
        V.olympus(t);
        nguoi_(N.ZEUS, o(230, 540), o(.85, .5), t, [k_(0, 'chi_tay', 'quyet'), k_(tran, 'gio_hai_tay', 'quyet'), k_(tay300, 'chong_nanh', 'dac_y')]);
        [0, 1].forEach(i => nguoi_(N.TITAN[i], o(1580 + i * 190, 1245 + i * 110), o(.74, .46), t,
          [k_(0, 'chong_nanh', 'gian'), k_(tran + .3 + i * .1, 'giat_minh', 'ngac_nhien'), k_(tay300 + i * .1, 'giat_minh', 'so')]));
        [0, 1, 2].forEach(i => { const x = o(580 + i * 330, 710 + i * 170); if (t > cau(24) + i * .25) bat(t, cau(24) + i * .25, x, 944, () => nguoi_(N.TRAM_TAY[i], x, o(.66, .37), t,
          [k_(0, 'buong', 'quyet'), k_(tran + i * .1, 'gio_hai_tay', 'gian'), k_(tay300 + i * .12, 'vay', 'quyet')])); });
      },
      chu(t, o) {
        const [x, y, c] = o([960, 160, 96], [540, 440, 84]);
        const [a, b, d] = o([960, 290, 120], [540, 570, 100]);
        if (t < hoaMai) chu('ra trận!', x, y, c, t, tran, { giua: true });
        else { chu('phe Zeus có thêm', x, y, c, t, hoaMai, { giua: true }); chu('300 cánh tay', a, b, d, t, tay300, { giua: true }); }
      } },
  ];
}
