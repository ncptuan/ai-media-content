// TP-02, phần 7: Zeus nghe lời báo y như cha. Mốc giờ lấy từ chữ được đọc.
import { back, ss, clamp } from '/core/lib.js';
import { push, pop, translate, scale, shape, fillOnly, stroke, ell, rect, spline } from '/styles/scifi-toon/demo/toon.js';
import { chu, chuDo, bong, net } from './giay.js';
import * as N from './nhan_vat.js';
import * as V from './vat_rieng.js';
import * as W from './do_vat.js';

const nay = (t, t0, d = .3) => t < t0 ? 0 : back((t - t0) / d, 2);
const di = (t, t0, a, b, d = .6) => a + (b - a) * ss((t - t0) / d);
// vẽ thứ gì đó bật lên quanh điểm (x, y)
const bat = (t, t0, x, y, ve) => { const k = nay(t, t0); if (k <= 0) return; push(); translate(x, y); scale(k); translate(-x, -y); ve(); pop(); };
const k_ = (t, the, mat) => ({ t, the, mat });
const nguoi_ = (kieu, x, s, t, khoa, y = 944, them) => { bong(x, y, 220 * s); N.dien({ kieu, x, y, s, t, khoa, ...them }); };
const toi_lai = () => fillOnly(rect(-800, -1400, 3600, 3200), 'rgba(60,52,70,.16)', { boil: .2 });   // đoạn khổ
const bong_bong = (x, y, rx, ry, dx, dy) => {   // bong bóng nghĩ, hai chấm dẫn về phía (dx, dy)
  shape(ell(x + dx * 1.3, y + dy * 1.3, 14, 12), { fill: '#FBF7EA', lw: 5 }); shape(ell(x + dx, y + dy, 26, 22), { fill: '#FBF7EA', lw: 5 });
  shape(ell(x, y, rx, ry), { fill: '#FBF7EA', lw: 6 });
};

export function CANH({ luc, cau }) {
  // cưới, lời báo
  const vua = luc(1, 'vua các'), metis = luc(2, 'Metis'), vo = luc(2, 'vợ đầu'), khon = luc(3, 'khôn nhất');
  const bao = cau(4), gai = luc(4, 'con gái'), trai = luc(4, 'con trai'), lam = luc(4, 'làm vua');
  const ai = cau(5), dat = luc(6, 'Đất'), troi = luc(6, 'Trời'), cha = luc(7, 'cho cha'), me = luc(7, 'cho mẹ'), phe = luc(8, 'Phe nào');
  const khuyen = luc(10, 'khuyên'), nuotm = luc(10, 'nuốt Metis');
  // đoạn khổ
  const ngot = luc(11, 'lời ngọt'), lua = luc(11, 'lừa'), nuot = luc(11, 'nuốt'), thai = luc(11, 'mang thai');
  const khongdua = cau(12), viec = luc(13, 'việc'), tung = luc(13, 'từng làm');
  const bay = luc(14, 'bày'), giu = luc(14, 'giữ');
  // Athena
  const radoi = luc(15, 'ra đời'), dau = luc(15, 'từ đầu'), athena = luc(16, 'Athena');
  const sach = luc(17, 'Sách'), riu = luc(17, 'rìu'), bo = luc(17, 'bổ'), nhay = luc(17, 'nhảy ra'), giap = luc(17, 'giáp');
  const lam1 = luc(18, 'đi làm'), dp = luc(18, 'đồng phục');
  // kết
  const dtrai = luc(19, 'đứa con trai'), khongra = luc(19, 'không hề'), khonglat = luc(19, 'không ai');
  const hoi = cau(20), so = luc(21, 'Cronus'), rhea = luc(21, 'Rhea'), ut = luc(21, 'đứa út quay'), cuu = luc(21, 'cứu');
  const hoi2 = cau(22), ycha = luc(23, 'y như cha'), som = luc(23, 'sớm hơn'), nme = luc(23, 'nuốt'), truoc = luc(23, 'trước khi');
  const minh = cau(24), noiso = luc(24, 'nỗi sợ'), cung = luc(25, 'cùng một'), kheo = luc(25, 'khéo'), som2 = luc(25, 'sớm');
  const ban = cau(26), ghe = luc(26, 'ghế'), nghe = luc(26, 'lời báo'), lamgi = luc(26, 'bạn làm');

  return [
    // 1. Câu 1-3: Zeus làm vua, cưới Metis
    { tu: 0, doc: [960, 1.14],
      ve(t, o) {
        V.cung_dien();
        const zx = di(t, metis - .2, 960, o(750, 790), .5);
        V.ghe(zx, 920, .9);
        nguoi_(N.ZEUS_VUA, zx, 1.0, t, [k_(0, 'chong_nanh', 'dac_y'), k_(metis, 'buong', 'thuong'), k_(vo, 'vay', 'me'), k_(khon, 'buong', 'ngac_nhien')]);
        if (t > metis - .2) {
          const mx = di(t, metis - .2, 2150, o(1210, 1140), .55);
          nguoi_(N.METIS, mx, 1.0, t, [k_(0, 'buong', 'thuong'), k_(vo, 'vay', 'dac_y'), k_(khon, 'chong_nanh', 'dac_y')]);
        }
        if (t > vo && t < khon) bat(t, vo, o(975, 965), 420, () => W.tim(o(975, 965), 420 + 8 * Math.sin(t * 4), 1.5));
      },
      chu(t, o) {
        const [x, y, c] = o([960, 160, 92], [540, 440, 92]);
        if (t < metis) chu('vua các thần', x, y, c, t, vua, { giua: true });
        else chu(t < khon ? 'Metis, vợ đầu' : 'khôn nhất trần đời', x, y, c, t, t < khon ? metis : khon, { giua: true });
      } },
    // 2. Câu 4-10: lời báo, rồi đôi cố vấn quen mặt
    { tu: cau(4), doc: [960, 1.04],
      ve(t, o) {
        V.cung_dien();
        const zx = o(960, 960);
        V.ghe(zx, 920, .9);
        nguoi_(N.ZEUS_VUA, zx, .95, t, [k_(0, 'buong', 'thuong'), k_(gai, 'buong', 'ngac_nhien'), k_(lam, 'giat_minh', 'so'), k_(ai, 'buong', 'thuong'), k_(phe, 'buong', 'do_nguoi'), k_(khuyen, 'buong', 'ngac_nhien'), k_(nuotm, 'buong', 'do_nguoi')]);
        if (t < ai) {
          // hai đứa con được báo
          if (t > gai) bat(t, gai, o(430, 640), 520, () => { const x = o(430, 640); bong_bong(x, 520, o(160, 108), 190, o(190, 130), 90); N.dien({ kieu: N.ATHENA, x, y: 665, s: o(.5, .44), t, khoa: [k_(0, 'chong_nanh', 'quyet')] }); });
          if (t > trai) bat(t, trai, o(1490, 1280), 520, () => { const x = o(1490, 1280); bong_bong(x, 520, o(160, 108), 190, -o(190, 130), 90); V.be_ta(x, 590, o(1.5, 1.2)); if (t > lam) bat(t, lam, x, 440, () => W.huy_chuong && shape([[x - 52, 462], [x - 66, 394], [x - 26, 428], [x, 374], [x + 26, 428], [x + 66, 394], [x + 52, 462]], { fill: '#E3B23C', lw: 6 })); });
        } else {
          const dx = di(t, dat - .3, -250, o(470, 640), .55), tx = di(t, troi - .2, 2200, o(1460, 1280), .55);
          if (t > dat - .3) nguoi_(N.DAT, dx, o(.88, .62), t, [k_(0, 'buong', 'thuong'), k_(cha, 'chong_nanh', 'thuong'), k_(me, 'dua_ra', 'thuong'), k_(phe, 'vay', 'dac_y'), k_(cau(9), 'buong', 'thuong'), k_(khuyen, 'dua_ra', 'quyet')]);
          if (t > troi - .2) nguoi_(N.TROI, tx, o(.85, .6), t, [k_(0, 'buong', 'thuong'), k_(cha, 'chi_tay', 'thuong'), k_(me, 'chong_nanh', 'thuong'), k_(phe, 'vay', 'dac_y'), k_(cau(9), 'buong', 'thuong'), k_(khuyen, 'chi_tay', 'quyet')]);
        }
      },
      chu(t, o) {
        const [x, y, c] = o([960, 100, 80], [540, 420, 80]);
        const [a, b, d] = o([960, 205, 72], [540, 530, 68]);
        if (t < ai) {
          chu('lời báo', x, y, c, t, bao, { giua: true });
          if (t < lam) chu('gái trước, trai sau', a, b, d, t, trai, { giua: true });
          else chu('con trai sẽ làm vua', a, b, d, t, lam, { giua: true });
        } else if (t < cha) {
          chu('ai báo?', x, y, c, t, ai, { giua: true });
          chu('Đất và Trời', a, b, d, t, dat, { giua: true });
        } else if (t < cau(9)) {
          chu(t < me ? 'từng báo cho cha' : 'từng bày kế cho mẹ', x, y, c, t, t < me ? cha : me, { giua: true });
          chuDo('phe nào cũng tư vấn', a, b, d, t, phe + .2, { giua: true });
        } else {
          chu('không chỉ báo', x, y, c, t, cau(9), { giua: true });
          chu('khuyên: nuốt Metis', a, b, d, t, nuotm, { giua: true });
        }
      } },
    // 3. Câu 11-13: đoạn khổ. Không chữ đỏ, không vẽ cảnh nuốt: chỗ Metis đứng bỗng trống
    { tu: cau(11), doc: [960, 1.1],
      ve(t, o) {
        V.cung_dien(); toi_lai();
        const zx = o(720, 770), mx = o(1220, 1150);
        if (t < nuot) nguoi_(N.METIS, mx, 1.0, t, [k_(0, 'buong', 'thuong'), k_(ngot, 'buong', 'me'), k_(lua, 'vay', 'dac_y')]);
        else bong(mx, 944, 220);
        nguoi_(N.ZEUS_VUA, zx, 1.02, t, [k_(0, 'buong', 'thuong'), k_(ngot, 'dua_ra', 'dac_y'), k_(nuot, 'om_bung', 'thuong'), k_(khongdua, 'buong', 'buon'), k_(tung, 'xiu', 'buon')]);
        if (t > viec) bat(t, viec, o(1400, 1210), 470, () => {   // nhớ tới cha
          const x = o(1400, 1210);
          bong_bong(x, 500, o(200, 160), 200, -o(230, 200), 80);
          N.dien({ kieu: N.CRONUS_VUA, x, y: 665, s: .5, t, khoa: [k_(0, 'cam', 'buon')], cam: P => V.ta_trong((P.tt[1][0] + P.tp[1][0]) / 2, P.tt[1][1] - 45, 1.7) });
        });
      },
      chu(t, o) {
        const [x, y, c] = o([960, 160, 88], [540, 440, 84]);
        if (t >= thai && t < khongdua) chu('nàng đang mang thai', x, y, c, t, thai, { giua: true });
        if (t >= viec) chu('y việc cha từng làm', x, y, c, t, tung, { giua: true });
      } },
    // 4. Câu 14: trong bụng, Metis còn bày điều hay dở
    { tu: cau(14), doc: [960, .84],
      ve(t, o) {
        V.trong_bung(t);
        nguoi_(N.METIS, o(820, 830), .9, t, [k_(0, 'buong', 'buon'), k_(bay, 'chi_tay', 'thuong')], 900, { quay: 1 });
        if (t > bay) bat(t, bay, o(1200, 1170), 620, () => {
          const x = o(1200, 1170);
          bong_bong(x, 560, 170, 150, -200, 60);
          N.dien({ kieu: N.ZEUS_VUA, x, y: 690, s: .46, t, khoa: [k_(0, 'buong', 'thuong')] });
        });
      },
      chu(t, o) {
        const [x, y, c] = o([960, 130, 80], [540, 440, 80]);
        chu('trong bụng Zeus', x, y, c, t, giu, { giua: true });
        const [a, b, d] = o([960, 250, 72], [540, 560, 72]);
        chu('bày điều hay, dở', a, b, d, t, bay, { giua: true });
      } },
    // 5. Câu 15-18: Athena ra đời từ đầu Zeus
    { tu: cau(15), chuyen: 'lat', doc: [960, 1.08],
      ve(t, o) {
        V.cung_dien();
        const zx = o(900, 900), zs = .85, zy = 944;
        const dinh = zy - 540 * zs;   // đỉnh đầu Zeus
        const bay_ = ss((t - nhay) / .55);
        const ax = zx + (o(1360, 1220) - zx) * bay_, ay = dinh + 95 + (944 - dinh - 95) * bay_ - Math.sin(bay_ * Math.PI) * 120;
        // trước khi nhảy ra, cô ló đầu sau đầu Zeus
        if (t > athena && t <= nhay) bat(t, athena, zx, dinh, () => N.dien({ kieu: N.ATHENA, x: zx, y: dinh + 95, s: .46, t, khoa: [k_(0, 'buong', 'thuong')] }));
        nguoi_(N.ZEUS_VUA, zx, zs, t, [k_(0, 'buong', 'thuong'), k_(dau, 'om_mat', 'so'), k_(bo, 'om_mat', 'nham'), k_(nhay, 'giat_minh', 'ngac_nhien'), k_(lam1, 'buong', 'do_nguoi')]);
        if (t > dau && t < nhay) for (let i = 0; i < 6; i++) { const a = -Math.PI * (.08 + i * .168), r = 135 + 12 * Math.sin(t * 12 + i); stroke([[zx + Math.cos(a) * r, dinh + 70 + Math.sin(a) * r], [zx + Math.cos(a) * (r + 46), dinh + 70 + Math.sin(a) * (r + 46)]], 8); }
        if (t > riu - .4) {
          const rx = di(t, riu - .4, -250, o(470, 645), .5);
          nguoi_(N.NGUOI_RIU, rx, o(.85, .62), t, [k_(0, 'gio_mot', 'quyet'), k_(bo, 'dua_ra', 'quyet'), k_(nhay, 'buong', 'ngac_nhien'), k_(dp, 'buong', 'do_nguoi')], 944,
            { cam: P => V.riu(P.tp[1][0], P.tp[1][1], t < bo ? .2 : t < nhay ? 1.0 : .55, 1.05) });
        }
        if (t > nhay) {
          if (bay_ >= 1) bong(ax, 944, 200);
          N.dien({ kieu: N.ATHENA, x: ax, y: ay, s: .46 + (o(.92, .68) - .46) * bay_, t, khoa: [k_(0, 'gio_hai_tay', 'dac_y'), k_(lam1, 'chong_nanh', 'dac_y'), k_(dp, 'vay', 'dac_y')] });
        }
      },
      chu(t, o) {
        const [x, y, c] = o([960, 100, 80], [540, 420, 80]);
        const [a, b, d] = o([960, 205, 76], [540, 530, 72]);
        if (t < sach) {
          chu('ra đời từ đầu Zeus', x, y, c, t, dau, { giua: true });
          chu('Athena', a, b, d, t, athena, { giua: true });
        } else {
          chu('sách đời sau kể', x, y, c, t, sach, { giua: true });
          if (t < lam1) chu('giáp mặc đủ', a, b, d, t, giap, { giua: true });
          else chuDo('ngày đầu, có đồng phục', a, b, d, t, dp, { giua: true });
        }
      } },
    // 6. Câu 19: đứa con trai không hề ra đời
    { tu: cau(19), doc: [960, 1.1],
      ve(t, o) {
        V.cung_dien();
        const zx = o(720, 780);
        V.ghe(zx, 920, .9);
        nguoi_(N.ZEUS_VUA, zx, 1.0, t, [k_(0, 'buong', 'thuong'), k_(khonglat, 'chong_nanh', 'dac_y')]);
        const x = o(1270, 1170);
        if (t > dtrai) bat(t, dtrai, x, 620, () => {
          shape(ell(x, 640, o(230, 175), 230), { fill: '#FBF7EA', lw: 6 });
          if (t < khongra) V.be_ta(x, 690, 1.7); else V.ta_trong(x, 660, 2);
        });
      },
      chu(t, o) {
        const [x, y, c] = o([960, 130, 80], [540, 420, 80]);
        const [a, b, d] = o([960, 250, 80], [540, 540, 76]);
        chu('con trai: không ra đời', x, y, c, t, khongra, { giua: true });
        chu('hết ai lật Zeus', a, b, d, t, khonglat, { giua: true });
      } },
    // 7. Câu 20-23: trả lời hai câu hỏi. Người ở lại giữ nguyên chỗ
    { tu: cau(20), chuyen: 'lat', doc: [960, 1.02],
      ve(t, o) {
        V.mat_dat();
        const cx = o(520, 620), rx = o(960, 955), zx = o(1400, 1290);
        if (t > so - .2) bat(t, so - .2, cx, 944, () => nguoi_(N.CRONUS_VUA, cx, o(.9, .72), t,
          [k_(0, 'buong', 'so'), k_(cuu, 'buong', 'do_nguoi'), k_(hoi2, 'om_mat', 'so'), k_(ycha, 'buong', 'thuong')], 944,
          { cam: P => { if (t > ycha) V.ta_trong(P.tp[1][0] + 6, P.tp[1][1] - 40, 1.5); } }));
        if (t > rhea - .2 && t < hoi2) bat(t, rhea - .2, rx, 944, () => nguoi_(N.RHEA, rx, o(.9, .7), t, [k_(0, 'cam', 'quyet')], 944,
          { cam: P => V.be_ta((P.tt[1][0] + P.tp[1][0]) / 2, P.tt[1][1] - 6, .85) }));
        {
          const x = di(t, som, zx, o(1160, 1150), .5);
          nguoi_(t < hoi2 ? N.ZEUS : N.ZEUS_VUA, x, o(.9, .72), t,
            [k_(0, 'buong', 'thuong'), k_(ut, 'chong_nanh', 'quyet'), k_(cuu, 'vay', 'dac_y'), k_(hoi2, 'buong', 'thuong'), k_(ycha, 'buong', 'thuong'), k_(som, 'chi_tay', 'quyet'), k_(truoc, 'chong_nanh', 'thuong')]);
        }
        if (t > som + .2) for (let i = 0; i < 2; i++) net([[o(1420 + i * 40, 1300 + i * 30), 990], [o(1180 + i * 40, 1170 + i * 30), 990]], 7, clamp((t - som - .2) / .4));
      },
      chu(t, o) {
        const [x, y, c] = o([960, 130, 84], [540, 420, 80]);
        if (t < hoi2) {
          chu('vì sao phải lật?', x, y, c, t, hoi, { giua: true });
          const [a, b, d] = o([520, 310, 68], [300, 640, 58]); chu('sợ nên nuốt', a, b, d, t, so, { giua: true });
          const [e, f, h] = o([960, 310, 68], [540, 730, 58]); chu('giấu đứa út', e, f, h, t, rhea + .3, { giua: true });
          const [p, q, r] = o([1400, 310, 68], [780, 640, 58]); chu('quay về cứu', p, q, r, t, ut, { giua: true });
        } else {
          chu('sao hết ai lật?', x, y, c, t, hoi2, { giua: true });
          const [a, b, d] = o([520, 310, 68], [310, 640, 62]); chu('cha: nuốt con', a, b, d, t, ycha, { giua: true });
          const [e, f, h] = o([1220, 310, 68], [755, 640, 62]); chu('Zeus: nuốt mẹ', e, f, h, t, nme, { giua: true });
          const [p, q, r] = o([960, 230, 68], [540, 530, 68]); chu('sớm hơn một bước', p, q, r, t, som, { giua: true });
        }
      } },
    // 8. Câu 24-25: ý kiến người kể. Cái bóng của cha đứng sau ghế
    { tu: cau(24), doc: [960, 1.04],
      ve(t, o) {
        V.cung_dien();
        const cx = o(640, 720), zx = o(1180, 1150);
        V.ghe(cx, 920, .9); V.ghe(zx, 920, .9);
        nguoi_(N.CRONUS_VUA, cx, .95, t, [k_(0, 'buong', 'thuong'), k_(noiso, 'giat_minh', 'so'), k_(cung, 'om_bung', 'so'), k_(som2, 'om_bung', 'do_nguoi')]);
        nguoi_(N.ZEUS_VUA, zx, .95, t, [k_(0, 'buong', 'thuong'), k_(noiso + .2, 'buong', 'so'), k_(cung, 'om_bung', 'so'), k_(kheo, 'chong_nanh', 'dac_y'), k_(som2, 'chong_nanh', 'thuong')]);
      },
      chu(t, o) {
        const [x, y, c] = o([960, 130, 84], [540, 420, 80]);
        const [a, b, d] = o([960, 250, 80], [540, 540, 72]);
        if (t < cung) { chu('theo mình', x, y, c, t, minh, { giua: true }); chu('vẫn nỗi sợ của cha', a, b, d, t, noiso, { giua: true }); }
        else { chu('cùng một việc', x, y, c, t, cung, { giua: true }); chu('khéo hơn, sớm hơn', a, b, d, t, kheo, { giua: true }); }
      } },
    // 9. Câu 26: chiếc ghế trống, hỏi người xem
    { tu: cau(26), doc: [960, 1.1],
      ve(t, o) {
        V.cung_dien();
        V.ghe(960, 944, 1.05);
        const dx = di(t, nghe - .3, -250, o(520, 660), .6), tx = di(t, nghe - .15, 2200, o(1420, 1270), .6);
        if (t > nghe - .3) {
          nguoi_(N.DAT, dx, o(.82, .58), t, [k_(0, 'dua_ra', 'thuong'), k_(lamgi, 'buong', 'thuong')]);
          nguoi_(N.TROI, tx, o(.8, .56), t, [k_(0, 'chi_tay', 'thuong'), k_(lamgi, 'buong', 'thuong')]);
        }
      },
      chu(t, o) {
        const [x, y, c] = o([960, 130, 88], [540, 420, 84]);
        const [a, b, d] = o([960, 250, 96], [540, 540, 92]);
        chu('nếu bạn ngồi ghế đó', x, y, c, t, ghe, { giua: true });
        chu('bạn làm gì?', a, b, d, t, lamgi, { giua: true });
      } },
  ];
}
