// Cronus vừa lên ghế đã hoảng.
import { dien, CRONUS, CRONUS_VUA, DAT, TROI, RHEA, ZEUS, ZEUS_VUA, LINH, TRAM_TAY, ATHENA, NGUOI_RIU } from './nhan_vat.js';
import * as V from './vat_rieng.js';
import { nen_tia, chu_to, nhan, VANG, DO_TUOI, XANH, LA, TIM, CAM, TRANG, DEN } from './bia_chung.js';
const K = (the, mat) => [{ t: 0, the, mat }];
const om = ve => P => ve((P.tt[1][0] + P.tp[1][0]) / 2, (P.tt[1][1] + P.tp[1][1]) / 2);

export const BIA = {
  ve(t) {
    nen_tia(DO_TUOI, '#EA7050', 540, 1200);
    V.ghe(540, 2150, 2.1);
    dien({ kieu: CRONUS_VUA, x: 540, y: 2330, s: 2.25, t, khoa: K('giat_minh', 'so') });
  },
  chu(t) {
    chu_to('MỚI LÊN GHẾ', 540, 505, 210, { nghieng: -.03 });
    chu_to('ĐÃ RUN', 540, 755, 210, { mau: VANG, nghieng: -.03 });
    nhan('Phần 2/7', 540, 285, 76);
  },
};
