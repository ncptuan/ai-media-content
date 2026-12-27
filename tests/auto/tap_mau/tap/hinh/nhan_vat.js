import { spline, rect, shape, fillOnly, stroke, ell } from '/styles/scifi-toon/demo/toon.js';
import { TOC } from './nguoi.js';
TOC.bui = (m, d) => { shape(ell(20, -150, 44, 36), { fill: m, lw: 7 }); shape(spline([[-84, 0], [-98, -66], [-60, -118], [10, -130], [74, -112], [100, -60], [90, 10], [70, -40], [10, -70], [-50, -50]]), { fill: m, lw: 7, shade: () => fillOnly(spline([[56, -130], [120, -90], [92, 10], [64, -30]]), d, { boil: .4 }) }); };
TOC.mu = (m, d) => { shape(spline([[-84, -36], [-80, -110], [0, -136], [80, -114], [90, -40]]), { fill: m, lw: 7 }); shape(spline([[-112, -34], [-40, -52], [60, -50], [96, -36], [40, -30], [-60, -22]]), { fill: d, lw: 6 }); };
export const XUAN_NGHEO = { da: '#D9A273', dad: '#BF8557', toc: 'vuot', mau_toc: '#C8683A', mau_tocd: '#A64F28', ao: '#A79B84', aod: '#8B806B', quan: '#6E675A', giay: null, va: 1 };
export const PHO_DOAN = { da: '#EBC5A0', dad: '#D3A67F', toc: 'bui', mau_toc: '#4A3A35', mau_tocd: '#2F2422', ao: '#A98BB0', aod: '#8D7096', vay: 1, mi: 1, ma: 1, giay: '#5B4D42' };
export const ONG_QUAN = { da: '#DDB08A', dad: '#C2936C', toc: 'mu', mau_toc: '#5D7285', mau_tocd: '#445666', ao: '#7F95A6', aod: '#687D8E', quan: '#5D7285', chan: 1, tay_ao: 1, giay: '#3F3A36' };
