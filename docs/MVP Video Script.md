# CashG — MVP Video Presentation Script

ITE 14 Final Project, deliverable 2 (MVP Video Presentation). Follows the eight suggested segments in section D of the *MVP Task Guide*. Target length: about 10½ minutes (guide: 8–12 minutes).

**Finished version.** A narrated video built from this script is published as `CashG_MVP_Presentation.mp4` on the v2.0 release (https://github.com/JayPing23/CashG/releases/tag/v2.0). It uses Windows text-to-speech, slides drawn from the UX Process Documentation, and the screen recordings below; its final narration text is in `scripts/build-video.mjs`, and `node scripts/build-video.mjs "<recordings folder>"` rebuilds it. To present with your own voices instead, follow this script.

**How to use this script**

- **Speaker** is a placeholder. Give every member at least one segment, so everyone has a meaningful part (Video Quality Checklist).
- **On screen** says what to show. Lines marked 🎥 use the silent screen recordings, listed at the end. Lines marked 🖼 use slides or images from your earlier submissions.
- **Narration** is written to be read aloud at a calm pace, about 140 words a minute.
- Text in **[square brackets]** is information this repository does not hold. Fill it in from your earlier submissions (research, empathy map, persona, 5 Whys, Crazy 8s), as the assignment says: "Reuse the previous submission". Do not invent numbers.
- Do not show private participant information, real names from interviews, passwords or real IDs. All data in CashG is sample data.

---

## 1. Introduction — 0:00 to 0:40 (40 s)

**Speaker:** [Member 1]
**On screen:** 🖼 Title slide: "CashG: tracking e-wallet support tickets", team name, members and roles. Then 3 seconds of 🎥 `07-final-mvp-demo-desktop.mp4` from 0:00 (Home screen).

**Narration:**
> Hi, we are [team name]: [member names]. Our project is CashG, a redesign concept for a GCash-style e-wallet. It focuses on one moment that every e-wallet user dreads: something goes wrong with your money, you report it, and then you hear nothing. Our intended users are everyday e-wallet customers, like students and small store owners, and the support staff who handle their concerns. CashG is an academic demo. It is not affiliated with GCash, and all data in it is sample data.

---

## 2. Research and Discovery — 0:40 to 2:25 (1 min 45 s)

**Speaker:** [Member 2]
**On screen:** 🖼 Research objectives and questions; methods; participant overview (numbers only, no names); one or two evidence charts or anonymised quotes; the prioritised pain-point table (section C.1 of the guide).

**Narration:**
> Our research asked three questions. When a transaction goes wrong, how do users report it today? How do they know their report was received? And what do they want to know while they wait?
>
> We used [methods, for example short interviews and a survey] with [number] participants, chosen because they [selection criteria, for example use an e-wallet at least weekly and have reported a problem before]. [One sentence on how the data was analysed, for example affinity grouping of interview notes into themes.]
>
> Three needs came up again and again. First, proof that the report was received. Second, a clear sense of progress instead of a vague "pending". Third, knowing what happens next and whether anything is needed from them. [Insert one or two anonymised quotes or a survey figure that supports this.]
>
> We ranked the pain points by evidence, frequency and impact. The top one was: after reporting a problem, users cannot tell where their concern is, so they contact support again and worry about their money.

---

## 3. Understanding Users — 2:25 to 3:40 (1 min 15 s)

**Speaker:** [Member 3]
**On screen:** 🖼 Empathy map (Says, Thinks, Does, Feels), then the primary persona card.

**Narration:**
> Our empathy map shows a user who says, [quote from research, for example "I just want to know if someone is looking at it"]. They think the money might be lost. They check the app repeatedly and message support more than once. And they feel anxious and ignored.
>
> Our primary persona is Mika, 21, a student who uses an e-wallet every day on a mid-range Android phone. Her cash in from her bank did not arrive. Her goal is to get the money back with little effort. Her frustration is silence after she reports it. What she needs is proof her report was received and a clear sense of progress. [Adjust to match your final persona, and name any secondary users your research supports, such as an older store owner with lower digital confidence, or the support agent.]

---

## 4. Defining the Problem — 3:40 to 4:40 (1 min)

**Speaker:** [Member 4]
**On screen:** 🖼 5 Whys table (section C.2 of the guide), root-cause statement, problem statement, HMW question.

**Narration:**
> We used the 5 Whys on that top pain point. Why do users contact support again? [Answer 1.] Why? [Answer 2.] Why? [Answer 3, and so on, from your 5 Whys.] The root cause we arrived at is [root-cause statement, for example: the support process is invisible to the customer, because tickets have no shared, visible status].
>
> That gave us our problem statement: an e-wallet user who has reported a problem needs a way to see where their concern is and what happens next, because silence makes them assume their money is lost.
>
> And our How Might We question: How might we let customers follow their support ticket step by step, the way they track a parcel?

---

## 5. Ideation and Initial Prototype — 4:40 to 6:00 (1 min 20 s)

**Speaker:** [Member 1 or 5]
**On screen:** 🖼 Crazy 8s sheets (author and idea numbers labelled), the clustered ideas, the selection matrix. Then 🖼 initial prototype screenshots from `docs/screenshots` (for example `desktop-dark-home.png`, `desktop-dark-ticket-in-progress.png`, `desktop-dark-support-queue.png`), clearly labelled **INITIAL PROTOTYPE**.

**Narration:**
> Each of us sketched eight ideas in eight minutes. [Name two or three ideas, for example a chat bot, an email-style status page, a parcel-style tracker.] We grouped similar ideas and compared them against user needs, feasibility and impact.
>
> We chose a parcel-delivery-style tracker because users already understand it from online shopping. Every stop on it is drawn from what the support side actually records, so it can never show progress that did not happen.
>
> The initial prototype had one core flow. The customer reports a problem in three short steps and gets a reference number. Then they follow the ticket on the tracker. On the other side, a support console moves the ticket from stage to stage. Around that, we redesigned the wallet screens to show how UX laws apply, with design notes on every screen.

---

## 6. Testing and Revision — 6:00 to 7:30 (1 min 30 s)

**Speaker:** [Member 2 or 3]
**On screen:** 🖼 Evaluation method slide; the ratings table; 🎥 `06-revisions-after.mp4` side by side with the matching "before" screenshots from `docs/screenshots` (before on the left, after on the right). Use the cue file `06-revisions-after.cues.txt` to cut each pair.

**Narration:**
> Four groups evaluated our MVP: Academic Key, Solo Mission, Portal and No UI/UX. Each ran their own copy, completed the test tasks and gave written feedback under "I want, I need, I wish, I don't like", with a rating from 1 to 5. The mean rating was 3.7 out of 5 from the three groups that rated it.
>
> We split their feedback into 40 single points and checked each one against the app. We adopted 15, adapted 13, kept 3 things that were already working, investigated 4 and deferred 2. Every change in our revised design document cites the group that suggested it.
>
> Here are the most important revisions. Two groups could not attach evidence, so customers can now add up to three photos. Updates used to appear only after a refresh. Now they arrive live, with a notification. Customers can now confirm a resolved ticket or reopen it. And because the support console sat in the customer menu, it moved behind one clearly labelled Staff view switch, with a confirmation step. We also labelled the card buttons, explained investment risk levels, added a merchant refund category, and marked every demo screen with a "Demo" tag.
>
> We said no to some requests on purpose. For example, Portal asked for time estimates per stage. We have no real handling data, and a wrong estimate hurts trust more than none. So instead, the tracker shows how long the ticket has been at its current stage and what each next stop means.

---

## 7. Final MVP Demonstration — 7:30 to 10:15 (2 min 45 s)

**Speaker:** [Member 4 or 5], narrating over 🎥 `07-final-mvp-demo-desktop.mp4`, then 🎥 `07b-final-mvp-phone.mp4`.
**Scenario:** Mika cashes in ₱1,500 from her bank, but it does not show in her wallet.

The clip times below come from `07-final-mvp-demo-desktop.cues.txt`. Speed up or trim long pauses in your editor if the narration runs short.

| Clip time | On screen (🎥 desktop clip) | Narration |
|---|---|---|
| 0:00–0:11 | Home: wallet card, services, the support ticket card | This is Mika's Home screen. Her balance is on the card, and any open support ticket shows right here, with its current stop. |
| 0:11–0:24 | Cash in: Sample Bank, ₱1,500, review | She cashes in 1,500 pesos from her bank. Cash in is now a complete flow: method, amount, review. |
| 0:24–0:29 | Sample receipt, "Report a problem with this" | The money does not show up. From the receipt itself, she taps "Report a problem with this". |
| 0:29–0:44 | New ticket: step 1 done, subject and transaction details already filled; she types what happened and adds a photo | The ticket opens with the category, subject and transaction details already filled in from the receipt. She only describes what happened, and attaches a photo of her bank's confirmation. |
| 0:44–0:54 | Review, submit, reference number | She checks everything once, submits, and immediately gets a reference number. That answers the first need from our research: proof that the report was received. |
| 0:54–1:03 | Tracker | Now she can follow the ticket like a parcel. The current stop shows how long it has been there, and every upcoming stop says what happens next. |
| 1:03–1:14 | Tester bar → confirmation → staff queue | For testing, we switch to the staff side. It sits behind one clearly labelled switch with a confirmation, so customers never land there by accident. |
| 1:14–1:34 | Staff: acknowledge, start review, ask for information | The agent acknowledges the ticket, starts the review, and asks Mika for a screenshot. Every one of these steps is recorded, and the customer's tracker is drawn only from them. |
| 1:34–1:48 | Customer Home: Help badge "3 updates" (her ticket plus two demo tickets), ticket card says action needed | Back as Mika, the Help badge now says what it counts, "3 updates", and the ticket card shows that support needs something from her. |
| 1:48–2:04 | Reply with a message and a photo | She replies with a message and a photo, and the ticket goes straight back to support. |
| 2:04–2:11 | Ticket page updates by itself to Resolved, with a notification | In another window, support resolves the ticket. Mika does not refresh anything. The page updates by itself, and a notification tells her. |
| 2:11–2:17 | "Was this resolved?" → Yes → Closed | Finally, Mika decides whether it is really solved. She confirms, and the ticket closes. If it was not solved, she could reopen it with a reason. |

Then cut to 🎥 `07b-final-mvp-phone.mp4` (30 s):

| Clip time | On screen (🎥 phone clip) | Narration |
|---|---|---|
| 0:00–0:11 | Phone Home, bottom bar with the raised QR button, scrolling to the end | The same product works on a 360-pixel phone, with a layout made for it, not a shrunken desktop. |
| 0:11–0:23 | Help categories, including Merchant payment or refund; My tickets | Help lists seven categories, including the new merchant refund one. |
| 0:23–0:30 | A ticket waiting for the customer, on the phone tracker | And the tracker reads the same way on a phone: where the ticket is, for how long, and what Mika needs to do next. |

---

## 8. Conclusion — 10:15 to 10:55 (40 s)

**Speaker:** [Member 1]
**On screen:** 🖼 Three short lists: what we learned, current limitations, next steps.

**Narration:**
> What we learned: users do not need support to be fast as much as they need it to be visible. Peer testing also caught problems we could not see ourselves, like the console sitting in the customer menu.
>
> Current limitations: CashG is a demonstration on one computer, with sample data, no real login and no real money. Only the ticket journey and the cash-in flow are fully working; the other wallet screens are design demos.
>
> Next steps: real sign-in, Tagalog and larger-text options, which we deferred, and a second round of testing with the same groups against our 3.7 baseline. Thank you.

---

## Silent screen recordings

All clips are 1920×1080, 30 fps, H.264, no audio. A white dot shows the pointer. They were recorded with `scripts/record-demo.mjs`, so they can be re-recorded after any change.

Saved in `C:\Users\arago\Videos\CashG MVP\` (not in the repository; video files are too large for git).

| File | Length | Use in segment | What it shows |
|---|---|---|---|
| `07-final-mvp-demo-desktop.mp4` | 2:17 | 7 | The full scenario on a laptop: cash in, report from the receipt, ticket with photo, tracker, staff handling, reply, live update, "Was this resolved?" |
| `07b-final-mvp-phone.mp4` | 0:30 | 7 | The same app on a 390 px phone, centred on a dark 1080p background |
| `06-revisions-after.mp4` | 1:03 | 6 | Each revision after the change (CH-01 to CH-15), with change IDs in the cue file |

Each clip has a matching `.cues.txt` file with the start time of every step. Before images for segment 6 are in `docs/screenshots` (for example `desktop-dark-home.png` and `desktop-dark-home-card-back.png` for the card buttons, `desktop-dark-invest.png` for the risk explanation, `desktop-dark-profile.png` for the old Support console link).

**Re-recording.** Start a copy of CashG you do not mind resetting (the recorder resets its demo data), then run:

```
node scripts/record-demo.mjs http://localhost:4173 "C:\Users\<you>\Videos\CashG MVP"
```

Add a clip name as a third argument to record only that clip, for example `06-revisions-after`.
