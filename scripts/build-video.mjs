// Builds the narrated MVP presentation video from slides, the silent screen recordings and Windows text-to-speech.
// Usage: node scripts/build-video.mjs "<folder with the recordings>"   → writes CashG_MVP_Presentation.mp4 (+ .srt) there
// Needs Windows (System.Speech voices), Chrome or Edge, and ffmpeg/ffprobe on PATH. The recordings come from scripts/record-demo.mjs.
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const REPO = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/(\w:)/, '$1')), '..');
const SHOTS = path.join(REPO, 'docs', 'screenshots');
const CLIPS = process.argv[2];
if (!CLIPS || !fs.existsSync(path.join(CLIPS, '07-final-mvp-demo-desktop.mp4'))) { console.error('Usage: node scripts/build-video.mjs "<folder with the recordings>"'); process.exit(1); }
const WORK = fs.mkdtempSync(path.join(os.tmpdir(), 'cashg-video-'));
const run = (cmd, args) => { const r = spawnSync(cmd, args, { encoding: 'utf8', maxBuffer: 1 << 26 }); if (r.status !== 0) throw new Error(`${cmd} failed: ${(r.stderr || r.error || '').toString().slice(-1500)}`); return r.stdout; };
const CHROME = ['C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'].find((p) => fs.existsSync(p));
const img = (name) => pathToFileURL(path.join(SHOTS, name)).href;
const t = (mmss) => { const [m, s] = mmss.split(':').map(Number); return m * 60 + s; };

// ---------- Slides ----------
const CSS = `
* { box-sizing: border-box; } html, body { margin: 0; width: 1920px; height: 1080px; overflow: hidden; }
body { font-family: 'Segoe UI', Arial, sans-serif; color: #111827; background: #fff; padding: 70px 100px 60px; position: relative; }
.seg { font-size: 24px; letter-spacing: 3px; text-transform: uppercase; color: #1d4ed8; font-weight: 600; }
h1 { font-size: 76px; margin: 14px 0 44px; line-height: 1.1; }
p, li { font-size: 42px; line-height: 1.45; } ul { margin: 0; padding-left: 40px; } li { margin-bottom: 10px; }
.cols { display: grid; grid-template-columns: 1fr 1fr; gap: 70px; } .cols h2 { font-size: 44px; margin: 0 0 14px; color: #1d4ed8; }
table { border-collapse: collapse; width: 100%; font-size: 33px; } th, td { border: 2px solid #9ca3af; padding: 12px 16px; text-align: left; vertical-align: top; } th { background: #eff6ff; }
.box { border: 3px solid #1d4ed8; border-radius: 16px; padding: 26px 34px; font-size: 38px; line-height: 1.45; margin-top: 26px; }
.foot { position: absolute; left: 100px; right: 100px; bottom: 30px; font-size: 20px; color: #6b7280; display: flex; justify-content: space-between; }
.tag { display: inline-block; background: #111827; color: #fff; font-weight: 700; font-size: 24px; letter-spacing: 2px; padding: 8px 18px; border-radius: 8px; }
.shots { display: grid; gap: 26px; } .shots img { width: 100%; border: 2px solid #9ca3af; border-radius: 10px; display: block; } .cap { font-size: 30px; margin-top: 8px; color: #374151; }
.quad { display: grid; grid-template-columns: 1fr 1fr; gap: 22px; } .quad div { border: 2px solid #9ca3af; border-radius: 14px; padding: 22px 30px; font-size: 35px; line-height: 1.4; } .quad b { color: #1d4ed8; font-size: 38px; display: block; margin-bottom: 6px; }
`;
const slide = (seg, title, body) => `<!doctype html><html><head><meta charset="utf-8"><style>${CSS}</style></head><body>
<div class="seg">${seg}</div>${title ? `<h1>${title}</h1>` : ''}${body}
<div class="foot"><span>CashG · Team CashG · CIS - ITE 14</span><span>Academic demo · sample data only · not affiliated with GCash</span></div></body></html>`;

const SLIDES = {
  title: `<!doctype html><html><head><meta charset="utf-8"><style>${CSS} body { display: flex; flex-direction: column; justify-content: center; padding: 100px 140px; }</style></head><body>
<div class="seg">CIS - ITE 14 · MVP Video Presentation</div>
<h1 style="font-size:110px;margin:20px 0 10px">CashG</h1>
<p style="font-size:44px;margin:0 0 50px">Tracking e-wallet support tickets: from research to MVP</p>
<p style="font-size:30px;margin:0"><b>Team CashG:</b> Aragon, Danielle John P. · Avaricio, Kenneth Russel C. · Antonio, Shantea Myles · Bod-oy, Roniel Steward A. · De Leon, Earl Macy R. · Paredes, Jayriel Ayomi T.</p>
<p style="font-size:30px;margin:16px 0 0">Instructor: Ma'am Rona Domantay · Saint Louis University</p></body></html>`,
  research: slide('2 · Research and discovery', 'What we asked, and how we found out', `<div class="cols"><div><h2>Research questions</h2><ul>
<li>How do users report a failed transaction today?</li><li>How do they know the report was received?</li><li>What do they want to know while they wait?</li></ul></div>
<div><h2>Methods</h2><ul><li>Review of GCash's published support process: official replies on X, help guides, a 2026 journal article</li>
<li>Recurring themes in public user reviews</li><li>Statements grouped by stage: reaching help, filing, waiting, outcome</li></ul></div></div>`),
  evidence: slide('2 · Research and discovery', 'What the evidence shows', `<div class="cols"><div><h2>GCash support today (sources)</h2><ul>
<li>Help sits at the bottom of Home, or Profile → Help</li><li>Tickets are filed by chatting with the Gigi chatbot</li><li>Status lives in "Your Conversations" or arrives by email</li></ul></div>
<div><h2>Recurring review themes</h2><ul><li>Stuck with the chatbot</li><li>Filed a ticket and heard nothing</li><li>Slow or unhelpful support</li></ul></div></div>
<div class="box"><b>Needs:</b> proof the report was received · a clear sense of progress · what happens next, and whether anything is needed from me</div>`),
  painpoints: slide('2 · Research and discovery', 'Pain-point prioritisation (C.1)', `<table><tr><th>Pain point</th><th>Evidence</th><th>Frequency / severity</th><th>Priority</th></tr>
<tr><td>No visible progress after filing</td><td>"Filed and heard nothing" (reviews); status only in conversations or email</td><td>Frequent / high: money at stake</td><td><b>1 (chosen)</b></td></tr>
<tr><td>Filing goes through a chatbot</td><td>Tickets filed by typing to Gigi; "stuck with the chatbot"</td><td>Frequent / medium</td><td>2</td></tr>
<tr><td>Not told when support needs something</td><td>Not found in sources (assumption)</td><td>Unknown / medium</td><td>3</td></tr>
<tr><td>Hard to reach a person, slow support</td><td>Review themes</td><td>Frequent / high</td><td>Out of scope: staffing, not interface</td></tr></table>`),
  empathy: slide('3 · Understanding users', 'Empathy map: a customer who has just reported a problem', `<div class="quad">
<div><b>Says</b>"I filed a ticket and heard nothing." "How do I check my ticket?"</div><div><b>Thinks</b>"Is anyone looking at this? Is my money gone?"</div>
<div><b>Does</b>Types to the chatbot, checks "Your Conversations", waits for email, asks on social media</div><div><b>Feels</b>Anxious, ignored, powerless</div></div>
<div class="box"><b>Needs:</b> proof of receipt, visible progress, what happens next · <b>Frustrations:</b> silence, a chatbot in the way, status buried in a conversation</div>`),
  persona: slide('3 · Understanding users', 'Primary persona: Mika, 21', `<div class="cols"><div><ul><li>College student; uses an e-wallet daily for transport, food and family transfers</li>
<li>Mid-range Android phone, mobile data</li><li><b>Goal:</b> get a missing ₱1,500 cash in back without losing her day</li></ul></div>
<div><ul><li><b>Frustrations:</b> talking to a bot; silence after filing</li><li><b>Needs:</b> proof her report was received; where it is now; what she must do</li>
<li><b>Secondary user:</b> the support agent, because the tracker can only show what support records</li></ul></div></div>`),
  whys: slide('4 · Defining the problem', '5 Whys (C.2)', `<table style="font-size:32px"><tr><th style="width:38%">Why…?</th><th>Evidence-based answer</th></tr>
<tr><td>…do customers contact support again?</td><td>They cannot tell whether anything is happening (review theme)</td></tr>
<tr><td>…can't they tell?</td><td>Status lives in a conversation history or email, not a screen built for progress</td></tr>
<tr><td>…is status kept in a conversation?</td><td>Tickets are created inside a chatbot chat, so a ticket is a message, not an item with stages</td></tr>
<tr><td>…does that leave them uninformed?</td><td>Support's progress is never turned into something the customer can see</td></tr></table>
<div class="box"><b>Root cause:</b> support's progress is not recorded as stages the customer can see, so the customer experiences silence even while work is happening.</div>`),
  problem: slide('4 · Defining the problem', 'Problem statement and How Might We', `<div class="box" style="margin-top:0">An e-wallet user who has reported a problem with their money needs a way to <b>see where their concern is and what happens next</b>, because silence after reporting makes them assume their money is lost and contact support again.</div>
<ul style="margin-top:36px"><li><b>HMW</b> let customers follow their support ticket step by step, the way they track a parcel?</li>
<li><b>HMW</b> make it obvious when support needs something from the customer?</li><li><b>HMW</b> let customers report a problem in a few short steps and know at once it was received?</li></ul>`),
  crazy8s: `<!doctype html><html><head><style>html,body{margin:0;background:#f7f5ef}</style></head><body><img src="${img('crazy8s-board.png')}" width="1920" height="1080"></body></html>`,
  matrix: slide('5 · Ideation', 'Comparing the ideas', `<table><tr><th>Concept</th><th>Meets needs</th><th>Feasible</th><th>Decision</th></tr>
<tr><td>Parcel-style tracker from recorded stages (1, 7)</td><td>High</td><td>High</td><td><b>Selected</b></td></tr>
<tr><td>Short form with a reference number (4) + "Action needed" (5)</td><td>High</td><td>High</td><td><b>Selected</b></td></tr>
<tr><td>Chatbot for status (2)</td><td>Low: the source of the frustration</td><td>Medium</td><td>Rejected</td></tr>
<tr><td>Email / SMS updates only (3)</td><td>Medium</td><td>Low: needs a real service</td><td>Deferred</td></tr>
<tr><td>Countdown to resolution (6)</td><td>Medium</td><td>Low: no real data</td><td>Rejected</td></tr>
<tr><td>Call-back queue (8)</td><td>Medium</td><td>Low: staffing</td><td>Rejected</td></tr></table>`),
  initial: slide('5 · Initial prototype', '', `<span class="tag">INITIAL PROTOTYPE</span><div class="shots" style="grid-template-columns:1fr 1fr 1fr;margin-top:26px">
<div><img src="${img('desktop-dark-home.png')}"><div class="cap">Home with the support ticket card</div></div>
<div><img src="${img('desktop-dark-ticket-in-progress.png')}"><div class="cap">Ticket page with the parcel-style tracker</div></div>
<div><img src="${img('desktop-dark-support-queue.png')}"><div class="cap">Support console queue</div></div></div>
<ul style="margin-top:34px"><li>Report in three short steps → reference number → follow it on the tracker</li><li>Support moves the ticket from stage to stage</li></ul>`),
  evaluation: slide('6 · Testing and revision', 'Usability evaluation by four peer groups', `<div class="cols"><div><ul><li>Each group ran its own copy and did the test tasks as customer and as support</li>
<li>Feedback form: I want · I need · I wish · I don't like</li><li>Overall rating from 1 (very difficult) to 5 (very easy)</li></ul></div>
<div><table><tr><th>Group</th><th>Rating</th></tr><tr><td>Academic Key</td><td>3</td></tr><tr><td>Solo Mission</td><td>—</td></tr><tr><td>Portal</td><td>4</td></tr><tr><td>No UI/UX</td><td>4</td></tr><tr><td><b>Mean</b></td><td><b>3.7 / 5</b></td></tr></table></div></div>`),
  analysis: slide('6 · Testing and revision', 'From 40 feedback points to 16 changes', `<div class="cols"><div><table><tr><th>Decision</th><th>Points</th></tr>
<tr><td>Adopt</td><td>15</td></tr><tr><td>Adapt</td><td>13</td></tr><tr><td>Investigate</td><td>4</td></tr><tr><td>Keep</td><td>3</td></tr><tr><td>Defer</td><td>2</td></tr><tr><td>Recorded (data notes)</td><td>3</td></tr></table></div>
<div><h2>Main findings</h2><ul><li>No way to attach evidence (all 4 groups)</li><li>Updates needed a refresh</li><li>Support console sat in the customer menu</li><li>Demo screens were not marked</li></ul></div></div>`),
  beforeafter: slide('6 · Testing and revision', 'Before and after', `<div class="shots" style="grid-template-columns:1fr 1fr"><div><span class="tag">BEFORE · INITIAL</span><img style="margin-top:12px" src="${img('desktop-dark-home-card-back.png')}"><div class="cap">Card flipped through an unlabelled round-arrow icon</div></div>
<div><span class="tag" style="background:#1d4ed8">AFTER · REVISED</span><img style="margin-top:12px" src="${img('v2-card-back.png')}"><div class="cap">Labelled "Card details" and "Back to front" buttons</div></div></div>`),
  conclusion: slide('8 · Conclusion', 'What we learned, and what comes next', `<div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:50px"><div><h2 style="font-size:46px;color:#1d4ed8">Learned</h2><ul><li>Support must be visible, not only fast</li><li>Outside testers find what builders stop seeing</li></ul></div>
<div><h2 style="font-size:46px;color:#1d4ed8">Limitations</h2><ul><li>One computer, sample data, no real money</li><li>No login yet</li><li>Most wallet screens are demos</li></ul></div>
<div><h2 style="font-size:46px;color:#1d4ed8">Next steps</h2><ul><li>Real sign-in</li><li>Tagalog and larger text</li><li>Re-test against the 3.7 baseline</li></ul></div></div>`),
};

// ---------- Narration units: a slide, or a part of a recording, with what is said over it ----------
const D = '07-final-mvp-demo-desktop.mp4', PH = '07b-final-mvp-phone.mp4', RV = '06-revisions-after.mp4';
const M = 'Microsoft David Desktop', F = 'Microsoft Zira Desktop';
const U = [
  { voice: M, slide: 'title', say: 'Hi, we are Team CashG: Danielle John Aragon, Kenneth Russel Avaricio, Shantea Myles Antonio, Roniel Steward Bod-oy, Earl Macy De Leon, and Jayriel Ayomi Paredes. Our project is CashG, a redesign concept for a GCash-style e-wallet. It focuses on one moment that every e-wallet user dreads: something goes wrong with your money, you report it, and then you hear nothing.' },
  { voice: M, clip: D, from: '0:00', to: '0:11', label: 'FINAL MVP', say: 'Our intended users are everyday e-wallet customers, like students and small store owners, and the support staff who handle their concerns. CashG is an academic demo. It is not affiliated with GCash, and all data in it is sample data.' },
  { voice: F, slide: 'research', say: 'Our research asked three questions. When a transaction goes wrong, how do users report it today? How do they know their report was received? And what do they want to know while they wait? We reviewed GCash\'s published support process, from its official replies on X, its help guides and a 2026 journal article, together with recurring themes in public user reviews. We grouped every statement by stage of the support journey: reaching help, filing, waiting, and the outcome.' },
  { voice: F, slide: 'evidence', say: 'The sources show that tickets are filed by chatting with a chatbot, and that status sits in a conversation history or arrives by email. In the reviews, the most repeated complaint was filing a ticket and hearing nothing afterwards. Three needs came out of this: proof that the report was received, a clear sense of progress, and knowing what happens next, and whether anything is needed from the user.' },
  { voice: F, slide: 'painpoints', say: 'We ranked the pain points by evidence, frequency and impact. The top one: after reporting a problem, users cannot tell where their concern is, so they contact support again and worry about their money. Slow staffing is a real complaint too, but no interface can fix it, so we left it out of scope.' },
  { voice: M, slide: 'empathy', say: 'Our empathy map is built from that evidence. The user says: I filed a ticket and heard nothing. They think the money might be lost. They type to the chatbot, check their conversations, wait for email, and ask on social media. And they feel anxious and ignored. Their real burden is not the problem itself, but the uncertainty after reporting it.' },
  { voice: M, slide: 'persona', say: 'Our primary persona is Mika, 21, a student who uses an e-wallet every day on a mid-range Android phone. Her cash in from her bank did not arrive. Her goal is to get the money back with little effort. Her frustration is the silence after she reports it. She needs proof her report was received, and a clear sense of progress. We also keep the support agent in mind, because the tracker can only show what support records.' },
  { voice: F, slide: 'whys', say: 'We used the 5 Whys on the top pain point. Why do customers contact support again? Because they cannot tell whether anything is happening. Why? Because status lives in a conversation history or an email, not on a screen built to show progress. Why? Because tickets are created inside a chatbot conversation, so a ticket is a message, not an item with stages. And why does that leave customers uninformed? Because support\'s progress is never turned into something the customer can see. That is our root cause.' },
  { voice: F, slide: 'problem', say: 'That gave us our problem statement: an e-wallet user who has reported a problem needs a way to see where their concern is and what happens next, because silence makes them assume their money is lost. And our main How Might We question: how might we let customers follow their support ticket step by step, the way they track a parcel?' },
  { voice: M, slide: 'crazy8s', say: 'Our Crazy 8s board has eight quick ideas: a parcel-style tracker, a status chatbot, email and text updates, a three-step ticket form with a reference number, an action-needed banner, a countdown to resolution, a live ticket card on Home, and a call-back queue.' },
  { voice: M, slide: 'matrix', say: 'We grouped similar ideas and compared them against user needs, feasibility and impact. We rejected the chatbot, because it is the source of the frustration, and the countdown, because we have no real data, and a missed estimate hurts trust. We chose the parcel-style tracker, because users already understand it from online shopping. Every stop on it is drawn from what support actually records, so it can never show progress that did not happen.' },
  { voice: M, slide: 'initial', say: 'The initial prototype had one core flow. The customer reports a problem in three short steps and gets a reference number. Then they follow the ticket on the tracker. On the other side, a support console moves the ticket from stage to stage. Around that, we redesigned the wallet screens to show how UX laws apply.' },
  { voice: F, slide: 'evaluation', say: 'Four groups evaluated our prototype: Academic Key, Solo Mission, Portal, and No UI UX. Each ran their own copy, completed the test tasks, and gave written feedback under: I want, I need, I wish, and I don\'t like, with a rating from 1 to 5. The mean rating was 3.7 out of 5, from the three groups that gave one.' },
  { voice: F, slide: 'analysis', say: 'We split their feedback into 40 single points, and checked each one against the app. We adopted 15, adapted 13, investigated 4, kept 3 things that already worked, and deferred 2. Every change in our revised design document cites the group that suggested it.' },
  { voice: F, slide: 'beforeafter', say: 'Here is one example, side by side. Before, the card flipped through an unlabelled round arrow, which one group read as refresh. After, it has labelled buttons.' },
  { voice: F, clip: RV, from: '0:00', to: '0:11', label: 'REVISED PROTOTYPE', say: 'In the revised prototype, the Help badge says what it counts, every demo tile is tagged, and the card has labelled buttons.' },
  { voice: F, clip: RV, from: '0:11', to: '0:24', label: 'REVISED PROTOTYPE', say: 'The support console moved behind one Staff view switch, with a confirmation, and there is a new category for merchant payments and refunds.' },
  { voice: F, clip: RV, from: '0:24', to: '0:34', label: 'REVISED PROTOTYPE', say: 'On a new ticket, step one shows as done, transaction details are marked as recommended, and customers can now attach up to three photos: the change all four groups asked for.' },
  { voice: F, clip: RV, from: '0:34', to: '0:47', label: 'REVISED PROTOTYPE', say: 'Demo pages are tagged, and Invest now explains what each risk level means.' },
  { voice: F, clip: RV, from: '0:47', to: '0:55', label: 'REVISED PROTOTYPE', say: 'Portal asked for time estimates. We have no real handling data, so instead, the tracker shows how long the ticket has been at its current stage, and what each next stop means.' },
  { voice: F, clip: RV, from: '0:55', to: '1:03', label: 'REVISED PROTOTYPE', say: 'And customers can now confirm a resolved ticket, or reopen it with a reason.' },
  { voice: M, clip: D, from: '0:00', to: '0:11', label: 'FINAL MVP', say: 'Now the final MVP. This is Mika\'s Home screen. Her balance is on the card, and any open support ticket shows right here, with its current stop.' },
  { voice: M, clip: D, from: '0:11', to: '0:24', label: 'FINAL MVP', say: 'She cashes in 1,500 pesos from her bank. Cash in is now a complete flow: method, amount, review.' },
  { voice: M, clip: D, from: '0:24', to: '0:29', label: 'FINAL MVP', say: 'The money does not show up. From the receipt itself, she taps: Report a problem with this.' },
  { voice: M, clip: D, from: '0:29', to: '0:44', label: 'FINAL MVP', say: 'The ticket opens with the category, subject and transaction details already filled in from the receipt. She only describes what happened, and attaches a photo of her bank\'s confirmation.' },
  { voice: M, clip: D, from: '0:44', to: '0:54', label: 'FINAL MVP', say: 'She checks everything once, submits, and immediately gets a reference number. That answers the first need from our research: proof that the report was received.' },
  { voice: M, clip: D, from: '0:54', to: '1:03', label: 'FINAL MVP', say: 'Now she can follow the ticket like a parcel. The current stop shows how long it has been there, and every upcoming stop says what happens next.' },
  { voice: M, clip: D, from: '1:03', to: '1:14', label: 'FINAL MVP', say: 'For testing, we switch to the staff side. It sits behind one clearly labelled switch with a confirmation, so customers never land there by accident.' },
  { voice: M, clip: D, from: '1:14', to: '1:34', label: 'FINAL MVP', say: 'The agent acknowledges the ticket, starts the review, and asks Mika for a screenshot. Every one of these steps is recorded, and the customer\'s tracker is drawn only from them.' },
  { voice: M, clip: D, from: '1:34', to: '1:48', label: 'FINAL MVP', say: 'Back as Mika, the Help badge now says what it counts, and the ticket card shows that support needs something from her.' },
  { voice: M, clip: D, from: '1:48', to: '2:04', label: 'FINAL MVP', say: 'She replies with a message and a photo, and the ticket goes straight back to support.' },
  { voice: M, clip: D, from: '2:04', to: '2:11', label: 'FINAL MVP', say: 'In another window, support resolves the ticket. Mika does not refresh anything. The page updates by itself, and a notification tells her.' },
  { voice: M, clip: D, from: '2:11', to: '2:17', label: 'FINAL MVP', say: 'Finally, Mika decides whether it is really solved. She confirms, and the ticket closes. If it was not solved, she could reopen it with a reason.' },
  { voice: M, clip: PH, from: '0:00', to: '0:11', label: 'FINAL MVP · PHONE', say: 'The same product works on a phone, with a layout made for it, not a shrunken desktop.' },
  { voice: M, clip: PH, from: '0:11', to: '0:23', label: 'FINAL MVP · PHONE', say: 'Help lists seven categories, including the new merchant refund one.' },
  { voice: M, clip: PH, from: '0:23', to: '0:30', label: 'FINAL MVP · PHONE', say: 'And the tracker reads the same way on a phone: where the ticket is, for how long, and what Mika needs to do next.' },
  { voice: F, slide: 'conclusion', say: 'What we learned: users do not need support to be fast as much as they need it to be visible. Peer testing also caught problems we could not see ourselves. Current limitations: CashG is a demonstration on one computer, with sample data, no real login and no real money. Next steps: real sign-in, Tagalog and larger-text options, and a second round of testing with the same groups against our 3.7 baseline. Thank you.' },
];

// Words the voices mispronounce.
const spoken = (s) => s.replace(/CashG/g, 'Cash G').replace(/GCash/g, 'G Cash').replace(/Bod-oy/g, 'Bod oy').replace(/\bUX\b/g, 'U X').replace(/\b5 Whys\b/g, 'five whys');

// 1. Slides → PNG
const profile = path.join(WORK, 'chrome');
for (const [name, html] of Object.entries(SLIDES)) {
  const file = path.join(WORK, `${name}.html`);
  fs.writeFileSync(file, html);
  run(CHROME, ['--headless=new', '--disable-gpu', '--hide-scrollbars', `--user-data-dir=${profile}`, '--force-device-scale-factor=1', '--window-size=1920,1080', `--screenshot=${path.join(WORK, `${name}.png`)}`, pathToFileURL(file).href]);
}
console.log(`slides: ${Object.keys(SLIDES).length}`);

// 2. Narration → WAV (one PowerShell run for all lines)
const jobs = U.map((u, i) => ({ text: spoken(u.say), voice: u.voice, out: path.join(WORK, `n${i}.wav`) }));
fs.writeFileSync(path.join(WORK, 'jobs.json'), JSON.stringify(jobs));
fs.writeFileSync(path.join(WORK, 'tts.ps1'), `Add-Type -AssemblyName System.Speech
$s = New-Object System.Speech.Synthesis.SpeechSynthesizer
foreach ($j in (Get-Content -Raw -Encoding UTF8 '${path.join(WORK, 'jobs.json')}' | ConvertFrom-Json)) { $s.SelectVoice($j.voice); $s.Rate = 0; $s.SetOutputToWaveFile($j.out); $s.Speak($j.text); $s.SetOutputToNull() }`);
run('powershell', ['-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', path.join(WORK, 'tts.ps1')]);
const dur = (f) => Number(run('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]).trim());

// 3. One video file per unit, all with identical encoding so they can be joined without re-encoding
const LEAD = 0.35, TAIL = 0.65, FONT = 'C\\:/Windows/Fonts/segoeuib.ttf';
const enc = ['-c:v', 'libx264', '-preset', 'veryfast', '-crf', '20', '-pix_fmt', 'yuv420p', '-r', '30', '-profile:v', 'high', '-level', '4.1', '-c:a', 'aac', '-b:a', '160k', '-ar', '48000', '-ac', '2'];
const srt = []; let clock = 0;
const stamp = (s) => new Date(s * 1000).toISOString().slice(11, 23).replace('.', ',');
U.forEach((u, i) => {
  const wav = jobs[i].out, speech = dur(wav);
  const from = u.clip ? Math.max(t(u.from), 1) : 0; // recordings open on a dark frame while the page loads
  const shown = u.clip ? t(u.to) - from : 0;
  const length = Math.max(shown, LEAD + speech + TAIL);
  const audio = `[1:a]adelay=${LEAD * 1000}:all=1,aresample=48000,apad[a]`;
  const out = path.join(WORK, `u${String(i).padStart(2, '0')}.mp4`);
  if (u.slide) {
    run('ffmpeg', ['-y', '-v', 'error', '-loop', '1', '-framerate', '30', '-i', path.join(WORK, `${u.slide}.png`), '-i', wav, '-filter_complex', `[0:v]scale=1920:1080,format=yuv420p[v];${audio}`, '-map', '[v]', '-map', '[a]', '-t', length.toFixed(3), ...enc, out]);
  } else {
    const label = `drawtext=fontfile='${FONT}':text='${u.label}':x=40:y=h-80:fontsize=30:fontcolor=white:box=1:boxcolor=black@0.75:boxborderw=14`;
    run('ffmpeg', ['-y', '-v', 'error', '-ss', String(from), '-t', String(shown), '-i', path.join(CLIPS, u.clip), '-i', wav, '-filter_complex',
      `[0:v]fps=30,scale=1920:1080,tpad=stop_mode=clone:stop_duration=${(length - shown + 0.1).toFixed(3)},${label},format=yuv420p[v];${audio}`, '-map', '[v]', '-map', '[a]', '-t', length.toFixed(3), ...enc, out]);
  }
  // Captions: split the line into sentences, timed by word count across the speech.
  const parts = u.say.match(/[^.?!:]+[.?!:]+["']?|[^.?!:]+$/g).map((s) => s.trim()).filter(Boolean);
  const words = parts.map((p) => p.split(/\s+/).length), total = words.reduce((a, b) => a + b, 0);
  let at = clock + LEAD;
  parts.forEach((p, k) => { const len = (speech * words[k]) / total; srt.push(`${srt.length + 1}\n${stamp(at)} --> ${stamp(at + len)}\n${p}\n`); at += len; });
  clock += dur(out);
  process.stdout.write(`unit ${i + 1}/${U.length}\r`);
});

// 4. Join, add the caption track
const list = path.join(WORK, 'list.txt');
fs.writeFileSync(list, U.map((_, i) => `file '${path.join(WORK, `u${String(i).padStart(2, '0')}.mp4`).replace(/\\/g, '/')}'`).join('\n'));
const srtFile = path.join(CLIPS, 'CashG_MVP_Presentation.srt');
fs.writeFileSync(srtFile, srt.join('\n'));
const final = path.join(CLIPS, 'CashG_MVP_Presentation.mp4');
run('ffmpeg', ['-y', '-v', 'error', '-f', 'concat', '-safe', '0', '-i', list, '-i', srtFile, '-map', '0', '-map', '1', '-c', 'copy', '-c:s', 'mov_text', '-metadata:s:s:0', 'language=eng', '-movflags', '+faststart', final]);
console.log(`\n${final}: ${(dur(final) / 60).toFixed(2)} min, ${(fs.statSync(final).size / 1e6).toFixed(1)} MB`);
fs.rmSync(WORK, { recursive: true, force: true });
