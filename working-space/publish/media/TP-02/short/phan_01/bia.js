// Cronus giơ liềm, phía sau là ông Trời.
import { dien, CRONUS, CRONUS_VUA, DAT, TROI, RHEA, ZEUS, ZEUS_VUA, LINH, TRAM_TAY, ATHENA, NGUOI_RIU } from './nhan_vat.js';
import * as V from './vat_rieng.js';
import { nen_tia, chu_to, nhan, VANG, DO_TUOI, XANH, LA, TIM, CAM, TRANG, DEN } from './bia_chung.js';
const K = (the, mat) => [{ t: 0, the, mat }];
const om = ve => P => ve((P.tt[1][0] + P.tp[1][0]) / 2, (P.tt[1][1] + P.tp[1][1]) / 2);

export const BIA = {
  ve(t) {
    nen_tia(XANH, '#3F98BD', 540, 1200);
    dien({ kieu: TROI, x: 910, y: 1730, s: 1.3, quay: -1, t, khoa: K('buong', 'gian') });
    dien({ kieu: CRONUS, x: 365, y: 2220, s: 2.05, t, khoa: K('gio_mot', 'quyet'), cam: P => V.liem(P.tp[1][0], P.tp[1][1], .3, 1.1) });
  },
  chu(t) {
    chu_to('CẢ NHÀ SỢ', 540, 505, 210, { nghieng: -.03 });
    chu_to('ÚT NHẬN!', 540, 755, 210, { mau: VANG, nghieng: -.03 });
    nhan('Phần 1/7', 540, 285, 76);
  },
};
