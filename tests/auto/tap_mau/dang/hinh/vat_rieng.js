import { push, pop, translate, scale, rotate, shape, stroke, ell, rect, rr, spline } from '/styles/scifi-toon/demo/toon.js';
export function xe_hoi(x, y, s = 1) {
  push(); translate(x, y); scale(s);
  shape(spline([[-250, -60], [-240, -120], [-110, -140], [-70, -230], [110, -230], [150, -140], [250, -120], [262, -60]]), { fill: '#8FA9A3', lw: 8 });
  shape([[-50, -144], [-22, -208], [24, -208], [24, -144]], { fill: '#E3EDEC', lw: 5 }); shape([[44, -144], [44, -208], [94, -208], [122, -144]], { fill: '#E3EDEC', lw: 5 });
  for (const q of [-150, 150]) { shape(ell(q, -46, 48, 48), { fill: '#4A4440', lw: 7 }); shape(ell(q, -46, 20, 20), { fill: '#D8CFB8', lw: 5 }); }
  shape(ell(-246, -92, 14, 18), { fill: '#F0D98A', lw: 5 }); pop();
}
export function sao(x, y, r, mau) { const p = []; for (let i = 0; i < 10; i++) { const k = i % 2 ? r * .45 : r, a = -Math.PI / 2 + i * Math.PI / 5; p.push([x + Math.cos(a) * k, y + Math.sin(a) * k]); } shape(p, { fill: mau, lw: 5 }); }
export function don(x, y) { shape(rect(x - 150, y - 520, 300, 520), { fill: '#E2DAC6', lw: 7 }); shape(rect(x - 100, y - 400, 200, 400), { fill: '#CFC4AB', lw: 6 }); }
