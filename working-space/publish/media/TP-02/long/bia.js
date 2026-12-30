// Bìa ngang TP-02: Cronus đưa cục đá quấn tã lên miệng, Rhea đứng nhìn.
import { dien, CRONUS, CRONUS_VUA, DAT, TROI, RHEA, ZEUS, ZEUS_VUA, LINH, TRAM_TAY, ATHENA, NGUOI_RIU } from './nhan_vat.js';
import * as V from './vat_rieng.js';
import { nen_tia, chu_to, nhan, VANG, DO_TUOI, XANH, LA, TIM, CAM, TRANG, DEN } from './bia_chung.js';
const K = (the, mat) => [{ t: 0, the, mat }];
const om = ve => P => ve((P.tt[1][0] + P.tp[1][0]) / 2, (P.tt[1][1] + P.tp[1][1]) / 2);

export const BIA = {
  ve(t) {
    nen_tia(TIM, '#8D70B8', 1330, 520);
    dien({ kieu: RHEA, x: 1700, y: 1500, s: 1.7, quay: -1, t, khoa: K('buong', 'dac_y') });
    dien({ kieu: CRONUS_VUA, x: 1230, y: 1640, s: 2.25, t, khoa: K('dua_mieng', 'dac_y'), cam: om((x, y) => V.da_ta(x, y + 75, 1)) });
  },
  chu(t) {
    chu_to('VUA CÁC THẦN', 500, 210, 170, { rong: 900, nghieng: -.04 });
    chu_to('BỊ LỪA!', 450, 470, 280, { mau: VANG, rong: 800, nghieng: -.04 });
  },
};
