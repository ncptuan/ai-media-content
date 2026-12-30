// Lính gõ khiên át tiếng bé Zeus khóc.
import { dien, CRONUS, CRONUS_VUA, DAT, TROI, RHEA, ZEUS, ZEUS_VUA, LINH, TRAM_TAY, ATHENA, NGUOI_RIU } from './nhan_vat.js';
import * as V from './vat_rieng.js';
import { nen_tia, chu_to, nhan, VANG, DO_TUOI, XANH, LA, TIM, CAM, TRANG, DEN } from './bia_chung.js';
const K = (the, mat) => [{ t: 0, the, mat }];
const om = ve => P => ve((P.tt[1][0] + P.tp[1][0]) / 2, (P.tt[1][1] + P.tp[1][1]) / 2);

export const BIA = {
  ve(t) {
    nen_tia(LA, '#5AB7A6', 540, 1200);
    dien({ kieu: LINH, x: 640, y: 2192, s: 1.95, quay: -1, t, khoa: K('gio_mot', 'quyet'), cam: P => V.giao(P.tp[1][0], P.tp[1][1], -.2) });
    V.khien(260, 1420, 2.1);
    V.chuong_am(260, 1420, 0, 2.1);
    V.be_ta(890, 1480, 2.4, 1);
  },
  chu(t) {
    chu_to('ĐỪNG ĐỂ', 540, 505, 210, { nghieng: -.03 });
    chu_to('BỐ NGHE!', 540, 755, 210, { mau: VANG, nghieng: -.03 });
    nhan('Phần 3/7', 540, 285, 76);
  },
};
