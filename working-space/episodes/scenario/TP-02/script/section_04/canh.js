// TP-02, phần 4: Nôn ngược thứ tự. Mốc giờ lấy từ chữ được đọc.
import { back, ss } from '/core/lib.js';
import { push, pop, translate, scale, shape, rect } from '/styles/scifi-toon/demo/toon.js';
import { chu, chuDo, bong } from './giay.js';
import * as N from './nhan_vat.js';
import * as V from './vat_rieng.js';

const nay = (t, t0, d = .3) => t < t0 ? 0 : back((t - t0) / d, 2);
const di = (t, t0, a, b, d = .6) => a + (b - a) * ss((t - t0) / d);
const bat = (t, t0, x, y, ve) => { const k = nay(t, t0); if (k <= 0) return; push(); translate(x, y); scale(k); translate(-x, -y); ve(); pop(); };
const k_ = (t, the, mat) => ({ t, the, mat });
const giua = (P, dy = 0) => [(P.tt[1][0] + P.tp[1][0]) / 2, P.tt[1][1] + dy];   // chỗ giữa hai tay đang bưng
const CHI = [N.HESTIA, N.DEMETER, N.HERA, N.HADES, N.POSEIDON];

export function CANH({ luc, cau }) {
  // đã lớn
  const giau = luc(1, 'giấu'), lon = luc(1, 'lớn'), veo = luc(2, 'vèo'), anh = luc(3, 'Anh chị'), bung = luc(3, 'bụng'), gi = luc(4, 'lấy ra');
  // lừa, thuốc
  const tho = luc(5, 'Hesiod'), bay = luc(5, 'gài bẫy'), thua = luc(6, 'thua'), muu = luc(6, 'mưu'), non = luc(6, 'nôn');
  const sach = luc(7, 'sách'), metis = luc(7, 'Metis'), uong = luc(7, 'uống'), thuoc = luc(7, 'thuốc'), nho = cau(8);
  // ra
  const dauTien = luc(9, 'đầu tiên'), sauCung = luc(9, 'sau cùng'), da = luc(10, 'cục đá'), truoc = luc(10, 'về trước');
  const cacAnh = luc(11, 'anh chị'), had = luc(12, 'Hades'), pos = luc(13, 'Poseidon');
  // Parnassus
  const vut = luc(14, 'vứt'), dung = luc(15, 'dựng'), par = luc(15, 'Parnassus'), la = luc(15, 'vật lạ'), xem = luc(15, 'người đời'), bia = luc(16, 'không bịa');
  const buaAn = luc(17, 'bữa ăn'), thamQuan = luc(17, 'tham quan');
  // còn ghế
  const xong = luc(18, 'xong'), chua = cau(19), ghe = luc(19, 'ghế');
  // các chú
  const tha = luc(20, 'thả'), giam = luc(20, 'giam'), motMat = luc(21, 'một mắt'), troi = luc(21, 'Trời'), on = cau(22);
  const sam = luc(22, 'sấm'), set = luc(22, 'tầm sét'), chop = luc(22, 'tia chớp'), cat = luc(22, 'cất giấu'), bo = luc(23, 'nguyên bộ'), ve = cau(24), tri = luc(24, 'cai trị');
  // hai phe
  const ra = luc(25, 'ra'), coSam = luc(25, 'sấm'), cro = luc(26, 'Cronus'), titan = luc(26, 'Titan'), roi = luc(26, 'rời ghế');

  return [
    // 1. Câu 1-4: Zeus lớn vèo trên đảo; anh chị vẫn ở "trong bụng"
    { tu: 0, doc: [960, 1],
      ve(t, o) {
        V.bien_cret(t);
        const zx = di(t, anh - .3, o(880, 960), o(450, 960), .6);
        bong(zx, 944, 220);
        if (t < lon) N.dien({ kieu: N.ZEUS_NHO, x: zx, y: 944, s: .66, t, khoa: [k_(0, 'chong_nanh', 'quyet'), k_(giau, 'buong', 'thuong')] });
        else N.dien({ kieu: N.ZEUS, x: zx, y: 944, s: di(t, lon, .66, o(1.02, .9), .5), t,
          khoa: [k_(0, 'gio_hai_tay', 'ngac_nhien'), k_(veo, 'chong_nanh', 'dac_y'), k_(anh, 'buong', 'buon'), k_(gi, 'om_mat', 'lo_mo')] });
        if (t > anh) {
          const s = o(.72, .55), X = o(1270, 960), Y = o(500, 140);
          bat(t, anh, X, Y, () => V.nguoi_nho(X - 960 * s, Y - 610 * s, s, () => {
            V.trong_bung(t);
            CHI.forEach((kieu, i) => N.dien({ kieu, x: 500 + i * 180, y: 900 - (i % 2) * 40, s: .76, t,
              khoa: [k_(0, 'buong', 'thuong'), k_(bung + i * .1, 'buong', 'buon'), k_(gi + i * .1, 'vay', 'so')] }));
            V.da_ta(1385, 790, 1.3);
          }));
        }
      },
      chu(t, o) {
        const [x, y, c] = o([960, 150, 92], [540, 440, 84]);
        if (t < anh) chu(t < veo ? 'Zeus đã lớn' : 'tuổi thơ: cái vèo', x, y, c, t, t < veo ? lon : veo, { giua: true });
        else if (t < gi) chu('anh chị còn kẹt', o(450, 540), o(220, 440), o(76, 80), t, bung, { giua: true });
        else chu('lấy ra kiểu gì?', o(470, 540), o(220, 440), o(84, 88), t, gi, { giua: true });
      } },
    // 2. Câu 5-13: Cronus bị lừa (hoặc bị chuốc thuốc), rồi cục đá và các con lần lượt ra
    { tu: cau(5), doc: [960, 1],
      ve(t, o) {
        V.cung_dien();
        const cx = o(1470, 1280);
        V.ghe(cx, 920, .9); bong(cx, 944, 240);
        N.dien({ kieu: N.CRONUS_VUA, x: cx, y: 944, s: .98, t,
          khoa: [k_(0, 'chong_nanh', 'dac_y'), k_(bay, 'buong', 'ngac_nhien'), k_(thua, 'xiu', 'do_nguoi'), k_(non, 'om_bung', 'so'),
            k_(cau(7), 'chong_nanh', 'thuong'), k_(uong, 'dua_mieng', 'thuong'), k_(thuoc + .4, 'om_bung', 'ngac_nhien'),
            k_(sauCung, 'om_bung', 'so'), k_(truoc, 'om_bung', 'do_nguoi'), k_(had, 'om_mat', 'so')],
          cam: P => { if (t > uong && t < thuoc + .4) { const [x, y] = giua(P, 6); V.ly_thuoc(x, y, t, .75); } } });
        if (t < cau(7)) {   // Đất gài bẫy bằng lời
          const dx = o(900, 870);
          bong(dx, 944, 240);
          N.dien({ kieu: N.DAT, x: dx, y: 944, s: .9, t, khoa: [k_(0, 'buong', 'thuong'), k_(tho, 'dua_ra', 'me'), k_(bay + .5, 'dua_ra', 'dac_y'), k_(thua, 'chong_nanh', 'dac_y')] });
        }
        if (t > thua - .4) {
          const zx = t < cau(9) ? di(t, thua - .4, -200, o(430, 580), .6) : t < cau(11) ? di(t, cau(9), o(430, 580), o(760, 660), .7) : o(200, 560);
          if (t < cau(11) || o(1, 0)) {   // khung dọc chật: Zeus nhường chỗ cho các anh chị
            bong(zx, 944, 200);
            N.dien({ kieu: N.ZEUS, x: zx, y: 944, s: t < cau(11) ? .95 : .82, t,
              khoa: [k_(0, 'buong', 'thuong'), k_(muu, 'chong_nanh', 'dac_y'), k_(cau(7), 'vay', 'thuong'), k_(uong, 'chong_nanh', 'quyet'), k_(dauTien, 'chi_tay', 'thuong'), k_(da, 'chong_nanh', 'ngac_nhien'), k_(truoc, 'chong_nanh', 'dac_y')] });
          }
        }
        if (t > cau(7) && t < cau(9)) {
          const mx = di(t, cau(7), -200, o(880, 850), .7);
          bong(mx, 944, 200);
          N.dien({ kieu: N.METIS, x: mx, y: 944, s: .84, t,
            khoa: [k_(0, 'cam', 'thuong'), k_(metis + .4, 'dua_ra', 'me'), k_(thuoc + .4, 'buong', 'dac_y'), k_(nho, 'vay', 'dac_y')],
            cam: P => { if (t < uong) { const [x, y] = t < metis + .4 ? giua(P, -4) : [P.tp[1][0] + 8, P.tp[1][1] - 6]; V.ly_thuoc(x, y, t, .75); } } });
        }
        if (t > da) { const x = o(1220, 1120); bat(t, da, x, 850, () => V.da_ta(x, 850, 1.3)); }
        CHI.forEach((kieu, i) => {
          const t0 = i < 3 ? cacAnh + i * .2 : i === 3 ? had : pos;
          if (t < t0) return;
          const x = o(390 + i * 160, 495 + i * 123), s = o(.72, .62);
          bong(x, 944, 130);
          bat(t, t0, x, 944, () => N.dien({ kieu, x, y: 944, s, t, khoa: [k_(0, 'gio_hai_tay', 'dac_y'), k_(t0 + .9, 'buong', 'thuong')] }));
        });
      },
      chu(t, o) {
        const [x, y, c] = o([960, 140, 80], [540, 440, 80]);
        const [a, b, d] = o([960, 260, 80], [540, 570, 76]);
        if (t < cau(7)) {
          chu('Hesiod kể', x, y, c, t, tho, { giua: true });
          chu(t < thua ? 'bị gài bằng lời' : 'thua cả mưu lẫn sức', a, b, d, t, t < thua ? bay : muu, { giua: true });
        } else if (t < cau(9)) {
          chu('sách đời sau: uống thuốc', x, y, c, t, sach + .2, { giua: true });
          if (t < nho) chu('Metis', a, b, d, t, metis, { giua: true });
          else chu('nhớ tên: Metis', a, b, o(96, 92), t, nho + .2, { giua: true });
        } else if (t < cau(11)) {
          chu('nuốt sau, ra trước', x, y, c, t, dauTien, { giua: true });
          chuDo('cục đá: ưu tiên', a, b, d, t, truoc + .2, { giua: true });
        } else {
          chu('tới các anh chị', x, y, c, t, cacAnh, { giua: true });
          const [e, f] = o([870, 1010], [400, 1090]); chu('Hades', e, f, o(56, 52), t, had, { giua: true });
          const [g, h] = o([1050, 1010], [625, 1090]); chu('Poseidon', g, h, o(56, 52), t, pos, { giua: true });
        }
      } },
    // 3. Câu 14-17: cục đá dựng dưới chân Parnassus cho người đời xem
    { tu: cau(14), chuyen: 'lat', doc: [960, 1],
      ve(t, o) {
        V.parnassus();
        const bx = o(930, 900);
        shape(rect(bx - 110, 830, 220, 120), { fill: '#D8CFB8', lw: 7 }); shape(rect(bx - 134, 808, 268, 34), { fill: '#EAE2CC', lw: 7 });
        const dat = t >= dung + .2;
        const zx = di(t, cau(14), o(150, 420), o(590, 620), .9);
        bong(zx, 944, 220);
        N.dien({ kieu: N.ZEUS, x: zx, y: 944, s: .92, t,
          khoa: [k_(0, 'cam', 'thuong'), k_(vut, 'cam', 'me'), k_(dung, 'dua_ra', 'quyet'), k_(dung + .7, 'chong_nanh', 'dac_y'), k_(bia, 'chong_nanh', 'thuong'), k_(thamQuan, 'vay', 'dac_y')],
          cam: P => { if (!dat) { const [x, y] = giua(P, -8); V.da_ta(x, y, 1.1); } } });
        if (dat) bat(t, dung + .2, bx, 700, () => V.da_ta(bx, 700, 1.4));
        if (t > xem - .5) [0, 1, 2].forEach(i => {
          const x = di(t, xem - .5 + i * .2, 2200, o(1230 + i * 200, 1140 + i * 135), .7);
          bong(x, 944, 160);
          N.dien({ kieu: N.THAN[i], x, y: 944, s: o(.78, .66), t,
            khoa: [k_(0, 'buong', 'thuong'), k_(xem + .3 + i * .2, 'chi_tay', 'ngac_nhien'), k_(bia + i * .15, 'buong', 'lo_mo'), k_(thamQuan + i * .1, 'gio_hai_tay', 'dac_y')] });
        });
      },
      chu(t, o) {
        const [x, y, c] = o([960, 130, 84], [540, 440, 84]);
        const [a, b, d] = o([960, 250, 80], [540, 570, 80]);
        if (t < buaAn) {
          if (t < la) chu(t < par ? 'đá không bị vứt' : 'chân núi Parnassus', x, y, c, t, t < par ? vut : par, { giua: true });
          else chu('vật lạ, cho người xem', x, y, c, t, la, { giua: true });
          chu('(không bịa)', a, b, d, t, bia, { giua: true });
        } else {
          chu('từ bữa ăn nhầm', x, y, c, t, buaAn, { giua: true });
          chuDo('điểm tham quan', a, b, o(112, 104), t, thamQuan, { giua: true });
        }
      } },
    // 4. Câu 18-19: tưởng xong, mà ghế vẫn của cha
    { tu: cau(18), doc: [960, 1.02],
      ve(t, o) {
        V.cung_dien();
        const zx = o(620, 660), cx = o(1310, 1260);
        V.ghe(cx, 920, .95); bong(zx, 944, 220);
        N.dien({ kieu: N.ZEUS, x: zx, y: 944, s: .95, t, khoa: [k_(0, 'gio_hai_tay', 'dac_y'), k_(xong, 'chong_nanh', 'thuong'), k_(chua + .3, 'buong', 'do_nguoi')] });
        if (t > chua) {
          const x = di(t, chua, 2150, cx, .5);
          bong(x, 944, 240);
          N.dien({ kieu: N.CRONUS_VUA, x, y: 944, s: 1.0, t, khoa: [k_(0, 'buong', 'thuong'), k_(ghe, 'chong_nanh', 'dac_y')] });
        }
      },
      chu(t, o) {
        const [x, y, c] = o([960, 150, 96], [540, 440, 96]);
        if (t < chua) chu('xong chưa?', x, y, c, t, xong, { giua: true });
        else chu('cha vẫn còn ghế', x, y, o(96, 88), t, ghe, { giua: true });
      } },
    // 5. Câu 20-24: mở cổng cho các chú, nhận sấm, tầm sét, tia chớp
    { tu: cau(20), chuyen: 'lat', doc: [960, 1],
      ve(t, o) {
        V.tartarus(t);
        const gx = o(1280, 1190), zx = o(520, 650);
        const cac_chu = truocCong => [0, 1, 2].forEach(i => {
          const x = gx + (i - 1) * (truocCong ? o(200, 160) : o(150, 125));
          if (truocCong) bong(x, 944, 140);
          N.dien({ kieu: N.MOT_MAT[i], x, y: 944, s: truocCong ? o(.7, .58) : o(.62, .52), t,
            khoa: [k_(0, 'xiu', 'buon'), k_(tha + .6, 'buong', 'ngac_nhien'), k_(troi, 'buong', 'thuong'), k_(on + i * .12, 'dua_ra', 'dac_y'), k_(bo, 'vay', 'dac_y'), k_(ve, 'buong', 'thuong')] });
        });
        if (t < on) cac_chu(false);   // còn trong cổng
        V.cong_dong(gx, 940, 1 - ss((t - tha) / .8), o(1.15, .95));
        if (t >= on) cac_chu(true);   // đã bước ra
        bong(zx, 944, 220);
        N.dien({ kieu: N.ZEUS, x: zx, y: 944, s: o(.98, .92), t,
          khoa: [k_(0, 'buong', 'thuong'), k_(tha, 'chi_tay', 'quyet'), k_(giam + .5, 'buong', 'thuong'), k_(sam, 'buong', 'ngac_nhien'), k_(set, 'gio_mot', 'ngac_nhien'), k_(bo, 'gio_mot', 'dac_y'), k_(tri, 'gio_mot', 'quyet')],
          cam: P => { if (t > set) V.set(P.tp[1][0] + 4, P.tp[1][1], .18, .95); } });
        const mx = o(250, 640), my = o(360, 240);
        if (t > sam) bat(t, sam, mx, my, () => V.sam(mx, my, t, 1.15));
        if (t > chop) bat(t, chop, zx + 250, 330, () => V.chop(zx + 250, 330, 620, 1.3));
      },
      chu(t, o) {
        const [x, y, c] = o([960, 100, 76], [540, 440, 76]);
        const [a, b, d] = o([960, 215, 68], [540, 560, 68]);
        if (t < on) {
          chu('thả các chú', x, y, c, t, tha, { giua: true });
          if (t > motMat) chu(t < troi ? 'mình hiểu: ba ông một mắt' : 'ông Trời nhốt từ trước', a, b, d, t, t < troi ? motMat : troi, { giua: true });
        } else if (t < ve) {
          chu('sấm, tầm sét, tia chớp', x, y, c, t, sam, { giua: true });
          if (t < bo) chu('Đất cất giấu bấy lâu', a, b, d, t, cat, { giua: true });
          else chuDo('tặng nguyên bộ', a, b, o(96, 92), t, bo, { giua: true });
        } else chu('để cai trị người, thần', x, y, c, t, tri, { giua: true });
      } },
    // 6. Câu 25-26: hai phe, ghế vẫn chưa ai nhường
    { tu: cau(25), doc: [960, 1],
      ve(t, o) {
        V.cung_dien();
        const gx = o(1320, 1210);
        V.ghe(gx, 920, .95);
        [[N.HERA, o(200, 505), 0], [N.HADES, o(350, 595), .15], [N.POSEIDON, o(750, 870), .3]].forEach(([kieu, x, d]) => {
          if (t < ra + d) return;
          bong(x, 944, 140);
          bat(t, ra + d, x, 944, () => N.dien({ kieu, x, y: 944, s: o(.72, .6), t, khoa: [k_(0, 'buong', 'thuong'), k_(cro + d, 'chong_nanh', 'quyet')] }));
        });
        const zx = o(550, 710);
        bong(zx, 944, 220);
        N.dien({ kieu: N.ZEUS, x: zx, y: 944, s: o(.95, .85), t,
          khoa: [k_(0, 'buong', 'thuong'), k_(coSam, 'gio_mot', 'quyet'), k_(titan, 'gio_mot', 'gian')],
          cam: P => { if (t > coSam) V.set(P.tp[1][0] + 4, P.tp[1][1], .18, .9); } });
        if (t > titan) [0, 1].forEach(i => {
          if (t < titan + i * .15) return;
          const x = o(1560 + i * 170, 1340 + i * 90);
          bong(x, 944, 150);
          bat(t, titan + i * .15, x, 944, () => N.dien({ kieu: N.TITAN[i], x, y: 944, s: o(.74, .55), t, khoa: [k_(0, 'chong_nanh', 'gian')] }));
        });
        bong(gx, 944, 240);
        N.dien({ kieu: N.CRONUS_VUA, x: gx, y: 944, s: o(1, .92), t, khoa: [k_(0, 'buong', 'thuong'), k_(cro, 'chong_nanh', 'gian'), k_(roi, 'chong_nanh', 'quyet')] });
      },
      chu(t, o) {
        const [x, y, c] = o([960, 140, 92], [540, 440, 84]);
        if (t < cro) chu(t < coSam ? 'anh chị đã ra' : 'sấm đã có', x, y, c, t, t < coSam ? ra : coSam, { giua: true });
        else chu('ghế thì chưa nhường', x, y, c, t, roi, { giua: true });
      } },
  ];
}
