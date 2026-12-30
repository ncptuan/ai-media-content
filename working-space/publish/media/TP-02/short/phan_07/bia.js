// Athena mặc giáp hiện ra trên đầu Zeus, người cầm rìu đứng cạnh.
import { dien, CRONUS, CRONUS_VUA, DAT, TROI, RHEA, ZEUS, ZEUS_VUA, LINH, TRAM_TAY, ATHENA, NGUOI_RIU } from './nhan_vat.js';
import * as V from './vat_rieng.js';
import { nen_tia, chu_to, nhan, VANG, DO_TUOI, XANH, LA, TIM, CAM, TRANG, DEN } from './bia_chung.js';
const K = (the, mat) => [{ t: 0, the, mat }];
const om = ve => P => ve((P.tt[1][0] + P.tp[1][0]) / 2, (P.tt[1][1] + P.tp[1][1]) / 2);

export const BIA = {
  ve(t) {
    nen_tia(XANH, '#3F98BD', 540, 1100);
    dien({ kieu: ATHENA, x: 390, y: 1640, s: 1.15, t, khoa: K('gio_hai_tay', 'dac_y') });
    dien({ kieu: ZEUS_VUA, x: 390, y: 2490, s: 1.9, t, khoa: K('buong', 'do_nguoi') });
    dien({ kieu: NGUOI_RIU, x: 890, y: 2250, s: 1.65, quay: -1, t, khoa: K('gio_mot', 'ngac_nhien'), cam: P => V.riu(P.tp[1][0], P.tp[1][1], -.5, 1) });
  },
  chu(t) {
    chu_to('ĐẺ BẰNG', 540, 505, 210, { nghieng: -.03 });
    chu_to('ĐẦU?', 540, 755, 210, { mau: VANG, nghieng: -.03 });
    nhan('Phần 7/7', 540, 285, 76);
  },
};
