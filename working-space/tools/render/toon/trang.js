// Trang dựng: đọc data.json (mốc giờ từng chữ) và canh.js (các cảnh của đoạn), vẽ khung hình tại giây t.
// Khung ngang 1920x1080; thêm ?doc=1 thì vẽ khung dọc 1080x1920 cho TikTok, ?phan=... là chữ trên cùng (bố cục riêng, không cắt khung ngang).
import { frame, init, push, pop, translate, scale } from '/styles/scifi-toon/demo/toon.js';
import { clamp, ss } from '/core/lib.js';
import { giay, SO, chu as vietChu, XAM } from './giay.js';
const Q = new URLSearchParams(location.search), LA_BIA = Q.get('bia') === '1', DOC = Q.get('doc') === '1';
const TU = +(Q.get('tu') || 0), DEN = +(Q.get('den') || 0), PHAN = Q.get('phan');   // chỉ dựng khúc từ giây TU tới giây DEN (xem riêng một khúc)
export const W = DOC ? 1080 : 1920, H = DOC ? 1920 : 1080;
const cv = document.getElementById('c'); cv.width = W; cv.height = H;
const g = init(cv);
// NHIP: cả hoạt hình chạy chậm bằng 0,9 lần (chủ kênh chốt 28/12/2026). Mọi giây trong canh.js, nguoi.js, giay.js là "giây hình" = giây video x NHIP,
// nên động tác, chữ viết, nét mặt đều chậm lại mà vẫn khớp lời. Tốc độ giọng chỉnh riêng: VIENEU_TEMPO ở tools/voice/render_voice.py.
// Khung cắt bìa của TikTok giữ khoảng y 375 đến 1815 (đo trên trang đăng), nên cả bìa dọc được vẽ thấp xuống; bia.js không phải tự chừa.
const HA_BIA = 190;
const NHIP = .9, DOI = { tan: .5, lat: .6 };   // giây hình của mỗi kiểu chuyển cảnh
const D = LA_BIA ? { dai: 1, cau: [] } : await fetch('data.json').then(r => r.json());
const DAI = D.dai;   // giây video
D.dai *= NHIP; for (const c of D.cau) { c.t *= NHIP; for (const w of c.tu) { w.t *= NHIP; w.het *= NHIP; } }
const sach = s => s.toLowerCase().normalize('NFC').replace(/[^\p{L}\p{N}]/gu, '');
// lúc(câu, 'cụm chữ', lần) = giây bắt đầu đọc cụm chữ đó trong câu số mấy (đếm từ 1). Sai chữ là báo lỗi ngay, không đoán.
const luc = (cau, cum, lan = 1) => {
  const w = D.cau[cau - 1].tu, c = cum.split(/\s+/).map(sach);
  for (let i = 0, n = 0; i + c.length <= w.length; i++) if (c.every((x, k) => sach(w[i + k].w) === x) && ++n === lan) return w[i].t;
  throw new Error(`câu ${cau} không có cụm "${cum}"`);
};
const chon = (ngang, doc) => DOC ? doc : ngang;   // cảnh tự chọn chỗ đặt cho khung ngang và khung dọc
const cau = n => D.cau[n - 1].t;
// bia.js (ảnh bìa) là một cảnh tĩnh: export const BIA = { ve(t, o), chu(t, o) }, vẽ ở t = 99 để mọi thứ đã hiện xong.
const ds = LA_BIA ? [{ tu: 0, ...(await import('./bia.js')).BIA }] : (await import('./canh.js')).CANH({ luc, cau, het: D.dai });
// chuyển cảnh: mặc định 'tan' (cảnh cũ mờ đi, cảnh mới hiện ra tại chỗ); chuyen: 'cat' = đổi ngay; chuyen: 'lat' = tờ giấy mới đẩy tờ cũ, chỉ khi truyện sang nơi khác hay lúc khác
const kieu = c => c.chuyen || 'tan';
for (const c of ds) if (!['tan', 'cat', 'lat'].includes(kieu(c))) throw new Error(`không có kiểu chuyển cảnh "${c.chuyen}"`);
const nen = giay(W, H), dem = document.createElement('canvas'); dem.width = W; dem.height = H; const gd = dem.getContext('2d');
window.DUR = (DEN || DAI) - TU;
window.render = t0 => {
  const t = LA_BIA ? 99 : (t0 + TU) * NHIP;
  frame(t, { amp: 1.5 }); g.drawImage(nen, 0, 0);
  let i = ds.length - 1; while (i > 0 && ds[i].tu > t) i--;
  const ve = (c, dx) => {
    const den = ds[ds.indexOf(c) + 1]?.tu ?? D.dai, lv = t - c.tu, k = LA_BIA ? 1 : 1 + .025 * clamp(lv / (den - c.tu));   // máy quay tiến rất chậm
    push(); translate(dx, LA_BIA && DOC ? HA_BIA : 0);
    push();
    if (LA_BIA && DOC);   // bìa dọc: vẽ thẳng theo toạ độ 1080x1920
    else if (DOC) { const [fx, z = 1.3] = c.doc || [960]; translate(W / 2, 1500); scale(z * k); translate(-fx, -940); }
    else { translate(W / 2, H / 2); scale(k); translate(-W / 2, -H / 2); }
    c.ve(t, chon); pop();
    if (c.chu) c.chu(t, chon);
    pop();
  };
  const kc = kieu(ds[i]), e = kc === 'cat' ? 1 : ss((t - ds[i].tu) / DOI[kc]); SO.on = e >= 1 || i === 0;
  if (i > 0 && e < 1 && kc === 'lat') {
    ve(ds[i - 1], -W * e);
    g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(nen, W * (1 - e), 0); ve(ds[i], W * (1 - e));
  } else if (i > 0 && e < 1) {   // tan: chép cảnh cũ ra, vẽ cảnh mới, phủ cảnh cũ lên với độ mờ giảm dần
    ve(ds[i - 1], 0); gd.drawImage(cv, 0, 0);
    g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(nen, 0, 0); ve(ds[i], 0);
    g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1 - e; g.drawImage(dem, 0, 0); g.restore();
  } else ve(ds[i], 0);
  if (DOC && PHAN) { g.setTransform(1, 0, 0, 1, 0, 0); vietChu(PHAN, W / 2, 230, 60, t, -9, { mau: XAM, giua: true, nay: true }); }
};
// Chạy lướt cả đoạn, trả về mọi chữ trên hình (lúc hiện, cỡ, khung bao) và những chữ đè nhau.
window.KIEM = () => {
  SO.bat = true; const de = new Set();
  for (const c of ds) SO.viec.add(+c.tu.toFixed(2));
  for (let t = 0; t <= window.DUR; t += .2) {
    SO.khung = []; window.render(t);
    const K = SO.khung; for (let i = 0; i < K.length; i++) for (let j = i + 1; j < K.length; j++) {
      const [a, b] = [K[i].hop, K[j].hop]; if (Math.min(a[2], b[2]) - Math.max(a[0], b[0]) > 6 && Math.min(a[3], b[3]) - Math.max(a[1], b[1]) > 6) de.add(K[i].s + ' × ' + K[j].s);
    }
  }
  const gv = x => +(x / NHIP).toFixed(2);   // giây hình -> giây video, để báo đúng chỗ xem lại
  SO.bat = false; return { W, H, dai: window.DUR, tu: TU, chu: [...SO.chu.values()].map(c => ({ ...c, t0: gv(c.t0) })), viec: [...SO.viec].map(gv).sort((a, b) => a - b), de: [...de],
    canh: ds.map(c => ({ t: gv(c.tu), chuyen: kieu(c) })) };
};
await document.fonts.load('60px Hand', 'Vĩ nhân đỏ tuổi ẢỔỮ');
window.READY = true;
