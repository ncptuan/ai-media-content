// Ảnh bìa TP-01: mặt Xuân đắc ý, bảng tỉ số thua 7–9, hai chữ "vĩ nhân?!".
import { push, pop, translate, scale } from '/styles/scifi-toon/demo/toon.js';
import { chu } from './giay.js';
import { bang_ty_so } from './do_vat.js';
import { dien, XUAN_VOT } from './nhan_vat.js';

export const BIA = {
  ve(t) {
    push(); translate(530, 660); scale(1.9); bang_ty_so(0, 0, '7', '9'); pop();
    dien({ kieu: XUAN_VOT, x: 1420, y: 1960, s: 2.9, t, khoa: [{ t: 0, the: 'chong_nanh', mat: 'dac_y' }] });
  },
  chu(t) { chu('vĩ nhân?!', 100, 280, 260, t, 0); },
};
