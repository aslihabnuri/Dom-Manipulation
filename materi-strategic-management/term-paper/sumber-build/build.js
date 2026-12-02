const fs = require('fs');
const D = require('docx');
const { Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell, ImageRun, Footer, AlignmentType, WidthType, BorderStyle, ShadingType, PageNumber, NumberFormat, TabStopType, LeaderType, VerticalAlign, PageBreak, SectionType, LevelFormat } = D;
const REFS = require('./refs.js');
const { B, APP } = require('./content.js');
const PAGES = fs.existsSync('pages.json') ? JSON.parse(fs.readFileSync('pages.json', 'utf8')) : {};
const FONT = 'Times New Roman';
const TW = 7937; // text width in DXA: A4 minus 4 cm and 3 cm
const cm = v => Math.round(v * 567);
const used = new Set();

function cite(text) {
  return text.replace(/\[\[(\w+?)(_n)?\]\]/g, (m, k, n) => {
    const r = REFS[k]; if (!r) throw new Error('unknown ref ' + k);
    used.add(k);
    if (!n) return r.c;
    const i = r.c.lastIndexOf(', ');
    return r.c.slice(0, i).replace(' & ', ' dan ') + ' (' + r.c.slice(i + 2) + ')';
  });
}
// inline markup -> TextRuns: **bold**, *italic*
function runs(text, o = {}) {
  text = cite(text);
  const out = []; const re = /(\*\*[^*]+\*\*|\*[^*]+\*)/g; let last = 0, m;
  const push = (t, extra) => { if (t) out.push(new TextRun(Object.assign({ text: t, font: FONT, size: o.size || 24, bold: o.bold, italics: o.italics, color: o.color }, extra))); };
  while ((m = re.exec(text))) {
    push(text.slice(last, m.index));
    const tok = m[0];
    if (tok.startsWith('**')) push(tok.slice(2, -2), { bold: true }); else push(tok.slice(1, -1), { italics: !o.italics });
    last = m.index + tok.length;
  }
  push(text.slice(last));
  return out;
}
const body = t => new Paragraph({ children: runs(t), alignment: AlignmentType.JUSTIFIED, indent: { firstLine: cm(1.25) }, spacing: { line: 240, after: 0 } });
const H1 = (t, first) => new Paragraph({ children: runs(t, { size: 28, bold: true }), alignment: AlignmentType.CENTER, spacing: { before: first ? 0 : 400, after: 240, line: 240 }, keepNext: true });
const H2 = t => new Paragraph({ children: runs(t, { bold: true }), alignment: AlignmentType.LEFT, spacing: { before: 240, after: 120, line: 240 }, keepNext: true });
const caption = t => new Paragraph({ children: runs(t), alignment: AlignmentType.CENTER, spacing: { before: 200, after: 80, line: 240 }, keepNext: true });
const source = t => new Paragraph({ children: runs(t, { size: 20 }), alignment: AlignmentType.LEFT, spacing: { before: 60, after: 200, line: 240 } });
const border = { style: BorderStyle.SINGLE, size: 4, color: '000000' };
const borders = { top: border, bottom: border, left: border, right: border };
function cell(t, w, o = {}) {
  return new TableCell({
    width: { size: w, type: WidthType.DXA }, borders, verticalAlign: VerticalAlign.CENTER,
    shading: o.head ? { type: ShadingType.CLEAR, color: 'auto', fill: 'D9D9D9' } : undefined,
    margins: { top: 50, bottom: 50, left: 80, right: 80 },
    children: [new Paragraph({ children: runs(t, { size: 18, bold: o.head }), alignment: o.center ? AlignmentType.CENTER : AlignmentType.LEFT, spacing: { line: 240, after: 0 }, keepNext: o.keep })],
  });
}
function tableBlock(b) {
  const sum = b.widths.reduce((a, c) => a + c, 0); if (sum !== TW) throw new Error('widths ' + b.caption + ' = ' + sum);
  const cc = i => (b.center && i > 0) || (b.centerCols && b.centerCols.includes(i));
  const rows = [new TableRow({ tableHeader: true, cantSplit: true, children: b.head.map((h, i) => cell(h, b.widths[i], { head: true, center: true, keep: true })) })];
  const whole = b.rows.length <= 5;
  b.rows.forEach((r, ri) => rows.push(new TableRow({ cantSplit: true, children: r.map((c, i) => cell(c, b.widths[i], { center: cc(i), keep: whole ? ri < b.rows.length - 1 : ri < 1 })) })));
  return [caption(b.caption), new Table({ width: { size: TW, type: WidthType.DXA }, columnWidths: b.widths, rows }), source(b.source)];
}
function figBlock(b) {
  return [caption(b.caption), new Paragraph({ alignment: AlignmentType.CENTER, keepNext: true, spacing: { after: 0 }, children: [new ImageRun({ type: 'png', data: fs.readFileSync(b.path), transformation: { width: Math.round(b.w * 96), height: Math.round(b.h * 96) } })] }), source(b.source)];
}
function render(blocks) {
  const out = []; let firstH1 = true;
  for (const b of blocks) {
    if (b.t === 'h1') { out.push(H1(b.text, firstH1)); firstH1 = false; }
    else if (b.t === 'h2') out.push(H2(b.text));
    else if (b.t === 'p') out.push(body(b.text));
    else if (b.t === 'table') out.push(...tableBlock(b));
    else if (b.t === 'fig') out.push(...figBlock(b));
  }
  return out;
}

// ---------- body ----------
const bodyChildren = render(B);
// ---------- section 7 ----------
const s7 = [];
s7.push(new Paragraph({ children: [new PageBreak()] }));
s7.push(H1('7. REFERENCES AND DATA APPENDICES', true));
s7.push(H2('Daftar Pustaka'));
const appRendered = [];
appRendered.push(H2('Lampiran A. Bobot dan Rating Nine-Cell Matrix'));
appRendered.push(...render(APP.A));
appRendered.push(H2('Lampiran B. Catatan Data'));
APP.B.forEach((t, i) => appRendered.push(new Paragraph({ children: runs(`${i + 1}. ${t}`), alignment: AlignmentType.JUSTIFIED, indent: { left: cm(0.75), hanging: cm(0.75) }, spacing: { line: 240, after: 60 } })));
// references: only those cited, alphabetical
const keys = [...used].sort((a, b) => REFS[a].e.localeCompare(REFS[b].e, 'id', { sensitivity: 'base' }));
keys.forEach(k => s7.push(new Paragraph({ children: runs(REFS[k].e), alignment: AlignmentType.LEFT, indent: { left: cm(1.25), hanging: cm(1.25) }, spacing: { line: 240, after: 80 } })));
s7.push(...appRendered);

// ---------- cover ----------
const c = (t, o = {}) => new Paragraph({ children: runs(t, { size: o.size || 24, bold: o.bold }), alignment: AlignmentType.CENTER, spacing: { before: o.before || 0, after: o.after || 0, line: 276 } });
const cover = [
  c('MELEPAS PEMIMPIN PASAR DEMI FOKUS:', { size: 28, bold: true, before: 1200 }),
  c('TINJAUAN KEPUTUSAN PT UNILEVER INDONESIA TBK', { size: 28, bold: true }),
  c('MENJADI PURE-PLAY HOME AND PERSONAL CARE', { size: 28, bold: true }),
  c('2024–2027', { size: 28, bold: true, after: 900 }),
  c('Term Paper Mata Kuliah Strategic Management'),
  c('(yang diampu oleh Dr. Rangga Almahendra, S.T., M.M.)', { after: 1800 }),
  c('Disusun Oleh :', { after: 240 }),
  c('Nama ……………………………………'),
  c('NIM ……………………', { after: 2400 }),
  c('PROGRAM STUDI MAGISTER MANAJEMEN', { bold: true }),
  c('FAKULTAS EKONOMIKA DAN BISNIS', { bold: true }),
  c('UNIVERSITAS GADJAH MADA', { bold: true }),
  c('2026', { bold: true }),
];
// ---------- table of contents ----------
const toc = [new Paragraph({ children: runs('DAFTAR ISI', { size: 28, bold: true }), alignment: AlignmentType.CENTER, spacing: { after: 360 } })];
const tocLine = (t, lvl) => new Paragraph({ children: [...runs(t, { bold: lvl === 0 }), new TextRun({ text: '\t' + (PAGES[t] || ''), font: FONT, size: 24, bold: lvl === 0 })], tabStops: [{ type: TabStopType.RIGHT, position: TW, leader: LeaderType.DOT }], indent: { left: lvl ? cm(0.75) : 0 }, spacing: { line: 240, after: lvl ? 20 : 60, before: lvl ? 0 : 100 } });
for (const b of B) { if (b.t === 'h1') toc.push(tocLine(b.text, 0)); if (b.t === 'h2') toc.push(tocLine(b.text, 1)); }
toc.push(tocLine('7. REFERENCES AND DATA APPENDICES', 0));
['Daftar Pustaka', 'Lampiran A. Bobot dan Rating Nine-Cell Matrix', 'Lampiran B. Catatan Data'].forEach(t => toc.push(tocLine(t, 1)));

const page = { size: { width: 11906, height: 16838 }, margin: { top: cm(3), right: cm(3), bottom: cm(3), left: cm(4), footer: cm(1.25) } };
const footer = new Footer({ children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ children: [PageNumber.CURRENT], font: FONT, size: 24 })] })] });
const doc = new Document({
  creator: '', title: 'Term Paper Strategic Management: Keputusan Fokus HPC Unilever Indonesia',
  styles: { default: { document: { run: { font: FONT, size: 24 } } } },
  sections: [
    { properties: { page }, children: cover },
    { properties: { page: Object.assign({}, page, { pageNumbers: { start: 2, formatType: NumberFormat.LOWER_ROMAN } }), type: SectionType.NEXT_PAGE }, footers: { default: footer }, children: toc },
    { properties: { page: Object.assign({}, page, { pageNumbers: { start: 1, formatType: NumberFormat.DECIMAL } }), type: SectionType.NEXT_PAGE }, footers: { default: footer }, children: [...bodyChildren, ...s7] },
  ],
});
Packer.toBuffer(doc).then(buf => { fs.writeFileSync('paper.docx', buf); console.log('wrote paper.docx; cited refs', used.size, 'of', Object.keys(REFS).length); const un = Object.keys(REFS).filter(k => !used.has(k)); if (un.length) console.log('uncited:', un.join(', ')); });
