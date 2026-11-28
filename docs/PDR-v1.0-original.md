# CashG — Product Design and Requirements Document (PDR)

| | |
|---|---|
| **Version** | 1.0 — Original (baseline) |
| **Status** | Frozen. This is the PDR of the MVP as built, **before** peer evaluation. It contains no evaluator comments. |
| **Date** | 29 November 2026 (describes the build at commit `22f79da`) |
| **Revised version** | [PDR v2.0 — Revised after peer evaluation](PDR-v2.0-revised.md) |

Every requirement has an ID (`FR-`, `NFR-`, `BR-`). The revised PDR refers to these IDs, so a reader can compare any requirement before and after evaluation.

---

## 1. Product overview

CashG is a redesign concept for a GCash-inspired Philippine e-wallet, built as an academic demonstration for a university UI/UX course. It is not affiliated with GCash and uses its own name, logo, palette and icons.

The MVP has two parts:

- **Working:** a support-ticket system. A customer submits a concern, gets a reference number, and follows the ticket on a parcel-style tracker. A support console moves the ticket through its stages. Everything is saved in a real database.
- **Demonstration:** the wallet screens (Home, services, Send money, Activity, Inbox, Profile). They use sample data, respond to every tap, and move no money.

### 1.1 Problem statement

E-wallet users who report a problem usually get no clear confirmation, a vague "pending" status, and no way to see progress without contacting support again. CashG tests whether a ticket that shows **every stage it has passed, with the real time of each**, reduces that uncertainty.

## 2. Objectives and success measures

| # | Objective | Success measure |
|---|---|---|
| O1 | Submit a ticket and receive a reference in one short guided flow | Task completion; time to submit |
| O2 | Show at a glance where a ticket is, without contacting support | Participant names the current stage in 5 seconds |
| O3 | Let support move a ticket through its lifecycle, with every change recorded | Invalid stage jumps refused; every change in the history |
| O4 | Show how UX laws and heuristics improve the wallet, with reasoning visible | Design notes present on every screen |
| O5 | Run on a classmate's Windows laptop with no installation | Starts from a fresh download with one double-click |
| O6 | Give the group honest evaluation materials | Test kit, SUS, Clarity, accessibility checklist |

## 3. Scope

| In scope (MVP) | Out of scope (by decision) |
|---|---|
| Ticket submission, reference, tracking, messages, support console | Login and accounts |
| Redesigned demo wallet screens and 14 service pages | Real money, real payments, any GCash integration |
| Light, dark and match-device themes; design notes | Attachments, ticket assignment, charts |
| One-click start on Windows; offline use | Hosted online copy; mobile app stores |

## 4. Users

| | Customer | Support staff |
|---|---|---|
| Needs | Report a problem fast; know it was received; know what happens next | See what is new; understand a concern quickly; update with few clicks |
| Frustrations | Long forms, no confirmation, silence, a vague "pending" | Incomplete tickets, scattered context, repeat contacts |
| Goals | Concern resolved with little effort | Accurate, traceable handling |

**Preliminary personas (assumptions, not yet validated):**

- **Mika, 21, student.** Daily e-wallet user on a mid-range Android phone. A cash in did not arrive.
- **Tito Ben, 52, store owner.** Lower digital confidence, prefers larger text and plain language.
- **Carla, 27, support agent.** Works through many tickets per shift on a laptop.

Evaluators are classmates from other groups. Each runs their own copy and plays both roles.

## 5. Functional requirements

### 5.1 Customer — support tickets (working)

| ID | Requirement |
|---|---|
| FR-01 | The app opens as one preset demo customer. No sign-up or login. |
| FR-02 | The Support center (`/help`) shows a My tickets entry with counts, six categories with an everyday example each, and common questions. |
| FR-03 | New ticket (`/help/new`) is a three-step form: (1) category, (2) details, (3) review. A progress bar shows the step. Choosing a category from the Support center opens the form at step 2. |
| FR-04 | Categories: Cash in · Send money · Bills and payments · Account and verification · Unauthorized transaction · Something else. |
| FR-05 | Details fields: Subject (required), What happened (required), Transaction details (optional). Each category shows its own hint. Text only. |
| FR-06 | Errors appear under each field when it is left; Back keeps what was typed; an unfinished ticket is kept as a draft on the device. |
| FR-07 | Review shows a summary with an Edit link per item. Submit locks the button and shows progress. |
| FR-08 | Confirmation shows the reference (`TKT-<year>-<6 digits>`) with a Copy button and a "Track this ticket" button. |
| FR-09 | My tickets (`/help/tickets`): search by reference or subject; filter chips by stage with counts; rows show subject, reference, category, dates and a stage pill. |
| FR-10 | Ticket page (`/help/tickets/:reference`): stage as the title, reference with copy, tracker, action banner, resolution note, the concern, activity, and a reply box. |
| FR-11 | Tracker: vertical list. Done stage = filled check and recorded time. Current = ringed mark with "Now". Upcoming = hollow, no time. "Waiting for you" appears only if it happened. |
| FR-12 | When support asks for information, the ticket shows "Action needed" and a banner; the customer's reply moves it back to In progress. |
| FR-13 | The Help navigation item shows a badge with the number of tickets updated since the customer last opened them. |
| FR-14 | A problem can be reported from an Activity receipt with transaction details pre-filled. |
| FR-15 | Home shows the customer's live ticket stage. |

### 5.2 Support console (working)

| ID | Requirement |
|---|---|
| FR-20 | Ticket queue (`/support`): counts per stage, a line stating how many are new, search, filter chips, table on desktop and stacked rows on phones. |
| FR-21 | Support ticket page (`/support/:reference`): the concern and full history on the left; next-step buttons and a preview of the customer's tracker on the right. |
| FR-22 | Only valid next stages are offered (see BR-01). |
| FR-23 | A message composer labelled "Visible to the customer". |
| FR-24 | Asking for information and resolving both require a note the customer can read. Close asks for confirmation. |
| FR-25 | Reset demo data, with confirmation. |
| FR-26 | The console is reached from the customer sidebar (desktop) and from Profile (phones). It is an open link, with no login. |

### 5.3 Wallet demonstration screens

| ID | Requirement |
|---|---|
| FR-30 | Home: balance card (show/hide balance; tilts to pointer; flips to show the back with card details and a "Lock card" button, using a small rotate icon), four main actions, recent activity, ticket stage, services. |
| FR-31 | All services (`/services`) and 14 service pages (`/services/:id`): Scan QR, Savings, Invest, Bills, Load and others. Each looks real and states that nothing was charged or sent. Cash in, Bills, Load and similar end in a short demonstration sheet. |
| FR-32 | Send money (`/send`): a demo flow with amount and review. |
| FR-33 | Activity (`/activity`): transactions grouped by day, each with a receipt. |
| FR-34 | Inbox (`/inbox`): demo notices plus real ticket updates. |
| FR-35 | Profile (`/profile`): settings, theme choice, and the Support console link on phones. |
| FR-36 | Design notes: a lightbulb on every screen opens the questions behind its design and highlights the part of the screen each one explains. |
| FR-37 | Themes: light, dark, match device. |
| FR-38 | Study notice: when analytics is configured, a "Before you start" sheet explains the Microsoft Clarity recording; recording starts only after the tester agrees. |

## 6. Business rules

| ID | Rule |
|---|---|
| BR-01 | Stage transitions: `submitted → received → under_review → in_progress → resolved → closed`; `under_review` or `in_progress → waiting_for_customer → in_progress`; `resolved → in_progress` (reopen). `closed` accepts nothing. Defined once in `app/server.js`; the interface reads it from `/api/meta`. |
| BR-02 | Only support changes stages. The customer's only stage effect is that a reply to an information request returns the ticket to In progress. |
| BR-03 | The tracker is drawn only from recorded events. A stage that has not happened has no time. Nothing is estimated. |
| BR-04 | Validation, checked in the form and again on the server: subject 5–100 characters, description 20–2000, transaction details 0–300, category from the six fixed options. |
| BR-05 | A ticket and its first event are saved together or not at all. |
| BR-06 | Four seeded tickets are flagged as demo records and labelled on screen. One of them asks the customer about a rejected ID photo. |
| BR-07 | No MPIN, one-time code, password or real financial detail is requested anywhere. |

## 7. Non-functional requirements

| ID | Requirement |
|---|---|
| NFR-01 | Responsive from a 360 px phone to a desktop monitor, with a layout made for each width. |
| NFR-02 | WCAG 2.2 AA target: landmarks, one `h1` per screen, labelled fields, visible focus, skip link, status never by colour alone, errors announced. |
| NFR-03 | Tickets survive refresh, closing the browser and restarting the app. |
| NFR-04 | Fully offline: fonts and icons bundled. (Clarity is optional and needs internet.) |
| NFR-05 | Windows one-click start: `Start CashG.bat` downloads a checksum-verified private copy of Node on first run. |
| NFR-06 | The server accepts connections only from the computer it runs on. |
| NFR-07 | Interface motion under 300 ms, ease-out, switched off for reduced-motion users. |
| NFR-08 | Updates from support appear when a screen is opened or the tab regains focus (not live). |

## 8. Information architecture

```
Customer  (bottom nav on phones · sidebar on desktop: Home · Activity · Help · Inbox · Profile)
  /                          Home
  /services, /services/:id   All services and service pages (demo)
  /send                      Send money (demo)
  /activity                  Activity (demo)
  /inbox                     Inbox (demo + real ticket updates)
  /profile                   Profile and settings
  /help                      Support center
  /help/new                  New ticket (3 steps)
  /help/tickets              My tickets
  /help/tickets/:reference   Ticket page and tracker
Support
  /support                   Ticket queue
  /support/:reference        Ticket management
```

## 9. Key user flows

- **Submit:** Help → category → details → review → submit → confirmation → Track this ticket.
- **Track:** badge → My tickets → ticket → tracker → (if asked) reply → back to In progress.
- **Support:** queue → ticket → Acknowledge → Start review → Start working → (Ask for information ↔ reply) → Resolve with note → Close.

## 10. Data model and API

| Table | Columns |
|---|---|
| `tickets` | `id`, `reference` (unique), `category`, `subject`, `description`, `details`, `status`, `resolution_note`, `is_demo`, `created_at`, `updated_at`, `customer_seen_at` |
| `ticket_events` | `id`, `ticket_id` → tickets, `actor` (customer/support), `type` (status_change/message), `from_status`, `to_status`, `body`, `created_at` |
| `settings` | `key`, `value` |

| Method | Path | Purpose |
|---|---|---|
| GET | `/api/meta` | Categories, statuses, transitions, note rules, analytics ID |
| GET | `/api/tickets` | List tickets with unread flag |
| POST | `/api/tickets` | Create a ticket |
| GET | `/api/tickets/:reference` | One ticket with its events |
| POST | `/api/tickets/:reference/seen` | Mark as seen by the customer |
| POST | `/api/tickets/:reference/status` | Change stage (support) |
| POST | `/api/tickets/:reference/messages` | Add a message (customer or support) |
| POST | `/api/reset` | Restore demo data |

## 11. Design system and UX principles

- **Colour:** one brand blue (`#1d5fd6`); neutral grounds; green, amber and red only for meaning, always with an icon. Tokens in `web/src/styles.css` with light and dark values.
- **Type:** Manrope, bundled; tabular figures on numbers.
- **Shape:** 20 px cards, 10 px inputs, pill buttons and chips.
- **Principles applied:** Jakob's Law, Hick's Law, Fitts's Law, progressive disclosure, Von Restorff, Doherty Threshold, Gestalt, Nielsen heuristics 1, 3, 5, 6, 9 and 10, Norman's feedback and constraints, Shneiderman's closure, aesthetic–usability. Full matrix in `docs/01-planning-report.md` §13 and `docs/04-ux-laws-applied.md`.

## 12. Technology and architecture

React + Vite, Tailwind CSS with a token stylesheet, React Router, Motion, Lucide icons; one Node server file using built-in modules only; SQLite through Node's built-in module; Node's built-in test runner.

```
Start CashG.bat
  └─ node.exe runs app/server.js  (this computer only)
       ├─ serves the built interface from app/public
       ├─ /api/...  ticket rules and validation
       └─ app/data/cashg.db  (SQLite)
```

## 13. Verification at baseline

| Check | Result |
|---|---|
| `node --test app/server.test.js` (lifecycle, validation, references, restart, reset) | 9 of 9 pass (re-run 29 Nov 2026) |
| `npm test` in `web` (tracker, search, dates) | 6 of 6 pass (17 Nov 2026) |
| `node scripts/e2e.mjs` (19 browser steps) | 19 of 19 pass (17 Nov 2026) |
| Contrast, 21 pairs, both themes | All WCAG AA (17 Nov 2026) |

## 14. Constraints, risks and known limitations

- No login: one preset customer, and the Support console is an open link.
- One-click start is Windows only; Windows may warn about the downloaded script.
- Support changes reach the customer only when a screen is reopened or refocused.
- Several service flows end in a short demonstration sheet.
- Node's built-in SQLite module is labelled "release candidate".
- On touch screens a tapped row can stay highlighted.
- Personas and journey emotions are assumptions until tested.

## 15. Planned future work (at baseline)

Live tracker updates; "Was this resolved?" with reopen; screenshot attachments; full Cash in, Bills and Load flows; Tagalog/Taglish wording; a larger-text mode; login with roles; ticket assignment; a hosted copy; push or SMS notifications.

## Glossary

| Term | Meaning |
|---|---|
| Ticket | A customer's recorded concern, identified by a `TKT-` reference |
| Stage | One step of the ticket lifecycle (Submitted, Received, Under review, In progress, Waiting for you, Resolved, Closed) |
| Tracker | The vertical list of stages on the ticket page |
| Demo / demonstration | A screen that looks and responds like the real thing but uses sample data and moves no money |
