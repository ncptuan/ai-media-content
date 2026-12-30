// Nhân vật dùng chung cả tập TP-02. Mọi phần gọi dien({ kieu: ..., x, y, t, khoa }) thay cho nguoi(),
// để áo, râu, mũ, vương miện... (kieu.than, kieu.doi, kieu.sau) luôn đi theo người. Ai mặc gì: xem bang_hinh.md.
import { push, pop, translate, scale, shape, fillOnly, stroke, ell, arc, spline, rect, dot } from '/styles/scifi-toon/demo/toon.js';
import { eye } from '/styles/scifi-toon/demo/chars.js';
import { nguoi, TOC, THE, MAT, tay, ban_tay } from './nguoi.js';

// ---- nét mặt thêm
Object.assign(MAT, {
  gian:  { mi: .22, nhin: [-.4, 0], may: [-2, .9], mieng: { o: .3, cuoi: -.8, lech: .2 } },
  quyet: { mi: .24, nhin: [-.5, 0], may: [0, .6], mieng: { o: 0, cuoi: .4, lech: .4 } },
  khoc:  { nham: 1, may: [6, -.8], mieng: { o: .45, cuoi: -1, lech: 0 }, mohoi: 1 },
  nham:  { nham: 1, may: [2, -.3], mieng: { o: 0, cuoi: -.3, lech: 0 } },
});
// ---- tư thế thêm
Object.assign(THE, {
  cam:       { tt: [[-88, -268], [-36, -268]], tp: [[88, -268], [36, -268]], dau: .03, nga: 0, cao: 0 },        // ôm, bưng trước ngực (em bé, cục đá)
  gio_mot:   { tt: [[-74, -290], [-72, -212]], tp: [[126, -318], [162, -404]], dau: -.04, nga: 0, cao: 0 },     // giơ liềm, giơ sét (tay phải)
  dua_ra:    { tt: [[-74, -290], [-72, -212]], tp: [[108, -296], [176, -300]], dau: .03, nga: .03, cao: 0 },    // đưa đồ về phía phải
  chi_tay:   { tt: [[-118, -350], [-196, -380]], tp: [[108, -272], [54, -216]], dau: -.06, nga: -.03, cao: 0 },
  dua_mieng: { tt: [[-104, -330], [-52, -398]], tp: [[104, -330], [44, -398]], dau: -.1, nga: -.04, cao: 0 },   // đưa cục đá lên miệng
  om_bung:   { tt: [[-96, -268], [-24, -250]], tp: [[96, -268], [30, -250]], dau: .14, nga: .12, cao: 10 },     // bụng cồn cào
  om_mat:    { tt: [[-98, -320], [-46, -424]], tp: [[98, -320], [50, -424]], dau: .12, nga: .04, cao: 6 },      // ôm mặt, đau buồn
  nem:       { tt: [[-150, -420], [-126, -590]], tp: [[150, -420], [70, -610]], dau: -.08, nga: -.08, cao: 0 },  // nâng đá trên đầu, ném về bên trái
  nup:       { tt: [[-90, -250], [-70, -180]], tp: [[96, -270], [130, -300]], dau: .06, nga: .1, cao: 60 },     // khom người phục kích
});

// ---- tóc thêm
const mang = (p, m, d) => shape(spline(p), { fill: m, lw: 7, shade: d ? () => fillOnly(spline([[56, -130], [120, -90], [96, -10], [64, -40]]), d, { boil: .4 }) : undefined });
const MU_TOC = [[-82, -20], [-92, -76], [-52, -118], [10, -128], [70, -112], [96, -66], [88, -14], [72, -48], [30, -66], [-20, -62], [-62, -44]];
const cuc = (ds, m) => { for (const [x, y, r] of ds) shape(ell(x, y, r, r), { fill: m, lw: 6 }); };
Object.assign(TOC, {
  chop: (m, d) => mang([[-84, -16], [-96, -80], [-60, -122], [-24, -124], [18, -196], [14, -146], [62, -180], [50, -126], [98, -92], [96, -20], [74, -46], [34, -64], [-16, -54], [-62, -40]], m, d),   // Zeus: chỏm dựng hai ngạnh
  buom: (m, d) => mang([[-86, -20], [-108, -86], [-66, -136], [4, -146], [78, -132], [118, -70], [112, 20], [132, 96], [82, 82], [80, -20], [46, -66], [-14, -62], [-62, -44]], m, d),   // Cronus: bờm đen dài
  dai:  (m, d) => mang([[-86, 10], [-106, -60], [-64, -124], [6, -138], [78, -120], [112, -56], [108, 30], [138, 100], [120, 176], [92, 128], [70, 160], [76, 40], [66, -40], [20, -66], [-24, -48], [-66, -30]], m, d),   // Rhea, Styx: dài, lượn
  song: (m, d) => mang([[-84, -14], [-108, -60], [-78, -76], [-82, -118], [-38, -112], [-14, -148], [22, -122], [62, -146], [70, -108], [112, -104], [98, -62], [126, -30], [92, -4], [74, -48], [20, -64], [-40, -54]], m, d),   // Poseidon
  thang: (m, d) => mang([[-86, 0], [-96, -76], [-48, -126], [20, -132], [86, -106], [106, -30], [104, 66], [78, 62], [72, -34], [-10, -74], [-60, -40]], m, d),   // Hades: thẳng, rủ
  bui_to: (m, d) => { shape(ell(10, -142, 52, 44), { fill: m, lw: 6 }); mang(MU_TOC, m, d); },   // Đất
  duoi: (m, d) => { mang([[50, -112], [108, -176], [160, -130], [150, -40], [172, 40], [120, 6], [118, -70], [84, -84]], m); mang(MU_TOC, m, d); },   // Metis: đuôi ngựa cao
  tet:  (m, d) => { mang(MU_TOC, m, d); cuc([[90, -20, 22], [102, 18, 22], [108, 56, 22], [112, 94, 20]], m); },   // Demeter
  xoan: (m) => cuc([[-66, -56, 30], [-42, -98, 34], [4, -114, 38], [52, -100, 34], [82, -58, 30], [86, -18, 22]], m),
  muot: (m, d) => { mang(MU_TOC, m, d); stroke(spline([[-28, -122], [-22, -92], [-36, -62]], false), 4); },
  troc: () => stroke(arc(6, -50, 56, 40, 3.6, 4.6), 4),
});

// ---- đội, đeo trên đầu (kieu.doi), toạ độ đầu
const nhieu = (...f) => t => f.forEach(h => h(t));
const ria = m => () => shape(spline([[-52, 36], [-32, 26], [-12, 34], [10, 26], [30, 38], [8, 40], [-12, 42], [-34, 40]]), { fill: m, lw: 4 });
const rau = m => () => { ria(m)(); shape(spline([[-62, 66], [-30, 90], [-10, 84], [14, 92], [52, 66], [40, 126], [8, 164], [-12, 148], [-30, 162], [-54, 120]]), { fill: m, lw: 6 }); };
const vuong_mien = () => shape([[-58, -108], [-70, -176], [-34, -142], [-4, -192], [26, -142], [66, -176], [56, -108]], { fill: '#E3B23C', lw: 6 });
const sao = (x, y, r, fill = '#F0D98A') => { const p = []; for (let i = 0; i < 10; i++) { const k = i % 2 ? r * .45 : r, a = -Math.PI / 2 + i * Math.PI / 5; p.push([x + Math.cos(a) * k, y + Math.sin(a) * k]); } shape(p, { fill, lw: 3 }); };
const la = () => { for (const [x, y] of [[-62, -92], [-30, -114], [8, -122], [46, -112], [76, -88]]) { shape(ell(x - 7, y - 8, 9, 18), { fill: '#8FA05A', lw: 4 }); shape(ell(x + 9, y - 2, 16, 9), { fill: '#A8B86A', lw: 4 }); } };
const bang_do = m => () => stroke(spline([[-82, -54], [-20, -84], [92, -68]], false), 13, { line: m });
const mu_tru = m => () => { shape(spline([[-84, -50], [-86, -120], [-30, -154], [46, -150], [96, -104], [92, -50], [50, -82], [-10, -88], [-52, -76]]), { fill: m, lw: 7 }); };
const mao = (m, mm) => () => { shape(spline([[-46, -146], [-20, -206], [56, -214], [120, -150], [100, -98], [66, -152], [12, -168]]), { fill: mm, lw: 6 }); mu_tru(m)(); };
const mu_rong = () => { shape(ell(0, -92, 128, 22), { fill: '#D8C48E', lw: 6 }); shape(spline([[-62, -96], [-48, -146], [8, -160], [58, -142], [68, -96]]), { fill: '#D8C48E', lw: 6 }); };

// ---- thân (kieu.than), toạ độ thân: cổ -376, eo -226, gối khoảng -110. Người có râu thì chỉ vẽ từ eo xuống.
const dai_lung = m => stroke([[-60, -238], [62, -238]], 12, { line: m });
// áo ngắn tới gối (đàn ông)
const chiton = (m, d, lung, vai = true) => () => {
  shape(spline([[-60, -240], [62, -240], [84, -112], [40, -102], [0, -112], [-40, -100], [-84, -114]]), { fill: m, lw: 7, shade: () => fillOnly(rect(-100, -250, 56, 160), d, { boil: .4 }) });
  stroke([[-14, -226], [-20, -112]], 3.5); stroke([[26, -226], [36, -110]], 3.5); dai_lung(lung);
  if (vai) stroke(spline([[-46, -356], [-6, -300], [56, -250]], false), 14, { line: d });
};
// áo dài tới chân (vua, người già)
const ao_thung = (m, d, lung, them) => t => {
  shape(spline([[-60, -240], [62, -240], [92, -36], [44, -26], [0, -38], [-44, -24], [-92, -38]]), { fill: m, lw: 7, shade: () => fillOnly(rect(-110, -250, 62, 240), d, { boil: .4 }) });
  stroke([[-18, -226], [-30, -38]], 3.5); stroke([[28, -226], [44, -36]], 3.5); dai_lung(lung);
  if (them) them(t);
};

// ---- màu da
const D1 = { da: '#D9A273', dad: '#BF8557' }, D2 = { da: '#E3B88F', dad: '#C9986E' }, D3 = { da: '#EBC5A0', dad: '#D3A67F' };
const nam = o => ({ ...D2, toc: 'muot', mau_toc: '#33302F', mau_tocd: '#1F1D1D', giay: '#8C5A36', quan: o.ao, than: chiton(o.ao, o.aod, o.lung || '#8C5A36'), ...o });
const vua = o => nam({ ...o, than: ao_thung(o.ao, o.aod, o.lung || '#C99A2B', o.than) });
const nu = o => ({ ...D3, toc: 'dai', mau_toc: '#33302F', mau_tocd: '#1F1D1D', vay: 1, mi: 1, ma: 1, giay: '#8C5A36', ...o, than: t => { dai_lung(o.lung || '#C99A2B'); if (o.than) o.than(t); } });

// ======== ba đời vua ========
// Trời: to, áo và tóc xanh đêm đầy sao
export const TROI = vua({ toc: 'buom', mau_toc: '#4F5F86', mau_tocd: '#3C4A6C', ao: '#4F5F86', aod: '#3C4A6C', lung: '#F0D98A', beo: 1.2, cao: 1.08,
  doi: nhieu(rau('#B9C6DE'), () => { sao(-24, -112, 15); sao(44, -96, 11); sao(96, -30, 12); }), than: () => { for (const [x, y, r] of [[-42, -188, 14], [34, -144, 17], [-16, -88, 11], [56, -76, 12], [8, -200, 9]]) sao(x, y, r); } });
// Đất: áo xanh lá, búi to cài lá
export const DAT = nu({ ...D1, toc: 'bui_to', mau_toc: '#6B4A2E', mau_tocd: '#4F3520', ao: '#7E9457', aod: '#657A42', lung: '#6B4A2E', beo: 1.14, doi: la });
// Cronus: bờm đen, râu đen, áo mận. CRONUS_VUA thêm vương miện (từ lúc lên ghế)
export const CRONUS = vua({ ...D1, toc: 'buom', ao: '#6E4A63', aod: '#55374C', doi: rau('#33302F') });
export const CRONUS_VUA = { ...CRONUS, doi: nhieu(rau('#33302F'), vuong_mien) };
// Zeus: chỏm tóc vàng nâu hai ngạnh, áo xanh dương. Không râu.
export const ZEUS = nam({ ...D2, toc: 'chop', mau_toc: '#D59A3A', mau_tocd: '#B47E26', ao: '#4F74A8', aod: '#3D5D8A', lung: '#E3B23C' });
export const ZEUS_NHO = { ...ZEUS, than: chiton('#4F74A8', '#3D5D8A', '#E3B23C', false) };   // vẽ với s khoảng .65
export const ZEUS_VUA = { ...ZEUS, doi: () => { push(); translate(-22, 14); scale(.82); vuong_mien(); pop(); }, than: ao_thung('#4F74A8', '#3D5D8A', '#E3B23C') };

// ======== mẹ, vợ, con ========
export const RHEA = nu({ toc: 'dai', mau_toc: '#8C4A2E', mau_tocd: '#6E3820', ao: '#C9828C', aod: '#AC6873' });   // "tóc đẹp"
export const METIS = nu({ ...D2, toc: 'duoi', ao: '#5E9A96', aod: '#487D79', doi: bang_do('#E3B23C') });
export const ATHENA = nu({ toc: 'dai', mau_toc: '#6B4A2E', mau_tocd: '#4F3520', ao: '#B9AE8C', aod: '#9C9272', doi: mao('#C9963F', '#4F74A8'),
  than: () => { shape(spline([[-46, -356], [0, -340], [46, -356], [54, -270], [0, -236], [-54, -270]]), { fill: '#C9963F', lw: 6 }); stroke([[0, -336], [0, -244]], 4); } });   // ra đời mặc giáp sẵn
export const HESTIA = nu({ toc: 'muot', ao: '#D9A441', aod: '#B98A2E', doi: () => mang([[-92, -30], [-96, -104], [-40, -146], [44, -142], [104, -92], [110, 40], [76, 20], [70, -60], [0, -92], [-62, -62]], '#F4F1E8') });
export const DEMETER = nu({ ...D2, toc: 'tet', mau_toc: '#B98A3A', mau_tocd: '#96702A', ao: '#A9713F', aod: '#8C5A36' });
export const HERA = nu({ toc: 'bui_to', ao: '#8C5A86', aod: '#70446B', giay: '#E3B23C', doi: bang_do('#E3B23C') });   // "giày vàng"
export const HADES = nam({ ...D3, toc: 'thang', mau_toc: '#2A2830', mau_tocd: '#1C1A22', ao: '#4A4652', aod: '#37343E', lung: '#9C97A6' });
export const POSEIDON = nam({ ...D1, toc: 'song', mau_toc: '#2F6F73', mau_tocd: '#245659', ao: '#6FA8A0', aod: '#568A83', lung: '#F4F1E8' });

// ======== phe Zeus, người phụ ========
export const STYX = nu({ toc: 'dai', mau_toc: '#5B7FA6', mau_tocd: '#466585', ao: '#A9C4D4', aod: '#8AA8BA', lung: '#466585' });
export const STYX_CON = { ...STYX, toc: 'song' };   // vẽ s .6
export const NU_THAN = nu({ ...D2, toc: 'bui_to', mau_toc: '#8C6A46', mau_tocd: '#6E5236', ao: '#D9C9E0', aod: '#BBA8C4' });   // nuôi bé Zeus
export const VO_CONG = nu({ toc: 'song', mau_toc: '#2F6F73', mau_tocd: '#245659', ao: '#E7D9C3', aod: '#CBBB9F' });   // con gái Poseidon (cô dâu)
export const HERMES = nam({ toc: 'xoan', mau_toc: '#6B4A2E', ao: '#B9C27A', aod: '#99A25C', doi: mu_rong });
export const NGUOI_RIU = nam({ ...D1, toc: 'troc', ao: '#A9713F', aod: '#8C5A36', doi: ria('#4A4440') });   // "có người" bổ rìu
export const LINH = nam({ ...D1, toc: 'muot', ao: '#B5715E', aod: '#955A4A', doi: mao('#C9963F', '#B5715E') });   // lính canh hang
// các thần khác và Titan làm nền: đổi ba màu để thành đám đông
export const THAN = [nam({ toc: 'xoan', ao: '#CFC4AB', aod: '#B3A88F' }), nu({ toc: 'muot', ao: '#D6DDD0', aod: '#B9C3B2' }), nam({ ...D1, toc: 'muot', ao: '#E2D2C4', aod: '#C6B3A2' })];
export const TITAN = ['#8A6F5C', '#77706A', '#8F7A4E'].map((m, i) => nam({ ...[D1, D2, D1][i], toc: ['xoan', 'thang', 'song'][i], mau_toc: '#4A4440', mau_tocd: '#33302F', ao: m, aod: '#5B4D42', lung: '#C9963F', beo: 1.1, cao: 1.06, doi: bang_do('#C9963F') }));

// ======== các chú ========
// Ba ông một mắt: một con mắt giữa trán, che hai mắt mặc định. Kể và vẽ đàng hoàng, không đùa về hình dạng.
const mot_mat = da => t => {
  fillOnly(spline([[-74, -56], [-12, -80], [50, -58], [56, 22], [20, 34], [-36, 34], [-74, 22]]), da, { boil: .3 });
  eye(-12, -34, 34, 34, { lid: .14, look: [-.3, 0], pupil: 9, skin: da });
  stroke(spline([[-54, -70], [-12, -88], [32, -70]], false), 9);
  stroke(spline([[-20, 6], [-34, 28], [-18, 34]], false), 5);
};
export const MOT_MAT = ['#A9713F', '#77706A', '#9A8A5C'].map((m, i) => nam({ toc: 'troc', ao: m, aod: '#5B4D42', beo: 1.18, cao: 1.06, doi: nhieu(mot_mat(D2.da), [rau('#6E5236'), ria('#33302F'), rau('#8D8577')][i]) }));
// Ba ông trăm tay, năm mươi đầu: quạt tay và vòng đầu nhỏ ở sau lưng.
const dau_nho = (x, y, r, da, m) => { shape(ell(x, y, r, r * 1.08), { fill: da, lw: 5 }); fillOnly(spline([[x - r, y - r * .2], [x - r * .7, y - r * 1.05], [x, y - r * 1.25], [x + r * .7, y - r * 1.05], [x + r, y - r * .2], [x, y - r * .6]]), m, { boil: .3 }); dot(x - r * .34, y + r * .04, 4); dot(x + r * .34, y + r * .04, 4); stroke([[x - r * .25, y + r * .52], [x + r * .25, y + r * .52]], 3); };
const tram = (da, m) => () => {
  for (const q of [-1, 1]) for (let i = 0; i < 8; i++) {
    const a = -1.15 + i * .29, kh = [q * (46 + 100 * Math.cos(a)), -330 + 108 * Math.sin(a)], co = [q * (46 + 196 * Math.cos(a * 1.1)), -336 + 216 * Math.sin(a * 1.1)];
    tay([[q * 40, -338], kh, co], 17, da); ban_tay(co[0], co[1], Math.atan2(co[1] - kh[1], co[0] - kh[0]), 12, da);
  }
  for (let i = 0; i < 9; i++) { const a = Math.PI * (1.02 + i * .12); dau_nho(4 + 156 * Math.cos(a), -470 + 150 * Math.sin(a), 33, da, m); }
};
export const TRAM_TAY = [['#A8704A', '#8C5A36'], ['#6F7B88', '#4F5A66'], ['#8A8F55', '#6C7140']].map(([m, d], i) => nam({ ...D1, toc: 'muot', ao: m, aod: d, beo: 1.1, sau: tram(D1.da, ['#33302F', '#6E5236', '#4A4440'][i]), doi: [ria('#33302F'), rau('#6E5236'), null][i] }));

// ---- vẽ một người. kieu.beo / gay / cao: bề ngang, bề cao của dáng.
export function dien({ kieu, x, y, s = 1, quay = 1, cam, cam_sau, ...o }) {
  push(); translate(x, y); scale(kieu.beo || kieu.gay || 1, kieu.cao || 1);
  const lech = Math.round(Math.abs(x)) % 89; translate(-lech, 0);   // để mỗi người chớp mắt, thở một nhịp khác nhau
  nguoi({ ...o, x: lech, y: 0, s, quay, kieu,
    cam_sau: P => { if (kieu.sau) kieu.sau(P); if (cam_sau) cam_sau(P); },
    cam: P => { if (kieu.than) kieu.than(P); if (cam) cam(P); } });
  pop();
}
