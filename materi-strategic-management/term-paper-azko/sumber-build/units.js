// Ekspor teks prosa per paragraf, persis seperti tercetak (sitasi dirender), untuk detektor.
const C = require('./content.js'); const R = require('./refs.js');
const AB = { 'PT Aspirasi Hidup Indonesia Tbk': 'AHI', 'PT Mitra Adiperkasa Tbk': 'MAP', 'PT Daya Intiguna Yasa Tbk': 'MR.DIY', 'Kementerian Keuangan Republik Indonesia': 'Kemenkeu', 'Kementerian Perdagangan Republik Indonesia': 'Kemendag', 'Kementerian Komunikasi dan Informatika Republik Indonesia': 'Kominfo', 'Kementerian Ketenagakerjaan Republik Indonesia': 'Kemnaker' };
const cite = t => t.replace(/\[\[(\w+?)(_n)?(?::([^\]]+))?\]\]/g, (m, k, n) => { const c = AB[R[k].c] || R[k].c; return n ? `${c} (${R[k].y})` : `${c}, ${R[k].y}`; })
  .replace(/\(([^()]*;[^()]*)\)/g, (m, i) => '(' + [...new Set(i.split('; '))].join('; ') + ')').replace(/\*+/g, '');
const out = []; let sec = 'Ringkasan Eksekutif';
C.EXEC.forEach((t, i) => out.push({ id: 'E' + i, sec, text: cite(t) }));
C.B.forEach((b, i) => {
  if (b.t === 'h1' || b.t === 'h2') { if (b.t === 'h2') sec = b.text; return; }
  if (b.t === 'p') out.push({ id: 'B' + i, sec, text: cite(b.text) });
  if (b.t === 'ol') out.push({ id: 'B' + i, sec, text: b.items.map(cite).join('\n') });
});
require('fs').writeFileSync('units.json', JSON.stringify(out, null, 1));
console.log(out.length, 'units');
