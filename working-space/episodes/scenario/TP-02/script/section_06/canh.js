// TP-02, phần 6: Đày xuống đáy sâu. Mốc giờ lấy từ chữ được đọc.
import { back, ss, clamp } from '/core/lib.js';
import { push, pop, translate, scale, shape, rect, ell, stroke, text } from '/styles/scifi-toon/demo/toon.js';
import { chu, chuDo, bong } from './giay.js';
import * as N from './nhan_vat.js';
import * as V from './vat_rieng.js';
import * as W from './do_vat.js';

const nay = (t, t0, d = .3) => t < t0 ? 0 : back((t - t0) / d, 2);
const di = (t, t0, a, b, d = .6) => a + (b - a) * ss((t - t0) / d);
const bat = (t, t0, x, y, ve) => { const k = nay(t, t0); if (k <= 0) return; push(); translate(x, y); scale(k); translate(-x, -y); ve(); pop(); };
const k_ = (t, the, mat) => ({ t, the, mat });
const tham_ = (x, y, s) => {   // lá thăm: (x, y) là tâm tấm thẻ
  shape(rect(x - 14, y + 40, 28, 66), { fill: '#D9C48E', lw: 5 }); shape(rect(x - 110, y - 48, 220, 96), { fill: '#FBF7EA', lw: 6 }); text(s, x, y + 18, { font: '52px Hand' });
};
const nguoi_ = (kieu, x, s, t, khoa, y = 944, them) => { bong(x, y, 220 * s); N.dien({ kieu, x, y, s, t, khoa, ...them }); };

export function CANH({ luc, cau }) {
  // đánh trận cuối
  const chu3 = luc(1, 'ba người'), nuong = luc(2, 'không nương'), set = luc(3, 'ném sét'), chay = luc(3, 'đất cháy'), soi = luc(3, 'biển sôi'), choa = luc(3, 'chói loà');
  const nem = luc(4, 'ném đá'), tram = luc(4, 'ba trăm'), chon = luc(4, 'chôn'), xieng = luc(4, 'xiềng');
  // Tartarus
  const tar = luc(5, 'Tartarus'), cro = luc(5, 'Cronus'), bao = luc(6, 'báo thù'), xong = luc(6, 'trả xong');
  const tha = luc(8, 'Thả'), chin = luc(8, 'chín ngày'), toi = luc(8, 'mới tới'), gui = luc(9, 'liên tỉnh');
  const cong = luc(10, 'cổng đồng'), nguc = luc(10, 'cai ngục'), giam = luc(11, 'bị giam'), gac = luc(11, 'đứng gác'), ga = luc(12, 'gả'), re = luc(13, 'con rể');
  // Typhoeus
  const ghe = luc(14, 'ghế'), chua = luc(15, 'chưa'), sinh = luc(16, 'sinh thêm'), ten = luc(16, 'Typhoeus');
  const dau = luc(17, 'trăm đầu'), mat = luc(17, 'mắt phun'), bo = luc(17, 'tiếng bò'), sutu = luc(17, 'tiếng sư'), rit = luc(17, 'tiếng rít'), cho = luc(18, 'chó con');
  const phat = luc(19, 'phát hiện'), vua = luc(19, 'làm vua');
  const sach = luc(20, 'sách'), gan = luc(20, 'cắt mất'), her = luc(20, 'Hermes'), trom = luc(20, 'lấy trộm'), lap = luc(20, 'lắp lại'), hanh = luc(21, 'bảo hành');
  const hes = luc(22, 'Hesiod'), bai = luc(22, 'đánh bại'), quang = luc(22, 'quẳng');
  // chia ghế
  const giuc = luc(23, 'giục'), chia = luc(23, 'chia chức'), tham = luc(24, 'bốc thăm'), troi = luc(24, 'trời'), bien = luc(24, 'biển'), am = luc(24, 'âm phủ'), cb = luc(25, 'công bằng');
  const ngoi = luc(26, 'ngồi lên'), loi = luc(27, 'lời báo'), cha = luc(27, 'cha mình');

  return [
    // 1. Câu 1-4: Zeus ném sét, ba ông trăm tay ném đá chôn phe Titan
    { tu: 0, doc: [960, 1.18],
      ve(t, o) {
        V.olympus(t);
        const tx = i => o(230 + i * 210, 620 + i * 125);
        if (t > soi) {   // biển sôi: vũng nước sủi bọt
          shape(rect(o(60, 520), 950, o(720, 300), 60), { fill: '#C6D6E0', lw: 5 });
          for (let i = 0; i < 9; i++) { const p = (t * 1.3 + i * .37) % 1; shape(ell(o(110 + i * 78, 540 + i * 32), 1000 - p * 60, 8 + 10 * p, 8 + 10 * p), { fill: '#EDF3F4', lw: 3 }); }
        }
        [0, 1, 2].forEach(i => { if (i === 2 && o(0, 1)) return; nguoi_(N.TITAN[i], tx(i), o(.66, .42), t,
          [k_(0, 'chong_nanh', 'gian'), k_(set, 'giat_minh', 'ngac_nhien'), k_(choa + i * .1, 'om_mat', 'so'), k_(nem + i * .1, 'giat_minh', 'so'), k_(chon, 'xiu', 'nham')]); });
        nguoi_(N.ZEUS, o(1050, 920), o(.78, .46), t,
          [k_(0, 'buong', 'quyet'), k_(nuong, 'chong_nanh', 'gian'), k_(set, 'gio_mot', 'gian'), k_(set + .7, 'nem', 'gian'), k_(set + 1.4, 'gio_mot', 'gian'), k_(nem, 'chi_tay', 'quyet'), k_(xieng + .4, 'chong_nanh', 'dac_y')], 944,
          { cam: P => { if (t > set && t < set + .7) V.set(P.tp[1][0], P.tp[1][1], .5, .7); } });
        [0, 1, 2].forEach(i => { if (t > chu3 + i * .15) bat(t, chu3 + i * .15, o(1340 + i * 220, 1060 + i * 130), 944, () => nguoi_(N.TRAM_TAY[i], o(1340 + i * 220, 1060 + i * 130), o(.46, .29), t,
          [k_(0, 'buong', 'quyet'), k_(nem + i * .15, 'nem', 'gian'), k_(nem + .7 + i * .15, 'gio_hai_tay', 'gian'), k_(tram + i * .15, 'nem', 'gian'), k_(chon + i * .1, 'gio_hai_tay', 'gian'), k_(chon + .6 + i * .1, 'nem', 'gian'), k_(xieng + .3, 'chong_nanh', 'dac_y')])); });
        if (t > chay) for (let i = 0; i < o(6, 4); i++) V.lua(o(130 + i * 125, 560 + i * 95), 952, t, o(.8, .55));
        if (t > set && t < nem) for (let i = 0; i < 3; i++) if ((t * 2.2 + i * .33) % 1 < .55) V.chop(tx(i) + 20, o(150, 430), o(560, 700), o(1, .75));
        // đá bay tới rồi nằm lại thành đống
        for (let i = 0; i < 24; i++) {
          const t0 = nem + i * Math.max(.05, (chon + .5 - nem) / 24);
          if (t < t0) continue;
          const p = clamp((t - t0) / .45), hang = Math.floor(i / 8), cot = i % 8;
          const x1 = o(150 + cot * 78 + hang * 26, 545 + cot * 44 + hang * 14), y1 = 930 - hang * o(78, 52) - (i * 29 % 20);
          const x0 = o(1420, 1130), y0 = o(420, 650);
          V.da_tang(x0 + (x1 - x0) * p, y0 + (y1 - y0) * p - Math.sin(p * Math.PI) * o(320, 230), o(.95, .62), p * 5 + i);
        }
        if (t > xieng) bat(t, xieng, o(440, 710), 850, () => {   // xiềng
          for (const q of [-1, 1]) for (let i = 0; i < 12; i++) shape(ell(o(440, 710) - o(330, 190) + i * o(60, 35), 850 + q * (i - 5.5) * o(14, 9), o(38, 23), o(20, 13)), { line: '#4A4652', lw: o(11, 8) });
        });
      },
      chu(t, o) {
        const [x, y, c] = o([960, 130, 84], [540, 440, 76]);
        if (t < set) chu('thêm ba ông chú', x, y, c, t, chu3, { giua: true });
        else if (t < nem) chu('Zeus bung hết sức', x, y, c, t, set, { giua: true });
        else if (t < xieng) chu('300 tảng đá', x, y, c, t, tram, { giua: true });
        else chu('chôn rồi xiềng', x, y, c, t, xieng, { giua: true });
      } },
    // 2. Câu 5-6: phe Titan, có Cronus, ở Tartarus
    { tu: cau(5), doc: [960, 1.18],
      ve(t, o) {
        V.tartarus(t);
        [0, 1].forEach(i => nguoi_(N.TITAN[i], o(520 + i * 1000, 640 + i * 640), o(.7, .45), t, [k_(0, 'xiu', 'buon'), k_(cro, 'xiu', 'nham')]));
        nguoi_(N.CRONUS_VUA, 960, o(.9, .64), t, [k_(0, 'xiu', 'buon'), k_(cro, 'buong', 'do_nguoi'), k_(bao, 'om_mat', 'nham'), k_(xong, 'xiu', 'buon')]);
      },
      chu(t, o) {
        const [x, y, c] = o([960, 170, 80], [540, 450, 76]);
        const [a, b, d] = o([960, 270, 76], [540, 580, 68]);
        chu(t < bao ? 'Tartarus: dưới cả âm phủ' : 'lời báo thù của Trời', x, y, c, t, t < bao ? tar : bao, { giua: true });
        chuDo('mình chấm: trả xong', a, b, d, t, xong, { giua: true });
      } },
    // 3. Câu 7-9: thả cái đe đồng, chín ngày chín đêm
    { tu: cau(7) + .6, doc: [960, 1],
      ve(t, o) {
        V.mat_cat_sau(t);
        const p = clamp((t - tha) / Math.max(1, toi - tha));
        V.de_dong(960, 150 + 730 * p, .9, p < 1 ? .12 * Math.sin(t * 5) : 0);
        if (p > 0 && p < 1) for (const q of [-50, 0, 50]) stroke([[960 + q, 150 + 730 * p - 110], [960 + q, 150 + 730 * p - 60]], 5);
        if (t >= toi) [-1, 1].forEach(q => { for (let i = 0; i < 3; i++) stroke([[960 + q * (110 + i * 6), 920 - i * 30], [960 + q * (170 + i * 14), 930 - i * 52]], 7); });
      },
      chu(t, o) {
        const n = Math.max(1, toi - tha), d_ = t >= toi ? 10 : 1 + Math.floor(clamp((t - tha) / n) * 9);
        const [x, y, c] = o([430, 440, 80], [540, 450, 72]);
        const [a, b, d] = o([1470, 440, 100], [540, 580, 96]);
        const [e, f, h] = o([1470, 600, 68], [540, 700, 68]);
        chu('thả đe đồng', x, y, c, t, tha, { giua: true });
        if (t >= tha) chu('ngày ' + d_, a, b, d, t, d_ === 10 ? toi : tha + (d_ - 1) / 9 * n, { giua: true, nhanh: .01 });
        chuDo('giao hàng siêu chậm', e, f, h, t, gui, { giua: true });
      } },
    // 4. Câu 10-13: cổng đồng, cai ngục mới, một ông thành con rể
    { tu: cau(10) + .8, doc: [960, 1.08],
      ve(t, o) {
        V.tartarus(t);
        if (t > cong) bat(t, cong, o(790, 860), 944, () => V.cong_dong(o(790, 860), 944, di(t, cong + .3, 0, 1, .8), o(.9, .62)));
        else V.cong_dong(o(790, 860), 944, 0, o(.9, .62));
        nguoi_(N.POSEIDON, o(190, 580), o(.74, .44), t,
          [k_(0, 'dua_ra', 'thuong'), k_(nguc, 'buong', 'thuong'), k_(ga, 'vay', 'dac_y')], 944,
          { cam_sau: P => V.dinh_ba(P.tt[1][0], P.tt[1][1], 0, .9) });
        nguoi_(N.TRAM_TAY[0], o(470, 735), o(.48, .34), t, [k_(0, 'buong', 'thuong'), k_(nguc, 'chong_nanh', 'quyet'), k_(giam, 'buong', 'thuong'), k_(gac, 'chong_nanh', 'dac_y'), k_(re, 'buong', 'ngac_nhien')]);
        nguoi_(N.TRAM_TAY[1], o(1110, 960), o(.48, .34), t, [k_(0, 'buong', 'thuong'), k_(nguc + .15, 'chong_nanh', 'quyet'), k_(giam + .1, 'buong', 'thuong'), k_(gac + .1, 'chong_nanh', 'dac_y'), k_(re, 'vay', 'dac_y')]);
        const x2 = o(1440, 1175);
        nguoi_(N.TRAM_TAY[2], x2, o(.5, .36), t, [k_(0, 'buong', 'thuong'), k_(nguc + .3, 'chong_nanh', 'quyet'), k_(ga, 'buong', 'ngac_nhien'), k_(re, 'vay', 'dac_y')]);
        if (t > ga - .2) nguoi_(N.VO_CONG, di(t, ga - .2, 2200, o(1720, 1345), .8), o(.66, .42), t, [k_(0, 'buong', 'thuong'), k_(re, 'vay', 'dac_y')]);
        if (t > ga + .5) bat(t, ga + .5, o(1590, 1265), o(520, 640), () => W.tim(o(1590, 1265), o(520, 640) + 8 * Math.sin(t * 4), o(1.4, 1)));
      },
      chu(t, o) {
        const [x, y, c] = o([960, 170, 80], [540, 450, 72]);
        const [a, b, d] = o([960, 290, 80], [540, 580, 70]);
        if (t < ga) {
          chu(t < nguc ? 'Poseidon lắp cổng đồng' : 'cai ngục mới', x, y, c, t, t < nguc ? cong : nguc, { giua: true });
          chuDo('đổi ca: giờ tới lượt gác', a, b, d, t, gac + .3, { giua: true });
        } else {
          chu('cưới con gái Poseidon', x, y, c, t, ga, { giua: true });
          chuDo('tù nhân → con rể', a, b, d, t, re + .2, { giua: true });
        }
      } },
    // 5. Câu 14-16: tưởng được ngồi ghế, Đất lại sinh thêm con
    { tu: cau(14) + .5, chuyen: 'lat', doc: [960, 1.18],
      ve(t, o) {
        V.cung_dien();
        V.ghe(o(560, 700), 944, o(1, .7));
        nguoi_(N.ZEUS, o(880, 890), o(.9, .58), t,
          [k_(0, 'buong', 'thuong'), k_(ghe, 'chi_tay', 'dac_y'), k_(chua, 'buong', 'do_nguoi'), k_(sinh, 'buong', 'ngac_nhien'), k_(ten, 'giat_minh', 'so')]);
        if (t > sinh - .6) nguoi_(N.DAT, di(t, sinh - .6, 2200, o(1280, 1100), .7), o(.92, .58), t,
          [k_(0, 'buong', 'thuong'), k_(sinh + .3, 'dua_ra', 'thuong'), k_(ten, 'chong_nanh', 'thuong')]);
        if (t > sinh + .2) bat(t, sinh + .2, o(1640, 1280), 944, () => V.typhoeus(o(1640, 1280), 944, t, o(.34, .22)));
      },
      chu(t, o) {
        const [x, y, c] = o([960, 130, 84], [540, 450, 76]);
        const [a, b, d] = o([960, 250, 84], [540, 580, 76]);
        if (t < sinh) { chu('ghế của Zeus chưa?', x, y, c, t, ghe, { giua: true }); chu('chưa!', a, b, d, t, chua, { giua: true }); }
        else { chu('Đất sinh thêm con', x, y, c, t, sinh, { giua: true }); chu('Typhoeus', a, b, d, t, ten, { giua: true }); }
      } },
    // 6. Câu 17-19: quái vật trăm đầu rắn, đủ thứ tiếng
    { tu: cau(17), doc: [960, 1],
      ve(t, o) {
        V.olympus(t);
        V.typhoeus(o(1180, 1090), 944, t, o(.82, .66) * (1 + .05 * clamp(t > bo && t < cau(19) ? Math.sin((t - bo) * 9) : 0)));
        nguoi_(N.ZEUS, o(360, 550), o(.82, .56), t,
          [k_(0, 'giat_minh', 'ngac_nhien'), k_(mat, 'buong', 'so'), k_(cho, 'buong', 'do_nguoi'), k_(phat, 'chi_tay', 'quyet'), k_(vua, 'gio_mot', 'gian')], 944,
          { cam: P => { if (t > vua) V.set(P.tp[1][0], P.tp[1][1], .5, .7); } });
      },
      chu(t, o) {
        const [x, y, c] = o([960, 130, 88], [540, 450, 82]);
        const ds = [[dau, 'trăm đầu rắn'], [bo, 'ụm bò!'], [sutu, 'gràooo!'], [rit, 'xììì!'], [cho, 'gâu gâu!'], [phat, 'Zeus phát hiện kịp'], [vua, 'suýt thì nó làm vua']];
        const m = ds.filter(([t0]) => t >= t0).pop();
        if (m) chu(m[1], x, y, c, t, m[0], { giua: true });
      } },
    // 7. Câu 20-21: sách đời sau, mất gân, Hermes lấy về
    { tu: cau(20), doc: [960, 1.18],
      ve(t, o) {
        V.hang_sau();
        nguoi_(N.ZEUS, o(720, 780), o(.92, .62), t,
          [k_(0, 'buong', 'thuong'), k_(gan, 'xiu', 'nham'), k_(her, 'xiu', 'lo_mo'), k_(lap + .4, 'gio_hai_tay', 'dac_y'), k_(hanh, 'chong_nanh', 'dac_y')]);
        if (t > her - .3) {
          const xh = di(t, her - .3, 2200, o(1300, 1150), .8);
          const giu = t < lap;
          nguoi_(N.HERMES, xh, o(.85, .56), t, [k_(0, 'buong', 'thuong'), k_(trom, 'cam', 'quyet'), k_(lap, 'dua_ra', 'dac_y'), k_(lap + .7, 'vay', 'dac_y')], 944,
            { quay: 1, cam: P => { if (t > trom && giu) V.goi_dua((P.tt[1][0] + P.tp[1][0]) / 2, P.tp[1][1], 1.3); } });
          if (t >= lap && t < lap + .6) V.goi_dua(di(t, lap, xh - o(80, 60), o(720, 780), .5), o(700, 750), o(1.2, .85));
        }
      },
      chu(t, o) {
        const [x, y, c] = o([960, 130, 80], [540, 450, 72]);
        const [a, b, d] = o([960, 250, 80], [540, 580, 72]);
        if (t < her) { chu('sách đời sau kể', x, y, c, t, sach, { giua: true }); chu('Zeus bị lấy mất gân', a, b, d, t, gan, { giua: true }); }
        else { chu('Hermes góp một tay', x, y, c, t, her, { giua: true }); chuDo('bảo hành xong', a, b, d, t, hanh + .2, { giua: true }); }
      } },
    // 8. Câu 22: Typhoeus bị quẳng xuống đáy
    { tu: cau(22) + .5, doc: [960, 1],
      ve(t, o) {
        V.mat_cat_sau(t);
        N.dien({ kieu: N.ZEUS, x: 740, y: 210, s: .26, t, khoa: [k_(0, 'buong', 'quyet'), k_(bai, 'nem', 'gian'), k_(quang + .8, 'chong_nanh', 'dac_y')] });
        const p = ss((t - quang) / 1.4);
        V.typhoeus(960, 210 + 720 * p, t, .24);
      },
      chu(t, o) {
        const [x, y, c] = o([1420, 110, 72], [540, 400, 76]);
        const [a, b, d] = o([1420, 450, 68], [540, 500, 68]);
        chu('theo Hesiod', x, y, c, t, hes, { giua: true });
        chu('xuống Tartarus luôn', a, b, d, t, quang + .3, { giua: true });
      } },
    // 9. Câu 23-27: mời làm vua, bốc thăm chia phần, rồi một lời báo quen quen
    { tu: cau(23) + .7,chuyen: 'lat', doc: [960, 1.1],
      ve(t, o) {
        V.cung_dien();
        V.ghe(960, 944, o(.95, .7));
        const len = t >= ngoi;
        nguoi_(len ? N.ZEUS_VUA : N.ZEUS, t < cau(24) ? di(t, chia, o(600, 700), 960, .7) : 960, o(.82, .54), t,
          [k_(0, 'buong', 'thuong'), k_(giuc, 'buong', 'ngac_nhien'), k_(chia, 'chong_nanh', 'dac_y'), k_(tham, 'buong', 'thuong'), k_(troi, 'vay', 'dac_y'), k_(ngoi, 'chong_nanh', 'dac_y'), k_(loi, 'buong', 'ngac_nhien'), k_(cha, 'buong', 'so')]);
        if (t < cau(24) + .4) {
          const d = t < cau(24) - .3 ? 0 : di(t, cau(24) - .3, 0, 900, .6);
          nguoi_(N.DAT, o(1360, 1150) + d, o(.85, .52), t, [k_(0, 'chi_tay', 'thuong'), k_(chia, 'buong', 'thuong')]);
          [0, 1].forEach(i => nguoi_(N.THAN[i], o(250 + i * 1370, 560 + i * 780) + (i ? d : -d), o(.76, .48), t,
            [k_(0, 'buong', 'thuong'), k_(giuc + i * .15, 'gio_hai_tay', 'dac_y'), k_(chia + .3, 'vay', 'dac_y')]));
        } else if (t < ngoi + .7) {
          const d = t < ngoi ? 0 : di(t, ngoi, 0, 900, .6);
          nguoi_(N.POSEIDON, di(t, cau(24) + .1, -250, o(520, 700), .7) - d, o(.78, .5), t, [k_(0, 'buong', 'thuong'), k_(bien, 'vay', 'dac_y'), k_(cb, 'buong', 'thuong')]);
          nguoi_(N.HADES, di(t, cau(24) + .1, 2200, o(1400, 1220), .7) + d, o(.78, .5), t, [k_(0, 'buong', 'thuong'), k_(am, 'buong', 'do_nguoi'), k_(cb + .3, 'xiu', 'lo_mo')]);
        }
        if (t < ngoi) [[troi, 'TRỜI', 960, 960], [bien, 'BIỂN', 520, 700], [am, 'ÂM PHỦ', 1400, 1220]].forEach(([t0, s, xn, xd]) => {
          if (t > t0) bat(t, t0, o(xn, xd), o(320, 500), () => tham_(o(xn, xd), o(320, 500), s));
        });
        if (t > loi) bat(t, loi, o(1460, 1200), o(480, 620), () => {   // nhớ lại cha
          const x = o(1460, 1200), y = o(480, 620), s = o(1, .7);
          push(); translate(x, y); scale(s);
          shape(ell(0, 0, 210, 190), { fill: '#FBF7EA', lw: 7 });
          shape(ell(-200, 170, 34, 28), { fill: '#FBF7EA', lw: 5 }); shape(ell(-270, 230, 18, 15), { fill: '#FBF7EA', lw: 5 });
          N.dien({ kieu: N.CRONUS_VUA, x: 0, y: 165, s: .44, t, khoa: [k_(0, 'buong', 'so')] });
          pop();
        });
      },
      chu(t, o) {
        const [x, y, c] = o([960, 100, 72], [540, 420, 72]);
        const [a, b, d] = o([960, 200, 68], [540, 540, 66]);
        if (t < cau(24)) chu(t < chia ? 'các thần mời làm vua' : 'vua chia chức tước', x, y, c, t, t < chia ? giuc : chia, { giua: true });
        else if (t < ngoi) { chu('sách đời sau: bốc thăm', x, y, c, t, tham, { giua: true }); chuDo('công bằng ghê', a, b, d, t, cb + .2, { giua: true }); }
        else chu(t < loi ? 'Zeus lên ghế' : 'lại một lời báo', x, y, c, t, t < loi ? ngoi : loi, { giua: true });
      } },
  ];
}
