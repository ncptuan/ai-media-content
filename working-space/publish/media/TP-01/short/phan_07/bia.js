// Phần 7: Xuân đứng giữa hai nhà vô địch, ba người mặc giống hệt nhau.
import { dien, XUAN_DON_VUA, HAI, THU } from './nhan_vat.js';
import { nen_tia, chu_to, nhan, VANG, DO_TUOI, XANH, LA, TIM, CAM, TRANG, DEN } from './bia_chung.js';

const K = (the, mat) => [{ t: 0, the, mat }];

export const BIA = {
  ve(t) {
    nen_tia(CAM, '#F9A95C', 540, 1250);
    dien({ kieu: HAI, x: 205, y: 1960, s: 1.6, t, khoa: K('buong', 'thuong') });
    dien({ kieu: THU, x: 880, y: 1960, s: 1.6, t, khoa: K('buong', 'thuong') });
    dien({ kieu: XUAN_DON_VUA, x: 540, y: 2270, s: 2.1, t, khoa: K('chong_nanh', 'dac_y') });
  },
  chu(t) {
    chu_to('MẶC GIỐNG', 540, 505, 225, { nghieng: -.03 });
    chu_to('ĐỂ LÀM GÌ?', 540, 755, 225, { mau: VANG, nghieng: -.03 });
    nhan('Phần 7/8', 540, 285, 76);
  },
};
