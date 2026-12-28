// Phần 2: đi đòi một hào mà vào bóp, bị phạt một đồng tám.
import { dien, XUAN } from './nhan_vat.js';
import { nen_tia, chu_to, nhan, VANG, DO_TUOI, XANH, LA, TIM, CAM, TRANG, DEN } from './bia_chung.js';
import { shape, rect } from '/styles/scifi-toon/demo/toon.js';
const K = (the, mat) => [{ t: 0, the, mat }];

export const BIA = {
  ve(t) {
    nen_tia(XANH, '#4A9ABB', 540, 1250);
    dien({ kieu: XUAN, x: 540, y: 2500, s: 2.5, t, khoa: K('buong', 'so') });
    for (const x of [90, 310, 770, 990]) shape(rect(x - 24, 880, 48, 1160), { fill: '#77706A', lw: 9 });
    shape(rect(-40, 880, 1160, 56), { fill: '#5F5953', lw: 9 });
  },
  chu(t) {
    chu_to('ĐÒI 1 HÀO', 540, 505, 225, { nghieng: -.03 });
    chu_to('MẤT 1 ĐỒNG 8', 540, 755, 225, { mau: VANG, nghieng: -.03 });
    nhan('Phần 2/8', 540, 285, 76);
  },
};
