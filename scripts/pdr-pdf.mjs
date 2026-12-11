// Turns a PDR Markdown file into a plain, black-and-white academic PDF.
// Usage: node scripts/pdr-pdf.mjs docs/PDR-v1.0-original.md [more.md ...]  → writes the .pdf beside each file
// Needs Chrome or Edge, and Python with PyMuPDF (pymupdf) for page numbers in the contents and the merge.
import { spawn, execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const inline = (s) => {
  const codes = [];
  s = esc(s).replace(/`([^`]+)`/g, (_, c) => `\u0000${codes.push(c) - 1}\u0000`);
  s = s
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/(^|[^*])\*([^*\s][^*]*)\*/g, '$1<em>$2</em>')
    .replace(/~~([^~]+)~~/g, '<del>$1</del>')
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '$1'); // links print as their text; paths mean nothing on paper
  return s.replace(/\u0000(\d+)\u0000/g, (_, i) => `<code>${codes[i]}</code>`);
};
const cells = (row) => row.trim().replace(/^\||\|$/g, '').split('|').map((c) => c.trim());

// Minimal Markdown for what the PDRs use: headings, tables, lists, quotes, code blocks, rules.
export function toHtml(md, base = '.') {
  const lines = md.replace(/\r/g, '').split('\n');
  const out = [];
  const heads = [];
  let title = '', control = null, tableNo = 0, figNo = 0, lastHead = '', i = 0;
  while (i < lines.length) {
    const l = lines[i];
    if (/^```/.test(l)) {
      const buf = [];
      for (i++; i < lines.length && !/^```/.test(lines[i]); i++) buf.push(esc(lines[i]));
      out.push(`<pre>${buf.join('\n')}</pre>`); i++; continue;
    }
    const h = l.match(/^(#{1,4}) (.+)/);
    if (h) {
      const level = h[1].length, text = h[2].trim();
      if (level === 1 && !title) { title = text; i++; continue; }
      lastHead = text.replace(/^(Appendix\s+)?[A-Z]?\.?[\d.–-]*\s+(?=\S)/, (m, a) => (a ? m : ''));
      const id = `h${heads.length}`;
      if (level === 2 || level === 3) heads.push({ id, text, level });
      out.push(`<h${level} id="${id}">${inline(text)}</h${level}>`); i++; continue;
    }
    if (/^\|/.test(l)) {
      const rows = [];
      for (; i < lines.length && /^\|/.test(lines[i]); i++) rows.push(lines[i]);
      const head = cells(rows[0]), body = rows.slice(2).map(cells);
      if (!title || control === null && !out.length) { control = body.map(([k, v]) => [k.replace(/\*/g, ''), v]); continue; } // document control → title page
      const blankHead = head.every((c) => !c);
      const wide = head.length >= 6 ? ' class="wide"' : '';
      out.push(`<table${wide}><caption>Table ${++tableNo}. ${inline(lastHead)}</caption>` +
        (blankHead ? '' : `<thead><tr>${head.map((c) => `<th>${inline(c)}</th>`).join('')}</tr></thead>`) +
        `<tbody>${body.map((r) => `<tr>${r.map((c) => `<td${/^[A-Z]{1,3}-[\w.–-]+( [▲＋])?$/.test(c) ? ' class="id"' : ''}>${inline(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>`);
      continue;
    }
    if (/^\s*([-*]|\d+\.) /.test(l)) {
      const ordered = /^\s*\d+\./.test(l), items = [];
      for (; i < lines.length && /^\s*([-*]|\d+\.) /.test(lines[i]); i++) items.push(lines[i].replace(/^\s*([-*]|\d+\.) /, ''));
      out.push(`<${ordered ? 'ol' : 'ul'}>${items.map((t) => `<li>${inline(t)}</li>`).join('')}</${ordered ? 'ol' : 'ul'}>`); continue;
    }
    if (/^> ?/.test(l)) {
      const buf = [];
      for (; i < lines.length && /^> ?/.test(lines[i]); i++) buf.push(lines[i].replace(/^> ?/, ''));
      out.push(`<blockquote>${inline(buf.join(' '))}</blockquote>`); continue;
    }
    const img = l.match(/^!\[([^\]]*)\]\(([^)]+)\)\s*$/); // ![caption](path relative to the .md file)
    if (img) { out.push(`<figure><img src="${pathToFileURL(path.resolve(base, img[2])).href}"><figcaption>Figure ${++figNo}. ${inline(img[1])}</figcaption></figure>`); i++; continue; }
    if (/^---+\s*$/.test(l) || !l.trim()) { i++; continue; }
    const buf = [];
    for (; i < lines.length && lines[i].trim() && !/^(#|\||```|> ?|!\[|\s*([-*]|\d+\.) |---+\s*$)/.test(lines[i]); i++) buf.push(lines[i]);
    out.push(`<p>${inline(buf.join(' '))}</p>`);
  }
  return { title, control: control || [], heads, body: out.join('\n') };
}

const CSS = `
@page { size: Letter; margin: 1in; }
* { color: #000 !important; background: none !important; }
body { font-family: 'Times New Roman', Times, serif; font-size: 12pt; line-height: 1.5; margin: 0; }
h1, h2, h3 { font-weight: bold; line-height: 1.25; break-after: avoid; }
h1 { font-size: 14pt; text-align: center; text-transform: uppercase; margin: 0 0 18pt; }
h2 { font-size: 13pt; margin: 20pt 0 6pt; }
h3 { font-size: 12pt; margin: 14pt 0 4pt; }
p { margin: 0 0 8pt; text-align: justify; }
ul, ol { margin: 0 0 8pt; padding-left: 0.4in; }
li { margin-bottom: 2pt; }
blockquote { margin: 6pt 0.5in 10pt; font-style: italic; }
code { font-family: 'Courier New', monospace; font-size: 10pt; }
pre { font-family: 'Courier New', monospace; font-size: 9.5pt; line-height: 1.3; border: 0.75pt solid #000; padding: 6pt 8pt; margin: 4pt 0 10pt; white-space: pre-wrap; break-inside: avoid; }
table { width: 100%; border-collapse: collapse; margin: 2pt 0 12pt; font-size: 10.5pt; line-height: 1.3; }
table.wide { font-size: 9pt; }
caption { caption-side: top; text-align: left; font-weight: bold; font-size: 11pt; padding-bottom: 3pt; break-after: avoid; }
th, td { border: 0.75pt solid #000; padding: 3pt 5pt; text-align: left; vertical-align: top; }
th { font-weight: bold; }
td.id { white-space: nowrap; }
thead { display: table-header-group; }
tr { break-inside: avoid; }
del { text-decoration: line-through; }
.title { height: 9in; display: flex; flex-direction: column; justify-content: center; text-align: center; }
.title .name { font-size: 24pt; font-weight: bold; margin-bottom: 6pt; }
.title .sub { font-size: 16pt; margin-bottom: 48pt; }
.title table { width: 80%; margin: 0 auto; font-size: 11pt; }
.title td:first-child { width: 28%; font-weight: bold; }
.toc { list-style: none; padding: 0; margin: 0; }
.toc li { display: flex; margin-bottom: 4pt; }
.toc .t { flex: none; max-width: 85%; }
.toc .dots { flex: 1; border-bottom: 1pt dotted #000; margin: 0 4pt 5pt; }
.toc .n { flex: none; }
.toc li.l2 { font-weight: bold; margin-top: 5pt; }
.toc li.l3 { padding-left: 0.3in; font-size: 11pt; margin-bottom: 1pt; }
h4 { font-size: 12pt; font-style: italic; margin: 12pt 0 4pt; break-after: avoid; }
.start { break-before: page; }
figure { margin: 6pt 0 12pt; text-align: center; break-inside: avoid; }
figure img { max-width: 100%; max-height: 3.7in; border: 0.75pt solid #000; }
figcaption { font-size: 10.5pt; font-style: italic; margin-top: 3pt; }
`;
const page = (inner) => `<!doctype html><html><head><meta charset="utf-8"><style>${CSS}</style></head><body>${inner}</body></html>`;

function titleHtml(doc) {
  const [name, ...rest] = doc.title.split(/\s+—\s+/);
  const subtitle = rest.join(' — ') || 'Product Design and Requirements Document';
  const rows = doc.control.map(([k, v]) => `<tr><td>${inline(k)}</td><td>${inline(v)}</td></tr>`).join('');
  return page(`<div class="title"><div class="name">${inline(name)}</div><div class="sub">${inline(subtitle)}</div><table><tbody>${rows}</tbody></table></div>`);
}
const tocHtml = (doc, nums) => `<h1>Table of Contents</h1><ol class="toc">${doc.heads
  .map((h, k) => `<li class="l${h.level}"><span class="t">${inline(h.text)}</span><span class="dots"></span><span class="n">${nums ? nums[k] : '00'}</span></li>`)
  .join('')}</ol>`;
const bodyHtml = (doc, nums) => page(`${tocHtml(doc, nums)}<div class="start"><h1>${inline(doc.title.split(/\s+—\s+/)[0])}</h1>${doc.body}</div>`);

// --- Chrome over the DevTools protocol (same approach as scripts/screenshots.mjs) ---
async function openChrome() {
  const chrome = [
    'C:/Program Files/Google/Chrome/Application/chrome.exe',
    'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
    'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
    'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
  ].find((p) => fs.existsSync(p));
  if (!chrome) throw new Error('No Chrome or Edge found');
  const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'cashg-pdf-'));
  const port = 9400 + Math.floor(Math.random() * 500);
  const proc = spawn(chrome, ['--headless=new', `--remote-debugging-port=${port}`, `--user-data-dir=${profile}`, 'about:blank'], { stdio: 'ignore' });
  let target;
  for (let i = 0; i < 40 && !target; i++) {
    await new Promise((r) => setTimeout(r, 250));
    try { target = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find((t) => t.type === 'page'); } catch {}
  }
  if (!target) throw new Error('Chrome did not start');
  const ws = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((r) => (ws.onopen = r));
  let id = 0;
  const waiting = new Map();
  ws.onmessage = (m) => { const msg = JSON.parse(m.data); if (msg.id && waiting.has(msg.id)) waiting.get(msg.id)(msg); };
  const send = (method, params = {}) => new Promise((r) => { const n = ++id; waiting.set(n, r); ws.send(JSON.stringify({ id: n, method, params })); });
  await send('Page.enable');
  const print = async (html, file, footer) => {
    const tmp = path.join(profile, 'page.html');
    fs.writeFileSync(tmp, html);
    const loaded = new Promise((r) => { const prev = ws.onmessage; ws.onmessage = (m) => { prev(m); if (JSON.parse(m.data).method === 'Page.loadEventFired') { ws.onmessage = prev; r(); } }; });
    await send('Page.navigate', { url: 'file:///' + tmp.replace(/\\/g, '/') });
    await loaded;
    const res = await send('Page.printToPDF', {
      preferCSSPageSize: true, printBackground: false, displayHeaderFooter: !!footer,
      headerTemplate: '<span></span>',
      footerTemplate: footer ? `<div style="width:100%;font-family:'Times New Roman',serif;font-size:10pt;color:#000;padding:0 1in;display:flex;justify-content:space-between"><span>${esc(footer)}</span><span>Page <span class="pageNumber"></span> of <span class="totalPages"></span></span></div>` : '<span></span>',
    });
    if (res.error) throw new Error(res.error.message);
    fs.writeFileSync(file, Buffer.from(res.result.data, 'base64'));
  };
  return { print, close: () => { ws.close(); proc.kill(); } };
}

// Python + PyMuPDF: find the page each heading lands on, and merge the title page in front.
const py = (code, ...args) => execFileSync('python', ['-P', '-W', 'ignore', '-c', code, ...args], { encoding: 'utf8' });
const FIND = `
import sys, json, re, fitz as pymupdf
doc = pymupdf.open(sys.argv[1]); start = int(sys.argv[2]); heads = json.loads(sys.argv[3])
norm = lambda s: re.sub(r'\\s+', '', s)
pages = [norm(p.get_text()) for p in doc]
out, p = [], start
for h in heads:
    t = norm(h)
    while p < len(pages) and t not in pages[p]: p += 1
    if p == len(pages): sys.exit('heading not found: ' + h)
    out.append(p + 1)
print(json.dumps({'nums': out, 'pages': len(pages)}))`;
const MERGE = `
import sys, fitz as pymupdf
out = pymupdf.open(sys.argv[1]); out.insert_pdf(pymupdf.open(sys.argv[2]))
out.set_metadata({'title': sys.argv[4], 'creator': 'CashG scripts/pdr-pdf.mjs'}); out.save(sys.argv[3]); print(out.page_count)`;

const plain = (s) => s.replace(/\*\*|`|\[|\]\([^)]*\)/g, '');

if (process.argv[1] && process.argv[1].endsWith('pdr-pdf.mjs')) {
  const files = process.argv.slice(2);
  if (!files.length) { console.error('Usage: node scripts/pdr-pdf.mjs <file.md> [...]'); process.exit(1); }
  const chrome = await openChrome();
  try {
    for (const md of files) {
      const doc = toHtml(fs.readFileSync(md, 'utf8'), path.dirname(md));
      const left = new Set(doc.body.replace(/<pre>[\s\S]*?<\/pre>|<code>[\s\S]*?<\/code>/g, '').match(/\*\*|\|---|^#+ /gm) || []);
      if (left.size) throw new Error(`${md}: unconverted Markdown ${[...left].join(' ')}`);
      const version = (doc.control.find(([k]) => /version/i.test(k)) || ['', ''])[1].split(/\s+—\s+/)[0];
      const footer = version ? `${doc.title.split(/\s+—\s+/)[0]} PDR ${plain(version)}` : plain(doc.title); // documents without a Version row use their full title
      const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'cashg-pdr-'));
      const [titlePdf, tocPdf, bodyPdf] = ['title', 'toc', 'body'].map((n) => path.join(dir, `${n}.pdf`));
      const texts = JSON.stringify(doc.heads.map((h) => plain(h.text)));
      await chrome.print(titleHtml(doc), titlePdf);
      await chrome.print(page(tocHtml(doc)), tocPdf, footer);
      const tocPages = JSON.parse(py(FIND, tocPdf, '0', JSON.stringify([plain(doc.heads.at(-1).text)]))).nums[0];
      await chrome.print(bodyHtml(doc), bodyPdf, footer);
      const { nums } = JSON.parse(py(FIND, bodyPdf, String(tocPages), texts));
      await chrome.print(bodyHtml(doc, nums), bodyPdf, footer);
      const check = JSON.parse(py(FIND, bodyPdf, String(tocPages), texts)).nums; // contents must still match after numbers are filled in
      if (check.join() !== nums.join()) throw new Error(`${md}: contents page numbers moved (${nums} vs ${check})`);
      const pdf = md.replace(/\.md$/i, '.pdf');
      const count = py(MERGE, titlePdf, bodyPdf, pdf, plain(doc.title)).trim();
      console.log(`${pdf}: ${count} pages, ${doc.heads.length} contents entries`);
    }
  } finally { chrome.close(); }
}
