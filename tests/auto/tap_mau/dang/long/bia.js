import { chu } from './giay.js';
import { nguoi } from './nguoi.js';
import * as V from './do_vat.js';
const XUAN = { da: '#D9A273', dad: '#BF8557', toc: 'vuot', mau_toc: '#C8683A', mau_tocd: '#A64F28', ao: '#F7F3E6', aod: '#DAD3C0', quan: '#B9AE8C', giay: '#F7F3E6' };
export const BIA = { ve(t) { V.bang_ty_so(480, 720, '7', '9'); nguoi({ x: 1370, y: 1420, s: 2.25, kieu: XUAN, t, khoa: [{ t: 0, the: 'chong_nanh', mat: 'dac_y' }], cam: () => V.huy_chuong(-26, -296, .9) }); },
  chu(t) { chu('thua mà lời?', 110, 330, 230, t, 0); } };
