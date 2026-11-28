# CashG — Product Design and Requirements Document (PDR)

| | |
|---|---|
| **Version** | 2.0 — Revised after peer evaluation |
| **Status** | Draft for team review. Decisions marked **Proposed** become final once the team confirms them. |
| **Date** | 29 November 2026 |
| **Baseline** | [PDR v1.0 — Original](PDR-v1.0-original.md) |
| **Evaluators** | Four peer groups: Academic Key, Solo Mission, Portal, No UI/UX |

## How to read this document

This is the v1.0 PDR, revised. Every change cites the evaluator comment that prompted it, the way an RRL cites its sources:

> FR-05 ▲ Customers can attach up to three photos to a ticket **[CH-01; Academic Key AK-W1, Portal PT-N1, No UI/UX NU-N1]**.

- **▲ Revised**: the requirement existed in v1.0 and was changed. **＋ New**: added in v2.0. Unmarked rows are the same as in v1.0.
- **CH-xx** is the change ID. §B lists every change with its reason.
- **AK-, SM-, PT-, NU-** are comment IDs. The letter after the group code is the feedback prompt: **W** = I want, **N** = I need, **S** = I wish, **D** = I don't like, **R** = overall rating.
- **Appendix A** holds every evaluator's original comment, word for word. **Appendix B** lists each comment with its decision, so nothing is skipped silently.
- **Adding a later round of feedback:** give each new group a two-letter code, split its responses into single points (`XX-W1`, `XX-N1`, …), add them verbatim to Appendix A and Appendix B, then cite them in the requirements. Never edit v1.0. Start v3.0 when the revised build is evaluated again.

---

## A. Evaluation summary

### A.1 Evaluators and ratings

Overall experience, 1 = Very difficult, 5 = Very easy.

| Group | Code | Rating | Their reason (summary) |
|---|---|---|---|
| Academic Key | AK | 3 | No reason given |
| Solo Mission | SM | No rating given | — |
| Portal | PT | 4 | Three short steps, a reference with copy and a clear tracker; one point lost for no evidence upload and no time estimates |
| No UI/UX | NU | 4 | "Very easy once it's running"; main gaps are evidence upload and setup |

**Mean: 3.7 of 5 (3 groups that gave a rating).**

Notes on the evaluation data, for transparency:

1. No UI/UX submitted its form twice. The two copies are identical except "we" versus "I" (Appendix A.4 and A.5). They are counted **once**.
2. Portal ("Task 5") and No UI/UX ("Scenario 5") both say step 5 needed an evidence upload. In our test kit (`docs/02-usability-test-kit.md`), task 5 is "Say what stage the ticket is at". The groups seem to have used their own scenario list. **[TBC: ask both groups which scenario 5 they ran.]** Their point about the missing upload is valid either way (see CH-01).
3. Every Solo Mission item also appears in our own list of known issues (`docs/07-recommendations.md` and `06-evaluation.md`). They are recorded as outside confirmation of issues we already knew about, not as new findings.
4. One comment corrects our own evaluation: `06-evaluation.md` §6 says hover styles are limited to mouse devices. The stylesheet shows that list rows are not limited (`web/src/styles.css:292`), so SM-D2 and NU-D3 are right. Our §6 verdict is withdrawn (CH-14).

### A.2 How each comment was decided

Every comment was split into single points (Appendix B), checked against the running code, and grouped into a theme. Each theme was then scored on four criteria:

| Criterion | Scale |
|---|---|
| **Reach**: how many groups raised it | 1–4 |
| **Severity** | 3 = blocked a task · 2 = caused confusion or doubt · 1 = cosmetic |
| **Objective fit**: serves PDR objectives O1–O6 | Yes / Partly / No |
| **Effort** | Low / Medium / High |

**Decision types:**

- **Adopt**: done as suggested.
- **Adapt**: the need is accepted, but the solution changes to fit scope or evidence.
- **Defer**: valid, but planned for after this version.
- **Decline**: not done, with a reason.
- **Keep**: praise for something that stays as it is.
- **Investigate**: the cause must be confirmed first.

**Priority:** P1 = do first (high severity, or reach ≥ 3). P2 = next. P3 = if time allows.

### A.3 What the evaluators confirmed works (Keep)

- The three-step ticket form with a review screen, and the reference number with a Copy button **[Portal PT-R, PT-W1; No UI/UX NU-W1]**.
- The tracker, with the date and time of each stage **[Portal PT-W2, PT-R; No UI/UX NU-W1]**.

These stay unchanged (FR-03, FR-07, FR-08, FR-11, BR-03).

---

## B. Change log

| ID | Change | Sources | Reach | Sev. | Effort | Decision | Priority |
|---|---|---|---|---|---|---|---|
| CH-01 | Photo/file attachments on new tickets and replies | AK-W1, SM-S2, PT-N1, PT-S1, NU-N1 | 4 | 3 | M | Adopt | P1 |
| CH-02 | Tracker, badge and queue update live | SM-W1, NU-S1 | 2 | 2 | M | Adopt | P1 |
| CH-03 | In-app notice when a ticket moves or support replies | PT-S3, NU-S2 | 2 | 2 | L | Adapt | P2 |
| CH-04 | "Was this resolved?" with confirm or reopen | SM-S1, NU-S3 | 2 | 2 | M | Adopt | P2 |
| CH-05 | Show time in the current stage and what each stage means | PT-N2, PT-S2 | 1 | 2 | L | Adapt | P2 |
| CH-06 | Separate the Support console from customer navigation | AK-D1, SM-N2, NU-D4 | 3 | 2 | L | Adapt | P1 |
| CH-07 | Tag demo screens; build Cash in as a full flow | SM-N1, PT-D4, NU-D2 | 3 | 2 | M | Adapt | P2 |
| CH-08 | Clear "Card details" control on the balance card | AK-N1 | 1 | 2 | L | Adopt | P2 |
| CH-09 | Explain risk levels on Invest | AK-S1 | 1 | 1 | L | Adopt | P3 |
| CH-10 | Label the Help badge ("2 updates") | PT-S5, PT-D3 | 1 | 1 | L | Adopt | P2 |
| CH-11 | Show step 1 as done when a category is preselected | PT-D1 | 1 | 2 | L | Adopt | P2 |
| CH-12 | Mark Transaction details "Recommended" for transaction issues | PT-D2 | 1 | 2 | L | Adapt | P2 |
| CH-13 | Study notice reappears | PT-S4 | 1 | 1 | L | Investigate | P2 |
| CH-14 | Fix QR button overlap and sticky tap highlight | SM-D1, SM-D2, NU-D3 | 2 | 1 | L | Adopt | P2 |
| CH-15 | Add a "Merchant payment or refund" category | NU-W2, NU-N2 | 1 | 2 | L | Adapt | P2 |
| CH-16 | Running on phones and Macs | NU-D1 | 1 | 2 | H | Adapt (partly) / Defer | P3 |
| CH-17 | Login for the Support console | NU-D4 | 1 | 2 | H | Defer | — |
| CH-18 | Tagalog/Taglish option | SM-S3 | 1 | 1 | H | Defer | — |
| CH-19 | Larger-text, simpler mode | SM-S4 | 1 | 1 | M | Defer | — |

### Reasons for each decision

**CH-01 Attachments (Adopt, P1).** This is the only comment raised by all four groups, and two groups report that it blocked a task **[Portal PT-N1; No UI/UX NU-N1]**. CashG also contradicts itself today: a seeded demo ticket asks the customer about an ID photo, but there is no way to send one **[Academic Key AK-W1]**. Offering images instead of long written descriptions applies Tesler's Law **[No UI/UX NU-N1]**. Constraint: the app is a study prototype, so it must not collect real IDs (BR-07). The seeded ticket is reworded, and the upload says to use a sample image.

**CH-02 Live updates (Adopt, P1).** Following a ticket like a parcel is the main idea of CashG (objective O2). A tracker that changes only after a refresh weakens Visibility of System Status **[Solo Mission SM-W1; No UI/UX NU-S1]**. This was already our top known gap (`07-recommendations.md`).

**CH-03 Notifications (Adapt, P2).** The need is accepted **[Portal PT-S3; No UI/UX NU-S2]**. Push and SMS are not possible in an offline, local prototype, so the adapted solution is an in-app toast plus an Inbox item, shown even on other screens. Real push is deferred together with CH-16 and CH-17.

**CH-04 Resolved confirmation (Adopt, P2).** Letting the customer close or reopen a resolved ticket supports User Control and Freedom and gives the journey a clear end (Shneiderman's closure) **[Solo Mission SM-S1; No UI/UX NU-S3]**. This changes BR-01 and BR-02.

**CH-05 Stage times (Adapt, P2).** Portal asks for an estimated time per stage **[Portal PT-N2, PT-S2]**. CashG has no real handling data, so any estimate would be invented. A missed estimate harms trust more than no estimate, and BR-03 promises that nothing on the tracker is estimated. The adapted solution answers the underlying question ("how long has this been going, and what happens next?"): the tracker shows how long the ticket has been in the current stage, and one plain sentence for each upcoming stage. Numeric estimates are declined until real data exists.

**CH-06 Support console placement (Adapt, P1).** Two comments point in opposite directions. One group finds the console out of place in the customer menu **[Academic Key AK-D1]**. Another finds it too hidden on phones **[Solo Mission SM-N2]**. A third notes any customer could act as an agent **[No UI/UX NU-D4]**. One solution answers all three: take the console out of the customer navigation, and put a single clearly labelled "Staff view (for testers)" switch in the same place at every screen width. Switching asks for confirmation and shows a distinct "Staff view" header. This applies Error Prevention without needing login (CH-17).

**CH-07 Demo clarity and flows (Adapt, P2).** Evaluators could not tell which parts are real **[Portal PT-D4; No UI/UX NU-D2]**, and the services ending in a sheet felt unfinished **[Solo Mission SM-N1]**. A "Demo" tag on every demonstration tile and page fixes the clarity problem at low cost. Of the three flows asked for, only **Cash in** is built in full, because the main ticket scenario is a missing cash in. Bills and Load are deferred.

**CH-08 Card flip control (Adopt, P2).** The rotate icon reads as "refresh balance" **[Academic Key AK-N1]**. A labelled "Card details" control follows Recognition rather than recall.

**CH-09 Risk explanation (Adopt, P3).** A short plain-language explanation of low, medium and high risk for someone starting with ₱50 **[Academic Key AK-S1]**. It is labelled sample information, not financial advice.

**CH-10 Badge label (Adopt, P2).** The red "2" does not say what it counts **[Portal PT-S5, PT-D3]**. It already has an accessible name for screen readers; v2 adds visible text.

**CH-11 Step counter (Adopt, P2).** Starting at "Step 2 of 3" without ever seeing step 1 feels wrong **[Portal PT-D1]**. Step 1 is now shown as completed, with the chosen category and a Change link. The count stays accurate and the shortcut stays.

**CH-12 Transaction details (Adapt, P2).** The field matters for a missing cash in but looks optional **[Portal PT-D2]**. Making it required would block concerns with no transaction (Account and verification, Something else). For transaction categories it is labelled "Recommended", with a visible example.

**CH-13 Study notice (Investigate, P2).** The notice is meant to appear once **[Portal PT-S4]**. The code stores the tester's agreement in browser storage, which is kept separately for each port. CashG falls back to the next free port when 4173 is busy, so the notice would reappear whenever the port changes. It also reappears in private windows. The fix stores the agreement on the server. The notice itself stays, because recording without telling testers first would be unethical.

**CH-14 QR overlap and tap highlight (Adopt, P2).** Both bugs are confirmed in the code **[Solo Mission SM-D1, SM-D2; No UI/UX NU-D3]**. This also corrects our own evaluation (see A.1, note 4).

**CH-15 Refund category (Adapt, P2).** No UI/UX asked for Return/Refund **[No UI/UX NU-W2, NU-N2]**. CashG is a wallet, not a shop, so returning goods is outside its scope. A payment to a merchant that went wrong, however, is a real e-wallet concern. A seventh category, "Merchant payment or refund", is added, with its own hint and photo upload (CH-01).

**CH-16 Phones and Macs (Adapt partly, P3).** Only Windows has one-click start **[No UI/UX NU-D1]**. Mac and Linux steps (install Node 24, run one command) already exist in the README and are now added to the test guide. A hosted copy needs a per-visitor sandbox (today one shared database would show every visitor's tickets) and team approval to publish online. It is deferred.

**CH-17 Login (Defer).** Login was out of scope by decision (v1.0 §3). CH-06 reduces the risk named in NU-D4. Roles with login remain future work.

**CH-18 Tagalog/Taglish and CH-19 Larger-text mode (Defer).** Both are valid for Filipino users and seniors **[Solo Mission SM-S3, SM-S4]**. Translating every screen is high effort with no evaluator reporting a failure. Text already scales with browser zoom (NFR-02). Both move to future work.

---

## 1–4. Overview, objectives, scope, users

Same as v1.0 §1–4, except for these scope changes:

| Moved into scope in v2.0 | Still out of scope |
|---|---|
| Image attachments (CH-01) | Login and accounts (CH-17) |
| Customer close/reopen of resolved tickets (CH-04) | Real money, GCash integration |
| Full Cash in demo flow (CH-07) | Push/SMS, hosted copy (CH-03, CH-16) |
| | Tagalog, larger-text mode (CH-18, CH-19) |

## 5. Functional requirements

### 5.1 Customer — support tickets

| ID | Requirement |
|---|---|
| FR-01 | The app opens as one preset demo customer. No sign-up or login. |
| FR-02 | Support center shows My tickets with counts, the categories with an example each, and common questions. |
| FR-03 ▲ | Three-step form: (1) category, (2) details, (3) review. When a category is chosen from the Support center, step 1 shows as completed, with "Category: … · Change" **[CH-11; Portal PT-D1]**. |
| FR-04 ▲ | Seven categories: Cash in · Send money · Bills and payments · **Merchant payment or refund** · Account and verification · Unauthorized transaction · Something else **[CH-15; No UI/UX NU-W2, NU-N2]**. |
| FR-05 ▲ | Details: Subject (required), What happened (required), Transaction details (optional, labelled "Recommended" with an example for transaction categories **[CH-12; Portal PT-D2]**), and **Photos: up to 3 images** (JPG, PNG or WebP, 5 MB each) with preview and remove **[CH-01; Academic Key AK-W1, Solo Mission SM-S2, Portal PT-N1, No UI/UX NU-N1]**. |
| FR-06 | Errors under each field; Back keeps input; draft kept on the device. |
| FR-07 | Review with Edit links; Submit locks and shows progress. Attached photos appear in the review. |
| FR-08 | Confirmation with reference, Copy and "Track this ticket". |
| FR-09 | My tickets: search, stage filters with counts, rows with stage pill. |
| FR-10 ▲ | Ticket page as in v1.0. The reply box also accepts up to 3 images, and photos show in the activity for both sides **[CH-01; Academic Key AK-W1, Portal PT-S1]**. |
| FR-11 ▲ | Tracker as in v1.0, plus: the current stage shows how long the ticket has been in it, and each upcoming stage has one plain sentence of what happens there. No estimated times **[CH-05; Portal PT-N2, PT-S2]**. |
| FR-12 | "Action needed" and a banner on information requests; reply returns the ticket to In progress. |
| FR-13 ▲ | The Help badge shows visible text, e.g. "2 updates", not only a number **[CH-10; Portal PT-S5, PT-D3]**. |
| FR-14 | Report from an Activity receipt with details pre-filled. |
| FR-15 | Home shows the live ticket stage. |
| FR-16 ＋ | When a ticket changes stage or support replies, the customer sees a toast on any screen and an item in Inbox **[CH-03; Portal PT-S3, No UI/UX NU-S2]**. |
| FR-17 ＋ | A resolved ticket asks "Was this resolved?". **Yes** closes it. **No** asks for a short reason and reopens it to In progress **[CH-04; Solo Mission SM-S1, No UI/UX NU-S3]**. |

### 5.2 Support console

| ID | Requirement |
|---|---|
| FR-20 – FR-25 | Same as v1.0. FR-21 also shows the customer's photos. |
| FR-26 ▲ | The console is no longer in the customer sidebar or Profile. A single "Staff view (for testers)" switch sits in the same place at every screen width. It asks for confirmation, and the console shows a distinct "Staff view — demo" header. The test guide links to `/support` directly **[CH-06; Academic Key AK-D1, Solo Mission SM-N2, No UI/UX NU-D4]**. |

### 5.3 Wallet demonstration screens

| ID | Requirement |
|---|---|
| FR-30 ▲ | Balance card as in v1.0, but the flip control is a labelled "Card details" button, not a bare rotate icon **[CH-08; Academic Key AK-N1]**. |
| FR-31 ▲ | Every demonstration tile and page carries a visible "Demo" tag **[CH-07; Portal PT-D4, No UI/UX NU-D2]**. **Cash in** becomes a full flow: method → amount → review → sample receipt **[CH-07; Solo Mission SM-N1]**. Other services still end in a sheet. |
| FR-32 – FR-37 | Same as v1.0. FR-35 no longer holds the Support console link (see FR-26). |
| FR-38 ▲ | Study notice as in v1.0, but the tester's agreement is stored by the server, so it does not reappear after a restart or port change **[CH-13; Portal PT-S4]**. |
| FR-39 ＋ | Invest has "What do the risk levels mean?", a short plain explanation for someone starting with ₱50, marked as sample information, not advice **[CH-09; Academic Key AK-S1]**. |

## 6. Business rules

| ID | Rule |
|---|---|
| BR-01 ▲ | Transitions as in v1.0, plus customer actions from `resolved`: confirm → `closed`; reopen (with reason) → `in_progress` **[CH-04]**. |
| BR-02 ▲ | Support changes stages. The customer can (a) return a ticket to In progress by replying to an information request, and (b) confirm or reopen a resolved ticket **[CH-04]**. |
| BR-03 | Unchanged and reaffirmed: the tracker shows only recorded times, and nothing is estimated (see CH-05). |
| BR-04 ▲ | Validation as in v1.0. Category comes from the **seven** options **[CH-15]**. Images: JPG, PNG or WebP only, at most 5 MB each, at most 3 per message, checked in the form and on the server **[CH-01]**. |
| BR-05 ▲ | A ticket or message and its photos are saved together or not at all **[CH-01]**. |
| BR-06 ▲ | The seeded ID-photo ticket now asks for "a clearer photo" and says to use a sample image, never a real ID **[CH-01; Academic Key AK-W1]**. |
| BR-07 ▲ | As in v1.0, plus: the photo picker reminds testers not to upload real IDs or personal documents **[CH-01]**. |

## 7. Non-functional requirements

| ID | Requirement |
|---|---|
| NFR-01 – NFR-04, NFR-06, NFR-07 | Same as v1.0. |
| NFR-05 ▲ | Windows one-click start as in v1.0. The test guide adds Mac and Linux steps (Node 24, `node app/server.js --open`) **[CH-16; No UI/UX NU-D1]**. |
| NFR-08 ▲ | **Live updates:** while a ticket page, My tickets, the Help badge or the support queue is open, a change made on the other side appears within 5 seconds with no user action **[CH-02; Solo Mission SM-W1, No UI/UX NU-S1]**. |
| NFR-09 ＋ | Touch: hover styles apply only to devices that hover with a fine pointer. Scrolling lists have bottom padding so the raised QR button never covers content **[CH-14; Solo Mission SM-D1, SM-D2, No UI/UX NU-D3]**. |

## 8–12. Information architecture, flows, data, design, technology

Same as v1.0 §8–12, with these changes:

- **IA:** `/support` is reached through the Staff view switch, not the customer navigation (FR-26). The Cash in service page becomes a multi-step flow (FR-31).
- **Flows:** *Submit* gains an optional "add photos" step inside step 2. *Track* gains "Was this resolved? → Yes (closed) / No (reopened)".
- **Data:** new table `attachments` (`id`, `event_id` → ticket_events, `file_name`, `mime_type`, `size_bytes`, `path`, `created_at`). Files are saved under `app/data/uploads`. `ticket_events.type` gains `customer_confirmed` and `customer_reopened`. Study consent moves to `settings`.
- **API:** `POST /api/tickets` and `POST …/messages` accept images. New `GET /api/attachments/:id`, `POST /api/tickets/:reference/confirm` and `…/reopen`, and a live-update channel (server-sent events, or polling every 5 s as a fallback).

## 13. Verification plan for v2.0

| Change | Check |
|---|---|
| CH-01 | Server tests: wrong file type and over-size files refused; ticket and photos saved together. Browser: attach, review, submit, photo visible on both sides. |
| CH-02 | Browser: a support change appears on an open customer ticket within 5 s. |
| CH-04 | Server tests: confirm → closed, reopen → in progress, and both refused unless the ticket is resolved. |
| CH-06, CH-10, CH-11, CH-14 | Screenshots at 360 px and 1280 px, both themes. |
| All | Existing 9 server tests, 6 web tests and 19 end-to-end steps still pass. |
| Evaluation | Re-test with the same groups, using the same rating question, to compare against the 3.7 mean. |

## 14. Constraints, risks and known limitations

- No login (CH-17 deferred). The Staff view switch reduces mistakes but is not security.
- One-click start remains Windows only. Mac and Linux need Node 24 (CH-16).
- Uploaded images are stored unencrypted on the tester's own computer, which is acceptable only because testers are told to use sample images (BR-07).
- Bills, Load and the other services still end in a demonstration sheet (CH-07).
- No stage time estimates, by decision (CH-05).
- ~~Updates appear only on reopen or refocus.~~ Resolved by CH-02.
- ~~A tapped row can stay highlighted on touch screens.~~ Resolved by CH-14.

## 15. Future work after v2.0

Login with customer and staff roles (CH-17) · Hosted copy with per-visitor sandbox (CH-16) · Push/SMS notifications (CH-03) · Full Bills and Load flows (CH-07) · Tagalog/Taglish (CH-18) · Larger-text mode (CH-19) · Stage time estimates once real data exists (CH-05) · Ticket assignment and internal notes.

---

## Appendix A — Original evaluator comments (verbatim)

Reproduced exactly as submitted, including spelling and punctuation. Comment IDs are given in Appendix B.

### A.1 Academic Key

| Feedback prompt | Response |
|---|---|
| I WANT... | I want a way to attach or upload a new photo directly in the "Your reply" box on the ticket tracker, especially since the sample ticket asks the user to retake their ID photo. |
| I NEED... | I need a clearer sign that the balance card can be flipped to see the card details and "Lock card" button, because the small circular arrow in the corner just looks like a refresh balance icon. |
| I WISH... | I wish the Invest screen had a short, simple explanation of what low-, medium-, and high-risk mean for people who are just starting out with ₱50. |
| I DON'T LIKE... | I don’t like how the "Support console" button is sitting right on the main user sidebar, since it feels out of place to have an admin ticket queue mixed into the regular customer menu. |
| Overall rating (1 = Very Difficult, 5 = Very Easy) | RATE = 3 |

### A.2 Solo Mission

| Feedback prompt | Response |
|---|---|
| I WANT... | I want the ticket tracker to update live. Right now, when support moves my ticket to a new stage, I only see it after I reopen the screen or switch back to the tab. Since tracking a ticket like a parcel is the app's main idea, the status should change on its own. |
| I NEED... | I need full flows for common services like Cash In, Bills and Load. Right now they end in a short sheet, so they feel unfinished next to the ticket screens. I also need the Support console to be easier to find on mobile. It's hidden under Profile, and testers may miss it without the guide. |
| I WISH... | I wish there were a one-tap way to confirm a resolved ticket or ask to reopen it, and a way to attach a screenshot when reporting a problem. A Tagalog/Taglish option and a larger-text, simpler mode would also help more Filipino users, especially seniors. |
| I DON'T LIKE... | I don't like that the raised QR button covers part of the list behind it on phones. I also don't like that rows stay highlighted after I tap them on a touchscreen. Both small glitches make the app feel less polished. |
| Overall rating | (no rating given) |

### A.3 Portal

| Feedback prompt | Response |
|---|---|
| I WANT... | I want to report a missing cash in quickly and know that support received it. I also want to see where my ticket is without having to message support to ask. |
| I NEED... | I need a way to attach evidence such as a screenshot of the receipt or a photo of my ID. Task 5 could not be completed because the ticket form only has text fields (Subject, What happened, Transaction details), and one demo ticket is about a rejected ID photo. I also need to know how long each stage usually takes, since the tracker only shows "Upcoming" with no estimate. |
| I WISH... | I wish I could upload a photo or file in the ticket and in my reply to support. I wish the tracker showed an estimated time for each stage, and that I got a notification when the ticket moves. I wish the first screen did not open with a study-notice pop-up that I have to dismiss every time. I wish the Help badge (the red "2") said what it counts, for example "2 updates". |
| I DON'T LIKE... | The step counter says "Step 2 of 3" as soon as I pick a category from Help, so I never see Step 1 and the numbering feels off. The "Transaction details" field is optional but looks like it matters for a missing cash in, and the hint is easy to miss. The Help badge is unlabeled. Several service pages (Savings, Invest, Load) are demonstrations only, so I cannot tell at a glance which parts really work. |
| Overall rating | 4 — Submitting a ticket took 3 short steps with a review screen, a reference number with a copy button, and a "Track this ticket" button. The tracker with dates and times for each stop is clear and easy to follow. It loses one point because there is no way to attach evidence and no time estimates. |

### A.4 No UI/UX (submission 1)

| Feedback prompt | Response |
|---|---|
| I WANT... | We want to report a problem and follow it step by step. The 3-step ticket form and the tracker with a timestamp per stage worked well (Visibility of System Status, Goal-Gradient Effect). We also want a clear Return/Refund option for wrong or damaged items. Right now the categories are only e-wallet ones, so we had to choose “Other” (Match Between System and the Real World). |
| I NEED... | We need a way to attach a photo as proof. The ticket form only accepts typed text, so Scenario 5 couldn’t be completed (Tesler’s Law). The user has to describe the damage in words when the system could take a photo. We also need to know what information to include, because the hints are written for wallet problems, not returns (Help and Documentation). Shopping apps usually give a return reason and photo upload, and CashG has neither (Jakob’s Law). |
| I WISH... | We wish the tracker updated live. A change from support only shows after reopening the screen or returning to the tab (Visibility of System Status). We also wish for notifications when support replies, and a “Was this resolved?” button to reopen a ticket (User Control and Freedom). |
| I DON'T LIKE... | The prototype only runs on Windows through a downloaded .bat file, so phones and Macs can’t test it. Most pages (Send, Activity, Inbox) are demonstrations, so only the ticket flow can really be tested. A tapped row stays highlighted on touch screens, and the raised QR button covers part of the list on phones (Consistency and Standards). The Support console has no login, so any customer could act as an agent (Error Prevention). |
| Overall rating | Rating: 4/5. Very easy once it’s running. The missing evidence upload and the setup are the main gaps. |

### A.5 No UI/UX (submission 2, duplicate)

| Feedback prompt | Response |
|---|---|
| I want | I want to report a problem and follow it step by step. The 3-step ticket form and the tracker with a timestamp per stage worked well (Visibility of System Status, Goal-Gradient Effect). I also want a clear Return/Refund option for wrong or damaged items. Right now the categories are only e-wallet ones, so I had to choose "Other" (Match Between System and the Real World). |
| I need | I need a way to attach a photo as proof. The ticket form only accepts typed text, so scenario 5 couldn't be completed (Tesler's Law) the user has to describe damage in words when the system could take a photo. I also need to know what information to include. The hints are written for wallet problems, not returns (Help and Documentation). Shopping apps usually give a return reason and photo upload, and CashG has neither (Jakob's Law). |
| I wish | I wish the tracker was updated live. A change from support only shows after reopening the screen or returning to the tab (Visibility of System Status). I also wish for notifications when support replies, and a "Was this resolved?" button to reopen a ticket (User Control and Freedom). |
| I don't like | The prototype only runs on Windows through a downloaded .bat file, so phones and Macs can't test it. Most pages (Send, Activity, Inbox) are demonstrations, so only the ticket flow can really be tested. A tapped row stays highlighted on touch screens, and the raised QR button covers part of the list on phones (Consistency and Standards). The Support console has no login, so any customer could act as an agent (Error Prevention). |
| Overall rating | Rating: 4/5. Very easy once it's running. The missing evidence upload and the setup are the main gaps. |

---

## Appendix B — Comment register

Each comment is split into single points. The excerpt column quotes Appendix A. Every point leads to a change, a Keep, or a stated reason.

| ID | Group | Prompt | Point (excerpt from Appendix A) | Verified in code? | Change | Decision |
|---|---|---|---|---|---|---|
| AK-W1 | Academic Key | I want | "attach or upload a new photo directly in the "Your reply" box … the sample ticket asks the user to retake their ID photo" | Yes: no upload; seeded ticket asks about the ID photo | CH-01 | Adopt |
| AK-N1 | Academic Key | I need | "the small circular arrow in the corner just looks like a refresh balance icon" | Yes: rotate icon (`Wallet.jsx:239`) | CH-08 | Adopt |
| AK-S1 | Academic Key | I wish | "explanation of what low-, medium-, and high-risk mean … starting out with ₱50" | Yes: labels only | CH-09 | Adopt |
| AK-D1 | Academic Key | I don't like | ""Support console" button is sitting right on the main user sidebar" | Yes (`App.jsx:241`) | CH-06 | Adapt |
| AK-R | Academic Key | Rating | "RATE = 3" | — | A.1 | Recorded |
| SM-W1 | Solo Mission | I want | "I want the ticket tracker to update live" | Yes (known limit, NFR-08) | CH-02 | Adopt |
| SM-N1 | Solo Mission | I need | "full flows for common services like Cash In, Bills and Load" | Yes | CH-07 | Adapt (Cash in only) |
| SM-N2 | Solo Mission | I need | "Support console to be easier to find on mobile. It's hidden under Profile" | Yes (`Wallet.jsx:713`) | CH-06 | Adapt |
| SM-S1 | Solo Mission | I wish | "a one-tap way to confirm a resolved ticket or ask to reopen it" | Yes: support-only today | CH-04 | Adopt |
| SM-S2 | Solo Mission | I wish | "a way to attach a screenshot when reporting a problem" | Yes | CH-01 | Adopt |
| SM-S3 | Solo Mission | I wish | "A Tagalog/Taglish option" | — | CH-18 | Defer |
| SM-S4 | Solo Mission | I wish | "a larger-text, simpler mode" | — | CH-19 | Defer |
| SM-D1 | Solo Mission | I don't like | "the raised QR button covers part of the list behind it on phones" | Yes (known, `06-evaluation.md`) | CH-14 | Adopt |
| SM-D2 | Solo Mission | I don't like | "rows stay highlighted after I tap them on a touchscreen" | Yes (`styles.css:292`) | CH-14 | Adopt |
| PT-W1 | Portal | I want | "report a missing cash in quickly and know that support received it" | Met by FR-03–FR-08 | A.3 | Keep |
| PT-W2 | Portal | I want | "see where my ticket is without having to message support" | Met by FR-11 | A.3 | Keep |
| PT-N1 | Portal | I need | "a way to attach evidence … Task 5 could not be completed" | Yes. Task numbering [TBC] (A.1 note 2) | CH-01 | Adopt |
| PT-N2 | Portal | I need | "how long each stage usually takes" | Yes: no estimate, by rule BR-03 | CH-05 | Adapt |
| PT-S1 | Portal | I wish | "upload a photo or file in the ticket and in my reply" | Yes | CH-01 | Adopt (images only; other files declined to keep it simple) |
| PT-S2 | Portal | I wish | "the tracker showed an estimated time for each stage" | Yes | CH-05 | Adapt (numeric estimate declined) |
| PT-S3 | Portal | I wish | "a notification when the ticket moves" | Yes: badge only | CH-03 | Adapt |
| PT-S4 | Portal | I wish | "study-notice pop-up that I have to dismiss every time" | Partly: shown once per browser storage; likely reappears on port change | CH-13 | Investigate |
| PT-S5 | Portal | I wish | "the Help badge (the red "2") said what it counts" | Yes: visible number only (`App.jsx:175`) | CH-10 | Adopt |
| PT-D1 | Portal | I don't like | ""Step 2 of 3" as soon as I pick a category from Help" | Yes (`Tickets.jsx:134`) | CH-11 | Adopt |
| PT-D2 | Portal | I don't like | ""Transaction details" field is optional but looks like it matters" | Yes | CH-12 | Adapt |
| PT-D3 | Portal | I don't like | "The Help badge is unlabeled" | Yes | CH-10 | Adopt |
| PT-D4 | Portal | I don't like | "cannot tell at a glance which parts really work" | Yes | CH-07 | Adopt (Demo tag) |
| PT-R | Portal | Rating | "4 … no way to attach evidence and no time estimates" | — | A.1 | Recorded |
| NU-W1 | No UI/UX | I want | "The 3-step ticket form and the tracker with a timestamp per stage worked well" | — | A.3 | Keep |
| NU-W2 | No UI/UX | I want | "a clear Return/Refund option for wrong or damaged items" | Yes: 6 wallet categories | CH-15 | Adapt |
| NU-N1 | No UI/UX | I need | "a way to attach a photo as proof … Scenario 5 couldn't be completed" | Yes. Scenario numbering [TBC] | CH-01 | Adopt |
| NU-N2 | No UI/UX | I need | "the hints are written for wallet problems, not returns" | Yes | CH-15 | Adapt |
| NU-S1 | No UI/UX | I wish | "the tracker updated live" | Yes | CH-02 | Adopt |
| NU-S2 | No UI/UX | I wish | "notifications when support replies" | Yes | CH-03 | Adapt |
| NU-S3 | No UI/UX | I wish | "a "Was this resolved?" button to reopen a ticket" | Yes | CH-04 | Adopt |
| NU-D1 | No UI/UX | I don't like | "only runs on Windows through a downloaded .bat file" | Yes | CH-16 | Adapt partly / Defer |
| NU-D2 | No UI/UX | I don't like | "Most pages (Send, Activity, Inbox) are demonstrations" | Yes, by design | CH-07 | Adapt |
| NU-D3 | No UI/UX | I don't like | "A tapped row stays highlighted … the raised QR button covers part of the list" | Yes | CH-14 | Adopt |
| NU-D4 | No UI/UX | I don't like | "The Support console has no login, so any customer could act as an agent" | Yes, by design (v1.0 §3) | CH-06, CH-17 | Adapt / Defer |
| NU-R | No UI/UX | Rating | "Rating: 4/5. Very easy once it's running." | — | A.1 | Recorded |

**Totals:** 40 points from 4 groups. Adopt 18 · Adapt 13 · Defer 2 · Investigate 1 · Keep 3 · Ratings recorded 3 (Solo Mission gave no rating). Points with two decisions are counted under the first.
