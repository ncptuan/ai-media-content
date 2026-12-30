// Cronus ôm bụng, Zeus cầm cục đá vừa được nhả ra.
import { dien, CRONUS, CRONUS_VUA, DAT, TROI, RHEA, ZEUS, ZEUS_VUA, LINH, TRAM_TAY, ATHENA, NGUOI_RIU } from './nhan_vat.js';
import * as V from './vat_rieng.js';
import { nen_tia, chu_to, nhan, VANG, DO_TUOI, XANH, LA, TIM, CAM, TRANG, DEN } from './bia_chung.js';
const K = (the, mat) => [{ t: 0, the, mat }];
const om = ve => P => ve((P.tt[1][0] + P.tp[1][0]) / 2, (P.tt[1][1] + P.tp[1][1]) / 2);

export const BIA = {
  ve(t) {
    nen_tia(CAM, '#F9A95C', 540, 1200);
    dien({ kieu: CRONUS_VUA, x: 300, y: 2100, s: 1.85, t, khoa: K('om_bung', 'so') });
    dien({ kieu: ZEUS, x: 635, y: 2220, s: 1.9, t, khoa: K('gio_mot', 'dac_y'), cam: P => V.da_ta(P.tp[1][0], P.tp[1][1], 1.15) });
  },
  chu(t) {
    chu_to('NHẢ HẾT', 540, 505, 210, { nghieng: -.03 });
    chu_to('RA ĐÂY!', 540, 755, 210, { mau: VANG, nghieng: -.03 });
    nhan('Phần 4/7', 540, 285, 76);
  },
};
