// Phần 3: ông phán trả tiền thuê Xuân nói một câu.
import { dien, XUAN, ONG_PHAN } from './nhan_vat.js';
import { nen_tia, chu_to, nhan, VANG, DO_TUOI, XANH, LA, TIM, CAM, TRANG, DEN } from './bia_chung.js';
import { to_bac } from './vat_rieng.js';
const K = (the, mat) => [{ t: 0, the, mat }];

export const BIA = {
  ve(t) {
    nen_tia(LA, '#5BB9A9', 540, 1250);
    dien({ kieu: XUAN, x: 800, y: 2090, s: 1.95, t, khoa: K('giat_minh', 'ngac_nhien') });
    dien({ kieu: ONG_PHAN, x: 265, y: 2090, s: 1.95, t, khoa: K('dua_ra', 'thuong'), cam: P => to_bac(P.tp[1][0] + 34, P.tp[1][1] - 48, '5đ', -.15) });
  },
  chu(t) {
    chu_to('10 ĐỒNG', 540, 505, 225, { nghieng: -.03 });
    chu_to('1 CÂU NÓI', 540, 755, 225, { mau: VANG, nghieng: -.03 });
    nhan('Phần 3/8', 540, 285, 76);
  },
};
