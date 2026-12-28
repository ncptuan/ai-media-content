// Phần 6: Xuân tới tận nhà đòi cụ bà ra mà nhổ. Không nhắc cụ tổ (R7).
import { dien, XUAN_VOT, CU_BA } from './nhan_vat.js';
import { nen_tia, chu_to, nhan, VANG, DO_TUOI, XANH, LA, TIM, CAM, TRANG, DEN } from './bia_chung.js';

const K = (the, mat) => [{ t: 0, the, mat }];

export const BIA = {
  ve(t) {
    nen_tia(TIM, '#8D70B8', 540, 1250);
    dien({ kieu: CU_BA, x: 255, y: 2080, s: 1.9, t, khoa: K('chong_nanh', 'gian') });
    dien({ kieu: XUAN_VOT, x: 790, y: 2120, s: 2.05, t, khoa: K('chong_nanh', 'gian') });
  },
  chu(t) {
    chu_to('ĐÒI NHỔ', 540, 505, 225, { nghieng: -.03 });
    chu_to('BẰNG ĐƯỢC?', 540, 755, 225, { mau: VANG, nghieng: -.03 });
    nhan('Phần 6/8', 540, 285, 76);
  },
};
