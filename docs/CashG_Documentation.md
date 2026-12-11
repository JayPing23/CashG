# CashG — UX Process Documentation: From Research to MVP

| | |
|---|---|
| **Project** | CashG: a redesign concept for a Philippine e-wallet, centred on a support ticket the customer can track |
| **Course** | CIS - ITE 14 (9656), Saint Louis University |
| **Team** | CashG |
| **Members** | Aragon, Danielle John P.; Avaricio, Kenneth Russel C.; Antonio, Shantea Myles; Bod-oy, Roniel Steward A.; De Leon, Earl Macy R.; Paredes, Jayriel Ayomi T. |
| **Instructor** | Ma'am Rona Domantay |
| **Date** | December 2026 |
| **Final MVP** | https://github.com/JayPing23/CashG (release tag v2.0) |

## How to read this document

This is a chronological compilation of the team's UX process, in the order the MVP Task Guide requires. It reuses the team's earlier work: the planning report, the desk research, the usability test kit, the evaluation, and the two Product Design and Requirements Documents (PDR v1.0 and v2.0), which hold the full requirements and the full peer feedback.

Two conventions keep the evidence honest:

- **Evidence and interpretation are kept apart.** A statement backed by a source names the source. A statement that is the team's reading of the evidence is labelled *Interpretation*. A statement that has not been checked with users is labelled *Assumption*.
- **The research is secondary research.** It uses published sources, public user reviews and the peer usability evaluation. No interviews or surveys were run, so no participant quotes or survey figures are reported; this is a stated limitation (section 13.6).

## 1. Project Overview and Initial Context

### 1.1 Project identification

| Item | Detail |
|---|---|
| Project title | CashG: trackable support tickets for an e-wallet |
| Team name | CashG |
| Members | Aragon, Danielle John P. (developer of the prototype and MVP); Avaricio, Kenneth Russel C.; Antonio, Shantea Myles; Bod-oy, Roniel Steward A.; De Leon, Earl Macy R.; Paredes, Jayriel Ayomi T. |
| Date | December 2026 |

### 1.2 Product context and intended users

E-wallets such as GCash are used daily in the Philippines for cash in, transfers, bills and payments. When something goes wrong (a cash in that does not arrive, a double charge, money sent to the wrong number) the user's money is at stake and the only route is customer support.

CashG is an academic redesign concept of a GCash-style e-wallet. It uses its own name, logo and colours and is not affiliated with GCash. Its wallet screens are design demonstrations with sample data; its support ticket journey is fully working.

| Intended user | Context |
|---|---|
| E-wallet customers | Everyday users (students, workers, small store owners) who need to report a problem with a transaction and want to know what is happening |
| Support staff | Agents who receive, review and resolve tickets and need a clear queue |

### 1.3 Initial opportunity area

The broad area the team set out to investigate was: **what happens to an e-wallet user after they report a problem.** At the start this was an opportunity, not a confirmed problem. The team's starting assumption was that users feel left in the dark after reporting, and the research in section 2 was planned to test that assumption.

## 2. UX Research Plan and Research Evidence

### 2.1 Research objectives and questions

| Objective | Research question |
|---|---|
| Understand how users report a problem today | How does a GCash user file a support request, and through which channel? |
| Understand what users know while waiting | How does a user learn that the request was received, and how do they check its progress? |
| Understand what users want while waiting | What information is missing, and what do users do when they cannot find it? |
| Understand the existing design | How is the current app laid out, and where are Help and tickets placed? |

### 2.2 Participants

| Group | Why appropriate | Number and selection |
|---|---|---|
| Published sources and public user reviews (secondary research) | They record the official support process and many users' experiences of it | 11 sources, listed in the References; selected because they describe GCash's layout, help channels or ticket process |
| Peer evaluators (usability evaluation, section 10) | Students who had not built CashG and could use it as first-time users | 4 groups: Academic Key, Solo Mission, Portal, No UI/UX |
| Interview and survey participants | E-wallet users who have reported a problem | Planned but not conducted within the project timeline; the question lists are kept in Appendix A.2 for the next round |

No personal information about any participant is included in this document.

### 2.3 Methods and instruments

| Method | What it was used for | Instrument |
|---|---|---|
| Review of the existing process (desk research) | Layout of GCash, its help channels, how tickets are filed and checked | Source review table (Appendix A.1) |
| Review of public user reviews | Recurring complaints about support | Theme list (section 2.4) |
| Planned interviews and survey | Users' own experience of reporting a problem | Question lists (Appendix A.2) |
| Usability evaluation by peer groups | How first-time users handle the MVP | Test tasks, feedback form, rating (Appendix A.3) |

### 2.4 Evidence

**GCash's support process today (from sources).**

| Area | What the sources say | Source |
|---|---|---|
| Getting help | Help is at the bottom of the Home screen, or under Profile → Help → Get Help → Talk to Gigi | GCash official replies on X |
| Filing a ticket | Tickets are filed by chatting with the Gigi chatbot and typing "I want to submit a ticket" | GCash official replies on X |
| Checking a ticket | Under Profile → Help → Your Conversations, or by asking Gigi; updates also arrive by email | GCash on X; Tech Pilipinas |
| Home layout | 11 services plus View All on Home; 42 functions in seven clusters behind View All | Soriano and Mamac (2026) |
| Bottom bar | Home, Inbox, Pay QR, Activity, Profile | ManilaShaker; Z.com |

**Recurring complaints in public reviews.** Review sites collect mostly unhappy users, so these are recurring themes, not measured rates (Trustpilot; Unstar, 2026):

- Being stuck with the chatbot and finding it hard to reach a person.
- Filing a ticket and hearing nothing afterwards.
- Slow or unhelpful support in general.

No interviews or surveys were run, so this section reports no participant quotations or survey figures. The quoted phrases in section 4 are paraphrased review themes, not statements by participants.

### 2.5 Analysis

The source statements and review themes were grouped by stage of the support journey: *reaching help*, *filing*, *waiting*, and *outcome*. Each statement was then sorted into behaviour, need, frustration, workaround or expectation.

| Stage | What the evidence shows | Type |
|---|---|---|
| Reaching help | Help sits at the bottom of Home or deep in Profile | Behaviour (from sources) |
| Filing | Filing means a chatbot conversation; users report being stuck with it | Frustration (review theme) |
| Waiting | Status lives in a conversation history or arrives by email; users report hearing nothing | Frustration (review theme) |
| Waiting | Users ask GCash publicly on X how to submit and check tickets | Workaround (the official replies exist because users ask) |
| Outcome | How a ticket's outcome is shown was not found in any source | Gap; *Assumption* that it is unclear |

### 2.6 Key insights

1. **Waiting is the worst part.** The most repeated complaint is not filing a ticket but hearing nothing after it.
2. **Status is hidden in a conversation.** A ticket is a chat message, so there is no screen that shows where it is.
3. **Users go outside the app for answers.** Asking on social media is a workaround for missing information inside the app.

## 3. User Needs, Pain Points, and Opportunity Areas

### 3.1 User needs

| Need | Basis |
|---|---|
| Proof that the report was received | Review theme "filed and heard nothing" |
| A clear sense of where the concern is | Status hidden in Your Conversations or email |
| Knowing what happens next and whether anything is needed from them | *Assumption*, from the gap in sources about information requests |
| A short, predictable way to file | Review theme about being stuck with the chatbot |

### 3.2 Pain points

| Pain point | Who | What happens | When or where | Effect on the user |
|---|---|---|---|---|
| No visible progress after filing | Customers with an open ticket | They cannot see whether anyone is working on it | After filing, in the days that follow | Anxiety about their money; repeated contacts |
| Filing goes through a chatbot | Customers reporting a problem | They must find the right words for the bot | At the moment of reporting | Effort, and doubt that a ticket was created |
| Not told when support needs something | Customers whose ticket is waiting for information | The ticket stalls without them knowing | Mid-way through handling | Longer resolution (*Assumption*) |
| Outcome not clearly stated | Customers whose ticket is closed | They are unsure what was done | At the end | Uncertainty whether to follow up (*Assumption*) |

### 3.3 Pain-point prioritisation (Table C.1)

Frequency is qualitative: a theme repeated across sources counts as frequent. It is not a measured rate.

| Pain Point | Research Evidence | Frequency / Severity | User Impact | Priority |
|---|---|---|---|---|
| No visible progress after filing | Review theme "filed a ticket and heard nothing" (Trustpilot; Unstar, 2026); status only in Your Conversations or email (GCash on X; Tech Pilipinas) | Frequent / High: money is at stake | Anxiety, repeated contacts, public complaints | 1 (chosen) |
| Filing goes through a chatbot | Tickets are filed by typing to Gigi (GCash on X); review theme "stuck with the chatbot" | Frequent / Medium | Effort and doubt at the moment of reporting | 2 |
| Not told when support needs something | Not found in sources | Unknown / Medium (*Assumption*) | Ticket stalls | 3 |
| Hard to reach a person, slow support | Review themes | Frequent / High | Frustration | Out of scope: staffing and response speed cannot be fixed by an interface |

### 3.4 Findings, interpretations and assumptions

- **Finding:** tickets are filed through a chatbot and checked in a conversation history or by email. *(Sources.)*
- **Finding:** users repeatedly complain of hearing nothing after filing. *(Review themes; not a measured rate.)*
- **Interpretation:** the silence users describe comes from progress being invisible, not necessarily from slow work.
- **Assumption:** users are not clearly told when support is waiting on them. Not confirmed by any source.

## 4. Empathy Map

**User segment:** an everyday e-wallet customer who has just reported a problem with their money.

*Draft built from the evidence in section 2. Items labelled Interpretation are the team's reading, not user statements.*

| Quadrant | Content | Basis |
|---|---|---|
| **Says** | "I filed a ticket and heard nothing." "I can't get past the chatbot." | Paraphrased review themes (Trustpilot; Unstar, 2026) |
| **Says** | "How do I check my ticket?" | Questions users post to GCash on X, which the official account answers |
| **Thinks** | "Is anyone even looking at this? Is my money gone?" | *Interpretation* |
| **Does** | Types "I want to submit a ticket" to the chatbot; opens Profile → Help → Your Conversations; waits for email; asks on social media | Sources (GCash on X; Tech Pilipinas) |
| **Feels** | Anxious, ignored, powerless | *Interpretation*, from the tone of the review themes |

| | |
|---|---|
| **Needs** | Proof of receipt; visible progress; to know what happens next |
| **Frustrations** | Silence; a chatbot in the way; status buried in a conversation |
| **Motivations** | Getting their money back with as little effort as possible |
| **Barriers** | No screen that shows ticket progress; no clear signal when they must act |

**What the empathy map reveals.** The user's main burden is not the problem itself but the uncertainty that follows reporting it. They spend effort *checking* rather than *acting*. A design that removes the need to check would address the strongest emotion on the map.

## 5. User Persona

*Built from the patterns in sections 2 to 4. The demographic details are representative, not taken from a real person.*

| | |
|---|---|
| **Name** | Mika (fictional) |
| **Age and context** | 21, college student; uses an e-wallet every day for transport, food and transfers from family |
| **Technology** | Mid-range Android phone; comfortable with apps; uses mobile data |
| **Goal** | Get a missing ₱1,500 cash in back without spending her day on it |
| **Behaviours** | Reports problems from her phone; checks the app repeatedly while waiting; asks friends or social media when unsure |
| **Needs** | Proof her report was received; where it is now; what she must do, if anything |
| **Frustrations** | Talking to a bot; silence after filing; not knowing if the money is lost |
| **Motivations** | Peace of mind; not losing money she needs this week |
| **Constraints** | Limited time between classes; small screen; may not read long text |

**Why Mika is the primary user.** Every pain point in section 3 is experienced by the customer. Daily users are the largest group and the most exposed to transaction problems. Designing for Mika's anxiety while waiting addresses the top-priority pain point directly.

**Secondary users.** *Assumptions, not yet supported by separate research:* an older store owner with lower digital confidence who needs plain language and one obvious next step; and a support agent who needs a scannable queue and one-step updates. The agent is included because the tracker can only show what support records.

## 6. Root-Cause Analysis: 5 Whys

**Problem:** after reporting a problem, customers contact support again and fear their money is lost.

### 6.1 5 Whys analysis (Table C.2)

The chain stops at four steps, because the fourth answer reaches a cause the design can act on. The guide allows a shorter chain when the evidence supports it.

| Step | Why Question | Evidence-Based Answer |
|---|---|---|
| 1 | Why do customers contact support again after filing? | Because they cannot tell whether anything is happening. Evidence: review theme "filed a ticket and heard nothing" (Trustpilot; Unstar, 2026). |
| 2 | Why can't they tell? | Because status lives in a conversation history (Profile → Help → Your Conversations) or arrives by email, not on a screen built to show progress. Evidence: GCash on X; Tech Pilipinas. |
| 3 | Why is status kept in a conversation? | Because tickets are created inside a chatbot conversation, so a ticket is a message, not an item with stages. Evidence: GCash on X ("I want to submit a ticket" to Gigi). |
| 4 | Why does that leave the customer uninformed? | Because without defined stages, support's progress is never turned into something the customer can see: there is no "where it is now" and no "what happens next". *Interpretation* drawn from answers 2 and 3. |

### 6.2 Root-cause statement

**Support's progress on a ticket is not recorded as stages the customer can see, so the customer experiences silence even while work is happening.**

| Cause | Can CashG address it? |
|---|---|
| Ticket has no visible stages | Yes: a tracker built from recorded stages |
| Filing happens inside a chatbot | Yes: a short form with a reference number |
| Customer not told when support needs something | Yes: a clear "action needed" state |
| Support staffing and response speed | No: outside the scope of an interface |
| Bank-side delays | No: outside the e-wallet's control |

## 7. Problem Statement and How Might We

**Problem statement.** An e-wallet user who has reported a problem with their money needs a way to see where their concern is and what happens next, because silence after reporting makes them assume their money is lost and contact support again.

**Supporting evidence.** Sections 2.4 (review themes and the GCash process), 3.3 (priority 1) and 6.2 (root cause).

**How Might We questions.**

1. How might we let customers follow their support ticket step by step, the way they track a parcel?
2. How might we make it obvious when support needs something from the customer?
3. How might we let customers report a problem in a few short steps and know at once that it was received?

## 8. Ideation: Crazy 8s and Solution Selection

### 8.1 Crazy 8s

The team used one Crazy 8s sheet: a page folded into eight panels, one quick idea per panel, about a minute each, all aimed at the How Might We questions in section 7. The ideas are numbered 1 to 8 and drawn as rough phone wireframes. The four marked ★ were carried forward into the prototype.

![Crazy 8s board: eight ideas for following a support ticket. ★ marks the ideas carried forward (1, 4, 5 and 7). Source: docs/crazy8s-board.html](screenshots/crazy8s-board.png)

| # | Idea | What it answers |
|---|---|---|
| 1 | Parcel-style tracker with the time of every stop | Where is it now, and what comes next (HMW 1) |
| 2 | Chatbot that answers status questions | Where is it now, through conversation |
| 3 | Email and SMS status updates | Being told without opening the app |
| 4 | Three-step form that ends with a reference number | Proof the report was received (HMW 3) |
| 5 | "Action needed" banner with a reply button | Knowing when support needs something (HMW 2) |
| 6 | Countdown to the expected resolution | How long it will take |
| 7 | Live ticket card on the Home screen | Seeing progress without going to look for it |
| 8 | Call-back request with a queue position | Reaching a person |

### 8.2 Clustering and comparison

The ideas were clustered into concept directions and compared against the user needs, feasibility, impact and the project's constraints (a class project, no real money, must run on a classmate's laptop). The eight ideas fell into five clusters: **tracking progress** (ideas 1 and 7), **reporting and receipt** (4), **prompting the customer** (5), **outside channels** (2, 3 and 8) and **time promises** (6).

| Concept direction | Meets user needs | Feasibility | Impact | Constraint fit | Decision |
|---|---|---|---|---|---|
| Parcel-style tracker drawn from recorded stages, shown on Home (ideas 1, 7) | High: answers "where is it" and "what next" | High | High | Good | **Selected** |
| Short guided ticket form with a reference number, plus "Action needed" (ideas 4, 5) | High: proof of receipt | High | High | Good | **Selected** |
| Chatbot for status (idea 2) | Low: the source of the frustration | Medium | Low | Fair | Rejected |
| Email or SMS status updates only (idea 3) | Medium: still leaves the app silent | Low (needs a real service) | Medium | Poor | Deferred |
| Countdown to resolution (idea 6) | Medium | Low: no real data | Risky: a missed estimate harms trust | Poor | Rejected |
| Call-back queue (idea 8) | Medium: reaches a person | Low: depends on staffing | Medium | Poor | Rejected: staffing is outside an interface |

### 8.3 Selected concept and rationale

The team combined the two selected directions: **a three-step ticket form that ends with a reference number, followed by a parcel-delivery-style tracker.** Users already understand parcel tracking from online shopping (Jakob's Law). Every stop on the tracker is drawn from what support actually records, so it can never show progress that did not happen. A support console moves the ticket from stage to stage.

## 9. Initial Prototype

**INITIAL PROTOTYPE.** The first working version of CashG, as evaluated by the peer groups. Source: https://github.com/JayPing23/CashG/tree/v1.0 (commit `22f79da`). Full description: PDR v1.0.

### 9.1 Core tasks

1. Report a problem and receive a reference number.
2. Find the ticket and say what stage it is at.
3. Notice when support needs a reply, and reply.
4. Read how the ticket was resolved.
5. As support: acknowledge, review, ask for information, resolve and close a ticket.

### 9.2 Screen flow

```
Customer:  Home → Help → choose category → describe the problem → review → "We have your ticket" (TKT-reference)
           → My tickets → ticket page (tracker + activity) → reply when "Action needed" → read the resolution
Support:   Queue → ticket → Acknowledge → Start review → Ask for information / Start work → Resolve (with note) → Close
```

### 9.3 Main screens

![INITIAL PROTOTYPE: Home, with the balance card, service grid and the support ticket card](screenshots/desktop-dark-home.png)

![INITIAL PROTOTYPE: Help, with the ticket categories](screenshots/desktop-dark-help.png)

![INITIAL PROTOTYPE: New ticket form, showing field errors](screenshots/desktop-dark-new-ticket-errors.png)

![INITIAL PROTOTYPE: Ticket page with the parcel-style tracker](screenshots/desktop-dark-ticket-in-progress.png)

![INITIAL PROTOTYPE: Ticket waiting for the customer, with the "We need a reply" banner](screenshots/desktop-dark-ticket-waiting.png)

![INITIAL PROTOTYPE: Support console queue](screenshots/desktop-dark-support-queue.png)

### 9.4 How it addresses the pain point and HMW

| Design decision | Pain point or HMW it answers | Principle |
|---|---|---|
| Reference number on a confirmation screen | Proof of receipt (HMW 3) | Visibility of system status |
| Tracker with the time of every stage reached | Where is it now (HMW 1, priority 1) | Jakob's Law; visibility of system status |
| "Action needed" pill and banner when support asks for information | What must I do (HMW 2) | Von Restorff effect |
| Three-step form instead of a chatbot | Filing through a chatbot (priority 2) | Progressive disclosure; error prevention |
| Live stage on the Home screen and a badge on Help | Removes the need to go looking | Recognition rather than recall |

## 10. Usability Evaluation and Feedback

### 10.1 Method

Four peer groups each ran their own copy of the initial prototype on their own laptop, using the tester guide (`docs/How to test CashG.md`). They completed the test tasks in Appendix A.3, playing both the customer and the support agent, then filled in a structured feedback form with four prompts (I want, I need, I wish, I don't like) and an overall rating from 1 (very difficult) to 5 (very easy).

### 10.2 Ratings

| Group | Rating | Reason given |
|---|---|---|
| Academic Key | 3 | No reason given |
| Solo Mission | No rating | — |
| Portal | 4 | Three short steps with a review screen, reference with a copy button, clear tracker; one point lost for no evidence upload and no time estimates |
| No UI/UX | 4 | "Very easy once it's running"; missing evidence upload and the setup are the gaps |

**Mean rating: 3.7 out of 5** (three ratings). With so few ratings this describes these evaluators, not users in general; it is the baseline for the next round.

### 10.3 Analysis

Each response was split into single points and given an ID (group code, prompt letter, number), which produced **40 points**. Each point was checked against the running app before a decision was made, and scored for reach (how many groups raised it), severity and effort.

| Decision | Points | Meaning |
|---|---|---|
| Adopt | 15 | Built as suggested |
| Adapt | 13 | The need was met in a different way |
| Investigate | 4 | Checked in the app before deciding |
| Keep | 3 | Praised; kept unchanged |
| Defer | 2 | Valid, but outside this MVP |
| Recorded | 3 | Data notes (ratings, duplicates) |

### 10.4 Main findings

1. **No way to attach evidence.** Raised by all four groups; two could not finish a task that needed a screenshot.
2. **Updates needed a refresh.** Changes by support appeared only when a screen was reopened.
3. **The Support console sat in the customer menu.** Confusing for one group; hard to find on phones for another.
4. **Demo screens were not clearly marked.** Testers could not tell which parts really worked.
5. **Small clarity issues:** an unlabelled card-flip icon, an unlabelled Help badge, a step counter that started at step 2.

The verbatim comments of every group are in PDR v2.0, Appendix A; the full 40-point register is in PDR v2.0, Appendix B.

## 11. Revised Prototype

**REVISED PROTOTYPE.** Source: https://github.com/JayPing23/CashG/tree/v2.0. Full description, with every change cited to the group that suggested it: PDR v2.0.

### 11.1 Usability Findings and Revision Log (Table C.3)

Based on the peer-evaluation results. Group codes: AK Academic Key, SM Solo Mission, PT Portal, NU No UI/UX. Severity 1 (minor) to 3 (blocks a task).

| Observed Issue / Feedback | Evidence | Severity / Priority | Design Revision | Status / Rationale |
|---|---|---|---|---|
| Cannot attach a photo of the problem | AK-W1, SM-S2, PT-N1, PT-S1, NU-N1 (all 4 groups) | 3 / P1 | Up to 3 photos on a new ticket and on replies; the type is checked from the file itself | Done (CH-01). Blocked a task for two groups |
| Updates appear only after a refresh | SM-W1, NU-S1 | 2 / P1 | Live updates to the tracker, badge and queue | Done (CH-02) |
| No notice when the ticket moves | PT-S3, NU-S2 | 2 / P2 | A notice on any screen, and the change listed in Inbox | Done (CH-03). Adapted: in-app, because the MVP has no real push service |
| Cannot confirm or reopen a resolved ticket | SM-S1, NU-S3 | 2 / P2 | "Was this resolved?" with Yes (close) or No (reopen with a reason) | Done (CH-04) |
| Wants a time estimate per stage | PT-N2, PT-S2 | 2 / P2 | Time already spent at the current stage, and what each next stage means | Done (CH-05). Adapted: no real data for estimates; a wrong estimate harms trust |
| Support console mixed into customer menus | AK-D1, SM-N2, NU-D4 | 2 / P1 | One "Staff view (for testers)" switch in the same place on every screen size, with a confirmation; distinct staff header | Done (CH-06). Adapted to satisfy two opposite comments |
| Cannot tell which parts are demos; wants full flows | SM-N1, PT-D4, NU-D2 | 2 / P2 | "Demo" tags on every demo tile and page; Cash in made a full flow ending in a receipt that can be reported | Done (CH-07). Bills and Load flows deferred |
| Card-flip icon looks like "refresh" | AK-N1 | 2 / P2 | Labelled "Card details" and "Back to front" buttons | Done (CH-08) |
| Risk levels on Invest unexplained | AK-S1 | 1 / P3 | "What do the risk levels mean?" with one plain sentence per level | Done (CH-09) |
| Help badge shows only a number | PT-S5, PT-D3 | 1 / P2 | Badge reads "n updates" in the sidebar | Done (CH-10) |
| Step counter starts at "Step 2 of 3" | PT-D1 | 2 / P2 | Step 1 shown as done: "Category: … · Change" | Done (CH-11) |
| Transaction details look optional but matter | PT-D2 | 2 / P2 | "(recommended)" with a concrete example for money problems | Done (CH-12) |
| Study notice reappears | PT-S4 | 1 / P2 | Agreement saved by the app itself, not the browser, so it survives restarts | Done (CH-13). Investigated: cause was the browser storage being per address |
| QR button covers the list; rows stay highlighted on touch | SM-D1, SM-D2, NU-D3 | 1 / P2 | More space below lists; hover styles were already limited to mouse devices | Done (CH-14). Investigated |
| No category for store refunds | NU-W2, NU-N2 | 2 / P2 | New category "Merchant payment or refund" | Done (CH-15) |
| Hard to test on phones and Macs | NU-D1 | 2 / P3 | Mac and Linux steps in the tester guide | Partly done (CH-16). A hosted copy is deferred |
| Support console has no login | NU-D4 | 2 / — | — | Deferred (CH-17): accounts are outside this MVP |
| Tagalog / Taglish option | SM-S3 | 1 / — | — | Deferred (CH-18) |
| Larger-text, simpler mode | SM-S4 | 1 / — | — | Deferred (CH-19) |

### 11.2 Before and after

![BEFORE (initial prototype): the card back was reached through an unlabelled round-arrow icon](screenshots/desktop-dark-home-card-back.png)

![AFTER (revised prototype): labelled "Card details" and "Back to front" buttons; tester bar at the top](screenshots/v2-card-back.png)

![AFTER: the Staff view switch asks for confirmation before leaving the customer app](screenshots/v2-staff-switch.png)

![AFTER: step 1 shown as done, transaction details marked "(recommended)", and photos can be added](screenshots/v2-new-ticket-step1-done.png)

![AFTER: the tracker shows how long the ticket has been at its current stage and explains every upcoming stop](screenshots/v2-tracker-elapsed.png)

![AFTER: "Was this resolved?" lets the customer close or reopen the ticket](screenshots/v2-was-this-resolved.png)

![BEFORE: Invest listed risk labels with no explanation](screenshots/desktop-dark-invest.png)

![AFTER: "What do the risk levels mean?", marked as sample information, not financial advice](screenshots/v2-invest-risk.png)

## 12. MVP Scope and Development

### 12.1 MVP definition

The MVP is the smallest version that lets a customer **report a money problem, receive a reference number, and follow it to a resolution they confirm**, while a support agent moves it through recorded stages. This tests the core value proposition: *visible progress removes the silence after reporting.* Everything else in the wallet is a labelled design demonstration.

### 12.2 MVP Feature Prioritisation (Table C.4)

| Feature | User Need Addressed | Priority | Reason | MVP Status |
|---|---|---|---|---|
| Three-step ticket form with reference number | Proof of receipt | Must | Starts the core journey | Working |
| Parcel-style tracker from recorded stages | Where is it now, what next | Must | The core value proposition | Working |
| Support console (queue, stage changes, notes) | Progress must come from real actions | Must | The tracker needs a source of truth | Working (Staff view) |
| "Action needed" state and customer reply | Knowing when to act | Must | Closes the information loop | Working |
| Photo attachments | Showing the problem | Must (v2) | Raised by all four groups | Working |
| Live updates and notices | No need to check | Should | Removes refreshing | Working |
| "Was this resolved?" | Control over the outcome | Should | Customer ends the journey | Working |
| Report from a receipt (pre-filled ticket) | Less typing | Should | Fewer errors | Working |
| Cash in flow | Connects to the main scenario | Could | The demo scenario starts here | Working (sample data) |
| Other wallet services | Context of a real e-wallet | Could | Shows UX laws applied | Design demonstrations, tagged "Demo" |
| Design notes on every screen | Explains the reasoning | Could | Academic purpose | Working |
| Login and accounts | Real separation of customer and staff | Won't (this MVP) | Not needed to test the core value | Deferred |
| Tagalog, larger-text mode | Language and accessibility | Won't (this MVP) | Valid; needs more time | Deferred |

### 12.3 Technology stack and major components

| Layer | Choice | Reason |
|---|---|---|
| Interface | React, built with Vite | Fast to build; one code base for phone and desktop layouts |
| Server | One Node.js file using only built-in modules | Runs on a classmate's laptop with nothing to install |
| Database | SQLite through Node's built-in module | One file; tickets survive restarts |
| Live updates | Server-sent events | Built into browsers and Node; no extra service |
| Delivery | `Start CashG.bat` with a private copy of Node | One double-click on Windows; steps for Mac and Linux in the tester guide |

### 12.4 Data requirements

| Table | Holds |
|---|---|
| `tickets` | Reference, category, subject, description, transaction details, status, resolution note, times |
| `ticket_events` | Every stage change and message, who made it and when; the tracker is drawn only from these |
| `attachments` | Photo name, type, size and file location, linked to the event it belongs to |
| `settings` | Reference counter and the tester's study-notice agreement |

### 12.5 Integrations, privacy and security

- **Integrations:** none required. Microsoft Clarity session recording is optional and switched on only after the tester agrees to a notice.
- **Local only:** the server listens on this computer only and refuses requests from other hosts or websites.
- **Input checks:** every field is checked in the form and again on the server; requests have size limits.
- **Photos:** only real JPG, PNG or WebP images up to 5 MB are kept; the type is read from the file's own bytes. The form warns testers to use sample images, never a real ID or card.
- **No credentials:** no MPIN, password or one-time code is asked for anywhere; all data is sample data.

### 12.6 How the MVP implements the validated design

| Validated design element | Where it is in the MVP |
|---|---|
| Tracker drawn only from recorded events | `buildTracker` in `web/src/lib.js`; the transition rules in `app/server.js` |
| Short form with review and reference | New ticket screen (`web/src/pages/Tickets.jsx`) |
| Clear action-needed state | Status "Waiting for you", banner and amber pill |
| Peer-evaluation revisions CH-01 to CH-16 | Release v2.0; each listed in Table C.3 |

**Verification.** Server tests 13 of 13 pass; interface logic tests 11 of 11 pass; an automated browser test of 19 steps (submission, errors, the full support journey, drafts, pre-filled reports, themes, landmarks and labels on 12 screens, keyboard reach) passes 19 of 19 with no browser errors.

## 13. Final MVP Demonstration and Reflection

### 13.1 Demonstration scenario

**Mika cashes in ₱1,500 from her bank, but it does not show in her wallet.** The video presentation shows this from start to finish:

1. Mika cashes in ₱1,500 and gets a sample receipt.
2. From the receipt she taps "Report a problem with this"; the ticket opens with the details already filled in.
3. She describes the problem, adds a photo of her bank's confirmation, reviews and submits, and receives a reference number.
4. The tracker shows the ticket's current stage and what happens next.
5. In the Staff view, an agent acknowledges the ticket, reviews it and asks for a screenshot.
6. Back in the customer app, the Help badge and the Home card show that action is needed; Mika replies with a photo.
7. Support resolves the ticket; Mika's screen updates by itself and a notice appears.
8. Mika answers "Was this resolved?" with Yes, and the ticket closes.

![FINAL MVP: sample cash-in receipt with "Report a problem with this"](screenshots/v2-cashin-receipt.png)

![FINAL MVP: reviewing the ticket, with the attached photo, before submitting](screenshots/v2-review-with-photo.png)

![FINAL MVP: the Staff view queue](screenshots/v2-staff-queue.png)

![FINAL MVP: the ticket updates to Resolved live, with a notice](screenshots/v2-live-resolved.png)

### 13.2 What works, what is simulated, what is incomplete

| Works | Simulated or limited | Incomplete |
|---|---|---|
| The full ticket journey for customer and support, saved in a database | Balances, transactions and all wallet services use sample data; no money moves | Login and separate customer and staff accounts |
| Photo attachments, live updates, notices, "Was this resolved?" | The Staff view is reachable by any tester (by design, for testing) | Tagalog and larger-text options |
| Cash in flow to a sample receipt | Runs on one computer; not hosted online | Full Bills and Load flows; a hosted copy for phones |

### 13.3 How research shaped the MVP

The research showed that the worst part of support is the silence after filing. That made the tracker, not the wallet, the centre of the MVP. The finding that tickets live inside a chatbot conversation led to a short form with an immediate reference number. The gap around information requests led to the "Action needed" state.

### 13.4 How usability feedback changed the design

Peer evaluation found problems the team could not see from the inside: no way to attach evidence (raised by all four groups), the console mixed into customer menus, and unmarked demo screens. Sixteen changes were made, each traceable to the group that raised it. Some requests were adapted rather than copied: instead of time estimates, which would have to be invented, the tracker shows the time already spent and what each next stage means.

### 13.5 Lessons learned

- Users need support to be **visible** as much as fast.
- Testing with people outside the team finds problems the builders stop seeing.
- Feedback is most useful when it is checked against the product before acting on it; four points turned out to need investigation first.

### 13.6 Known risks

- The evaluation is small (four groups, three ratings), so its results describe these evaluators, not all users.
- The primary user research is limited to published sources and reviews; interviews with real e-wallet users would strengthen the persona.
- Node's built-in SQLite module is still labelled "release candidate".

### 13.7 Recommended next steps

1. Re-test with the same groups against the 3.7 baseline.
2. Interview e-wallet users who have reported a problem, to confirm or correct the persona and the assumptions marked in this document.
3. Add login with customer and staff roles, then a hosted copy for phone testing.
4. Add Tagalog wording and a larger-text mode.

### 13.8 Links

| Item | Link |
|---|---|
| Initial prototype (as evaluated) | https://github.com/JayPing23/CashG/tree/v1.0 |
| Revised prototype | https://github.com/JayPing23/CashG/tree/v2.0 |
| Final MVP (download and run) | https://github.com/JayPing23/CashG/archive/refs/tags/v2.0.zip, then follow `docs/How to test CashG.md` |
| Source code and all documents | https://github.com/JayPing23/CashG |
| MVP video presentation | https://github.com/JayPing23/CashG/releases/download/v2.0/CashG_MVP_Presentation.mp4 (release page: https://github.com/JayPing23/CashG/releases/tag/v2.0) |

## References

Brandi-Han. (n.d.). *GCash new app design being tested, with mixed reviews*. https://brandihan.com/gcash-tests-new-app-design/

Brooke, J. (1996). SUS: A "quick and dirty" usability scale. In P. W. Jordan et al. (Eds.), *Usability evaluation in industry* (pp. 189–194). Taylor & Francis.

GCash [@gcashofficial]. (2023). *How to submit a ticket* [Post]. X. https://x.com/gcashofficial/status/1656469326264938496

GCash [@gcashofficial]. (2025). *How to check ticket status* [Post]. X. https://x.com/gcashofficial/status/1890653292532744636

ManilaShaker. (2022). *GCash app gets a makeover*. https://manilashaker.com/gcash-app-gets-a-makeover/

Nielsen, J. (1994). *10 usability heuristics for user interface design*. Nielsen Norman Group. https://www.nngroup.com/articles/ten-usability-heuristics/

Norman, D. (2013). *The design of everyday things* (Revised ed.). Basic Books.

Soriano, C. R., & Mamac, M. (2026). From SMS-based remittance toolkit to super-app: Platformed finance and the case of GCash. https://journals.sagepub.com/doi/10.1177/29768624261425416

Tech Pilipinas. (n.d.). *How to contact GCash hotline and customer service*. https://techpilipinas.com/gcash-hotline-customer-service/

Trustpilot. (n.d.). *GCash reviews*. https://www.trustpilot.com/review/www.gcash.com

Unstar. (2026). *Is GCash legit and safe? What reviews say*. https://unstar.app/blog/is-gcash-legit-safe-e-wallet-app-reviews-2026

Yablonski, J. (2020). *Laws of UX*. O'Reilly Media. https://lawsofux.com

Z.com. (n.d.). *Everything you need to know about GCash*. https://web.z.com/us/blogs/2295

## Appendices

### Appendix A. Research and test instruments

**A.1 Source review table.** Each source was read for: where Help is, how a ticket is filed, how its status is checked, and the Home layout. Results are in section 2.4; the full table with all 11 sources is in `docs/03-gcash-research.md`.

**A.2 Planned interview and survey questions.**

- Tell me about the last time an e-wallet transaction went wrong.
- How did you know your report was received?
- What did you want to know while waiting?
- How often do you use an e-wallet? (survey)
- Have you submitted a support request before? (survey)
- "I knew the status of my request at all times" (1 to 5). (survey)

**A.3 Usability test tasks.**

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

**A.4 Feedback form.** Four prompts (I want, I need, I wish, I don't like) and an overall rating from 1 (very difficult) to 5 (very easy). Follow-up questions: What was the easiest part? Where did you hesitate or get lost? Did the tracker tell you what you wanted to know? Compared with support in an e-wallet you use, what is better or worse here?

### Appendix B. Anonymised response summaries

The peer groups' responses are summarised in section 10 and Table C.3. The complete verbatim comments, each with its ID, are in **PDR v2.0, Appendix A**, and the 40-point register with every decision is in **PDR v2.0, Appendix B** (`docs/PDR-v2.0-revised.pdf`). No individual evaluator is named.

### Appendix C. Crazy 8s sketches

The Crazy 8s board is shown in section 8.1 (ideas numbered 1 to 8). Its source file, `docs/crazy8s-board.html`, is in the repository and renders the board at 1920 × 1080.

### Appendix D. Additional screenshots

![FINAL MVP on a phone: tester bar, balance card and the support ticket card](screenshots/v2-phone-home.png)

![FINAL MVP: Help with seven categories, including "Merchant payment or refund"](screenshots/v2-help-categories.png)

![FINAL MVP: Home with "Demo" tags on the service tiles and the "2 updates" badge](screenshots/v2-home.png)

![INITIAL PROTOTYPE on a phone: ticket waiting for the customer](screenshots/phone-dark-ticket-waiting.png)
