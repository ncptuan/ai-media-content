// Phần 5: Xuân đấu thơ với thi sĩ bằng quảng cáo thuốc cảm.
import { dien, XUAN_AU, THI_SI } from './nhan_vat.js';
import { nen_tia, chu_to, nhan, VANG, DO_TUOI, XANH, LA, TIM, CAM, TRANG, DEN } from './bia_chung.js';
import { push, pop, translate, scale } from '/styles/scifi-toon/demo/toon.js';
import { chai_nuoc } from './vat_rieng.js';
const K = (the, mat) => [{ t: 0, the, mat }];

export const BIA = {
  ve(t) {
    nen_tia(XANH, '#4A9ABB', 540, 1250);
    dien({ kieu: THI_SI, x: 265, y: 2110, s: 1.95, t, khoa: K('cam', 'gian') });
    dien({ kieu: XUAN_AU, x: 800, y: 2110, s: 1.95, t, khoa: K('vay', 'dac_y') });
    push(); translate(545, 1650); scale(2); chai_nuoc(0, 0); pop();
  },
  chu(t) {
    chu_to('THƠ HAY', 540, 505, 225, { nghieng: -.03 });
    chu_to('THUỐC CẢM?', 540, 755, 225, { mau: VANG, nghieng: -.03 });
    nhan('Phần 5/8', 540, 285, 76);
  },
};
