# CashG — Product Design and Requirements Document (PDR)

| | |
|---|---|
| **Project** | CashG: an academic redesign concept for a Philippine e-wallet, centred on a trackable support ticket |
| **Document** | Product Design and Requirements Document (PDR) |
| **Version** | 1.0 — Original (baseline) |
| **Status** | Frozen baseline. Describes the minimum viable product (MVP) as built, before peer evaluation. Contains no evaluator comments. |
| **Date** | 29 November 2026 |
| **Build described** | Commit `22f79da` of the CashG repository |
| **Companion document** | PDR v2.0 — Revised after peer evaluation |

## 1. Introduction

### 1.1 Purpose of this document

This document records what CashG is, who it is for, what it must do, and how well it must do it. It describes the minimum viable product (MVP) exactly as it was built, before any other group evaluated it. It serves three purposes:

1. It gives the adviser and the evaluating groups one complete reference for the product they are assessing.
2. It is the baseline against which every later change is compared. The revised document (PDR v2.0) refers to the requirement IDs defined here, so each change can be traced back to the original requirement it alters.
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

Sections 2 to 6 explain the background, objectives, scope, users and overall shape of the product. Sections 7 to 9 state the functional requirements screen by screen. Section 10 states the business rules that govern tickets. Sections 11 and 12 describe the data and the programming interface. Section 13 states the quality (non-functional) requirements. Sections 14 to 16 cover design principles, technology and verification. Section 17 lists assumptions, constraints and risks, and section 18 lists planned future work. References and a glossary close the document.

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

### 4.2 Out of scope, and why

| Excluded | Priority | Reason |
|---|---|---|
| Login and accounts | Won't | Each tester runs a private copy and plays both roles. Login would add setup with no benefit to what is being tested. |
| Real money, real payments, any GCash connection | Won't | Academic prototype; handling money is unsafe and out of the course scope. |
| Attachments on tickets | Could | Not needed to test the tracking concept in the first build. |
| Ticket assignment, internal notes, charts | Could | Needed only when several agents share a queue. |
| A hosted online copy | Could | Would need hosting, a per-visitor sandbox and approval to publish. |
| Full flows for Cash in, Bills and Load | Could | Their pages exist; completing a payment is a demo message. |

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
- **Desktop:** a left sidebar with the same destinations, plus a "Support console" link.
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

**FR-03 (Must). Three steps.** The form is split into three steps, each with its own title: (1) "What is this about?", (2) "Tell us what happened", (3) "Check your ticket". A progress bar and the line "Step N of 3" show the position. When a category is chosen from the Support center, the form opens directly at step 2 ("Step 2 of 3"), because step 1 has already been answered.

*Rationale:* progressive disclosure keeps each step short; the progress bar applies the goal-gradient effect.

**FR-04 (Must). Categories.** Step 1 offers six categories. Each shows an everyday example, and each sets its own hint for step 2.

| Category | Icon | Example shown | Hint under "What happened?" |
|---|---|---|---|
| Cash in | Plus | Money you added has not arrived | Tell us where you cashed in from, the amount and the time. |
| Send money | Send | Sent to the wrong number, or a transfer is missing | Tell us the amount, the time and the number you sent to. |
| Bills and payments | Receipt | A bill was charged twice or not posted | Tell us the biller, the amount and the date you paid. |
| Account and verification | User check | Verification, login or profile problems | Tell us what you were trying to do and what you saw on screen. |
| Unauthorized transaction | Shield alert | A transaction you did not make | Tell us the amount and the time. Never share your MPIN or OTP, even with us. |
| Something else | Question mark | Anything that does not fit above | Describe what happened in your own words. |

**FR-05 (Must). Details fields (step 2).** The chosen category is shown as a pill with a "Change" button, followed by these fields. All are text only.

| Field | Required | Length | Hint shown | Counter |
|---|---|---|---|---|
| Subject | Yes | 5–100 characters | A short summary, like "Cash in has not arrived". | Yes, "x/100" |
| What happened? | Yes | 20–2000 characters | The category hint (FR-04) | Yes, "x/2000" |
| Transaction details (optional) | No | 0–300 characters | Amount, date or a transaction reference, if you have them. | No |

Below the fields, a notice reads: "Never include your MPIN, a one-time code or a password. Support will never ask for them." The step ends with the button "Review ticket".

**FR-06 (Must). Validation and drafts.**

- FR-06.1 Each field is checked when the customer leaves it, and again when "Review ticket" is pressed. The messages are listed in BR-04.
- FR-06.2 If any field has an error, focus moves to the first field with a problem, and its error is announced to screen readers.
- FR-06.3 Back keeps everything that was typed.
- FR-06.4 Anything typed is kept as a draft in the browser for the current session. The step line then adds ". Draft saved on this device." On return, the form restores the draft and says ". We kept your unfinished ticket." The Support center offers "Finish your ticket" (FR-02).

**FR-07 (Must). Review (step 3).** A summary lists Category, Subject, What happened and Transaction details ("None given" when blank), each with an "Edit" button that returns to the right step. The submit button reads "Submit ticket", changes to "Sending" and locks while the request is in progress (so it cannot be sent twice), and reads "Try again" after a failure. A failure is shown in a notice headed "Your ticket was not sent", with the reason. If the server rejects a field, the form returns to step 2 with the error under that field.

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

**FR-10 (Must).** The ticket page answers "where is my concern, and do I need to do anything?".

| Region | Content |
|---|---|
| Title | The current stage's full name, e.g. "In progress" or "Waiting for you" |
| Reference line | The reference with a copy button; "Demo record" tag for seeded tickets |
| Action banner (only when waiting) | "We need a reply from you" — "Support asked a question below. Your ticket continues as soon as you answer." |
| Resolution banner (only when resolved) | "How this was resolved", followed by support's resolution note |
| Progress | Heading "Progress" and the tracker (FR-11) |
| The concern | Subject; description (long text is shortened at 400 characters with "Show full message" / "Show less"); Category; Transaction details; Submitted; Last updated |
| Activity | Every message and stage change in time order. Customer messages are titled "You", support messages "CashG Support". Stage notes are titled "Support asked for more information", "Resolution" or "Update from support". |
| Reply box | Labelled "Your reply" when support is waiting, otherwise "Add a message". Hint: "Support will see this. Never share your MPIN or a one-time code." Up to 1000 characters. Button "Send message" (changes to "Sending"). An empty message shows "Write a message first." |
| Closed ticket | The reply box is replaced by "This ticket is closed. If you still need help, open a new ticket." |
| Not found | "We could not find that ticket" — "Check the reference number and try again." Button "See my tickets". |

After a reply, a toast confirms "Reply sent. Your ticket is back with support." (when it answered a request) or "Message sent". Opening a ticket marks its updates as seen.

**FR-11 (Must). Tracker.** The tracker is a vertical list of stages joined by one line, like a parcel-delivery tracker.

| Stop state | How it looks | Screen-reader word |
|---|---|---|
| Done | Filled check mark, with the recorded date and time | "Completed" |
| Current | Ringed mark with a "Now" label | "Current step" |
| Upcoming | Hollow mark, the word "Upcoming", no time | "Not reached yet" |

The main stops are Submitted, Received, Under review, In progress, Resolved and Closed. "Waiting for you" appears as an extra stop only if it actually happened. The tracker stays vertical on every screen size, because one layout is easier to learn than two and matches the parcel apps people already use.

**FR-12 (Should). Information requests.** When support asks for information, the ticket's pill reads "Action needed" (the only amber element in a list), the action banner appears, and the reply box is labelled "Your reply". The customer's reply moves the ticket back to In progress automatically (BR-02).

### 7.6 Updates across the app

**FR-13 (Should). Update badge.** The Help item in the navigation shows a red badge with the number of tickets that changed since the customer last opened them. Screen readers hear "{n} with new updates". The visible badge shows the number only.

**FR-14 (Should). Report from a receipt.** In Activity, each transaction's receipt has "Report a problem with this". It opens the new ticket form with the category chosen (Cash in for cash ins; Send money for sent or received money; Bills and payments for the rest), the subject "Problem with: {transaction}", and the transaction details filled in. *Rationale:* Tesler's law — the system carries the complexity instead of the customer.

**FR-15 (Should). Ticket on Home.** Home shows a "Your support ticket" card for the first open ticket (a ticket waiting for the customer is shown first). It reads "Stop {n} of 6" with the stage explanation, or "We need a reply from you to continue." When more than one ticket is open, a link reads "All {n} open". On phones, a ticket waiting for the customer moves above the service tiles. With no open tickets the card reads "Need help with something?" — "You have no open support tickets." with a "Get help" button.

**Inbox (part of FR-34).** When any ticket has unseen updates, Inbox shows a "Support ticket updates" section above account updates.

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

**FR-21 (Must).** The page title is the ticket's subject. The left side shows "Customer concern" (description, category, transaction details or "None given", submitted time) and "History". The right side shows "Next step" (the action buttons) and "What the customer sees", a live preview of the customer's tracker.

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

**FR-26 (Must). Access.** The console is reached from the "Support console" link in the desktop sidebar, and from Profile → Support on phones ("The staff side, for testing the full ticket journey."). It is an open link with no login, because each tester plays both roles on their own copy.

## 9. Functional requirements: wallet demonstrations (Demo)

### 9.1 Home (`/`)

**FR-30 (Must).** Home is a two-column layout on desktop and one column on phones.

| Region | Content |
|---|---|
| Header | Avatar "BN", the greeting (section 6.3), and an Inbox bell |
| Balance card | Label "Available balance", the balance, a "Hide balance" / "Show balance" toggle and a "Cash in" button. The card tilts toward the pointer (or a finger drag). A small rotate icon ("Show the back of the card") flips it to show the back: "VALID THRU 11/30 · SAMPLE CARD" and a "Lock card" button (demo: "Locking the card is a demo. Nothing was changed."). |
| Services | Seven tiles: Send, Load, Transfer, Bills, Borrow, Savings, Invest, then "View all" |
| Your support ticket | See FR-15 |
| Where your money went | Money out across the last 8 transactions: Bills ₱2,982.75, Send money ₱850.00, QR payment ₱185.50, Load ₱100.00 (total ₱4,118.25) |
| Send again | Four recent contacts; each opens Send money with that contact |
| Offers | Two items tagged "Sample promo" |
| Recent activity | Four latest transactions and "View all" |

*Rationale:* Home keeps GCash's familiar blue balance area and icon grid (Jakob's law) but reduces the tiles from 11 to 7 (Hick's law).

### 9.2 All services and service pages

**FR-31 (Should).** "All services" (`/services`) lists 15 services in four groups, with a search box ("Search services"). "Send" opens the Send money flow; the other 14 open their own page at `/services/:id`. Every service page ends with the footnote "Design demonstration. Names, rates and balances on this page are samples, and no button here moves money." Every action button shows "{action} is a demo. Nothing was charged, sent or saved."

| Group | Service | What its page shows |
|---|---|---|
| Move money | Send | Opens Send money (FR-32) |
| Move money | Cash in | Monthly cash-in limit; online banks (fees and timing) and over-the-counter partners |
| Move money | Transfer | Recent recipients and a list of six sample banks |
| Move money | Scan QR | "Scan" / "My QR" switch; a viewfinder ("Point at a CashG QR code"); Upload QR, Flashlight; My QR with Share and Save image |
| Pay and top up | Bills | Saved billers with due dates and amounts; all billers with search and type filters |
| Pay and top up | Load | Mobile number (own number filled in); Data, Calls and texts, and Regular load options |
| Pay and top up | Transport | Transit card and toll tag with balances and "Reload" |
| Pay and top up | Shop | Four sample vouchers with "Buy" |
| Save and grow | Savings | Savings balance ₱9,300.00 at a sample 2.6% a year; three goals drawn as routes |
| Save and grow | Invest | Portfolio value ₱15,340.20; three funds labelled "Low risk", "Medium risk" and "Higher risk"; "Invest from ₱50" |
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

**FR-35 (Should).** Profile shows the customer's name, number and "Verified" pill, then these sections:

| Section | Rows |
|---|---|
| Appearance | Theme ("Light", "Dark", "Device"); Hide balance (switch); Design notes (switch: "Show the UX principle behind each screen.") |
| Monthly wallet limit | A bar: "₱28,450.00 used" of "₱100,000.00" |
| Security (demo) | Change MPIN; Biometric login; Trusted devices. Each opens a demonstration sheet with "Got it". |
| Support | My tickets; Support console (FR-26) |

### 9.7 Design notes

**FR-36 (Should).** A lightbulb control opens "Behind this screen", a panel of questions about the current screen's design. Opening a question highlights the part of the screen it explains. Notes exist on 13 screens, 44 questions in all, for example "Why is my balance on a card?", "Why only seven services here?", "Why three short steps?", "Where do the times come from?" and "Why only some stage buttons?". The notes can be switched on or off in Profile, and the panel can be minimised.

*Rationale:* the course assesses design reasoning, so the reasoning is shown inside the product where it applies.

### 9.8 Themes, study notice and errors

**FR-37 (Should). Themes.** Light, dark, or follow the device ("Device"). The choice is remembered.

**FR-38 (Should). Study notice.** When Microsoft Clarity is configured, a "Before you start" sheet explains that taps, scrolling and visited screens are recorded for a university usability study, and asks the tester not to type real personal or financial details. Recording starts only after "I understand, continue". The agreement is remembered by the browser.

**Page not found.** An unknown address shows "This screen does not exist" — "The link may be old, or the address was typed incorrectly." with "Go to Home".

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

**BR-01 Stage transitions.** Only these moves are allowed. They are defined once on the server, and the interface reads them from the server, so the console can never offer an invalid move.

| From | Allowed next stages |
|---|---|
| submitted | received |
| received | under_review |
| under_review | in_progress, waiting_for_customer |
| in_progress | waiting_for_customer, resolved |
| waiting_for_customer | in_progress |
| resolved | closed, in_progress (reopen) |
| closed | none |

Any other move is refused with: A ticket that is "{stage}" cannot move to "{stage}".

**BR-02 Who can change a stage.** Only support changes stages. The customer's one effect on the stage is that a reply to an information request moves the ticket from waiting_for_customer back to in_progress.

**BR-03 Truthful tracker.** The tracker is drawn only from recorded events. A stage that has not happened has no time, "Waiting for you" appears only if it occurred, and nothing is estimated or simulated.

**BR-04 Validation.** Input is checked in the form and again on the server.

| Field | Rule | Message in the form | Message from the server |
|---|---|---|---|
| Category | One of the six options | — | Choose a category. |
| Subject | Required, 5–100 characters | Give your ticket a short subject. / Please write at least 5 characters. You have {n}. / Please keep this under 100 characters. | This field is required. / Please write at least 5 characters. / Please keep this under 100 characters. |
| What happened? | Required, 20–2000 characters | Tell us what happened. / Please write at least 20 characters. You have {n}. / Please keep this under 2000 characters. | as above, with 20 and 2000 |
| Transaction details | Optional, up to 300 characters | Please keep this under 300 characters. | Please keep this under 300 characters. |
| Message | 1–1000 characters | Write a message first. | — |
| Support note (when required) | 5–1000 characters | — | Please write at least 5 characters. |

**BR-05 Saved together.** A ticket and its first event are saved together or not at all, so a ticket can never exist without its "submitted" record.

**BR-06 Demo records.** A fresh database holds four sample tickets, flagged as demo records and labelled "Demo record" on screen.

| Category | Subject | Where it stands |
|---|---|---|
| Cash in | Cash in from bank has not arrived | In progress, with a support update; unread |
| Account and verification | Verification photo was not accepted | Waiting for the customer: "The ID photo was too dark to read. Could you tell us which ID you used so we can guide you on retaking it?"; unread |
| Bills and payments | Electric bill payment was charged twice | Resolved: "The second charge was a duplicate. We returned 2,340.00 to your wallet." |
| Send money | Sent money to the wrong number | Submitted |

**BR-07 No credentials.** No MPIN, one-time code, password or real financial detail is requested anywhere. The form and reply box warn against sharing them.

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

| Server response | When |
|---|---|
| 403 "CashG only accepts requests from this computer." | A request comes from another computer |
| 413 "That request is too large." | The request is over 64 KB |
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
| NFR-05 | Delivery | On Windows, double-clicking `Start CashG.bat` starts the app. The first run downloads a private, checksum-verified copy of Node.js (about 36 MB) into `app\runtime`; later runs skip it. | Fresh-download test |
| NFR-06 | Security | The server listens only on this computer (127.0.0.1) and refuses requests from any other host or origin; requests over 64 KB are refused | Automated tests |
| NFR-07 | Motion | Interface animations stay under 300 ms, enter with ease-out, never start from zero size, and stop when the device asks for reduced motion | Motion review |
| NFR-08 | Freshness | A change made on the other side appears when a screen is opened, or when the browser tab regains focus. There is no live push. | Manual check |

**Accessibility details (NFR-02):**

- NFR-02.1 Semantic structure: one main heading per screen, page landmarks, real buttons and links, `lang="en"`.
- NFR-02.2 A "Skip to content" link appears on the first Tab press.
- NFR-02.3 Focus moves to the screen heading on every change of screen; a visible focus ring (2 px) is always shown.
- NFR-02.4 Every field has a visible label above it; errors are tied to their field and announced.
- NFR-02.5 A stage is always shown as an icon and a word, never by colour alone.
- NFR-02.6 The tracker is an ordered list, and the current stop is announced as the current step.
- NFR-02.7 Toasts and the ticket list are announced politely by screen readers.
- NFR-02.8 Sheets and dialogs use the browser's native dialog, so focus stays inside and Escape closes them.
- NFR-02.9 Touch targets are at least 44 px; hover highlights are switched off on devices that cannot hover.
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
| Support changes appear only on reopen or refocus | High | Tracker seems stale | Stated limitation; live updates planned |
| No login; the console is an open link | High | Any user can act as support | Acceptable for a private test copy; login planned |
| Several services end in a demo message | High | Testers may expect a full flow | Each page states that it is a demonstration |
| Node's built-in SQLite is labelled "release candidate" | Low | Possible change in a future Node.js | The exact tested Node.js version is downloaded |
| Clarity needs internet and can be blocked by ad blockers | Medium | Fewer recordings | Recording is optional |

## 18. Planned future work at baseline

Live tracker updates; "Was this resolved?" with reopen; screenshot attachments; full Cash in, Bills and Load flows; Tagalog and Taglish wording; a larger-text mode; login with customer and staff roles; ticket assignment and internal notes; a hosted copy; push or SMS notifications.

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
