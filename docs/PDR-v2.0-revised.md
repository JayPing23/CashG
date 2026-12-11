# CashG — Product Design and Requirements Document (PDR)

| | |
|---|---|
| **Project** | CashG: an academic redesign concept for a Philippine e-wallet, centred on a trackable support ticket |
| **Document** | Product Design and Requirements Document (PDR) |
| **Version** | 2.0 — Revised after peer evaluation |
| **Status** | Draft for team review. The decisions in chapter 19 become final once the team confirms them. |
| **Date** | 29 November 2026 |
| **Baseline** | PDR v1.0 — Original (describes commit `22f79da`) |
| **Evaluators** | Academic Key, Solo Mission, Portal, No UI/UX |

## 1. Introduction

### 1.1 Purpose of this document

This is the revised edition of the PDR. It records what CashG is, who it is for, what it must do and how well it must do it, after the changes agreed from four peer evaluations. The original edition, PDR v1.0, describes the minimum viable product (MVP) exactly as it was evaluated, and is kept unchanged for comparison. This edition serves three purposes:

1. It gives the adviser and the evaluating groups one complete reference for the product they are assessing.
2. It shows every change made after evaluation, next to the requirement it alters, with a citation of the comment that prompted it, so each decision can be traced to its source.
3. It records the reasons behind the design, so that later decisions can be judged against the original intent rather than against memory.

### 1.2 Intended readers

| Reader | What they need from this document |
|---|---|
| Course adviser | The scope, the reasoning, and evidence that requirements were met |
| Evaluating groups | What the prototype is meant to do, so that feedback can be matched to a requirement |
| Project team | One agreed description of the product, used when deciding on changes |
| A future developer | Enough detail to rebuild or extend any screen or rule |

### 1.3 Scope of the product

CashG is a redesign concept for a GCash-inspired e-wallet, built for a university UI/UX course. It has two parts:

- **A working support-ticket system.** A customer submits a concern, receives a reference number, and follows the ticket on a parcel-style tracker. A support console moves the ticket through its stages. Everything is stored in a real database and survives a restart.
- **Wallet design demonstrations.** Home, 15 services, Send money, Activity, Inbox and Profile look and respond like a real app, but use sample data and move no money.

CashG is not affiliated with, endorsed by or connected to GCash. It uses its own name, logo, colour palette and icons.

### 1.4 How this document is organised

Sections 2 to 6 explain the background, objectives, scope, users and overall shape of the product. Sections 7 to 9 state the functional requirements screen by screen. Section 10 states the business rules that govern tickets. Sections 11 and 12 describe the data and the programming interface. Section 13 states the quality (non-functional) requirements. Sections 14 to 16 cover design principles, technology and verification. Section 17 lists assumptions, constraints and risks, and section 18 lists planned future work. Chapter 19 reports the peer evaluation and explains every change. References, a glossary and two appendices close the document: Appendix A reproduces the evaluators' original comments word for word, and Appendix B registers each comment with its decision.

### 1.5 Conventions

**Requirement identifiers.** Every requirement has a permanent ID that is never reused:

| Prefix | Meaning | Example |
|---|---|---|
| FR- | Functional requirement: something the product does | FR-05 Ticket details fields |
| BR- | Business rule: a rule the product enforces | BR-01 Stage transitions |
| NFR- | Non-functional requirement: how well the product does it | NFR-02 Accessibility |

Sub-requirements use a decimal suffix (for example FR-05.2). Text in quotation marks is the exact wording shown on screen.

**Priority** follows the MoSCoW method: **Must** (the MVP fails without it), **Should** (important, but the MVP still works without it), **Could** (desirable, not built), **Won't** (excluded by decision).

**Real or demo.** Every screen is labelled either **Working** (real behaviour, saved data) or **Demo** (design demonstration with sample data).

### 1.6 How revisions are marked and cited

This edition keeps the section numbers and requirement IDs of v1.0, so section 7.3 or FR-05 refers to the same topic in both editions. Changes are marked as follows:

- **▲ Revised**: the requirement existed in v1.0 and was changed.
- **＋ New**: the requirement was added in v2.0.
- Unmarked requirements are unchanged from v1.0.

Every change carries an in-text citation in square brackets, in the manner of a review of related literature: the change ID, followed by the group and the comment IDs. For example, [CH-01; Portal PT-N1, No UI/UX NU-N1] means change CH-01, prompted by Portal's comment PT-N1 and No UI/UX's comment NU-N1.

To trace any citation: chapter 19 explains the change and the reasoning; Appendix B lists the comment with its decision; Appendix A gives the comment exactly as the group wrote it.

| Group code | Group | Prompt letter | Feedback prompt |
|---|---|---|---|
| AK | Academic Key | W | I want |
| SM | Solo Mission | N | I need |
| PT | Portal | S | I wish |
| NU | No UI/UX | D | I don't like |
| | | R | Overall rating |

Readers who want only the evaluation and its outcome can go directly to chapter 19.

## 2. Background and problem

### 2.1 Context

GCash is the most widely used e-wallet in the Philippines. Desk research from published sources (section 2.3) shows that its support is reached through a chatbot named Gigi, that a ticket is filed by typing a request into that chat, and that ticket status is found under Profile → Help → Your Conversations, with some updates arriving by email.

### 2.2 Problem statement

Review sites repeatedly describe three frustrations with e-wallet support: being stuck with a chatbot, filing a ticket and hearing nothing afterwards, and slow or unclear handling. Review sites mostly collect unhappy users, so these are recurring themes, not measured rates. Together they point to one underlying problem:

> After a customer reports a problem, they cannot see what is happening to it, so they wait without information or contact support again.

### 2.3 What desk research found

The research was gathered from published sources on 17 November 2026. It is not a hands-on audit of the current GCash app.

| Area | GCash today (per published sources) | What CashG does instead | Principle |
|---|---|---|---|
| Balance | Blue area at the top with a Cash In button | Kept, as a balance card | Jakob's Law |
| Home services | 11 services plus View All | 7 services plus View all | Hick's Law |
| Full service list | 42 functions in seven clusters, some under product names (GSave, GInvest) | 15 services in four groups with plain names (Savings, Invest) and search | Match with the real world |
| Bottom bar | Home, Inbox, Pay QR, Activity, Profile | Home, Activity, QR (raised, centre), Help, Profile; Inbox moves to a bell on Home | Visibility of help |
| Filing a ticket | Through a chatbot conversation | A three-step form: category, details, review | Progressive disclosure; error prevention |
| Ticket status | Under Profile → Help → Your Conversations, plus email | Stage on Home, a badge on Help, and a tracker with the time of every stage | Visibility of system status |
| Waiting on the customer | No stated signal found | "Action needed" mark and a banner on the ticket | Von Restorff effect |

### 2.4 Design hypothesis

If a ticket shows every stage it has passed through, with the real time of each, and makes it obvious when the customer must act, then customers will understand where their concern stands without contacting support again.

## 3. Objectives and success measures

| # | Objective | Why it matters | Success measure | How it is measured |
|---|---|---|---|---|
| O1 | Let a customer submit a ticket and receive a reference in one short guided flow | Long or confusing forms discourage reporting | Task completed without help; time to submit | Usability test tasks 1–3; observation sheet |
| O2 | Show at a glance where a ticket is, without contacting support | This is the core problem (section 2.2) | Participant names the current stage within 5 seconds | Usability test task 5 |
| O3 | Let support move a ticket through its lifecycle, with every change recorded | The tracker can only be truthful if every change is recorded | Invalid jumps are refused; every change appears in the history | Automated tests; test tasks 6–10 |
| O4 | Show how UX laws and heuristics improve the wallet, with the reasoning visible | It is a UI/UX course project, so the reasoning is part of the product | Design notes present on every main screen | Inspection |
| O5 | Run on a classmate's Windows laptop with no installation | Evaluators must be able to test it without help | Starts from a fresh download with one double-click | Fresh-download test |
| O6 | Give the group honest materials to evaluate it | Claims must rest on evidence, not opinion | Test kit, System Usability Scale (SUS), Clarity recordings, accessibility checklist exist | Inspection of `docs/02-usability-test-kit.md` |

## 4. Scope

### 4.1 In scope

| Feature | State | Priority |
|---|---|---|
| Ticket submission, reference number, persistence | Working | Must |
| My tickets, ticket page, tracker, messages | Working | Must |
| Support console with stage changes and messages | Working | Must |
| Information requests with customer reply | Working | Should |
| Search and filters on tickets and on the support queue | Working | Should |
| Update badge on Help | Working | Should |
| Home, All services, 14 service pages, Send money, Activity, Inbox, Profile | Demo | Must (Home); Should (others) |
| Light, dark and match-device themes | Working | Should |
| Design notes on every main screen | Working | Should |
| Reset demo data | Working | Should |
| Optional Microsoft Clarity session recording, with consent | Working when configured | Should |
| One-click start on Windows | Working | Must |
| ＋ Photo attachments on tickets and replies [CH-01] | Working | Must |
| ＋ Live updates and in-app notices [CH-02, CH-03] | Working | Must |
| ＋ Customer confirms or reopens a resolved ticket [CH-04] | Working | Should |
| ＋ Full Cash in demonstration flow [CH-07] | Demo | Should |

### 4.2 Out of scope, and why

| Excluded | Priority | Reason |
|---|---|---|
| Login and accounts | Won't | Each tester runs a private copy and plays both roles. Login would add setup with no benefit to what is being tested. ▲ Still deferred [CH-17]. |
| Real money, real payments, any GCash connection | Won't | Academic prototype; handling money is unsafe and out of the course scope. |
| ~~Attachments on tickets~~ | — | ▲ Moved into scope in v2.0 [CH-01] |
| Ticket assignment, internal notes, charts | Could | Needed only when several agents share a queue. |
| A hosted online copy | Could | Would need hosting, a per-visitor sandbox and approval to publish. ▲ Still deferred [CH-16]. |
| Full flows for Bills and Load | Could | ▲ Cash in moves into scope [CH-07]; Bills and Load remain demonstrations. |

## 5. Users and stakeholders

### 5.1 User classes

| | Customer | Support staff |
|---|---|---|
| Uses | The customer app on a phone or laptop | The support console on a laptop |
| Needs | Report a problem fast; know it was received; know what happens next | See what is new; understand a concern quickly; update it in few clicks |
| Frustrations | Long forms, no confirmation, silence, a vague "pending" | Incomplete tickets, scattered context, repeat contacts |
| Goal | Concern resolved with little effort | Accurate, traceable handling |

### 5.2 Preliminary personas

These personas are assumptions made before research. They guide the design but must be checked against real participants.

- **Mika, 21, student.** Uses an e-wallet daily on a mid-range Android phone. A cash in from her bank has not arrived. *Scenario:* she opens Help, chooses "Cash in", describes the problem, and wants proof that it was received and a clear sense of progress.
- **Tito Ben, 52, store owner.** Lower digital confidence; prefers larger text and plain language. *Scenario:* a bill was charged twice. He needs one obvious next step on every screen and wording he recognises.
- **Carla, 27, support agent.** Works through many tickets per shift on a laptop. *Scenario:* she opens the queue, sees what is new, acknowledges tickets, asks a customer a question, and resolves a ticket with a note.

### 5.3 Stakeholders

| Stakeholder | Interest |
|---|---|
| Project team | Builds the product and decides on changes |
| Course adviser | Assesses the design process, reasoning and evidence |
| Evaluating groups | Test the prototype and give structured feedback |
| Test participants | Complete tasks during usability testing |

## 6. Product overview

### 6.1 The two applications

CashG runs as one web application with two areas:

- **The customer app** (all addresses except `/support`), used as one preset customer.
- **The support console** (`/support`), the staff side, with a deliberately plainer look.

### 6.2 Navigation model

- **Phones:** a bottom bar with Home, Activity, a raised round **QR** button in the centre (opens Scan QR), Help and Profile. Inbox is reached from a bell icon on Home.
- **Desktop:** a left sidebar with the same destinations. ▲ The "Support console" link is removed; staff access is through one "Staff view (for testers)" switch in the same place on every screen size (FR-26) [CH-06; Academic Key AK-D1, Solo Mission SM-N2].
- Every screen has one main heading. On every change of screen, keyboard focus moves to that heading, and the browser tab title becomes "{screen title} | CashG".

### 6.3 Sample customer and data

| Item | Value |
|---|---|
| Name | Bea Navarro (initials "BN") |
| Mobile number | 0917 555 0142 |
| Verification | Verified; member since March 2022 |
| Balance | ₱12,480.50 (an opening amount plus eight sample transactions) |
| Greeting | "Magandang umaga" before 12:00, "Magandang hapon" before 18:00, otherwise "Magandang gabi", followed by ", Bea" |
| Monthly wallet limit | ₱28,450.00 used of ₱100,000.00 |

### 6.4 Disclaimers shown in the product

- Sidebar and footer: "Academic demo. Not affiliated with GCash. No real money moves here."
- Profile footer: "CashG is an academic redesign concept made for a university UI/UX course. It is not affiliated with, endorsed by, or connected to GCash. All names, balances and transactions are sample data."

## 7. Functional requirements: customer support tickets (Working)

### 7.1 Customer identity

**FR-01 (Must).** The app opens as the preset customer Bea Navarro. There is no sign-up, login or password anywhere.

### 7.2 Support center (`/help`)

**FR-02 (Must).** The Support center lets the customer either find an answer or start a ticket.

| Element | Content and behaviour |
|---|---|
| Title and subtitle | "Help" — "Find an answer, or send us a ticket and follow it step by step." |
| My tickets row | Shows "{n} open", plus ", {n} with new updates" when any ticket has unseen changes. Opens My tickets. |
| Finish your ticket row | Shown only when an unsent draft exists. Shows the draft's subject, or "You started a ticket and have not sent it yet." Opens the form with the draft restored. |
| Category list | Heading "What do you need help with?" and one row per category, with its icon, name and everyday example (FR-04). Choosing a row opens the form at step 2 with that category set. |
| Common questions | Heading "Common questions" and five expandable questions (table below). |

| Common question | Answer shown |
|---|---|
| How long does a cash in take to arrive? | Most cash ins arrive within a few minutes. If yours has not arrived after 30 minutes, send us a ticket with the amount and the time and we will trace it. |
| I sent money to the wrong number. What can I do? | Send us a ticket right away with the number and the amount. We will contact the receiver and ask them to return it. We cannot guarantee a return, but acting quickly helps. |
| Why was my bill payment charged twice? | This can happen when a payment is retried on a slow connection. Send us a ticket with the biller and the date, and we will return any duplicate charge. |
| How do I follow my ticket? | Open Help, then My tickets. Each ticket shows a step-by-step tracker with the time of every update, like following a parcel. |
| Will support ever ask for my MPIN or OTP? | No. Nobody from support will ever ask for your MPIN or a one-time code. If someone does, do not share it and report it to us. |

*Rationale:* placing common answers beside the ticket entry applies Nielsen's tenth heuristic (help and documentation): many concerns can be settled without a ticket.

### 7.3 New ticket form (`/help/new`)

**FR-03 (Must) ▲ Revised. Three steps.** The form is split into three steps, each with its own title: (1) "What is this about?", (2) "Tell us what happened", (3) "Check your ticket". A progress bar and the line "Step N of 3" show the position. ▲ When a category is chosen from the Support center, the form opens at step 2 and shows step 1 as completed, with "Category: {name} · Change" above the fields, so that "Step 2 of 3" makes sense to the reader. In v1.0 step 1 was skipped without being shown [CH-11; Portal PT-D1].

*Rationale:* progressive disclosure keeps each step short; the progress bar applies the goal-gradient effect.

**FR-04 (Must) ▲ Revised. Categories.** Step 1 offers ▲ seven categories; "Merchant payment or refund" is added for payments to a store that went wrong [CH-15; No UI/UX NU-W2, NU-N2]. Each shows an everyday example, and each sets its own hint for step 2.

| Category | Icon | Example shown | Hint under "What happened?" |
|---|---|---|---|
| Cash in | Plus | Money you added has not arrived | Tell us where you cashed in from, the amount and the time. |
| Send money | Send | Sent to the wrong number, or a transfer is missing | Tell us the amount, the time and the number you sent to. |
| Bills and payments | Receipt | A bill was charged twice or not posted | Tell us the biller, the amount and the date you paid. |
| ＋ Merchant payment or refund | Shopping bag | Paid a store and the order was wrong or never came | Tell us the store, the amount, the date and what went wrong. A photo helps. |
| Account and verification | User check | Verification, login or profile problems | Tell us what you were trying to do and what you saw on screen. |
| Unauthorized transaction | Shield alert | A transaction you did not make | Tell us the amount and the time. Never share your MPIN or OTP, even with us. |
| Something else | Question mark | Anything that does not fit above | Describe what happened in your own words. |

**FR-05 (Must) ▲ Revised. Details fields (step 2).** The chosen category is shown as a pill with a "Change" button, followed by these fields. ▲ In v1.0 all fields were text only; photos can now be attached [CH-01; Academic Key AK-W1, Solo Mission SM-S2, Portal PT-N1, No UI/UX NU-N1].

| Field | Required | Length | Hint shown | Counter |
|---|---|---|---|---|
| Subject | Yes | 5–100 characters | A short summary, like "Cash in has not arrived". | Yes, "x/100" |
| What happened? | Yes | 20–2000 characters | The category hint (FR-04) | Yes, "x/2000" |
| ▲ Transaction details: "(recommended)" for money categories, "(optional)" for the others [CH-12; Portal PT-D2] | No | 0–300 characters | Amount, date or a transaction reference, with a visible example: "₱1,500, Nov 28, 9:15 AM, ref 1234" | No |
| ＋ Photos (optional) [CH-01] | No | Up to 3 images; JPG, PNG or WebP; 5 MB each | Add a screenshot or a photo. Use sample images only: never upload a real ID. | "x of 3" |

Below the fields, a notice reads: "Never include your MPIN, a one-time code or a password. Support will never ask for them." The step ends with the button "Review ticket".

**FR-06 (Must). Validation and drafts.**

- FR-06.1 Each field is checked when the customer leaves it, and again when "Review ticket" is pressed. The messages are listed in BR-04.
- FR-06.2 If any field has an error, focus moves to the first field with a problem, and its error is announced to screen readers.
- FR-06.3 Back keeps everything that was typed.
- FR-06.4 Anything typed is kept as a draft in the browser for the current session. The step line then adds ". Draft saved on this device." On return, the form restores the draft and says ". We kept your unfinished ticket." The Support center offers "Finish your ticket" (FR-02).

**FR-07 (Must) ▲ Revised. Review (step 3).** A summary lists Category, Subject, What happened, Transaction details ("None given" when blank) and ▲ small previews of any attached photos [CH-01], each with an "Edit" button that returns to the right step. The submit button reads "Submit ticket", changes to "Sending" and locks while the request is in progress (so it cannot be sent twice), and reads "Try again" after a failure. A failure is shown in a notice headed "Your ticket was not sent", with the reason. If the server rejects a field, the form returns to step 2 with the error under that field.

**FR-08 (Must). Confirmation.** On success the screen is titled "Ticket submitted", with the heading "We have your ticket" and the text "Keep this reference number. You can follow every step from My tickets." The reference number (format in BR-08) is shown with a copy button. Copying shows "Reference number copied", or, if the browser blocks copying, "Could not copy. Press and hold the number to copy it." Two buttons follow: "Back to Help" and "Track this ticket".

*Rationale:* a clear ending with the reference applies Shneiderman's "design dialogs to yield closure" and the peak-end rule.

### 7.4 My tickets (`/help/tickets`)

**FR-09 (Must).** My tickets lists every ticket the customer has.

| Element | Content and behaviour |
|---|---|
| Header | Title "My tickets", back to Help, and a "New ticket" button |
| Search | Placeholder "Search by reference or subject". Matches reference, subject or category name. |
| Filter chips | "All", "Open" (submitted to waiting), "Action needed" (waiting for the customer), "Resolved" (resolved or closed). Each chip shows its count. |
| Row | Subject (with a dot labelled "New update" if unseen); "{reference}, {category}"; "Submitted {date}" and "Updated {date and time}"; a stage pill; "Demo record" tag for seeded tickets; a chevron |
| Side panel (desktop) | "What each stop means": every stage with its explanation (BR-02) |
| Empty: no tickets | "No tickets yet" — "When you send us a concern, it appears here with its tracker." Button "Create a ticket". |
| Empty: no matches | "No tickets match" — "Try a different word, or show all tickets." Button "Clear search and filter". |

### 7.5 Ticket page (`/help/tickets/:reference`)

**FR-10 (Must) ▲ Revised.** The ticket page answers "where is my concern, and do I need to do anything?".

| Region | Content |
|---|---|
| Title | The current stage's full name, e.g. "In progress" or "Waiting for you" |
| Reference line | The reference with a copy button; "Demo record" tag for seeded tickets |
| Action banner (only when waiting) | "We need a reply from you" — "Support asked a question below. Your ticket continues as soon as you answer." |
| Resolution banner (only when resolved) | "How this was resolved", followed by support's resolution note |
| ＋ "Was this resolved?" (only when resolved) | Confirm or reopen; see FR-17 [CH-04] |
| Progress | Heading "Progress" and the tracker (FR-11) |
| The concern | Subject; description (long text is shortened at 400 characters with "Show full message" / "Show less"); Category; Transaction details; Submitted; Last updated |
| Activity | Every message and stage change in time order. Customer messages are titled "You", support messages "CashG Support". Stage notes are titled "Support asked for more information", "Resolution" or "Update from support". ▲ Attached photos appear in the entry that carried them and open at full size [CH-01]. |
| Reply box | Labelled "Your reply" when support is waiting, otherwise "Add a message". Hint: "Support will see this. Never share your MPIN or a one-time code." Up to 1000 characters. Button "Send message" (changes to "Sending"). An empty message shows "Write a message first." ▲ Up to 3 photos can be attached to a reply [CH-01; Academic Key AK-W1, Portal PT-S1]. |
| Closed ticket | The reply box is replaced by "This ticket is closed. If you still need help, open a new ticket." |
| Not found | "We could not find that ticket" — "Check the reference number and try again." Button "See my tickets". |

After a reply, a toast confirms "Reply sent. Your ticket is back with support." (when it answered a request) or "Message sent". Opening a ticket marks its updates as seen.

**FR-11 (Must) ▲ Revised. Tracker.** The tracker is a vertical list of stages joined by one line, like a parcel-delivery tracker.

| Stop state | How it looks | Screen-reader word |
|---|---|---|
| Done | Filled check mark, with the recorded date and time | "Completed" |
| Current | Ringed mark with a "Now" label, ▲ and how long the ticket has been at this stage, e.g. "for 2 hours" [CH-05; Portal PT-N2] | "Current step" |
| Upcoming | Hollow mark, the word "Upcoming", ▲ one plain sentence saying what happens at that stage, and no time [CH-05; Portal PT-S2] | "Not reached yet" |

The main stops are Submitted, Received, Under review, In progress, Resolved and Closed. "Waiting for you" appears as an extra stop only if it actually happened. The tracker stays vertical on every screen size, because one layout is easier to learn than two and matches the parcel apps people already use. ▲ No estimated or future times are shown, by rule BR-03; chapter 19 (CH-05) explains why the request for estimates was adapted rather than adopted.

**FR-12 (Should). Information requests.** When support asks for information, the ticket's pill reads "Action needed" (the only amber element in a list), the action banner appears, and the reply box is labelled "Your reply". The customer's reply moves the ticket back to In progress automatically (BR-02).

### 7.6 Updates across the app

**FR-13 (Should) ▲ Revised. Update badge.** The Help item in the navigation shows a red badge with the number of tickets that changed since the customer last opened them. Screen readers hear "{n} with new updates". ▲ In v1.0 the visible badge showed only a number. It now also says what it counts: "{n} updates" in the desktop sidebar. On the phone bar, where space is short, the number stays, and the Help screen's My tickets row reads "{n} with new updates" [CH-10; Portal PT-S5, PT-D3].

**FR-14 (Should). Report from a receipt.** In Activity, each transaction's receipt has "Report a problem with this". It opens the new ticket form with the category chosen (Cash in for cash ins; Send money for sent or received money; Bills and payments for the rest), the subject "Problem with: {transaction}", and the transaction details filled in. *Rationale:* Tesler's law — the system carries the complexity instead of the customer.

**FR-15 (Should). Ticket on Home.** Home shows a "Your support ticket" card for the first open ticket (a ticket waiting for the customer is shown first). It reads "Stop {n} of 6" with the stage explanation, or "We need a reply from you to continue." When more than one ticket is open, a link reads "All {n} open". On phones, a ticket waiting for the customer moves above the service tiles. With no open tickets the card reads "Need help with something?" — "You have no open support tickets." with a "Get help" button.

**Inbox (part of FR-34).** When any ticket has unseen updates, Inbox shows a "Support ticket updates" section above account updates.

**＋ FR-16 (Should). In-app notices.** When a ticket changes stage or support sends a message, the customer sees a toast on whatever screen is open, naming the ticket and the change (for example "TKT-2026-000005 is now Under review"), and an entry is added to Inbox. This relies on live updates (NFR-08) [CH-03; Portal PT-S3, No UI/UX NU-S2]. Phone push and SMS notifications are deferred, because the prototype runs offline on the tester's computer (CH-16).

**＋ FR-17 (Should). "Was this resolved?"** A resolved ticket shows the question "Was this resolved?" under the resolution note, with two buttons [CH-04; Solo Mission SM-S1, No UI/UX NU-S3]:

- FR-17.1 "Yes, close it" closes the ticket and records the customer's confirmation in the activity.
- FR-17.2 "No, reopen it" asks "What is still wrong?" (5–1000 characters, visible to support) and returns the ticket to In progress.
- FR-17.3 The buttons disappear once used, and the outcome is shown in the activity for both sides.

## 8. Functional requirements: support console (Working)

### 8.1 Ticket queue (`/support`)

**FR-20 (Must).**

| Element | Content and behaviour |
|---|---|
| Title and summary | "Ticket queue", with "{n} new ticket(s) need acknowledging." when any are new |
| Stage counts | "New", "In work", "Waiting for customer", "Resolved or closed" |
| Search | Placeholder "Search by reference, subject or category" |
| Filter chips | "All", "New", "In work", "Waiting", "Done" |
| Table (desktop) | Columns "Reference", "Subject" (with category, and "demo record" for seeded tickets), "Status", "Submitted", "Updated". On phones each ticket is a stacked row. |
| Empty states | "The queue is empty" — "New tickets appear here as soon as a customer submits one." / "No tickets match" — "Try a different word, or show all tickets." |

### 8.2 Ticket management (`/support/:reference`)

**FR-21 (Must) ▲ Revised.** The page title is the ticket's subject. The left side shows "Customer concern" (description, category, transaction details or "None given", submitted time) and "History". The right side shows "Next step" (the action buttons) and "What the customer sees", a live preview of the customer's tracker. ▲ Photos attached by the customer are shown with the concern and in the history, and open at full size [CH-01].

**FR-22 (Must). Only valid actions.** The buttons offered are exactly the stages allowed from the current stage (BR-01). Invalid jumps are never shown.

| From → to | Button | Note required | Confirmation |
|---|---|---|---|
| Submitted → Received | "Acknowledge ticket" | No | None |
| Received → Under review | "Start review" | No | None |
| Under review → In progress | "Start working on it" | No | None |
| Under review or In progress → Waiting for customer | "Ask customer for information" | Yes: "What do you need from the customer?" (visible to the customer) | Dialog |
| In progress → Resolved | "Mark as resolved" | Yes: "What was done to resolve this? The customer will see it." | Dialog |
| Waiting for customer → In progress | "Continue without a reply" | No | None |
| Resolved → Closed | "Close ticket" | No | "A closed ticket cannot be reopened or receive messages." |
| Resolved → In progress | "Reopen ticket" | No | None |

After a change a toast reads "Ticket is now "{stage}"". A closed ticket shows "This ticket is closed. Nothing more can be done on it."

**FR-23 (Must). Messages.** A composer labelled "Message to customer", with the hint "Visible to the customer on their ticket.", sends a message that appears in the customer's Activity. The toast reads "Message sent to the customer".

**FR-24 (Must). Required notes.** Asking for information and resolving both require a note of 5–1000 characters that the customer will read. Closing asks for confirmation.

**FR-25 (Should). Reset demo data.** "Reset demo data" opens the dialog "Reset demo data?" — "This deletes every ticket on this computer, including ones you created, and brings back the four demo tickets. It cannot be undone." The buttons are "Keep my tickets" and "Delete and reset". Success shows "Demo data restored".

**FR-26 (Must) ▲ Revised. Access.** In v1.0 the console was reached from the "Support console" link in the customer sidebar on desktop, and from Profile → Support on phones. ▲ It is now separated from the customer app [CH-06; Academic Key AK-D1, Solo Mission SM-N2, No UI/UX NU-D4]:

- FR-26.1 The support link is removed from the customer sidebar, the bottom bar and Profile.
- FR-26.2 One "Staff view (for testers)" switch is placed in the same position on every screen size.
- FR-26.3 Switching asks for confirmation: "Switch to the staff view? This is the support side, for testing the full ticket journey."
- FR-26.4 The console shows a distinct header, "Staff view — demo", with a "Back to customer app" link.
- FR-26.5 The tester guide links to `/support` directly.

The console still has no login, by decision; login is deferred [CH-17].

## 9. Functional requirements: wallet demonstrations (Demo)

### 9.1 Home (`/`)

**FR-30 (Must) ▲ Revised.** Home is a two-column layout on desktop and one column on phones.

| Region | Content |
|---|---|
| Header | Avatar "BN", the greeting (section 6.3), and an Inbox bell |
| Balance card | Label "Available balance", the balance, a "Hide balance" / "Show balance" toggle and a "Cash in" button. The card tilts toward the pointer (or a finger drag). ▲ A labelled "Card details" button flips it to show the back; in v1.0 this was an unlabelled rotate icon that looked like "refresh balance" [CH-08; Academic Key AK-N1]. The back shows "VALID THRU 11/30 · SAMPLE CARD" and a "Lock card" button (demo: "Locking the card is a demo. Nothing was changed."). |
| Services | Seven tiles: Send, Load, Transfer, Bills, Borrow, Savings, Invest, then "View all" |
| Your support ticket | See FR-15 |
| Where your money went | Money out across the last 8 transactions: Bills ₱2,982.75, Send money ₱850.00, QR payment ₱185.50, Load ₱100.00 (total ₱4,118.25) |
| Send again | Four recent contacts; each opens Send money with that contact |
| Offers | Two items tagged "Sample promo" |
| Recent activity | Four latest transactions and "View all" |

*Rationale:* Home keeps GCash's familiar blue balance area and icon grid (Jakob's law) but reduces the tiles from 11 to 7 (Hick's law).

### 9.2 All services and service pages

**FR-31 (Should) ▲ Revised.** "All services" (`/services`) lists 15 services in four groups, with a search box ("Search services"). "Send" opens the Send money flow; the other 14 open their own page at `/services/:id`. Every service page ends with the footnote "Design demonstration. Names, rates and balances on this page are samples, and no button here moves money." Every action button shows "{action} is a demo. Nothing was charged, sent or saved." ▲ Every demonstration tile and page also carries a visible "Demo" tag at the top, so testers can tell at a glance what is real; in v1.0 this was stated only in a footnote [CH-07; Portal PT-D4, No UI/UX NU-D2].

| Group | Service | What its page shows |
|---|---|---|
| Move money | Send | Opens Send money (FR-32) |
| Move money | Cash in | Monthly cash-in limit; online banks (fees and timing) and over-the-counter partners. ▲ Now a full flow: choose a method → amount → review → sample receipt with "Report a problem with this" [CH-07; Solo Mission SM-N1] |
| Move money | Transfer | Recent recipients and a list of six sample banks |
| Move money | Scan QR | "Scan" / "My QR" switch; a viewfinder ("Point at a CashG QR code"); Upload QR, Flashlight; My QR with Share and Save image |
| Pay and top up | Bills | Saved billers with due dates and amounts; all billers with search and type filters |
| Pay and top up | Load | Mobile number (own number filled in); Data, Calls and texts, and Regular load options |
| Pay and top up | Transport | Transit card and toll tag with balances and "Reload" |
| Pay and top up | Shop | Four sample vouchers with "Buy" |
| Save and grow | Savings | Savings balance ₱9,300.00 at a sample 2.6% a year; three goals drawn as routes |
| Save and grow | Invest | Portfolio value ₱15,340.20; three funds labelled "Low risk", "Medium risk" and "Higher risk"; "Invest from ₱50"; ＋ "What do the risk levels mean?" (FR-39) |
| Save and grow | Borrow | Available credit ₱7,500.00 of ₱10,000; upcoming payments |
| Save and grow | Insurance | Four sample plans (Health, Travel, Gadget, Accident) with prices |
| More | Rewards | 1,240 points; "You earn 1 point for every ₱200 you pay."; vouchers to redeem |
| More | Games | Three sample games with "Play" |
| More | Donate | Three causes with progress toward a goal |

### 9.3 Send money (`/send`)

**FR-32 (Should).** A three-step demo flow with the same progress bar as the ticket form.

| Step | Title | Fields and rules |
|---|---|---|
| 1 | "Who are you sending to?" | "Mobile number" (hint "Any format works: 0917 555 0142 or +63 917 555 0142"). Spaces, dashes and +63 are accepted and tidied into one format. Error: "Enter an 11-digit mobile number that starts with 09." A "Recent" list offers four contacts. |
| 2 | "How much?" | "Amount in pesos" (hint "Available: ₱12,480.50"); quick amounts ₱100, ₱500, ₱1,000; optional "Message" up to 60 characters. Errors: "Enter an amount greater than zero." and "That is more than your balance of ₱12,480.50." |
| 3 | "Check before you send" | To, Number, Amount, Fee (₱0.00), Message, Balance after. Notice: "This screen is a design demonstration. No money moves and nothing is saved." Button "Send ₱X". |
| End | "This is where the receipt would be" | The money is shown travelling from sender to recipient; "Back to Home" |

### 9.4 Activity (`/activity`)

**FR-33 (Should).** Activity lists the eight sample transactions grouped by day ("Today", "Yesterday", or a date), with filters "All", "Money in" and "Money out". Money out is shown in plain ink, not red, and money in in green. A summary reads Money in +₱6,200.00, Money out −₱4,118.25, Difference +₱2,081.75. Each transaction opens a receipt ("Transaction details": Type, From or To, Date, Status "Completed") with "Report a problem with this" (FR-14).

### 9.5 Inbox (`/inbox`)

**FR-34 (Should).** Inbox has two sections, "Updates" and "Offers". Updates shows "Support ticket updates" (real, when present) above three sample account updates (a cash in, a send, and a new sign-in). Offers shows two sample promos.

### 9.6 Profile (`/profile`)

**FR-35 (Should) ▲ Revised.** Profile shows the customer's name, number and "Verified" pill, then these sections:

| Section | Rows |
|---|---|
| Appearance | Theme ("Light", "Dark", "Device"); Hide balance (switch); Design notes (switch: "Show the UX principle behind each screen.") |
| Monthly wallet limit | A bar: "₱28,450.00 used" of "₱100,000.00" |
| Security (demo) | Change MPIN; Biometric login; Trusted devices. Each opens a demonstration sheet with "Got it". |
| Support | My tickets. ▲ The Support console link is removed (FR-26) [CH-06] |

### 9.7 Design notes

**FR-36 (Should).** A lightbulb control opens "Behind this screen", a panel of questions about the current screen's design. Opening a question highlights the part of the screen it explains. Notes exist on 13 screens, 44 questions in all, for example "Why is my balance on a card?", "Why only seven services here?", "Why three short steps?", "Where do the times come from?" and "Why only some stage buttons?". The notes can be switched on or off in Profile, and the panel can be minimised.

*Rationale:* the course assesses design reasoning, so the reasoning is shown inside the product where it applies.

### 9.8 Themes, study notice and errors

**FR-37 (Should). Themes.** Light, dark, or follow the device ("Device"). The choice is remembered.

**FR-38 (Should) ▲ Revised. Study notice.** When Microsoft Clarity is configured, a "Before you start" sheet explains that taps, scrolling and visited screens are recorded for a university usability study, and asks the tester not to type real personal or financial details. Recording starts only after "I understand, continue". ▲ The agreement is stored by the CashG server instead of the browser, so the notice does not return after a restart or a change of port [CH-13; Portal PT-S4].

**Page not found.** An unknown address shows "This screen does not exist" — "The link may be old, or the address was typed incorrectly." with "Go to Home".

**＋ FR-39 (Could). Risk levels on Invest.** The Invest page adds "What do the risk levels mean?", written for someone starting with ₱50 [CH-09; Academic Key AK-S1]:

- Low risk: the value moves very little, and returns are small.
- Medium risk: the value can go down for a while, in exchange for higher expected returns.
- Higher risk: the value can rise or fall a lot, so it suits money that will not be needed soon.

The panel is marked "Sample information, not financial advice."

## 10. Business rules

### 10.1 Ticket stages

| Stage (internal) | Customer label | Short label (pill) | Icon | Explanation shown |
|---|---|---|---|---|
| submitted | Ticket submitted | Submitted | Send | We have your ticket and its reference number. |
| received | Received by support | Received | Inbox | A support agent has picked up your ticket. |
| under_review | Under review | Under review | Search | We are checking the details of your concern. |
| in_progress | In progress | In progress | Wrench | We are working on a fix. |
| waiting_for_customer | Waiting for you | Action needed | Message | We need a little more information from you. |
| resolved | Resolved | Resolved | Check | Your concern has been resolved. |
| closed | Closed | Closed | Archive | This ticket is closed. |

The support console shows "Waiting for customer" instead of "Waiting for you" and "Action needed".

### 10.2 Rules

**BR-01 ▲ Revised. Stage transitions.** Only these moves are allowed. They are defined once on the server, and the interface reads them from the server, so the console can never offer an invalid move.

| From | Allowed next stages |
|---|---|
| submitted | received |
| received | under_review |
| under_review | in_progress, waiting_for_customer |
| in_progress | waiting_for_customer, resolved |
| waiting_for_customer | in_progress |
| resolved | closed, in_progress (reopen); ▲ by support, or by the customer through "Was this resolved?" [CH-04] |
| closed | none |

Any other move is refused with: A ticket that is "{stage}" cannot move to "{stage}".

**BR-02 ▲ Revised. Who can change a stage.** Support changes stages. The customer can (a) move a ticket from waiting_for_customer back to in_progress by replying, and (b) ▲ confirm a resolved ticket (→ closed) or reopen it with a reason (→ in_progress) [CH-04; Solo Mission SM-S1, No UI/UX NU-S3].

**BR-03 Truthful tracker.** The tracker is drawn only from recorded events. A stage that has not happened has no time, "Waiting for you" appears only if it occurred, and nothing is estimated or simulated. This rule is reaffirmed in v2.0: estimated times were requested (PT-N2, PT-S2) but declined, and the time already spent at the current stage is shown instead [CH-05].

**BR-04 ▲ Revised. Validation.** Input is checked in the form and again on the server.

| Field | Rule | Message in the form | Message from the server |
|---|---|---|---|
| Category | ▲ One of the seven options [CH-15] | — | Choose a category. |
| Subject | Required, 5–100 characters | Give your ticket a short subject. / Please write at least 5 characters. You have {n}. / Please keep this under 100 characters. | This field is required. / Please write at least 5 characters. / Please keep this under 100 characters. |
| What happened? | Required, 20–2000 characters | Tell us what happened. / Please write at least 20 characters. You have {n}. / Please keep this under 2000 characters. | as above, with 20 and 2000 |
| Transaction details | Optional, up to 300 characters | Please keep this under 300 characters. | Please keep this under 300 characters. |
| Message | 1–1000 characters | Write a message first. | — |
| Support note (when required) | 5–1000 characters | — | Please write at least 5 characters. |
| ＋ Photos [CH-01] | JPG, PNG or WebP; at most 5 MB each; at most 3 per ticket or message | Only JPG, PNG or WebP images can be added. / This photo is over 5 MB. / You can add up to 3 photos. | The same messages |

**BR-05 ▲ Revised. Saved together.** A ticket and its first event are saved together or not at all, so a ticket can never exist without its "submitted" record. ▲ The same applies to a ticket or message and its photos [CH-01].

**BR-06 ▲ Revised. Demo records.** A fresh database holds four sample tickets, flagged as demo records and labelled "Demo record" on screen.

| Category | Subject | Where it stands |
|---|---|---|
| Cash in | Cash in from bank has not arrived | In progress, with a support update; unread |
| Account and verification | Verification photo was not accepted | Waiting for the customer. ▲ Reworded so that it asks for a photo the customer can now attach: "The photo was too dark to read. Please attach a clearer photo. This is a demo, so use any sample image, never a real ID." [CH-01; Academic Key AK-W1]; unread |
| Bills and payments | Electric bill payment was charged twice | Resolved: "The second charge was a duplicate. We returned 2,340.00 to your wallet." |
| Send money | Sent money to the wrong number | Submitted |

**BR-07 No credentials.** No MPIN, one-time code, password or real financial detail is requested anywhere. The form and reply box warn against sharing them. ▲ The photo picker repeats the warning: use sample images only, never a real ID or personal document [CH-01].

**BR-08 Reference numbers.** A reference reads `TKT-{year}-{six-digit counter}`, for example TKT-2026-000001. The counter is stored in the database, increases by one per ticket and never repeats until demo data is reset.

**BR-09 Closed is final.** A closed ticket accepts no stage changes and no messages: "This ticket is closed, so it cannot receive new messages."

**BR-10 Unread updates.** A ticket counts as updated for the customer when it changed after the customer last opened it. Opening it clears the mark.

## 11. Data requirements

Data is stored in one SQLite database file, `app/data/cashg.db`, created on first run.

| Table | Column | Meaning |
|---|---|---|
| tickets | id | Internal number |
| tickets | reference | The TKT- reference; unique |
| tickets | category | One of the six category codes |
| tickets | subject, description, details | The customer's text |
| tickets | status | The current stage |
| tickets | resolution_note | Support's note when resolved |
| tickets | is_demo | 1 for seeded demo tickets |
| tickets | created_at, updated_at | When it was created and last changed |
| tickets | customer_seen_at | When the customer last opened it |
| ticket_events | id, ticket_id | Each event belongs to one ticket; deleted with it |
| ticket_events | actor | customer or support |
| ticket_events | type | status_change or message |
| ticket_events | from_status, to_status | For stage changes |
| ticket_events | body | The note or message text |
| ticket_events | created_at | The recorded time shown on the tracker |
| settings | key, value | Includes the reference counter |

One ticket has many events. The tracker, the activity list and the history are all drawn from `ticket_events`.

▲ **Data changes in v2.0:**

| Table | Column | Meaning |
|---|---|---|
| ＋ attachments [CH-01] | id | Internal number |
| ＋ attachments | event_id | The ticket event (submission or message) the photo belongs to; deleted with it |
| ＋ attachments | file_name, mime_type, size_bytes | The original name, the image type and the size |
| ＋ attachments | path | Where the file is saved, under `app/data/uploads` |
| ＋ attachments | created_at | When it was added |
| ▲ ticket_events [CH-04] | type | Adds customer_confirmed and customer_reopened |
| ▲ settings [CH-13] | key, value | Adds the tester's study-notice agreement |

## 12. Interface (API) requirements

The interface and the server talk over a small JSON interface. Every request that changes data must be sent as JSON.

| Method | Address | Purpose | Main errors |
|---|---|---|---|
| GET | /api/meta | Categories, stages, allowed transitions, which stages need a note, analytics ID | — |
| GET | /api/tickets | All tickets with their unread flag | — |
| POST | /api/tickets | Create a ticket (category, subject, description, details) | 400 with the field and message |
| GET | /api/tickets/:reference | One ticket with all its events | 404 "We could not find that ticket." |
| POST | /api/tickets/:reference/seen | Mark it seen by the customer | 404 |
| POST | /api/tickets/:reference/status | Change the stage, with a note when required | 409 invalid move; 400 note too short |
| POST | /api/tickets/:reference/messages | Add a customer or support message | 409 closed ticket; 400 empty |
| POST | /api/reset | Delete all data and restore the four demo tickets | — |
| ▲ POST | /api/tickets, /api/tickets/:reference/messages | Now also accept up to 3 photos [CH-01] | 400 wrong type; 413 too large |
| ＋ GET | /api/attachments/:id | Return one photo [CH-01] | 404 |
| ＋ POST | /api/tickets/:reference/confirm | Customer confirms a resolved ticket [CH-04] | 409 if not resolved |
| ＋ POST | /api/tickets/:reference/reopen | Customer reopens a resolved ticket with a reason [CH-04] | 409 if not resolved; 400 reason too short |
| ＋ GET | /api/events | Live update stream (server-sent events). If the stream drops, the browser reconnects by itself after 3 seconds, and every screen also reloads when its window regains focus [CH-02] | — |
| ＋ POST | /api/consent | Record that the tester agreed to the study notice; kept through a demo reset [CH-13] | — |

| Server response | When |
|---|---|
| 403 "CashG only accepts requests from this computer." | A request comes from another computer |
| 413 "That request is too large." | The request is over 64 KB; ▲ for requests that may carry photos, over 21 MB (three 5 MB photos grow by about a third when encoded for sending) [CH-01] |
| 415 "Requests must be sent as JSON." | A change is not sent as JSON |
| 400 "The request could not be read." | The JSON is invalid |
| 500 "Something went wrong on our side. Please try again." | An unexpected failure |

If the interface cannot reach the server, it says: "We could not reach CashG. Check that the CashG window is still open, then try again."

## 13. Non-functional requirements

| ID | Quality | Requirement | How it is checked |
|---|---|---|---|
| NFR-01 | Responsiveness | Works from a 360 px phone to a desktop monitor, with a layout designed for each width (one column on phones; two columns and a sidebar on desktop), not a scaled copy | Screenshots at 360, 768, 1280 and 1920 px |
| NFR-02 | Accessibility | WCAG 2.2 level AA as the target (details below) | Automated page checks; contrast check; keyboard run |
| NFR-03 | Durability | Tickets survive a refresh, closing the browser and restarting the app | Automated restart test |
| NFR-04 | Offline use | Works with no internet: fonts and icons are bundled. Only the optional Clarity recording needs internet. | Run with the network off |
| NFR-05 | Delivery | On Windows, double-clicking `Start CashG.bat` starts the app. The first run downloads a private, checksum-verified copy of Node.js (about 36 MB) into `app\runtime`; later runs skip it. ▲ The tester guide adds Mac and Linux steps: install Node.js 24, then run `node app/server.js --open` [CH-16; No UI/UX NU-D1]. | Fresh-download test |
| NFR-06 | Security | The server listens only on this computer (127.0.0.1) and refuses requests from any other host or origin; requests over 64 KB are refused (▲ requests that may carry photos: up to 21 MB) [CH-01] | Automated tests |
| NFR-07 | Motion | Interface animations stay under 300 ms, enter with ease-out, never start from zero size, and stop when the device asks for reduced motion | Motion review |
| NFR-08 ▲ | Freshness | ▲ Live: while a ticket page, My tickets, the Help badge or the support queue is open, a change made on the other side appears within 5 seconds, with no user action. In v1.0 it appeared only when a screen was opened or the tab regained focus [CH-02; Solo Mission SM-W1, No UI/UX NU-S1]. | Browser test: make a change in the console and time how long it takes to appear on the customer screen |
| NFR-09 ＋ | Touch | On a 360 px phone the last item of every list can be scrolled fully above the raised QR button, and no row stays highlighted after a tap, including on touchscreen laptops [CH-14; Solo Mission SM-D1, SM-D2, No UI/UX NU-D3] | Check on a real phone and on a touchscreen laptop |

**Accessibility details (NFR-02):**

- NFR-02.1 Semantic structure: one main heading per screen, page landmarks, real buttons and links, `lang="en"`.
- NFR-02.2 A "Skip to content" link appears on the first Tab press.
- NFR-02.3 Focus moves to the screen heading on every change of screen; a visible focus ring (2 px) is always shown.
- NFR-02.4 Every field has a visible label above it; errors are tied to their field and announced.
- NFR-02.5 A stage is always shown as an icon and a word, never by colour alone.
- NFR-02.6 The tracker is an ordered list, and the current stop is announced as the current step.
- NFR-02.7 Toasts and the ticket list are announced politely by screen readers.
- NFR-02.8 Sheets and dialogs use the browser's native dialog, so focus stays inside and Escape closes them.
- NFR-02.9 Touch targets are at least 44 px; hover highlights are switched off on devices that cannot hover. ▲ To be verified on touchscreen laptops (NFR-09) [CH-14].
- NFR-02.10 Text and background pairs meet contrast level AA in both themes.

## 14. Design principles and design system

### 14.1 UX laws and heuristics applied

| Principle | Where it appears in CashG |
|---|---|
| Jakob's Law | GCash's blue balance area, icon grid and raised QR button are kept; the ticket tracker borrows the parcel-delivery pattern |
| Hick's Law | 7 services on Home instead of 11; six ticket categories; support sees only valid next steps |
| Fitts's Law | Full-width primary buttons; 44 px targets; QR at the centre of the bar under the thumb |
| Miller's Law | Reference and mobile numbers shown in short groups; forms split into three steps |
| Tesler's Law | Reporting from a receipt fills the form in for the customer |
| Postel's Law | Mobile numbers accepted with spaces, dashes or +63 |
| Doherty Threshold | Pressed states, loading placeholders and busy buttons give feedback within about 400 ms |
| Goal-Gradient Effect | "Step 2 of 3" and progress bars; "Stop 4 of 6" on Home |
| Zeigarnik Effect | Unfinished tickets are kept and offered back as "Finish your ticket" |
| Peak-End Rule | A clear success screen; a resolved ticket ends with "How this was resolved" |
| Von Restorff Effect | Only the current stop is ringed; only tickets that need the customer are amber |
| Gestalt (proximity, common region, continuity) | Services grouped by purpose; activity grouped by day; one line through the tracker |
| Progressive disclosure | Three-step forms; design notes off until asked for |
| Nielsen 1, visibility of system status | Tracker with recorded times, ticket stage on Home, badge on Help, confirmations |
| Nielsen 3 and 5, control and error prevention | Review steps, Back keeps input, Close and Reset ask first |
| Nielsen 6, recognition rather than recall | Reference always visible and copyable; services listed by name |
| Nielsen 9, error recovery | Messages say what to change, under the field; "Try again" on failures |
| Nielsen 10, help | Common questions beside ticket entry |
| Norman: constraints and feedback | Invalid stage moves are never offered; every action gives visible feedback |
| Shneiderman: closure | Confirmation screens; resolution note |
| Aesthetic–usability effect | One blue, one type family, consistent spacing; light and dark themes |

Deliberately not applied: estimated resolution times (a promise the system cannot keep would harm trust), countdowns, and a chatbot in front of the form.

### 14.2 Visual design system

- **Colour.** One brand blue (`#1d5fd6`) used for the balance card, primary buttons and the tracker. Neutral backgrounds and surfaces. Green, amber and red are used only for meaning, always with an icon. The dark theme uses neutral darks, not navy. Every colour is defined once, with a light and a dark value.
- **Type.** Manrope, bundled with the app; sizes 12–14 for small text, 16 for body, 20–28 for titles, 34 for the balance; tabular figures for all numbers.
- **Shape.** 20 px card corners, 10 px input corners, pill-shaped buttons and chips. Borders separate surfaces; shadows only on floating elements (sheets, toasts).
- **Motion.** Screen transitions, the tracker drawing in stop by stop, press feedback (scale 0.97), sheets and toasts. Toasts disappear after 4 seconds, with at most three at once.
- **Components.** Button, icon button, field, search, chip, segmented control, switch, pill, row, card, notice, tracker, timeline entry, sheet, toast, loading placeholder, empty state, error state.

## 15. Technology and architecture

| Layer | Choice | Reason |
|---|---|---|
| Interface | React with Vite, plain JavaScript | Reusable components keep many screens consistent |
| Styling | Tailwind CSS plus one token stylesheet | Layout utilities; one source of truth for colour |
| Screens | React Router | Every screen has a real address |
| Animation | Motion | Animations that respect reduced motion |
| Icons | Lucide | One consistent outline set |
| Server | One Node.js file using only built-in modules | Nothing to install |
| Database | SQLite, built into Node.js | One file, real SQL, works offline |
| Tests | Node's built-in test runner; a Chrome-driven end-to-end script | Nothing to install |

Rejected options: Supabase (needs internet and accounts), WAMP (every tester would have to install it), plain HTML/CSS/JS (possible, but slower to keep consistent).

```
Start CashG.bat
  └─ node.exe runs app/server.js   (this computer only)
       ├─ serves the built interface from app/public
       ├─ /api/...  ticket rules and validation
       └─ app/data/cashg.db  (SQLite)
Browser ── optional Microsoft Clarity script (needs internet; asks first)
```

All ticket rules live on the server, so the interface cannot skip a step. The server starts on port 4173; if that port is busy it tries the next one, up to 20 times.

## 16. Verification and evaluation plan

### 16.1 Automated checks at baseline

| Check | What it covers | Result |
|---|---|---|
| Server tests (`node --test app/server.test.js`) | Lifecycle, validation, unique references, restart, reset | 9 of 9 pass (re-run 29 November 2026) |
| Interface tests (`npm test` in `web`) | Tracker logic, search, date labels | 6 of 6 pass (17 November 2026) |
| End-to-end test (`node scripts/e2e.mjs`) | 19 browser steps: submission, errors, the full support journey, drafts, pre-filled reports, themes, design notes, landmarks and labels on 12 screens, keyboard reach | 19 of 19 pass (17 November 2026) |
| Contrast check | 21 text and background pairs in both themes | All pass AA; lowest 4.65:1 (17 November 2026) |
| Screenshots | 18 screens, phone and desktop, light and dark | 72 images in `docs/screenshots` |

### 16.2 Usability evaluation with other groups

| # | Task given to the participant | Success means |
|---|---|---|
| 1 | Find where to get help with a problem | Reaches the Help screen |
| 2 | Send a ticket about a bill charged twice | Sees the "We have your ticket" screen |
| 3 | Find the ticket's reference number | Reads or copies the TKT- number |
| 4 | Find the ticket again from Home | Opens the ticket's page |
| 5 | Say what stage the ticket is at | Names the stage marked "Now" |
| 6 | (as support) Find the ticket and acknowledge it | Status becomes "Received" |
| 7 | (as support) Ask the customer for information | Status becomes "Waiting for customer" |
| 8 | (as customer) Notice that support needs a reply | Finds the "Action needed" ticket unprompted |
| 9 | (as customer) Reply | Ticket returns to "In progress" |
| 10 | (as support) Resolve; (as customer) read the resolution | Reads the "How this was resolved" note |

Other measures: the System Usability Scale (10 items, 0–100), Microsoft Clarity recordings and heatmaps (dead clicks, rage clicks, hesitation), an Accessibility Insights FastPass, and a structured feedback form (I want, I need, I wish, I don't like, overall rating 1–5).

### 16.3 Verification of the v2.0 changes

| Change | Check |
|---|---|
| CH-01 | Server tests: wrong type and over-size photos refused; ticket and photos saved together. Browser: attach, review, submit; photo visible on both sides. |
| CH-02, CH-03 | Browser: a support change appears on an open customer screen within 5 seconds, with a toast and an Inbox entry. |
| CH-04 | Server tests: confirm → closed; reopen → in progress; both refused unless the ticket is resolved. |
| CH-05 | The tracker shows elapsed time for the current stop and no future times. |
| CH-06, CH-08, CH-10, CH-11, CH-12, CH-15 | Screenshots at 360 px and 1280 px in both themes, checked against the acceptance criteria in section 19.6 |
| CH-13 | Agree once, restart on a different port, and confirm the notice does not return. |
| CH-14 | A real phone and a touchscreen laptop |
| All | The existing 9 server tests, 6 interface tests and 19 end-to-end steps still pass. |
| Evaluation | Re-test with the same groups, using the same rating question, against the 3.7 baseline. |

## 17. Assumptions, constraints and risks

### 17.1 Assumptions

- Evaluators have a Windows laptop and can run a downloaded file.
- Personas and journey emotions reflect real users; this is unverified until testing.
- The GCash comparison is accurate for the current app; it is based on published sources, not a hands-on audit.

### 17.2 Constraints

- No budget, no hosting, and no installation on testers' computers.
- No real money or personal data may be handled.
- CashG must not imitate GCash's name, logo or branding.

### 17.3 Risks and known limitations

| Risk or limitation | Likelihood | Impact | Mitigation |
|---|---|---|---|
| Windows warns about the downloaded start script; school PCs may block it | Medium | Tester cannot start | Unblock step in the test guide |
| One-click start is Windows only | High | Mac users cannot test easily | Manual steps with Node.js 24 |
| ~~Support changes appear only on reopen or refocus~~ | — | — | ▲ Resolved by CH-02 |
| No login; the console is an open link | High | Any user can act as support | ▲ Separated behind a Staff view switch with confirmation [CH-06]; login deferred [CH-17] |
| Several services end in a demo message | High | Testers may expect a full flow | ▲ Visible "Demo" tags; Cash in completed as a full flow [CH-07] |
| Node's built-in SQLite is labelled "release candidate" | Low | Possible change in a future Node.js | The exact tested Node.js version is downloaded |
| Clarity needs internet and can be blocked by ad blockers | Medium | Fewer recordings | Recording is optional |
| ＋ Testers upload real ID photos | Medium | Personal data stored on a classmate's laptop | Warnings at the picker; seeded ticket reworded; photos stay on the tester's own computer [CH-01] |
| ＋ Photos fill the disk | Low | The app slows or fails | 5 MB and 3-photo limits; Reset deletes photos with their tickets [CH-01] |

## 18. Future work

▲ After v2.0, the remaining future work is: login with customer and staff roles [CH-17]; a hosted copy with a sandbox for each visitor [CH-16]; push or SMS notifications [CH-03]; full Bills and Load flows [CH-07]; Tagalog and Taglish wording [CH-18]; a larger-text, simpler mode [CH-19]; stage time estimates, once real handling data exists [CH-05]; and ticket assignment with internal notes.

Moved from the baseline list into v2.0: live updates, "Was this resolved?", photo attachments and the Cash in flow.

## 19. Peer evaluation and revision

This chapter explains how the four peer evaluations were collected, checked, weighed and turned into the revisions marked throughout sections 1 to 18. Every decision can be traced in three steps: the change (CH-xx) in this chapter, the comment register in Appendix B, and the original wording in Appendix A.

### 19.1 Evaluators and overall ratings

Each group ran its own copy of the MVP described in PDR v1.0 and completed a structured feedback form with four prompts (I want, I need, I wish, I don't like) and an overall rating from 1 (very difficult) to 5 (very easy).

| Group | Code | Rating | Reason the group gave |
|---|---|---|---|
| Academic Key | AK | 3 | No reason given |
| Solo Mission | SM | No rating given | — |
| Portal | PT | 4 | Submitting took three short steps with a review screen, a reference with a copy button and a "Track this ticket" button; the tracker with dates and times is clear. One point lost for no evidence upload and no time estimates. |
| No UI/UX | NU | 4 | "Very easy once it's running." The missing evidence upload and the setup are the main gaps. |

The mean rating is **3.7 out of 5**, from the three groups that gave a rating. With only three ratings this figure describes these evaluators, not users in general. It is recorded as the baseline for the next round of evaluation (section 16).

### 19.2 Notes on the evaluation data

These notes are stated openly so that the adviser can judge how much weight each comment carries.

1. **Duplicate submission.** No UI/UX submitted its form twice. The two copies are identical except for "we" and "I" (Appendices A.4 and A.5). They are counted as one evaluation.
2. **Task numbering.** Portal ("Task 5 could not be completed") and No UI/UX ("Scenario 5 couldn't be completed") both say step 5 needed an evidence upload. In our test kit (section 16.2), task 5 is "Say what stage the ticket is at", which needs no upload. The groups appear to have used their own scenario lists. **[To be confirmed with both groups.]** The underlying point, that evidence cannot be attached, is valid either way and was confirmed in the code.
3. **Overlap with our own known issues.** Every item from Solo Mission, and several from No UI/UX, also appear in our own list of known issues and recommendations (`docs/06-evaluation.md` and `docs/07-recommendations.md`). They are recorded as outside confirmation of issues we already knew about. They are not counted as new discoveries, but they do raise the priority of those issues.
4. **Claims checked against the product.** Every comment was checked against the built product before a decision was made. Most were confirmed. One was only partly confirmed: the comment that a tapped row stays highlighted on touch screens (SM-D2, NU-D3). The stylesheet already switches the highlight off on devices that cannot hover (`web/src/styles.css`, lines 762–770), and our own implementation chapter still listed it as a limitation, so the evaluators may have been repeating that outdated line. It can still occur on touchscreen laptops, which report that they can hover. It is therefore marked for verification on a real device (CH-14) rather than accepted as a confirmed defect.

### 19.3 Method used to decide

The method was designed to be systematic (every comment is handled the same way) and rational (every decision states its reason and evidence).

**Step 1 — Record.** Each group's responses were copied word for word into Appendix A.

**Step 2 — Split.** Each response was split into single points, and each point was given an ID: the group code, the prompt letter (W = I want, N = I need, S = I wish, D = I don't like, R = rating) and a number. For example, PT-N2 is Portal's second "I need" point. The result is the register in Appendix B (40 points).

**Step 3 — Verify.** Each point was checked against the running code and marked as confirmed, partly confirmed or by design, with the file and line where relevant.

**Step 4 — Group.** Points about the same need were grouped into one change (CH-01 to CH-19), so that one well-designed change can answer several comments.

**Step 5 — Score.** Each change was scored on four criteria:

| Criterion | Scale | Question asked |
|---|---|---|
| Reach | 1–4 | How many groups raised it? |
| Severity | 3 = blocked a task; 2 = caused confusion or doubt; 1 = cosmetic | How much did it hurt the experience? |
| Objective fit | Yes / Partly / No | Does it serve objectives O1–O6 (section 3)? |
| Effort | Low / Medium / High | How much work does it take within the project's constraints? |

**Step 6 — Decide.** Each change received one decision:

| Decision | Meaning |
|---|---|
| Adopt | Done as the evaluators suggested |
| Adapt | The need is accepted, but the solution is changed to fit the scope, the constraints or the evidence |
| Defer | Valid, but planned for after this version, with the reason stated |
| Decline | Not done, with the reason stated |
| Keep | Praise for something that stays as it is |
| Investigate | The cause must be confirmed before a fix is chosen |

**Step 7 — Prioritise.** P1 = do first (severity 3, or reach of three or more groups). P2 = next. P3 = if time allows.

**Step 8 — Revise.** Each decision was written into the affected requirements in sections 1 to 18, marked **▲ Revised** or **＋ New**, with an in-text citation such as [CH-01; Portal PT-N1].

### 19.4 What the evaluators confirmed works

The evaluators praised these parts, so they are kept unchanged:

- The three-step ticket form with a review screen, and the reference number with a copy button (FR-03, FR-07, FR-08) [Portal PT-W1, PT-R; No UI/UX NU-W1].
- The tracker, with the date and time of each stage (FR-11, BR-03) [Portal PT-W2, PT-R; No UI/UX NU-W1].

No UI/UX described these parts with the principles they demonstrate (Visibility of System Status, Goal-Gradient Effect), which matches the reasoning in section 14.1.

### 19.5 Summary of changes

| ID | Change | Sources | Reach | Severity | Effort | Decision | Priority |
|---|---|---|---|---|---|---|---|
| CH-01 | Photo attachments on new tickets and replies | AK-W1, SM-S2, PT-N1, PT-S1, NU-N1 | 4 | 3 | Medium | Adopt | P1 |
| CH-02 | Tracker, badge and queue update live | SM-W1, NU-S1 | 2 | 2 | Medium | Adopt | P1 |
| CH-03 | In-app notice when a ticket moves or support replies | PT-S3, NU-S2 | 2 | 2 | Low | Adapt | P2 |
| CH-04 | "Was this resolved?" with confirm or reopen | SM-S1, NU-S3 | 2 | 2 | Medium | Adopt | P2 |
| CH-05 | Time in the current stage and what each stage means | PT-N2, PT-S2 | 1 | 2 | Low | Adapt | P2 |
| CH-06 | Separate the Support console from customer navigation | AK-D1, SM-N2, NU-D4 | 3 | 2 | Low | Adapt | P1 |
| CH-07 | "Demo" tags; Cash in as a full flow | SM-N1, PT-D4, NU-D2 | 3 | 2 | Medium | Adapt | P2 |
| CH-08 | Labelled "Card details" control on the balance card | AK-N1 | 1 | 2 | Low | Adopt | P2 |
| CH-09 | Explain risk levels on Invest | AK-S1 | 1 | 1 | Low | Adopt | P3 |
| CH-10 | Visible label on the Help badge | PT-S5, PT-D3 | 1 | 1 | Low | Adopt | P2 |
| CH-11 | Show step 1 as done when a category is preselected | PT-D1 | 1 | 2 | Low | Adopt | P2 |
| CH-12 | Mark Transaction details "Recommended" for money problems | PT-D2 | 1 | 2 | Low | Adapt | P2 |
| CH-13 | Study notice reappears | PT-S4 | 1 | 1 | Low | Investigate | P2 |
| CH-14 | QR button overlap and tap highlight | SM-D1, SM-D2, NU-D3 | 2 | 1 | Low | Investigate | P2 |
| CH-15 | "Merchant payment or refund" category | NU-W2, NU-N2 | 1 | 2 | Low | Adapt | P2 |
| CH-16 | Testing on phones and Macs | NU-D1 | 1 | 2 | High | Adapt (partly) / Defer | P3 |
| CH-17 | Login for the Support console | NU-D4 | 1 | 2 | High | Defer | — |
| CH-18 | Tagalog and Taglish option | SM-S3 | 1 | 1 | High | Defer | — |
| CH-19 | Larger-text, simpler mode | SM-S4 | 1 | 1 | Medium | Defer | — |

### 19.6 Detailed analysis of each change

#### CH-01 — Photo attachments (Adopt, P1)

- **Comments.** Academic Key wants to "attach or upload a new photo directly in the "Your reply" box" (AK-W1). Solo Mission wishes for "a way to attach a screenshot when reporting a problem" (SM-S2). Portal needs "a way to attach evidence such as a screenshot of the receipt or a photo of my ID" and wishes to "upload a photo or file in the ticket and in my reply" (PT-N1, PT-S1). No UI/UX needs "a way to attach a photo as proof" (NU-N1).
- **Verified.** Confirmed. The form and reply box accept text only (FR-05, FR-10). The product also contradicts itself: the seeded ticket "Verification photo was not accepted" asks the customer about their ID photo (BR-06), but there is no way to send one.
- **Principle.** Tesler's law: the complexity of describing a problem should be carried by the system, and a photo carries it better than a paragraph. Jakob's law: shopping and support apps commonly accept photos, so customers expect it.
- **Options considered.** (a) Images only, on the form and the reply. (b) Any file type. (c) Images on the form only. Option (a) was chosen. It covers every scenario raised (receipts, screenshots, ID photos, damaged items) while keeping validation and storage simple. Other file types were declined, because no evaluator needed them and they raise the safety risk.
- **Constraint.** CashG is a study prototype and must not collect real identity documents (BR-07). The upload therefore reminds testers to use sample images, and the seeded ID ticket is reworded.
- **Revised requirements.** FR-05, FR-07, FR-10, FR-21, BR-04, BR-05, BR-06, BR-07; section 11 (new attachments table); section 12 (new address).
- **Acceptance criteria.** (1) Up to three JPG, PNG or WebP images of up to 5 MB each can be added on step 2 and in the reply box, each with a preview and a remove button. (2) A wrong type or an over-size file is refused, with a message, in the form and again on the server. (3) The review step lists the photos. (4) The photos appear in the activity for both the customer and support. (5) A ticket and its photos are saved together or not at all.
- **Impact.** This is the largest change. It answers the most frequent comment (all four groups) and removes the only task-blocking problem reported.

#### CH-02 — Live updates (Adopt, P1)

- **Comments.** Solo Mission wants "the ticket tracker to update live … the status should change on its own" (SM-W1). No UI/UX wishes "the tracker updated live" (NU-S1).
- **Verified.** Confirmed. The interface reloads only when a screen opens or the browser tab regains focus (NFR-08); there is no timed or pushed update.
- **Principle.** Nielsen's first heuristic, visibility of system status. Following a ticket like a parcel is the central idea of CashG (objective O2), so a tracker that changes only after a refresh weakens the main claim.
- **Options considered.** (a) Server-sent events: the server pushes changes. (b) Timed polling every 5 seconds. (c) A manual refresh button. Option (a) was chosen and needs no new installation. Option (b) proved unnecessary: the browser reconnects a dropped stream by itself, and every screen also reloads when its window regains focus. Option (c) was declined, because it still leaves the customer to do the work.
- **Revised requirements.** NFR-08; section 12.
- **Acceptance criteria.** With a ticket page, My tickets, the Help badge or the support queue open, a change made on the other side appears within 5 seconds, without any user action.
- **Impact.** It closes the gap the project itself ranked first in `07-recommendations.md`.

#### CH-03 — Notifications (Adapt, P2)

- **Comments.** Portal wishes "that I got a notification when the ticket moves" (PT-S3). No UI/UX wishes "for notifications when support replies" (NU-S2).
- **Verified.** Confirmed. Only the badge and the Inbox section signal an update.
- **Principle.** Visibility of system status. Research on status trackers recommends pushing updates to the person instead of making them check.
- **Why adapted.** Phone push notifications and SMS need a hosted server and a real phone number. Neither exists in an offline, local prototype.
- **Adapted solution.** When live updates (CH-02) bring a change, a toast appears on whatever screen the customer is on, and an item is added to Inbox.
- **Revised requirements.** New FR-16.
- **Acceptance criteria.** When support changes a stage or sends a message, the customer sees a toast naming the ticket and the change on any screen within 5 seconds, and the Inbox lists it.

#### CH-04 — "Was this resolved?" (Adopt, P2)

- **Comments.** Solo Mission wishes for "a one-tap way to confirm a resolved ticket or ask to reopen it" (SM-S1). No UI/UX wishes for "a "Was this resolved?" button to reopen a ticket" (NU-S3).
- **Verified.** Confirmed. Only support can close or reopen a ticket (BR-02).
- **Principle.** Nielsen's third heuristic, user control and freedom; Shneiderman's closure. The customer, not only support, should be able to end or continue the journey.
- **Revised requirements.** New FR-17; BR-01; BR-02; section 12.
- **Acceptance criteria.** (1) A resolved ticket shows "Was this resolved?" with "Yes" and "No". (2) "Yes" closes the ticket and records the customer's confirmation. (3) "No" asks for a short reason (5–1000 characters) and returns the ticket to In progress. (4) Both are refused by the server unless the ticket is resolved.

#### CH-05 — Stage timing (Adapt, P2)

- **Comments.** Portal needs "to know how long each stage usually takes, since the tracker only shows "Upcoming" with no estimate", and wishes for "an estimated time for each stage" (PT-N2, PT-S2).
- **Verified.** Confirmed, and by design. BR-03 states that nothing on the tracker is estimated.
- **Why adapted.** CashG has no real handling data, so any estimate would be invented. A missed estimate damages trust more than no estimate, and it would break BR-03. Portal's underlying question is "how long has this been going, and what happens next?", and that can be answered truthfully.
- **Adapted solution.** The current stop shows how long the ticket has been at that stage (for example "for 2 hours"), and each upcoming stop shows one plain sentence describing what happens there. Numeric estimates are declined until real handling data exists.
- **Revised requirements.** FR-11. BR-03 is reaffirmed, unchanged.
- **Acceptance criteria.** The current stop shows the time elapsed since it began, taken from the recorded event. Every upcoming stop shows its explanation. No future time appears anywhere.

#### CH-06 — Support console placement (Adapt, P1)

- **Comments.** Academic Key dislikes that the "Support console" button sits "right on the main user sidebar … an admin ticket queue mixed into the regular customer menu" (AK-D1). Solo Mission needs it "easier to find on mobile. It's hidden under Profile" (SM-N2). No UI/UX notes that "any customer could act as an agent" (NU-D4).
- **Verified.** Confirmed. The link is in the desktop sidebar and in Profile on phones (FR-26).
- **The conflict.** The first two comments pull in opposite directions: one wants the console less visible to customers, the other more visible on phones. The third raises error prevention.
- **Adapted solution.** One design answers all three. The console is removed from the customer navigation and from Profile. A single, clearly labelled "Staff view (for testers)" switch is placed in the same position on every screen size. Switching asks for confirmation, and the console shows a distinct "Staff view — demo" header, so nobody enters it by accident. The test guide links to `/support` directly.
- **Principle.** Consistency and standards (one place at every size); error prevention (confirmation); a match with real products, where customer and staff areas are separate.
- **Revised requirements.** FR-26, FR-35, section 6.2.
- **Acceptance criteria.** (1) No support link appears in the customer sidebar, bottom bar or Profile. (2) The Staff view switch is in the same place at 360 px and 1280 px. (3) Switching shows a confirmation. (4) The console header reads "Staff view — demo".

#### CH-07 — Demonstration clarity and the Cash in flow (Adapt, P2)

- **Comments.** Portal "cannot tell at a glance which parts really work" (PT-D4). No UI/UX notes that "Most pages … are demonstrations, so only the ticket flow can really be tested" (NU-D2). Solo Mission needs "full flows for common services like Cash In, Bills and Load" (SM-N1).
- **Verified.** Confirmed, and by design (section 4.2). Service pages say they are demonstrations only in a footnote at the bottom, which is easy to miss.
- **Adapted solution.** (1) Every demonstration tile and page carries a visible "Demo" tag at the top, which fixes the clarity problem at low cost. (2) Of the three flows requested, only **Cash in** is completed: choose a method → enter an amount → review → sample receipt. It was chosen because the main ticket scenario is a missing cash in, so the two journeys connect. Bills and Load are deferred.
- **Principle.** Visibility of system status (what is real); consistency (the full flow matches Send money).
- **Revised requirements.** FR-31.
- **Acceptance criteria.** (1) Every demo tile and page shows "Demo". (2) Cash in can be completed to a sample receipt, and that receipt offers "Report a problem with this".

#### CH-08 — Card flip control (Adopt, P2)

- **Comment.** "The small circular arrow in the corner just looks like a refresh balance icon" (AK-N1).
- **Verified.** Confirmed. The control is an unlabelled rotate icon (FR-30).
- **Principle.** Norman's signifiers; recognition rather than recall. A control must show what it does.
- **Revised requirements.** FR-30.
- **Acceptance criteria.** The front of the card shows a labelled "Card details" button, and the back shows a labelled "Back to front" button.

#### CH-09 — Risk explanation on Invest (Adopt, P3)

- **Comment.** "A short, simple explanation of what low-, medium-, and high-risk mean for people who are just starting out with ₱50" (AK-S1).
- **Verified.** Confirmed. The funds show only the labels "Low risk", "Medium risk" and "Higher risk".
- **Principle.** Match between the system and the real world; help and documentation.
- **Revised requirements.** New FR-39.
- **Acceptance criteria.** Invest shows "What do the risk levels mean?" with one plain sentence per level, marked as sample information, not financial advice.

#### CH-10 — Help badge label (Adopt, P2)

- **Comments.** "I wish the Help badge (the red "2") said what it counts, for example "2 updates"" (PT-S5); "The Help badge is unlabeled" (PT-D3).
- **Verified.** Confirmed. Screen readers hear "{n} with new updates", but sighted users see only a number (FR-13).
- **Principle.** Recognition rather than recall; visibility of system status.
- **Revised requirements.** FR-13.
- **Acceptance criteria.** Where space allows (desktop sidebar), the badge reads "{n} updates". On the phone bar the number stays, and the Help screen's My tickets row states "{n} with new updates".

#### CH-11 — Step counter (Adopt, P2)

- **Comment.** "The step counter says "Step 2 of 3" as soon as I pick a category from Help, so I never see Step 1 and the numbering feels off" (PT-D1).
- **Verified.** Confirmed. Choosing a category from Help opens step 2 directly (FR-03).
- **Principle.** Consistency; visibility of system status. A progress indicator must make sense to the person reading it.
- **Options considered.** (a) Renumber so that the form shows "Step 1 of 2". (b) Keep three steps and show step 1 as already completed. Option (b) was chosen: the count stays accurate, the shortcut stays, and the customer can see and change the category.
- **Revised requirements.** FR-03.
- **Acceptance criteria.** When opened from a category, the form shows step 1 as completed with "Category: {name} · Change" above step 2.

#### CH-12 — Transaction details field (Adapt, P2)

- **Comment.** "The "Transaction details" field is optional but looks like it matters for a missing cash in, and the hint is easy to miss" (PT-D2).
- **Verified.** Confirmed (FR-05).
- **Why adapted.** Making the field required would block concerns that have no transaction, such as Account and verification or Something else.
- **Adapted solution.** For categories about money (Cash in, Send money, Bills and payments, Merchant payment or refund, Unauthorized transaction), the field is labelled "Recommended" and shows a concrete example, such as "₱1,500, Nov 28, 9:15 AM, ref 1234".
- **Revised requirements.** FR-05.
- **Acceptance criteria.** For money categories, the label reads "Transaction details (recommended)" with the example visible without tapping. For other categories it reads "(optional)".

#### CH-13 — Study notice (Investigate, P2)

- **Comment.** "I wish the first screen did not open with a study-notice pop-up that I have to dismiss every time" (PT-S4).
- **Verified.** Partly. The notice is meant to appear once. The agreement is saved in the browser's storage, which browsers keep separately for each address and port. CashG moves to the next free port when port 4173 is busy (section 15), so the notice would reappear whenever the port changes. It also reappears in private windows.
- **Decision.** The notice itself stays: recording a tester's session without telling them first would be unethical. The repetition is fixed once its cause is confirmed.
- **Proposed fix.** Store the agreement on the server (in the settings table), so it survives restarts and port changes.
- **Revised requirements.** FR-38; section 11.
- **Acceptance criteria.** After agreeing once, the tester does not see the notice again after restarting CashG, even if the port changes.

#### CH-14 — QR button overlap and tap highlight (Investigate, P2)

- **Comments.** "The raised QR button covers part of the list behind it on phones" and "rows stay highlighted after I tap them on a touchscreen" (SM-D1, SM-D2); the same two points from No UI/UX (NU-D3).
- **Verified.** Partly (see 19.2, note 4). Both were listed as limitations in our own earlier evaluation. The stylesheet now switches off the row highlight on devices that cannot hover, but touchscreen laptops report that they can hover, so the highlight can still appear there. The QR overlap depends on the device's safe area and was not reproduced in our screenshots.
- **Decision.** Verify both on a real phone and on a touchscreen laptop, then fix what is reproduced.
- **Revised requirements.** New NFR-09.
- **Acceptance criteria.** (1) On a 360 px phone, the last item of every list can be scrolled fully above the raised QR button. (2) After a tap on a touch screen, no row stays highlighted.

#### CH-15 — Merchant payment or refund category (Adapt, P2)

- **Comments.** No UI/UX wants "a clear Return/Refund option for wrong or damaged items", and notes that the hints "are written for wallet problems, not returns" (NU-W2, NU-N2).
- **Verified.** Confirmed. The six categories cover wallet problems only, so the group had to choose "Something else" (FR-04).
- **Why adapted.** CashG is a wallet, not a shop, so returning goods belongs to the merchant. A payment to a merchant that went wrong, however, is a real wallet concern, and the wallet can help with the refund.
- **Adapted solution.** A seventh category, "Merchant payment or refund", with the example "Paid a store and the order was wrong or never came" and the hint "Tell us the store, the amount, the date and what went wrong. A photo helps." It works with photo attachments (CH-01).
- **Revised requirements.** FR-04, BR-04.
- **Acceptance criteria.** The category appears in Help and in step 1 with its example and hint, and the server accepts it.

#### CH-16 — Testing on phones and Macs (Adapt partly / Defer, P3)

- **Comment.** "The prototype only runs on Windows through a downloaded .bat file, so phones and Macs can't test it" (NU-D1).
- **Verified.** Confirmed (NFR-05).
- **Partly adopted now.** Mac and Linux steps (install Node.js 24, then run one command) already exist in the README. They are added to the tester guide.
- **Deferred.** A hosted copy would let phones take part. It needs (a) a separate sandbox for each visitor, since one shared database would show every visitor's tickets to everyone, and (b) the team's approval to publish online. Both are larger than this revision.
- **Revised requirements.** NFR-05.

#### CH-17 — Login for the Support console (Defer)

- **Comment.** "The Support console has no login, so any customer could act as an agent" (NU-D4).
- **Verified.** Confirmed, and by design (section 4.2): each tester owns both roles on a private copy.
- **Decision.** Deferred. CH-06 reduces the risk of entering the console by mistake. Login with customer and staff roles remains future work, needed once CashG is hosted (CH-16).

#### CH-18 — Tagalog and Taglish (Defer)

- **Comment.** "A Tagalog/Taglish option … would also help more Filipino users, especially seniors" (SM-S3).
- **Decision.** Deferred. It is valid (the Home greeting is already in Filipino), but translating every screen and the 44 design notes is high effort, and no evaluator reported failing a task because of language.

#### CH-19 — Larger-text, simpler mode (Defer)

- **Comment.** "A larger-text, simpler mode would also help … especially seniors" (SM-S4).
- **Decision.** Deferred. Text already scales with the browser's zoom (NFR-02), and no evaluator reported text that could not be read. A dedicated mode is planned with CH-18, informed by published research on Filipino senior e-wallet users.

### 19.7 Implementation order

| Order | Changes | Reason for the order |
|---|---|---|
| 1 | CH-01, CH-02, CH-06 | P1: the most-reported problem and the core concept |
| 2 | CH-11, CH-10, CH-08, CH-12, CH-15 | Low effort, clear confusion removed |
| 3 | CH-04, CH-05, CH-03 | Completes the ticket journey; CH-03 depends on CH-02 |
| 4 | CH-13, CH-14 | Investigate first, then fix |
| 5 | CH-07, CH-09, CH-16 (partly) | Demonstration polish |
| Later | CH-16 (hosting), CH-17, CH-18, CH-19 | Deferred, with reasons above |

After implementation, every acceptance criterion in 19.6 is checked (section 16.3), and the same groups are asked to rate the revised build with the same question, so that the 3.7 baseline can be compared.

## References

Baymard Institute. (n.d.). *Avoid multi-column forms*. https://baymard.com/blog/avoid-multi-column-forms

Baymard Institute. (n.d.). *Mobile form usability: Label position*. https://baymard.com/blog/mobile-form-usability-label-position

Brandi-Han. (n.d.). *GCash new app design being tested, with mixed reviews*. https://brandihan.com/gcash-tests-new-app-design/

GCash [@gcashofficial]. (n.d.). *How to submit a ticket* [Post]. X. https://x.com/gcashofficial/status/1656469326264938496

GCash [@gcashofficial]. (n.d.). *How to check ticket status* [Post]. X. https://x.com/gcashofficial/status/1890653292532744636

Laws of UX. (n.d.). https://lawsofux.com/

ManilaShaker. (2022). *GCash app gets a makeover*. https://manilashaker.com/gcash-app-gets-a-makeover/

Nielsen Norman Group. (n.d.). *Status trackers*. https://www.nngroup.com/videos/status-trackers/

Nielsen Norman Group. (n.d.). *Visibility of system status*. https://www.nngroup.com/articles/visibility-system-status/

Soriano, C. R., & Mamac, M. (2026). From SMS-based remittance toolkit to super-app: Platformed finance and the case of GCash. https://journals.sagepub.com/doi/10.1177/29768624261425416

Tech Pilipinas. (n.d.). *How to contact GCash hotline and customer service*. https://techpilipinas.com/gcash-hotline-customer-service/

World Wide Web Consortium. (2023). *Web Content Accessibility Guidelines (WCAG) 2.2*. https://www.w3.org/TR/WCAG22/

## Glossary

| Term | Meaning |
|---|---|
| Ticket | A customer's recorded concern, identified by a TKT- reference |
| Stage | One step of the ticket lifecycle (section 10.1) |
| Tracker | The vertical list of stages on the ticket page |
| Event | One recorded stage change or message, with who made it and when |
| Demo / demonstration | A screen that looks and responds like the real thing but uses sample data and moves no money |
| Demo record | One of the four sample tickets created on a fresh database |
| Support console | The staff side of CashG, at `/support` |
| MVP | Minimum viable product: the smallest version that tests the core idea |
| SUS | System Usability Scale, a 10-item questionnaire scored 0–100 |
| WCAG | Web Content Accessibility Guidelines |
| Toast | A short message that appears briefly at the edge of the screen |
| Sheet | A panel that slides over the screen and can be closed |
| Change (CH-xx) | One revision decided after peer evaluation, explained in chapter 19 |
| Comment ID | The code of one evaluator point, e.g. PT-N1 (Appendix B) |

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
| AK-R | Academic Key | Rating | "RATE = 3" | — | 19.1 | Recorded |
| SM-W1 | Solo Mission | I want | "I want the ticket tracker to update live" | Yes (known limit, NFR-08) | CH-02 | Adopt |
| SM-N1 | Solo Mission | I need | "full flows for common services like Cash In, Bills and Load" | Yes | CH-07 | Adapt (Cash in only) |
| SM-N2 | Solo Mission | I need | "Support console to be easier to find on mobile. It's hidden under Profile" | Yes (`Wallet.jsx:713`) | CH-06 | Adapt |
| SM-S1 | Solo Mission | I wish | "a one-tap way to confirm a resolved ticket or ask to reopen it" | Yes: support-only today | CH-04 | Adopt |
| SM-S2 | Solo Mission | I wish | "a way to attach a screenshot when reporting a problem" | Yes | CH-01 | Adopt |
| SM-S3 | Solo Mission | I wish | "A Tagalog/Taglish option" | — | CH-18 | Defer |
| SM-S4 | Solo Mission | I wish | "a larger-text, simpler mode" | — | CH-19 | Defer |
| SM-D1 | Solo Mission | I don't like | "the raised QR button covers part of the list behind it on phones" | Not reproduced in our screenshots; listed in our own `06-evaluation.md` | CH-14 | Investigate |
| SM-D2 | Solo Mission | I don't like | "rows stay highlighted after I tap them on a touchscreen" | Partly: switched off on touch-only devices (`styles.css:762`); may remain on touchscreen laptops | CH-14 | Investigate |
| PT-W1 | Portal | I want | "report a missing cash in quickly and know that support received it" | Met by FR-03–FR-08 | 19.4 | Keep |
| PT-W2 | Portal | I want | "see where my ticket is without having to message support" | Met by FR-11 | 19.4 | Keep |
| PT-N1 | Portal | I need | "a way to attach evidence … Task 5 could not be completed" | Yes. Task numbering [TBC] (19.2, note 2) | CH-01 | Adopt |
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
| PT-R | Portal | Rating | "4 … no way to attach evidence and no time estimates" | — | 19.1 | Recorded |
| NU-W1 | No UI/UX | I want | "The 3-step ticket form and the tracker with a timestamp per stage worked well" | — | 19.4 | Keep |
| NU-W2 | No UI/UX | I want | "a clear Return/Refund option for wrong or damaged items" | Yes: 6 wallet categories | CH-15 | Adapt |
| NU-N1 | No UI/UX | I need | "a way to attach a photo as proof … Scenario 5 couldn't be completed" | Yes. Scenario numbering [TBC] | CH-01 | Adopt |
| NU-N2 | No UI/UX | I need | "the hints are written for wallet problems, not returns" | Yes | CH-15 | Adapt |
| NU-S1 | No UI/UX | I wish | "the tracker updated live" | Yes | CH-02 | Adopt |
| NU-S2 | No UI/UX | I wish | "notifications when support replies" | Yes | CH-03 | Adapt |
| NU-S3 | No UI/UX | I wish | "a "Was this resolved?" button to reopen a ticket" | Yes | CH-04 | Adopt |
| NU-D1 | No UI/UX | I don't like | "only runs on Windows through a downloaded .bat file" | Yes | CH-16 | Adapt partly / Defer |
| NU-D2 | No UI/UX | I don't like | "Most pages (Send, Activity, Inbox) are demonstrations" | Yes, by design | CH-07 | Adapt |
| NU-D3 | No UI/UX | I don't like | "A tapped row stays highlighted … the raised QR button covers part of the list" | Partly (see SM-D1 and SM-D2) | CH-14 | Investigate |
| NU-D4 | No UI/UX | I don't like | "The Support console has no login, so any customer could act as an agent" | Yes, by design (v1.0 §3) | CH-06, CH-17 | Adapt / Defer |
| NU-R | No UI/UX | Rating | "Rating: 4/5. Very easy once it's running." | — | 19.1 | Recorded |

**Totals:** 40 points from 4 groups. Adopt 15 · Adapt 13 · Defer 2 · Investigate 4 · Keep 3 · Recorded 3. Solo Mission gave no rating. Points with two decisions are counted under the first.
