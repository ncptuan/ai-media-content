// Zeus đãi tiệc ông chú trăm tay.
import { dien, CRONUS, CRONUS_VUA, DAT, TROI, RHEA, ZEUS, ZEUS_VUA, LINH, TRAM_TAY, ATHENA, NGUOI_RIU } from './nhan_vat.js';
import * as V from './vat_rieng.js';
import { nen_tia, chu_to, nhan, VANG, DO_TUOI, XANH, LA, TIM, CAM, TRANG, DEN } from './bia_chung.js';
const K = (the, mat) => [{ t: 0, the, mat }];
const om = ve => P => ve((P.tt[1][0] + P.tp[1][0]) / 2, (P.tt[1][1] + P.tp[1][1]) / 2);

export const BIA = {
  ve(t) {
    nen_tia(TIM, '#8D70B8', 540, 1200);
    dien({ kieu: TRAM_TAY[0], x: 700, y: 1980, s: 1.6, quay: -1, t, khoa: K('buong', 'ngac_nhien') });
    dien({ kieu: ZEUS, x: 250, y: 2180, s: 1.9, t, khoa: K('dua_ra', 'dac_y') });
    V.tiec(540, 1530);
  },
  chu(t) {
    chu_to('CẦN THÊM', 540, 505, 210, { nghieng: -.03 });
    chu_to('300 TAY!', 540, 755, 210, { mau: VANG, nghieng: -.03 });
    nhan('Phần 5/7', 540, 285, 76);
  },
};
