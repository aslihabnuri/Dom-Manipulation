const fs = require('fs');
const D = require('docx');
const { Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell, ImageRun, Footer, AlignmentType, WidthType, BorderStyle, ShadingType, PageNumber, NumberFormat, TabStopType, LeaderType, VerticalAlign, SectionType, LevelFormat } = D;
const REFS = require('./refs.js');
const { META, EXEC, KEYWORDS, B: B0, APP } = require('./content.js');
// Gambar yang tidak muat di sisa halaman boleh "mengambang": paragraf sesudahnya naik lebih dahulu (delay.json diisi tune.py).
const DELAY = fs.existsSync('delay.json') ? JSON.parse(fs.readFileSync('delay.json', 'utf8')) : {};
function reorder(blocks) {
  const out = []; let pending = [];
  for (const b of blocks) {
    if (['h1', 'h2', 'fig', 'table'].includes(b.t)) { for (const q of pending) out.push(q.b); pending = []; }
    if (b.t === 'fig') { const d = DELAY[b.caption.match(/^(Gambar \d+)\./)[1]] || 0; if (d > 0) { pending.push({ b, left: d }); continue; } }
    out.push(b);
    if (b.t === 'p' || b.t === 'ol') { for (const q of pending) q.left--; for (const q of pending.filter(q => q.left <= 0)) out.push(q.b); pending = pending.filter(q => q.left > 0); }
  }
  for (const q of pending) out.push(q.b);
  return out;
}
const B = reorder(B0);
const PAGES = fs.existsSync('pages.json') ? JSON.parse(fs.readFileSync('pages.json', 'utf8')) : {};
const FONT = 'Times New Roman';
const cm = v => Math.round(v * 567);
const TW = 8845; // lebar teks: A4 dikurangi margin kiri 3,0 cm dan kanan 2,4 cm
const NAVY = '1F3864', CAPCOL = '44546A';
const used = new Set();
const ABBR = { 'PT Aspirasi Hidup Indonesia Tbk': 'AHI', 'PT Mitra Adiperkasa Tbk': 'MAP', 'PT Daya Intiguna Yasa Tbk': 'MR.DIY', 'Kementerian Keuangan Republik Indonesia': 'Kemenkeu', 'Kementerian Perdagangan Republik Indonesia': 'Kemendag', 'Kementerian Komunikasi dan Informatika Republik Indonesia': 'Kominfo', 'Kementerian Ketenagakerjaan Republik Indonesia': 'Kemnaker' }; const abSeen = new Set();

function cite(text) {
  text = text.replace(/\[\[(\w+?)(_n)?(?::([^\]]+))?\]\]/g, (m, k, n) => {
    const r = REFS[k]; if (!r) throw new Error('unknown ref ' + k);
    used.add(k);
    // penulis lembaga: nama lengkap dengan singkatan pada sitasi pertama, singkatan pada sitasi berikutnya (APA 7)
    let nm = r.c;
    if (ABBR[nm]) nm = ABBR[nm];
    return n ? `${nm} (${r.y})` : `${nm}, ${r.y}`;
  });
  // gabungkan sitasi kembar di dalam satu kurung atau satu baris sumber, misalnya (Kompas, 2026; Kompas, 2026)
  const group = inner => {
    const g = new Map();
    for (const seg of inner.split('; ')) {
      const m = seg.match(/^(.*), (\d{4})$/); const name = m ? m[1] : seg; const yr = m ? m[2] : '';
      if (!g.has(name)) g.set(name, []);
      if (yr && !g.get(name).includes(yr)) g.get(name).push(yr);
    }
    return [...g].map(([n, ys]) => ys.length ? n + ', ' + ys.sort().join(', ') : n).join('; ');
  };
  text = text.replace(/^(Sumber: )(.*?)((?:, diolah)?(?: \(Lampiran A\))?\.)$/, (m, a, inner, z) => a + group(inner) + z);
  return text.replace(/\(([^()]*;[^()]*)\)/g, (m, inner) => '(' + group(inner) + ')');
}
function runs(text, o = {}) {
  if (!o.noCite) text = cite(text);
  text = text.replace(/"([^"]*)"/g, '\u201C$1\u201D');
  const out = []; const re = /(\*\*\*[^*]+\*\*\*|\*\*[^*]+\*\*|\*[^*]+\*)/g; let last = 0, m;
  const push = (t, extra) => { if (t) out.push(new TextRun(Object.assign({ text: t, font: FONT, size: o.size || 22, bold: o.bold, italics: o.italics, color: o.color, highlight: o.hl ? 'yellow' : undefined }, extra))); };
  while ((m = re.exec(text))) {
    push(text.slice(last, m.index));
    const tok = m[0];
    if (tok.startsWith('***')) push(tok.slice(3, -3), { bold: true, italics: !o.italics });
    else if (tok.startsWith('**')) push(tok.slice(2, -2), { bold: true }); else push(tok.slice(1, -1), { italics: !o.italics });
    last = m.index + tok.length;
  }
  push(text.slice(last));
  return out;
}
const LINE = 360; // spasi 1,5
const HL = !!process.env.HL;
const HLSET = new Set(HL && fs.existsSync('hl.json') ? JSON.parse(fs.readFileSync('hl.json', 'utf8')) : []);
const body = (t, o = {}) => new Paragraph({ children: runs(t, { hl: HL && o.hl }), alignment: AlignmentType.JUSTIFIED, indent: o.noIndent ? undefined : { firstLine: cm(1.27) }, spacing: { line: LINE, after: 60 }, pageBreakBefore: o.pb, keepNext: o.keepNext });
const FM = (t, o = {}) => new Paragraph({ children: runs(t, { size: o.size || 24, bold: true }), alignment: AlignmentType.CENTER, spacing: { before: o.before || 0, after: o.after == null ? 480 : o.after, line: LINE }, pageBreakBefore: o.pb !== false });
const H1 = (t, first) => new Paragraph({ children: runs(t, { size: 24, bold: true }), alignment: AlignmentType.LEFT, spacing: { before: first ? 0 : 120, after: 60, line: LINE }, keepNext: true, pageBreakBefore: first });
const H2 = t => new Paragraph({ children: runs(t, { bold: true }), alignment: AlignmentType.LEFT, spacing: { before: 60, after: 60, line: LINE }, keepNext: true });
const H3 = t => new Paragraph({ children: runs(t, { bold: true }), alignment: AlignmentType.LEFT, spacing: { before: 60, after: 60, line: LINE }, keepNext: true });
const caption = t => new Paragraph({ children: runs(t, { size: 18, color: CAPCOL }), alignment: AlignmentType.CENTER, spacing: { before: 80, after: 60, line: 240 }, keepNext: true });
const source = t => new Paragraph({ children: runs(t, { size: 18 }), alignment: AlignmentType.CENTER, keepLines: true, spacing: { before: 40, after: 140, line: 240 } });
const border = { style: BorderStyle.SINGLE, size: 4, color: '000000' };
const borders = { top: border, bottom: border, left: border, right: border };
function cell(t, w, o = {}) {
  return new TableCell({
    width: { size: w, type: WidthType.DXA }, borders, verticalAlign: o.head ? VerticalAlign.CENTER : (o.center ? VerticalAlign.CENTER : VerticalAlign.TOP),
    shading: o.head ? { type: ShadingType.CLEAR, color: 'auto', fill: NAVY } : undefined,
    margins: { top: 30, bottom: 30, left: 90, right: 90 },
    children: String(t).split('\n').map(line => new Paragraph({ children: runs(line, { size: 20, bold: o.head, color: o.head ? 'FFFFFF' : undefined }), alignment: (o.center || o.head) ? AlignmentType.CENTER : AlignmentType.LEFT, spacing: { line: 240, after: 0 }, keepNext: o.keep })),
  });
}
function tableBlock(b) {
  const sum = b.widths.reduce((a, c) => a + c, 0); if (sum !== TW) throw new Error('widths ' + b.caption + ' = ' + sum);
  const cc = i => (b.center && i > 0) || (b.centerCols && b.centerCols.includes(i));
  const rows = [new TableRow({ tableHeader: true, cantSplit: true, children: b.head.map((h, i) => cell(h, b.widths[i], { head: true, keep: true })) })];
  const whole = b.rows.length <= (b.keepRows == null ? 3 : b.keepRows);
  b.rows.forEach((r, ri) => rows.push(new TableRow({ cantSplit: true, children: r.map((c, i) => cell((b.headRows || []).includes(ri) ? String(c).replace(/\*\*/g, '') : c, b.widths[i], { head: (b.headRows || []).includes(ri), center: cc(i), keep: whole ? true : (ri < 1 || ri === b.rows.length - 1) })) })));
  return [caption(b.caption), new Table({ width: { size: TW, type: WidthType.DXA }, columnWidths: b.widths, rows }), source(b.source)];
}
function figBlock(b) {
  return [caption(b.caption), new Paragraph({ alignment: AlignmentType.CENTER, keepNext: true, spacing: { after: 0 }, children: [new ImageRun({ type: 'png', data: fs.readFileSync(b.path), transformation: { width: Math.round(b.w * 96), height: Math.round(b.h * 96) } })] }), source(b.source)];
}
let listInst = 0;
function listBlock(b) {
  listInst++;
  return b.items.map(t => new Paragraph({ children: runs(t, { hl: HL && b.hl }), alignment: AlignmentType.JUSTIFIED, numbering: { reference: b.t === 'ol' ? 'num' : 'bul', level: 0, instance: listInst }, spacing: { line: LINE, after: 40 } }));
}
function render(blocks, firstBreak) {
  const out = []; let firstH1 = firstBreak;
  for (let bi = 0; bi < blocks.length; bi++) {
    const b = blocks[bi]; const nx = blocks[bi + 1];
    if (blocks === B) b.hl = HLSET.has('B' + bi);
    if (b.t === 'p' && nx && (nx.t === 'table' || nx.t === 'fig') && /^Berikut/.test(b.text)) b.keepNext = true;
    if (b.t === 'h1') { out.push(H1(b.text, firstH1)); firstH1 = false; }
    else if (b.t === 'h2') out.push(H2(b.text));
    else if (b.t === 'h3') out.push(H3(b.text));
    else if (b.t === 'p') out.push(body(b.text, b));
    else if (b.t === 'table') out.push(...tableBlock(b));
    else if (b.t === 'fig') out.push(...figBlock(b));
    else if (b.t === 'ol' || b.t === 'ul') out.push(...listBlock(b));
  }
  return out;
}

// ---------- isi ----------
const bodyChildren = render(B, true);
const appChildren = APP && APP.length ? [FM('LAMPIRAN', { after: 240 }), ...render(APP, false)] : [];
// ---------- ringkasan eksekutif ----------
const exec = [FM('RINGKASAN EKSEKUTIF', { after: 360 })];
EXEC.forEach((t, i) => exec.push(body(t, { hl: HLSET.has('E' + i) })));
exec.push(new Paragraph({ children: [...runs('**Kata kunci:** '), ...runs(KEYWORDS)], alignment: AlignmentType.JUSTIFIED, spacing: { before: 360, line: 276, after: 0 } }));
// ---------- daftar isi, gambar, tabel ----------
const pg = k => (PAGES[k] || '');
const tocLine = (t, lvl, key) => new Paragraph({ children: [...runs(t), new TextRun({ text: '\t' + pg(key || cite(t).replace(/\*/g, '')), font: FONT, size: 22 })], tabStops: [{ type: TabStopType.RIGHT, position: TW - (lvl ? cm(0.39 * lvl) : 0), leader: LeaderType.DOT }], indent: { left: cm(0.39 * lvl) }, spacing: { line: LINE, after: 0 } });
const toc = [FM('DAFTAR ISI', { after: 600 }), tocLine('RINGKASAN EKSEKUTIF', 0)];
for (const b of B) { if (b.t === 'h1') toc.push(tocLine(b.text, 0)); if (b.t === 'h2') toc.push(tocLine(b.text, 1)); if (b.t === 'h3') toc.push(tocLine(b.text, 2)); }
toc.push(tocLine('DAFTAR PUSTAKA', 0));
if (appChildren.length) toc.push(tocLine('LAMPIRAN', 0));
const all = [...B, ...(APP || [])];
const lof = [FM('DAFTAR GAMBAR', { after: 600 })];
all.filter(b => b.t === 'fig').forEach(b => lof.push(tocLine(b.caption, 0, b.caption.match(/^(Gambar \d+)\./)[1])));
const lot = [FM('DAFTAR TABEL', { pb: false, before: 720, after: 480 })];
all.filter(b => b.t === 'table').forEach(b => lot.push(tocLine(b.caption, 0, b.caption.match(/^(Tabel [A-Z]?\d+)\./)[1])));
// ---------- daftar pustaka ----------
const refsChildren = [FM('DAFTAR PUSTAKA', { size: 28, after: 480 })];
// lembaga yang disitasi dengan singkatan ditulis "SINGKATAN (nama lengkap)" di daftar pustaka agar mudah dicocokkan
for (const k of used) { const r = REFS[k]; const ab = ABBR[r.c]; if (ab && r.e.startsWith(r.c + '.')) { r.e = `${ab} (${r.c}).` + r.e.slice(r.c.length + 1); r.sortKey = `${ab} (${r.c}).` + r.sortKey.slice(r.c.length + 1); } }
const keys = [...used].sort((a, b) => REFS[a].sortKey.localeCompare(REFS[b].sortKey, 'id', { sensitivity: 'base' }));
keys.forEach(k => refsChildren.push(new Paragraph({ children: runs(REFS[k].e, { noCite: true }), alignment: AlignmentType.LEFT, indent: { left: cm(1.0), hanging: cm(1.0) }, spacing: { line: LINE, after: 120 } })));
// ---------- sampul ----------
const c = (t, o = {}) => new Paragraph({ children: runs(t, { size: o.size || 22, bold: true }), alignment: AlignmentType.CENTER, spacing: { before: o.before || 0, after: o.after || 0, line: o.line || 360 } });
const cover = [
  c('TERM PAPER STRATEGIC MANAGEMENT', { size: 30, after: 700 }),
  ...META.title.map((t, i) => c(t, { size: 30, line: 400, after: i === META.title.length - 1 ? 820 : 0 })),
  c('Disusun oleh:', { after: 160 }),
  c(`${META.name} - ${META.nim}`, { after: META.kelas ? 0 : 560 }),
  ...(META.kelas ? [c(META.kelas, { after: 420 })] : []),
  new Paragraph({ alignment: AlignmentType.CENTER, spacing: { before: 200, after: 760 }, children: [new ImageRun({ type: 'png', data: fs.readFileSync('fig/logo.png'), transformation: { width: 172, height: 172 } })] }),
  c('Disajikan dalam Mata Kuliah', { after: 160 }),
  c('Strategic Management', { after: 160 }),
  c('Dosen: Dr. Rangga Almahendra, S.T., M.M.', { after: 1500 }),
  c('FAKULTAS EKONOMIKA DAN BISNIS', { size: 32, line: 360, after: 120 }),
  c('UNIVERSITAS GADJAH MADA', { size: 32, line: 360, after: 120 }),
  c('JAKARTA', { size: 32, line: 360, after: 120 }),
  c('2026', { size: 32, line: 360, after: 120 }),
];
const page = { size: { width: 11906, height: 16838 }, margin: { top: cm(2.4), right: cm(2.4), bottom: cm(2.54), left: cm(3.0), footer: cm(1.25) } };
const footer = new Footer({ children: [new Paragraph({ alignment: AlignmentType.RIGHT, children: [new TextRun({ children: [PageNumber.CURRENT], font: 'Calibri', size: 22 })] })] });
const doc = new Document({
  creator: '', title: META.docTitle,
  styles: { default: { document: { run: { font: FONT, size: 22 } } } },
  numbering: { config: [
    { reference: 'num', levels: [{ level: 0, format: LevelFormat.DECIMAL, text: '%1.', alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: cm(1.27), hanging: cm(0.63) } }, run: { font: FONT, size: 22 } } }] },
    { reference: 'bul', levels: [{ level: 0, format: LevelFormat.BULLET, text: '•', alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: cm(1.27), hanging: cm(0.63) } }, run: { font: FONT, size: 22 } } }] },
  ] },
  sections: [
    { properties: { page }, children: cover },
    { properties: { page: Object.assign({}, page, { pageNumbers: { start: 2, formatType: NumberFormat.DECIMAL } }), type: SectionType.NEXT_PAGE }, footers: { default: footer }, children: [...exec, ...toc, ...lof, ...lot, ...bodyChildren, ...refsChildren, ...appChildren] },
  ],
});
// daftar judul untuk pencarian nomor halaman
const heads = ['RINGKASAN EKSEKUTIF', ...B.filter(b => /^h[123]$/.test(b.t)).map(b => cite(b.text).replace(/\*/g, '')), 'DAFTAR PUSTAKA', ...(appChildren.length ? ['LAMPIRAN'] : [])];
const caps = all.filter(b => b.t === 'fig' || b.t === 'table').map(b => b.caption.match(/^((?:Gambar|Tabel) [A-Z]?\d+)\./)[1]);
fs.writeFileSync('heads.json', JSON.stringify({ heads, caps }));
Packer.toBuffer(doc).then(buf => { const OUT = HL ? 'paper_hl.docx' : 'paper.docx'; fs.writeFileSync(OUT, buf); console.log('wrote', OUT, '; cited refs', used.size, 'of', Object.keys(REFS).length); const un = Object.keys(REFS).filter(k => !used.has(k)); if (un.length) console.log('uncited:', un.join(', ')); });
