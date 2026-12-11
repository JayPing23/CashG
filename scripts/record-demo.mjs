// Records silent screen captures of CashG for the MVP video, driven in headless Chrome over the DevTools
// protocol (same approach as e2e.mjs, no packages). Needs ffmpeg on PATH.
//
//   node scripts/record-demo.mjs http://localhost:4173 "C:\Users\me\Videos\CashG MVP"
//
// WARNING: it resets the demo data on the server it is pointed at, so use a copy you do not mind losing.
// Each clip gets a .cues.txt file with the time each step starts, for lining up the narration.
import { spawn, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const BASE = process.argv[2] || 'http://localhost:4173';
const OUT = path.resolve(process.argv[3] || 'recordings');
const ONLY = process.argv[4]; // optional: record one clip by name
fs.mkdirSync(OUT, { recursive: true });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
if (spawnSync('ffmpeg', ['-version']).status !== 0) throw new Error('ffmpeg is not on PATH');

const chrome = [
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
].find((p) => fs.existsSync(p));
if (!chrome) throw new Error('No Chrome or Edge found');

const api = (p, body) => fetch(BASE + p, body === undefined ? undefined : { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }).then((r) => r.json());

// ── Browser ──
const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'cashg-rec-'));
const port = 9900 + Math.floor(Math.random() * 90);
const proc = spawn(chrome, ['--headless=new', `--remote-debugging-port=${port}`, `--user-data-dir=${profile}`, '--hide-scrollbars', '--window-size=1600,900', 'about:blank'], { stdio: 'ignore' });
let target;
for (let i = 0; i < 40 && !target; i++) {
  await sleep(250);
  try { target = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find((t) => t.type === 'page'); } catch {}
}
const ws = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((r) => (ws.onopen = r));
let id = 0;
const waiting = new Map();
let onFrame = null;
ws.onmessage = (m) => {
  const msg = JSON.parse(m.data);
  if (msg.id && waiting.has(msg.id)) waiting.get(msg.id)(msg);
  if (msg.method === 'Page.screencastFrame') {
    send('Page.screencastFrameAck', { sessionId: msg.params.sessionId });
    onFrame?.(msg.params);
  }
};
const send = (method, params = {}) => new Promise((r) => { const i = ++id; waiting.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
await send('Page.enable');
await send('Runtime.enable');
await send('DOM.enable');

// A visible pointer, because a screen recording without one is hard to follow. Re-installed on every page load.
const CURSOR = `
  (() => {
    if (window.__cur) return;
    const c = document.createElement('div');
    c.id = '__cursor';
    c.style.cssText = 'position:fixed;left:50%;top:60%;width:22px;height:22px;margin:-11px 0 0 -11px;border-radius:50%;background:rgba(255,255,255,.9);border:2px solid #0866f2;box-shadow:0 2px 8px rgba(0,0,0,.35);z-index:2147483647;pointer-events:none;transition:left .55s cubic-bezier(.2,.8,.2,1),top .55s cubic-bezier(.2,.8,.2,1),transform .12s';
    const add = () => document.body.appendChild(c);
    document.body ? add() : addEventListener('DOMContentLoaded', add);
    window.__cur = c;
  })();`;
await send('Page.addScriptToEvaluateOnNewDocument', { source: CURSOR });

const HELPERS = `
  window.__vis = (e) => e && (e.offsetParent !== null || e.closest('dialog[open]')) && !e.closest('#__cursor');
  window.__find = (text, sel = 'button, a, summary, label') => {
    const all = [...document.querySelectorAll(sel)].filter(__vis);
    const open = all.filter((e) => e.closest('dialog[open]'));
    const pool = open.length ? open : all; // a dialog on top wins
    const t = (e) => e.textContent.trim();
    return pool.find((e) => t(e) === text) || pool.find((e) => t(e).startsWith(text)) || pool.find((e) => t(e).includes(text));
  };
`;
const run = async (expr) => {
  const r = await send('Runtime.evaluate', { expression: `(async () => { ${CURSOR}; ${HELPERS}; return (${expr}); })()`, awaitPromise: true, returnByValue: true });
  if (r.result.exceptionDetails) throw new Error(r.result.exceptionDetails.exception?.description || 'eval failed: ' + expr);
  return r.result.result.value;
};
const until = async (expr, what, tries = 60) => {
  for (let i = 0; i < tries; i++) { if (await run(expr)) return; await sleep(150); }
  throw new Error('timed out waiting for: ' + what);
};

// ── Human-paced actions ──
const go = async (p) => { await send('Page.navigate', { url: BASE + p }); await sleep(1200); };
const point = async (finder) => {
  await run(`(() => { const e = ${finder}; if (!e) throw new Error('not found: ' + ${JSON.stringify(finder)}); e.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); })()`);
  await sleep(450);
  await run(`(() => { const r = (${finder}).getBoundingClientRect(); __cur.style.left = (r.left + Math.min(r.width / 2, 60)) + 'px'; __cur.style.top = (r.top + r.height / 2) + 'px'; })()`);
  await sleep(650);
};
const press = async () => { await run(`(__cur.style.transform = 'scale(.7)', 1)`); await sleep(120); await run(`(__cur.style.transform = '', 1)`); };
const click = async (text, sel) => {
  const f = `__find(${JSON.stringify(text)}${sel ? ', ' + JSON.stringify(sel) : ''})`;
  await until(`!!${f}`, text);
  await point(f);
  await press();
  await run(`${f}.click()`);
  await sleep(500);
};
const clickSel = async (css) => {
  const f = `[...document.querySelectorAll(${JSON.stringify(css)})].find(__vis)`;
  await until(`!!${f}`, css);
  await point(f);
  await press();
  await run(`${f}.click()`);
  await sleep(500);
};
// Types into the field whose label starts with labelText, one character at a time.
const type = async (labelText, value, { clear = true, speed = 38 } = {}) => {
  const f = `(() => { const l = [...document.querySelectorAll('label')].filter(__vis).find((l) => l.textContent.trim().startsWith(${JSON.stringify(labelText)})); return l && document.getElementById(l.htmlFor); })()`;
  await until(`!!${f}`, 'field ' + labelText);
  await point(f);
  await press();
  await run(`${f}.focus()`);
  const set = (v) => run(`(() => { const el = ${f}; const proto = el.tagName === 'TEXTAREA' ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype; Object.getOwnPropertyDescriptor(proto, 'value').set.call(el, ${JSON.stringify(v)}); el.dispatchEvent(new Event('input', { bubbles: true })); })()`);
  let text = clear ? '' : await run(`${f}.value`);
  for (const ch of value) { text += ch; await set(text); await sleep(speed); }
  await sleep(400);
};
const upload = async (file) => {
  const { result: doc } = await send('DOM.getDocument', { depth: -1, pierce: true });
  const { result: q } = await send('DOM.querySelector', { nodeId: doc.root.nodeId, selector: 'input[type=file]' });
  await clickSel('label.btn.secondary'); // the visible "Add a photo" control, for the viewer
  await send('DOM.setFileInputFiles', { files: [file], nodeId: q.nodeId });
  await sleep(900);
};
const scrollBy = async (y) => { await run(`(window.scrollBy({ top: ${y}, behavior: 'smooth' }), 1)`); await sleep(900); };

// ── Recording ──
async function record(name, { width, height, scale = 1, mobile = false }, scene) {
  if (ONLY && ONLY !== name) return;
  console.log('Recording ' + name);
  await send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: scale, mobile });
  await send('Emulation.setTouchEmulationEnabled', { enabled: mobile });
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'cashg-frames-'));
  const frames = [];
  const cues = [];
  let t0 = null;
  onFrame = (f) => {
    const file = path.join(dir, String(frames.length).padStart(6, '0') + '.jpg');
    fs.writeFileSync(file, Buffer.from(f.data, 'base64'));
    frames.push({ file, t: f.metadata.timestamp });
    t0 ??= f.metadata.timestamp;
  };
  const cue = (label) => {
    const s = t0 == null ? 0 : Date.now() / 1000 - t0;
    cues.push(`${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}  ${label}`);
    console.log('  ' + cues.at(-1));
  };
  await send('Page.startScreencast', { format: 'jpeg', quality: 92, maxWidth: Math.round(width * scale), maxHeight: Math.round(height * scale), everyNthFrame: 1 });
  try {
    await scene(cue);
  } catch (err) {
    // Keep a picture of the screen at the moment it went wrong, then stop.
    const shot = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(OUT, name + '.error.png'), Buffer.from(shot.result.data, 'base64'));
    throw err;
  } finally {
    await sleep(1500);
    await send('Page.stopScreencast');
    onFrame = null;
  }
  // Frames arrive only when the screen changes, so each is held until the next one: real-time playback.
  const list = frames.map((f, i) => `file '${f.file.replace(/\\/g, '/')}'\nduration ${Math.max(0.001, (frames[i + 1]?.t ?? f.t + 1.5) - f.t).toFixed(3)}`).join('\n') + `\nfile '${frames.at(-1).file.replace(/\\/g, '/')}'\n`;
  fs.writeFileSync(path.join(dir, 'list.txt'), list);
  const mp4 = path.join(OUT, name + '.mp4');
  // Every clip is delivered as 1920×1080. A phone recording is centred on a plain dark background.
  const vf = mobile
    ? 'scale=-2:1000:flags=lanczos,pad=1920:1080:(ow-iw)/2:(oh-ih)/2:color=0x0b1220,fps=30,format=yuv420p'
    : 'scale=1920:1080:flags=lanczos,fps=30,format=yuv420p';
  const r = spawnSync('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', path.join(dir, 'list.txt'), '-vf', vf, '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-movflags', '+faststart', '-an', mp4], { stdio: 'inherit' });
  if (r.status !== 0) throw new Error('ffmpeg failed for ' + name);
  fs.writeFileSync(path.join(OUT, name + '.cues.txt'), cues.join('\n') + '\n');
  fs.rmSync(dir, { recursive: true, force: true });
  console.log(`  saved ${mp4} (${frames.length} frames)`);
}

// A sample receipt to attach, drawn by the browser itself so no real document is ever used.
async function makeSampleImage(file) {
  await send('Emulation.setDeviceMetricsOverride', { width: 480, height: 640, deviceScaleFactor: 1, mobile: false });
  const html = `<body style="margin:0;font:16px system-ui;background:#f4f6fb;display:grid;place-items:center;height:100vh"><div style="background:#fff;width:380px;padding:28px;border-radius:16px;box-shadow:0 4px 20px #0002">
    <div style="font-weight:700;font-size:20px">Sample Bank</div><div style="color:#666">Transfer confirmation</div><hr style="border:0;border-top:1px dashed #bbb;margin:18px 0">
    <div style="display:grid;grid-template-columns:1fr auto;gap:10px"><span>Amount</span><b>PHP 1,500.00</b><span>To</span><b>CashG wallet</b><span>Status</span><b style="color:#16803c">Successful</b><span>Ref</span><b>SB-0042-1187</b></div>
    <hr style="border:0;border-top:1px dashed #bbb;margin:18px 0"><div style="text-align:center;color:#c41c29;font-weight:700;letter-spacing:.1em">SAMPLE ONLY · NOT A REAL RECEIPT</div></div></body>`;
  await send('Page.navigate', { url: 'data:text/html;charset=utf-8,' + encodeURIComponent(html) });
  await sleep(500);
  const shot = await send('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(file, Buffer.from(shot.result.data, 'base64'));
}

const DESKTOP = { width: 1600, height: 900, scale: 1.2 };
const PHONE = { width: 390, height: 844, scale: 2, mobile: true };
const sample = path.join(profile, 'sample-bank-receipt.png');

try {
  await api('/api/consent', {});
  await api('/api/reset', {});
  await makeSampleImage(sample);

  // Segment 7: the realistic scenario, start to finish.
  await record('07-final-mvp-demo-desktop', DESKTOP, async (cue) => {
    await go('/');
    cue('Home: wallet card, services, ticket card');
    await sleep(3500);
    await click('Card details');
    await sleep(2200);
    await click('Back to front');
    await sleep(1200);
    cue('Cash in: choose a method');
    await clickSel('.card3d-face:not(.back) .cashin');
    await sleep(2200);
    await click('Sample Bank');
    cue('Cash in: amount and review');
    await type('Amount in pesos', '1500');
    await click('Review');
    await sleep(2200);
    await click('Cash in ₱1,500.00');
    cue('Sample receipt, then "Report a problem with this"');
    await sleep(3200);
    await click('Report a problem with this');
    cue('New ticket: step 1 done, details pre-filled');
    await sleep(3000);
    await type('What happened?', 'I cashed in 1,500 pesos from Sample Bank this morning. The bank says it went through, but my CashG balance has not changed.', { speed: 22 });
    cue('Attach a sample photo');
    await upload(sample);
    await sleep(1500);
    await click('Review ticket');
    cue('Review the ticket, then submit');
    await sleep(3200);
    await click('Submit ticket');
    cue('Reference number shown');
    await sleep(3500);
    await click('Track this ticket');
    cue('Tracker: current stage with time so far, what each next stop means');
    await sleep(4500);
    await scrollBy(420);
    await sleep(2500);
    await scrollBy(-1000);
    const ref = await run(`document.body.innerText.match(/TKT-\\d{4}-\\d{6}/)[0]`);

    cue('Tester bar: switch to the staff view (with confirmation)');
    await click('Staff view (for testers)');
    await sleep(2400);
    await click('Switch to staff view');
    cue('Staff view: ticket queue');
    await sleep(3000);
    await click(ref, 'a');
    cue('Staff: acknowledge, review, ask the customer for information');
    await sleep(2500);
    await click('Acknowledge ticket');
    await sleep(1600);
    await click('Start review');
    await sleep(1600);
    await click('Ask customer for information');
    await type('What do you need', 'Thanks for reporting this. Please send a screenshot of the bank confirmation. For this demo, use a sample image.', { speed: 18 });
    await click('Ask customer for information', 'dialog[open] button');
    await sleep(2500);

    cue('Back to the customer app: badge and ticket card show the update');
    await click('Back to customer app', '.testbar a');
    await sleep(3500);
    await click('Help', '.sidebar a');
    await sleep(1800);
    await click('My tickets');
    await sleep(1800);
    await click('Cash in from Sample Bank has not arrived', 'a');
    cue('Customer replies with a message and a photo');
    await sleep(3000);
    await type('Your reply', 'Here is the confirmation screen from my bank.');
    await upload(sample);
    await click('Send message');
    await sleep(3000);
    await scrollBy(-1000);

    cue('Live update: support resolves the ticket in another window, the screen updates by itself');
    await sleep(2000);
    for (const [to, note] of [['resolved', 'We matched your bank transfer and posted PHP 1,500.00 to your wallet. Sorry for the wait.']]) {
      await api(`/api/tickets/${ref}/status`, { to, note });
    }
    await sleep(5500);
    cue('"Was this resolved?": the customer closes the ticket');
    await click('Yes, close my ticket');
    await sleep(4000);
    cue('End');
  });

  // Segment 7 (phone): the same product on a 360–390 px phone.
  await record('07b-final-mvp-phone', PHONE, async (cue) => {
    await go('/');
    cue('Phone Home: tester bar at the top, bottom bar with raised QR');
    await sleep(3000);
    await scrollBy(700);
    await sleep(1200);
    await scrollBy(1400);
    cue('Last row clears the QR button');
    await sleep(2000);
    await scrollBy(-3000);
    await clickSel('.bottomnav a[href="/help"]');
    cue('Help: categories including Merchant payment or refund');
    await sleep(2500);
    await scrollBy(500);
    await sleep(1500);
    await scrollBy(-1000);
    await click('My tickets');
    cue('My tickets on a phone');
    await sleep(2500);
    await click('Verification photo was not accepted', 'a');
    cue('Ticket waiting for the customer: tracker and request');
    await sleep(3500);
    await scrollBy(500);
    await sleep(2500);
    cue('End');
  });

  // Segment 6: each revision, after the change.
  await api('/api/reset', {});
  await record('06-revisions-after', DESKTOP, async (cue) => {
    await go('/');
    cue('CH-10 sidebar badge says what it counts ("updates"); CH-07 Demo tags on service tiles; CH-06 tester bar');
    await sleep(4000);
    cue('CH-08 labelled card buttons');
    await click('Card details');
    await sleep(2000);
    await click('Back to front');
    await sleep(1000);
    cue('CH-06 Staff view switch asks for confirmation');
    await click('Staff view (for testers)');
    await sleep(3000);
    await click('Stay here');
    await click('Help', '.sidebar a');
    cue('CH-15 new category: Merchant payment or refund');
    await sleep(2500);
    await click('Merchant payment or refund');
    cue('CH-11 step 1 shown as done; CH-12 details "(recommended)"; CH-01 photos');
    await sleep(5000);
    await scrollBy(400);
    await sleep(3000);
    await go('/services/invest');
    cue('CH-07 Demo tag on service pages; CH-09 risk levels explained');
    await sleep(2000);
    await click('What do the risk levels mean?', 'summary');
    await scrollBy(400);
    await sleep(5000);
    await go('/help/tickets');
    await click('Cash in from bank has not arrived', 'a');
    cue('CH-05 time at the current stage; every upcoming stop explained');
    await sleep(5000);
    await go('/help/tickets');
    await click('Electric bill payment was charged twice', 'a');
    cue('CH-04 "Was this resolved?" with yes or reopen');
    await sleep(3000);
    await click('No, reopen it');
    await sleep(3500);
    cue('End');
  });
} finally {
  ws.close();
  proc.kill();
  await sleep(400);
  try { fs.rmSync(profile, { recursive: true, force: true }); } catch {}
}
