// Phần 8: thua trận xong, Xuân đứng trên cao chỉ xuống đám đông.
import { dien, XUAN_VOT } from './nhan_vat.js';
import { nen_tia, chu_to, nhan, VANG, DO_TUOI, XANH, LA, TIM, CAM, TRANG, DEN } from './bia_chung.js';
import { push, pop, translate, scale } from '/styles/scifi-toon/demo/toon.js';
import { dam_dong } from './do_vat.js';
const K = (the, mat) => [{ t: 0, the, mat }];

export const BIA = {
  ve(t) {
    nen_tia(DO_TUOI, '#EC7B57', 540, 1200);
    dien({ kieu: XUAN_VOT, x: 560, y: 2130, s: 2.1, t, khoa: K('chi_tay', 'gian') });
    push(); translate(-200, 180); scale(1.5); dam_dong(t, 0); pop();
  },
  chu(t) {
    chu_to('GỌI KHÁN GIẢ', 540, 505, 225, { nghieng: -.03 });
    chu_to('LÀ MI?', 540, 755, 225, { mau: VANG, nghieng: -.03 });
    nhan('Phần 8/8', 540, 285, 76);
  },
};
