// Nhân vật dùng chung cả tập TP-01. Mọi phần gọi dien({ kieu: ..., x, y, t, khoa }) thay cho nguoi(),
// để mũ, râu, cổ áo, thắt lưng... (kieu.doi, kieu.than) luôn đi theo người. Ai mặc gì: xem bang_hinh.md.
import { push, pop, translate, scale, rotate, shape, fillOnly, stroke, ell, arc, spline, rect, rr, noodle, dot } from '/styles/scifi-toon/demo/toon.js';
import { nguoi, TOC, THE, MAT } from './nguoi.js';

// ---- nét mặt thêm
Object.assign(MAT, {
  gian: { mi: .22, nhin: [-.4, 0], may: [-2, .9], mieng: { o: .3, cuoi: -.8, lech: .2 } },
  khoc: { nham: 1, may: [6, -.8], mieng: { o: .45, cuoi: -1, lech: 0 }, mohoi: 1 },
  nham: { nham: 1, may: [2, -.3], mieng: { o: 0, cuoi: -.3, lech: 0 } },   // ngã bệnh, nằm ốm
});
// ---- tư thế thêm
Object.assign(THE, {
  chi_tay:  { tt: [[-118, -350], [-196, -380]], tp: [[108, -272], [54, -216]], dau: -.06, nga: -.03, cao: 0 },   // chỉ mặt (về phía trái)
  cam_loa:  { tt: [[-108, -312], [-70, -398]], tp: [[96, -310], [34, -396]], dau: -.08, nga: -.04, cao: 0 },
  cam:      { tt: [[-88, -268], [-36, -268]], tp: [[88, -268], [36, -268]], dau: .03, nga: 0, cao: 0 },          // ôm, bưng trước ngực
  gio_mot:  { tt: [[-74, -290], [-72, -212]], tp: [[126, -318], [162, -404]], dau: -.04, nga: 0, cao: 0 },       // giơ dù, giơ vật (tay phải)
  dua_ra:   { tt: [[-74, -290], [-72, -212]], tp: [[108, -296], [176, -300]], dau: .03, nga: .03, cao: 0 },      // đưa tiền, đưa giấy (về phía phải)
  cui_nhat: { tt: [[-86, -250], [-104, -150]], tp: [[86, -250], [70, -170]], dau: .16, nga: .2, cao: 26 },       // nhặt banh
});
// ---- tóc thêm
const mang = (p, m, d) => shape(spline(p), { fill: m, lw: 7, shade: d ? () => fillOnly(spline([[56, -130], [120, -90], [96, -10], [64, -40]]), d, { boil: .4 }) : undefined });
const MU_TOC = [[-82, -20], [-92, -76], [-52, -118], [10, -128], [70, -112], [96, -66], [88, -14], [72, -48], [30, -66], [-20, -62], [-62, -44]];
Object.assign(TOC, {
  muot: (m, d) => { mang(MU_TOC, m, d); stroke(spline([[-28, -122], [-22, -92], [-36, -62]], false), 4); },   // rẽ ngôi, chải bóng
  xoan: (m, d) => { for (const [x, y, r] of [[-66, -56, 30], [-42, -98, 34], [4, -114, 38], [52, -100, 34], [82, -58, 30], [86, -18, 22]]) shape(ell(x, y, r, r), { fill: m, lw: 6 }); },   // tóc uốn
  quan: (m, d) => { for (const [x, y, r] of [[-84, -28, 30], [-78, -74, 34], [-44, -108, 38], [8, -122, 40], [58, -108, 38], [90, -68, 34], [98, -20, 30], [88, 24, 26]]) shape(ell(x, y, r, r), { fill: m, lw: 6 }); },   // đen quăn, dày: bà Phó
  bui: (m, d) => { shape(ell(92, -74, 36, 34), { fill: m, lw: 6 }); mang(MU_TOC, m, d); },
  bac: (m) => { for (const q of [[[-80, -18], [-92, -62], [-62, -84], [-58, -46]], [[86, -12], [98, -62], [64, -92], [60, -48]]]) shape(spline(q), { fill: m, lw: 6 }); stroke(spline([[-24, -96], [6, -112], [34, -96]], false), 4); },
  khan: (m, d) => { mang([[-86, -30], [-96, -80], [-54, -124], [10, -136], [74, -120], [102, -74], [90, -28], [60, -60], [4, -74], [-52, -60]], m, d); stroke(spline([[-90, -66], [-20, -98], [96, -76]], false), 5); stroke(spline([[-76, -94], [0, -118], [80, -102]], false), 4); },   // khăn xếp
  bui_cao: (m, d) => { shape(ell(8, -146, 40, 36), { fill: m, lw: 6 }); mang(MU_TOC, m, d); },   // búi trên đỉnh đầu: vợ ông Typn
  tet: (m, d) => { mang(MU_TOC, m, d); for (const [x, y] of [[90, -20], [100, 16], [106, 52], [110, 86]]) shape(ell(x, y, 22, 24), { fill: m, lw: 6 }); },   // tết đuôi sam một bên: vợ ông phán
  troc: () => stroke(arc(6, -50, 56, 40, 3.6, 4.6), 4),
});

// ---- món đội, đeo trên đầu (kieu.doi), toạ độ đầu
const kinh = () => { for (const [x, r] of [[-42, 33], [16, 36]]) stroke(arc(x, -4, r, r, 0, Math.PI * 2, 24), 5); stroke([[-9, -8], [-20, -8]], 5); stroke([[50, -8], [80, 0]], 5); };
const kinh_ram = () => { for (const x of [-44, 16]) shape(ell(x, -4, 30, 24), { fill: '#3A3633', lw: 5 }); stroke([[-14, -8], [-14, -8]], 5); stroke([[46, -8], [80, 0]], 5); };
const ria = m => () => shape(spline([[-52, 36], [-32, 26], [-12, 34], [10, 26], [30, 38], [8, 40], [-12, 42], [-34, 40]]), { fill: m, lw: 4 });
const rau = m => () => { ria(m)(); shape(spline([[-36, 84], [-12, 92], [16, 84], [4, 140], [-10, 158], [-24, 136]]), { fill: m, lw: 5 }); };
const mu_trang = () => { push(); translate(0, -30);   // đội lui lên để còn thấy tóc (Xuân tóc đỏ, Hải và Thụ tóc đen)
  shape(spline([[-78, -70], [-62, -140], [4, -166], [70, -140], [86, -74]]), { fill: '#FBF7EA', lw: 7 }); shape(spline([[-128, -62], [-60, -84], [20, -88], [92, -74], [84, -58], [-20, -66]]), { fill: '#FBF7EA', lw: 6 }); pop(); };
const mu_kepi = m => () => { shape(spline([[-76, -68], [-70, -136], [6, -150], [76, -132], [84, -70]]), { fill: m, lw: 7 }); shape(rect(-78, -84, 164, 22), { fill: '#4A4440', lw: 5 }); shape(spline([[-76, -64], [-128, -50], [-70, -48], [-20, -64]]), { fill: '#3A3633', lw: 5 }); dot(2, -112, 9); };
const mu_man = () => { shape(spline([[-92, -50], [-96, -104], [-40, -146], [40, -146], [100, -102], [96, -46], [60, -86], [0, -98], [-58, -84]]), { fill: '#FBF7EA', lw: 7 }); };
const nhieu = (...f) => t => f.forEach(h => h(t));

// ---- chi tiết trên thân (kieu.than), toạ độ thân: cổ -376, eo -226
const ca_vat = m => () => { shape([[-12, -366], [12, -366], [8, -346], [-8, -346]], { fill: m, lw: 4 }); shape([[-8, -346], [8, -346], [18, -262], [0, -240], [-18, -262]], { fill: m, lw: 5 }); stroke([[-34, -374], [-8, -330]], 5); stroke([[34, -374], [8, -330]], 5); };
const no_co = m => () => shape([[-30, -374], [0, -360], [30, -374], [30, -342], [0, -356], [-30, -342]], { fill: m, lw: 5 });
const bong_ao = () => { for (const y of [-320, -272]) stroke(spline([[-54, y], [0, y + 10], [56, y]], false), 4); stroke([[0, -366], [0, -228]], 4); };   // áo bông chần
const that_lung = () => { shape(rect(-60, -244, 120, 22), { fill: '#6B4A2E', lw: 5 }); stroke([[-44, -370], [44, -244]], 9, { line: '#6B4A2E' }); for (const y of [-338, -306]) dot(14, y, 4); };
const day_chuyen = () => stroke(spline([[-34, -366], [0, -312], [34, -366]], false), 6, { line: '#C99A2B' });
const tap_de = () => { shape(spline([[-38, -262], [40, -262], [52, -150], [-50, -150]]), { fill: '#FBF7EA', lw: 5 }); };
const thuoc_day = () => { stroke(spline([[-30, -370], [-40, -300], [-30, -232]], false), 9, { line: '#D9B64A' }); stroke(spline([[30, -370], [44, -310], [38, -250]], false), 9, { line: '#D9B64A' }); };
const huy_hieu = () => { dot(-28, -318, 8); stroke([[-34, -332], [-22, -332]], 4); };

// ---- màu da
const D1 = { da: '#D9A273', dad: '#BF8557' }, D2 = { da: '#E3B88F', dad: '#C9986E' }, D3 = { da: '#EBC5A0', dad: '#D3A67F' };
const DEN = { mau_toc: '#33302F', mau_tocd: '#1F1D1D' }, BAC = { mau_toc: '#E4E0D6', mau_tocd: '#C9C3B5' };
const nam = (o) => ({ ...D2, ...DEN, toc: 'muot', chan: 1, tay_ao: 1, giay: '#4A4440', ...o });
// áo dài đàn ông: không dùng vay (xoè như váy), chỉ thêm tà thẳng từ eo xuống và hàng khuy chéo
const ta_ao = (m, d, them) => t => {
  fillOnly([[-58, -246], [60, -246], [73, -122], [-73, -122]], m);
  fillOnly([[-58, -246], [-39, -246], [-51, -122], [-73, -122]], d, { boil: .4 });
  stroke([[-59, -240], [-73, -122], [73, -122], [61, -240]], 7); stroke([[2, -196], [2, -124]], 4);
  stroke(spline([[0, -368], [30, -348], [48, -318], [50, -250]], false), 4);
  if (them) them(t);
};
const ao_dai = (o) => nam({ quan: '#EFEAD9', ...o, than: ta_ao(o.ao, o.aod, o.than) });
const nu = (o) => ({ ...D3, ...DEN, toc: 'bui', vay: 1, mi: 1, ma: 1, giay: '#5B4D42', ...o });

// ---- Xuân: tóc đỏ vuốt là dấu nhận suốt tập
export const XUAN = { ...D1, toc: 'vuot', mau_toc: '#C8683A', mau_tocd: '#A64F28', ao: '#F7F3E6', aod: '#DAD3C0', quan: '#B9AE8C', chan: 1, giay: '#8A7B66' };   // phần 1-3: áo cộc tay, quần Tây, giày cao su (c022)
export const XUAN_NHO = { ...XUAN, ao: '#A79B84', aod: '#8B806B', quan: '#6E675A', giay: null, va: 1 };   // chỉ cho đoạn tuổi thơ, vẽ với s khoảng .7
export const XUAN_HE = { ...XUAN, ao: '#C9B37A', aod: '#A9935C', tay_ao: 1, doi: nhieu(ria('#2B2826'), () => { shape(spline([[-60, -104], [-54, -160], [10, -176], [56, -154], [62, -104]]), { fill: '#3A3633', lw: 6 }); shape(rect(-96, -110, 194, 16), { fill: '#3A3633', lw: 5 }); }) };   // đồ hề Sác-lô (hồi ức)
export const XUAN_AU = { ...XUAN, ao: '#8E9BA8', aod: '#72808E', quan: '#6F7B88', tay_ao: 1, giay: '#4A4440', than: ca_vat('#3F5D50') };   // Âu phục: phần 3 (cuối) đến 6
export const XUAN_VOT = { ...XUAN, giay: '#FBF7EA', tay_ao: 0, than: () => { stroke([[-28, -374], [0, -346], [28, -374]], 5); for (const y of [-318, -284, -250]) dot(0, y, 3.5); } };   // giáo sư, tài tử: sơ mi cộc tay, giày vải trắng (c077)
export const XUAN_DON_VUA = { ...XUAN_VOT, quan: '#F4F0E2', doi: mu_trang };   // phần 7: quần trắng, mũ trắng

// ---- người trong truyện
export const THAY_SO = ao_dai({ toc: 'khan', ao: '#6B5B4B', aod: '#55483B', ...BAC, mau_toc: '#4A4440', mau_tocd: '#33302F', doi: rau('#D8D3C6') });
export const PHO_DOAN = nu({ toc: 'quan', ao: '#8C5A86', aod: '#70446B', than: day_chuyen, beo: 1.18 });
export const VAN_MINH = nam({ toc: 'xoan', ao: '#D8CDB0', aod: '#BCB092', quan: '#BCB092', gay: .86, cao: 1.07, than: ca_vat('#4F74A8') });
export const BA_VAN_MINH = nu({ toc: 'bui', ao: '#D9A441', aod: '#B98A2E' });
export const CU_HONG = ao_dai({ toc: 'khan', ao: '#5E6B4E', aod: '#49543C', doi: ria('#4A4440'), than: bong_ao });
export const CU_BA = nu({ ...D2, toc: 'khan', ...DEN, mi: 0, ma: 0, ao: '#7A5C4E', aod: '#63493D' });
export const CU_TO = ao_dai({ toc: 'bac', ...BAC, ao: '#B9AE8C', aod: '#9C9272', doi: rau('#EDEAE2') });
export const TUYET = { ...D3, toc: 'uon', mau_toc: '#3B2C2A', mau_tocd: '#251A1A', ao: '#9FB7C9', aod: '#7F99AD', vay: 1, mi: 1, ma: 1, giay: '#5B4D42' };
export const TUYET_DAM_MA = { ...TUYET, ao: '#F4F1E8', aod: '#D9D4C6', doi: mu_man, than: () => { stroke(spline([[-90, -122], [0, -110], [90, -122]], false), 11); stroke([[-30, -374], [0, -354], [30, -374]], 8); } };   // bộ "Ngây thơ" thêm viền đen
export const ONG_PHAN = ao_dai({ toc: 'khan', ao: '#4F6478', aod: '#3D4F60', doi: kinh });
export const TYPN = nam({ toc: 'muot', ao: '#E7D9C3', aod: '#CBBB9F', quan: '#7A5C4E', tay_ao: 0, than: thuoc_day });
export const BA_TYPN = nu({ toc: 'bui_cao', ao: '#7C9A92', aod: '#628078' });
export const ONG_QUAN = nam({ ao: '#C8B27C', aod: '#AA955F', quan: '#AA955F', doi: nhieu(mu_kepi('#C8B27C'), ria('#33302F')), than: that_lung });   // viên quản ở bóp
export const MIN_DO = nam({ ao: '#C8B27C', aod: '#AA955F', quan: '#AA955F', doi: mu_kepi('#C8B27C'), than: that_lung });
export const MIN_TOA = { ...MIN_DO, ...D1, doi: nhieu(mu_kepi('#C8B27C'), ria('#33302F')), gay: .9 };
export const VICTOR_BAN = nam({ ao: '#3F3B45', aod: '#2D2A33', quan: '#3F3B45', doi: ria('#33302F'), than: no_co('#D9B64A') });
export const THI_SI = nam({ toc: 'uon', ao: '#B7A6C4', aod: '#9A88A9', quan: '#6E675A', than: no_co('#5B4D62') });
export const DOC_TO = nam({ ao: '#F4F1E8', aod: '#D9D4C6', quan: '#8D8577', doi: kinh, than: ca_vat('#6E675A') });
export const BOI = nam({ ao: '#EFEAD9', aod: '#D3CDB9', quan: '#4A4440', than: tap_de });   // thằng bồi đếm câu
export const BA_VU = nu({ ...D1, toc: 'khan', mi: 0, ma: 0, ao: '#8A7B66', aod: '#706350', than: tap_de });
export const NHOC = { ...XUAN_NHO, toc: 'moi', ...DEN, ao: '#CBBB9F', aod: '#AFA083', va: 0 };   // hai đứa nhặt banh cho giáo sư (s .7)
export const TU_TAN = nam({ ao: '#8FA05A', aod: '#738342', quan: '#D8CDB0', than: no_co('#33302F') });
export const CHONG_HUT = ao_dai({ toc: 'khan', ao: '#3A3633', aod: '#282523' });   // phần 7, hiệu cao lâu (c: khăn lượt áo the)
export const HAI = { ...XUAN_DON_VUA, ...D2, ...DEN, toc: 'muot' };       // hai quán quân: mặc y hệt Xuân, khác tóc đen
export const THU = { ...HAI, ...D3, doi: nhieu(mu_trang, kinh) };
export const MAT_THAM = nam({ ao: '#7E766A', aod: '#655E54', quan: '#4A4440', doi: nhieu(kinh_ram, () => shape(spline([[-112, -66], [-60, -92], [-44, -146], [6, -128], [52, -146], [70, -92], [112, -70], [0, -80]]), { fill: '#5B4D42', lw: 6 })) });
export const QUAN_QUAN_XIEM = nam({ ...D1, ao: '#E9D08A', aod: '#CBB16C', quan: '#F4F0E2', tay_ao: 0, giay: '#FBF7EA' });
export const VUA_XIEM = nam({ ...D1, ao: '#D9B64A', aod: '#BA9833', quan: '#8C5A36', than: day_chuyen, doi: () => { for (let i = 0; i < 9; i++) { const w = 80 - i * 8; shape(rect(2 - w, -96 - i * 17, w * 2, 17), { fill: i % 2 ? '#E9CF72' : '#D9B64A', lw: 4 }); } shape([[-8, -249], [2, -284], [12, -249]], { fill: '#E9CF72', lw: 4 }); } });   // mũ chín tầng
export const QUAN_HAU = nam({ ao: '#2F4156', aod: '#22303F', quan: '#2F4156', doi: nhieu(mu_kepi('#2F4156'), ria('#8D8577')), than: huy_hieu });
export const HOI_VIEN = ao_dai({ toc: 'khan', ao: '#74606E', aod: '#5C4B57', doi: nhieu(kinh, ria('#6E675A')) });   // Hội Khai trí Tiến đức
export const SU = ao_dai({ toc: 'troc', ao: '#9A6B45', aod: '#7C5434' });   // chỉ ngồi trên xe đưa đám, không đùa
export const DAN = nam({ toc: 'moi', ao: '#CFC4AB', aod: '#B3A88F', quan: '#8D8577' });   // người làm nền (thợ đóng biển, người qua đường)

export const ONG_CAM = nam({ ...D3, mau_toc: '#8C6A46', mau_tocd: '#6E5236', ao: '#E7D9C3', aod: '#CBBB9F', quan: '#CBBB9F', beo: 1.14, doi: nhieu(mu_kepi('#2F4156'), ria('#8C6A46')), than: huy_hieu });   // sếp sở cẩm (phần 2)
export const VO_PHAN = nu({ toc: 'tet', ao: '#B5715E', aod: '#955A4A' });   // vợ ông phán (phần 6)
export const PHUOC = { ...XUAN_NHO, toc: 'moi', ...DEN, ao: '#B7C9B0', aod: '#98AD91', quan: '#6E675A', giay: '#5B4D42', va: 0 };   // cậu Phước, vẽ s .75; đứng yên, không đùa
export const VUA_TA = ao_dai({ toc: 'khan', ao: '#D9B64A', aod: '#BA9833' });   // vua nước nhà (phần 7): khăn, áo dài vàng, không đùa

export const QUAN_TA = ao_dai({ toc: 'khan', ao: '#3F4E68', aod: '#2F3B52', doi: ria('#33302F'), than: huy_hieu });   // quan ta ra lệnh cùng quan Tây (phần 8), không đùa

// ---- vẽ một người. kieu.beo / gay / cao: bề ngang, bề cao của dáng.
export function dien({ kieu, x, y, s = 1, quay = 1, cam, ...o }) {
  push(); translate(x, y); scale(kieu.beo || kieu.gay || 1, kieu.cao || 1);
  nguoi({ ...o, x: 0, y: 0, s, quay, kieu, cam: P => { if (kieu.than) kieu.than(P); if (cam) cam(P); } });
  pop();
}
