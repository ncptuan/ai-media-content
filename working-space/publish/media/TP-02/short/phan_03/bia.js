// Lính gõ khiên át tiếng bé Zeus khóc.
import { dien, CRONUS, CRONUS_VUA, DAT, TROI, RHEA, ZEUS, ZEUS_VUA, LINH, TRAM_TAY, ATHENA, NGUOI_RIU } from './nhan_vat.js';
import * as V from './vat_rieng.js';
import { nen_tia, chu_to, nhan, VANG, DO_TUOI, XANH, LA, TIM, CAM, TRANG, DEN } from './bia_chung.js';
const K = (the, mat) => [{ t: 0, the, mat }];
const om = ve => P => ve((P.tt[1][0] + P.tp[1][0]) / 2, (P.tt[1][1] + P.tp[1][1]) / 2);

export const BIA = {
  ve(t) {
    nen_tia(LA, '#5AB7A6', 540, 1200);
    dien({ kieu: LINH, x: 640, y: 2250, s: 2.1, quay: -1, t, khoa: K('gio_mot', 'quyet'), cam: P => V.giao(P.tp[1][0], P.tp[1][1], -.2) });
    V.khien(300, 1550, 2.3);
    V.chuong_am(300, 1550, 0, 2.3);
    V.be_ta(830, 1720, 2.7, 1);
  },
  chu(t) {
    chu_to('BÉ KHÓC?', 540, 505, 210, { nghieng: -.03 });
    chu_to('GÕ TO LÊN', 540, 755, 210, { mau: VANG, nghieng: -.03 });
    nhan('Phần 3/7', 540, 285, 76);
  },
};
