// Phần 1: thầy số khen số đẹp, chiều đó mất việc.
import { dien, XUAN, THAY_SO } from './nhan_vat.js';
import { nen_tia, chu_to, nhan, VANG, DO_TUOI, XANH, LA, TIM, CAM, TRANG, DEN } from './bia_chung.js';

const K = (the, mat) => [{ t: 0, the, mat }];

export const BIA = {
  ve(t) {
    nen_tia(TIM, '#8D70B8', 640, 1250);
    dien({ kieu: THAY_SO, x: 235, y: 1960, s: 1.55, t, khoa: K('gio_mot', 'dac_y') });
    dien({ kieu: XUAN, x: 730, y: 2330, s: 2.25, t, khoa: K('giat_minh', 'ngac_nhien') });
  },
  chu(t) {
    chu_to('SỐ ĐẸP?', 540, 505, 225, { nghieng: -.03 });
    chu_to('MẤT VIỆC!', 540, 755, 225, { mau: VANG, nghieng: -.03 });
    nhan('Phần 1/8', 540, 285, 76);
  },
};
