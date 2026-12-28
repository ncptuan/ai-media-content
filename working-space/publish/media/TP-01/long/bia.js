// Bìa ngang TP-01: Xuân đội vòng nguyệt quế, đám đông tung hô, bảng tỉ số lại là thua.
import { dien, XUAN_VOT } from './nhan_vat.js';
import { nen_tia, chu_to, nhan, VANG, DO_TUOI, XANH, LA, TIM, CAM, TRANG, DEN } from './bia_chung.js';
import { push, pop, translate, scale } from '/styles/scifi-toon/demo/toon.js';
import { bang_ty_so, dam_dong, huy_chuong, vong_nguyet_que } from './do_vat.js';
const K = (the, mat) => [{ t: 0, the, mat }];

export const BIA = {
  ve(t) {
    nen_tia(CAM, '#F9A95C', 1400, 520);
    dien({ kieu: { ...XUAN_VOT, doi: vong_nguyet_que }, x: 1400, y: 1570, s: 2.15, t, khoa: K('gio_hai_tay', 'dac_y') });
    huy_chuong(1330, 920, 2);
    push(); translate(480, 700); scale(1.15); bang_ty_so(0, 0, '7', '9'); pop();
    dam_dong(t, 1);
  },
  chu(t) {
    chu_to('THUA', 500, 200, 300, { mau: VANG, nghieng: -.04 });
    chu_to('MÀ THÀNH VĨ NHÂN?', 530, 455, 200, { rong: 930, nghieng: -.04 });
  },
};
