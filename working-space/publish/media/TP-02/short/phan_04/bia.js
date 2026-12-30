// Cronus ôm bụng, Zeus chỉ tay đòi.
import { dien, CRONUS, CRONUS_VUA, DAT, TROI, RHEA, ZEUS, ZEUS_VUA, LINH, TRAM_TAY, ATHENA, NGUOI_RIU } from './nhan_vat.js';
import * as V from './vat_rieng.js';
import { nen_tia, chu_to, nhan, VANG, DO_TUOI, XANH, LA, TIM, CAM, TRANG, DEN } from './bia_chung.js';
const K = (the, mat) => [{ t: 0, the, mat }];
const om = ve => P => ve((P.tt[1][0] + P.tp[1][0]) / 2, (P.tt[1][1] + P.tp[1][1]) / 2);

export const BIA = {
  ve(t) {
    nen_tia(CAM, '#F9A95C', 540, 1200);
    dien({ kieu: CRONUS_VUA, x: 330, y: 2180, s: 1.85, t, khoa: K('om_bung', 'so') });
    dien({ kieu: ZEUS, x: 810, y: 2300, s: 1.95, quay: -1, t, khoa: K('chi_tay', 'dac_y') });
    V.da_ta(575, 1070, 1.45);
  },
  chu(t) {
    chu_to('NHẢ HẾT', 540, 505, 210, { nghieng: -.03 });
    chu_to('RA ĐÂY!', 540, 755, 210, { mau: VANG, nghieng: -.03 });
    nhan('Phần 4/7', 540, 285, 76);
  },
};
