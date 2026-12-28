// Phần 4: một câu nói đỡ, Xuân thành sinh viên trường thuốc.
import { dien, XUAN_AU } from './nhan_vat.js';
import { nen_tia, chu_to, nhan, VANG, DO_TUOI, XANH, LA, TIM, CAM, TRANG, DEN } from './bia_chung.js';
import { to_giay } from './vat_rieng.js';
const K = (the, mat) => [{ t: 0, the, mat }];

export const BIA = {
  ve(t) {
    nen_tia(DO_TUOI, '#EC7B57', 540, 1250);
    dien({ kieu: XUAN_AU, x: 540, y: 2360, s: 2.4, t, khoa: K('chong_nanh', 'dac_y') });
    to_giay(540, 1690, 700, 250, ['sinh viên', 'trường thuốc'], { a: -.04, co: 100 });
  },
  chu(t) {
    chu_to('KHỎI THI', 540, 505, 225, { nghieng: -.03 });
    chu_to('CŨNG ĐẬU', 540, 755, 225, { mau: VANG, nghieng: -.03 });
    nhan('Phần 4/8', 540, 285, 76);
  },
};
