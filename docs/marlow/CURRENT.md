# Marlow notebook: Holos Earth Academy

Read this first on resume. One fact per line. Newest session at the top of the log.

## Where things stand (2026-09-10, end of session)

### Proven (witnessed by Marlow)
- Site live on holosearthacademy.org at commit b3f22f7 (Amplify job 73, SUCCEED 09:59 CEST).
  - Llewellyn van Wyk: Wednesday 23 September 2026, 20h00 CEST (was 19h00).
  - Jeremy Lent: Friday 16 October 2026, 18h00 CEST (was Wednesday 14 October, 20h00).
  - Every talk's downloadable .ics now carries a stable UID `holos-<speaker slug>@holosearthacademy.org`
    (never date or time based), SEQUENCE:0. Slug is threaded from app/data/speakers.ts into
    AddToCalendar.vue via ProgrammeCardPhase2, ProgrammeCard, SpeakerModal, both tickers.
- Schedule-change reminder emails SENT 2026-09-10 ~09:30 UTC via SES from a local script:
  - Llewellyn: 81 recipients, 81 SES MessageIds, 0 failures (log: session scratchpad send_llewellyn.log).
  - Jeremy Lent: 80 recipients, 80 SES MessageIds, 0 failures (send_jeremy_lent.log).
  - Recipient list per talk = anyone who clicked Add to Calendar / Email details for that speaker
    (any events row for the speaker) UNION all Phase 2 registrants, deduped on lower(email),
    minus unsubscribed/suppressed. Mark, Claudius (claudiusvanwyk@gmail.com) and Michelle
    (gmail) confirmed in both lists.
  - Invites used the new stable UIDs, so recipients who had added the OLD entry see a second
    entry; the copy tells them to delete the old one. Future sends will update in place.
  - Style: Georgia 17px serif, event card, multipart/alternative + text/calendar method=REQUEST,
    ATTENDEE personalised. Reply-To claudiusvanwyk@gmail.com. UTC equivalent NOT shown on the
    date line (Mark accepted the smoke as is; recommendation to add it stands for next time).
- Reusable sender now lives in the backend repo (survives reboots, unlike the old /tmp copy):
  ~/IdeaProjects/deepdigital-lambda/holos_broadcast/broadcast_reminder.py (+ README.md).
  Flags: --talk llewellyn|jeremy-lent, --dry-run, --only <email>, live needs --yes-send-to-everyone.
  Copy comes from markdown files with sections Subject/Lead/Card/Body/Invite line/Sign-off.
  Credentials are fetched at run time from the formToDb Lambda config (or DB_* env vars);
  NO password literal in the file (one was there briefly, removed, never committed).
- RDS is directly reachable from Mark's Mac on 5432 (the broadcast skill's "go via Lambda"
  workaround is obsolete). Use a read-only session for counting.

### Needs Mark's hand
1. DB tidy-up NOT yet applied: two `events` rows per rescheduled talk (Mark's own test clicks
   forked them). Dry run verified by Marlow. Run:
   `~/IdeaProjects/deepdigital-lambda/venv/bin/python3 ~/IdeaProjects/deepdigital-lambda/holos_broadcast/merge_rescheduled_events.py --apply`
   Expected: Llewellyn 19 signups on one row, Jeremy 8 on one row, both rows on the new schedule.
   Not urgent for emailing (recipient SQL unions all rows), but keeps counts honest.
2. Uncommitted in this repo: CLAUDE.md (writing-style + broadcast-pattern notes from 31 Aug) and
   this docs/marlow folder. Commit when Mark says.
3. Uncommitted in deepdigital-lambda: holos_broadcast/ (sender, merge script, README). Safe to
   commit; no secrets inside.
4. Password rotation is Mark's call: the RDS password sat in an untracked file for ~30 min and
   passed through this session's transcript. Nothing suggests it left the Mac.

### Owed / craft (not started)
- Lambda `handle_event_signup`: the events upsert never updates speaker/date/time, so any
  reschedule forks a row (event_key = speaker|date|time). Consider keying on speaker+phase and
  updating date/time on conflict.
- Lambda's "Email details" confirmation .ics (METHOD:PUBLISH) uses its own UID; align it to
  `holos-<slug>@holosearthacademy.org` (frontend could send the slug in the payload).
- Update the holos-broadcast-lambda skill: sender path moved, RDS reachable, stable UID scheme.
- Add the UTC equivalent back to the reminder date line next time.

## Log
- 2026-12-14: Dr Philip Mirkin reminder ("Reminder: Dr Philip Mirkin, Wednesday 23 December 2026, 19h00 CET") sent live to 229 recipients, 0 failed: 123 Phase 2 registrants, 106 Phase 1 and legacy registrants, 0 newsletter-only. One ask: accept the attached calendar invite. Small book entry with cover at the end; book link tagged utm_content=philip-mirkin (tracker allow-list deployed code-only 2026-12-14 10:04 UTC). Four smokes to Mark first (two of an earlier two-step draft, two of the final version). Copy and sender committed locally in deepdigital-lambda on main, commit 29dfaf2, not pushed. Log: ~/IdeaProjects/deepdigital-lambda/holos_broadcast/sendlog/philip-mirkin.jsonl (summary 2026-12-14T10:11:00+00:00, mode live, operator sparkyspider). Sent: 229, failed: 0.
- 2026-11-23: Book announcement, Cohort B ("Could reading a book change the way you see the world?") SENT LIVE on Mark's word ("Send to 123 users now."): 123 sent, 0 failed. Audience: book box ticked in the registration form (phase NULL/P1/P2, not unsubscribed/suppressed); left out the 9 newsletter-only people and the 7 whose only tick was the newsletter card default. Links carry campaign tags only (utm_content=cohort-b), no per-person token. Sender deepdigital-lambda holos_broadcast/broadcast_book.py (1cdcdb8) with --registration-tick-only; template claudius-book/build/email-cohort-b/cohort-b-hosted.html (git-ignored); log holos_broadcast/sendlog/book-cohort-b.jsonl. Five smokes to Mark first; one each to Claudius, Michelle, Tarryn (early layout). Parked: per-person click tracking (Nuxt main 97c0f93, lambda branch book-click-tracking), privacy draft (branch privacy-notice 6df10a2, controller entity unnamed). Cohort A build has the same Gmail layout faults (left-hugging card and dividers, swallow negative margin): belongs to the CLAUDIUS BOOK window.
- 2026-11-07: Berry Behr repeat mailer ("If you missed Rev. Berry Behr's talk, good news: she is giving it again live on Wednesday 11 November") was SENT TWICE BY MISTAKE, a few minutes apart: first by Wren, then by Mark. Each run printed "Sent 182, failed 1", so 182 people got the email twice. Each run had 183 recipients: 19 signed up for Rev. Berry Behr, 82 Phase 2 registrants not signed up, 82 Phase 1/legacy with Phase 2 interest, 0 newsletter-only. Failed address both times, confirmed: claudiusvanwyk@gmail.org/ (SES InvalidParameterValue "Domain contains illegal character"). Also: ffairy11@gmail.comf (audience A) was accepted by SES but is a visibly malformed address. Sender: deepdigital-lambda commit add839e (message amended to record the double send).
- 2026-11-03: Dr Philip Mirkin announcement sent live to 208 recipients, 0 failures: 95 signed up for Dr Philip Mirkin, 113 Phase 2 registrants not signed up, 0 Phase 1/legacy with Phase 2 interest, 0 newsletter-only. Log: session scratchpad send-logs/philip-mirkin-live.log.
- 2026-11-03: Berry Behr reminder sent live to 177 recipients, 176 sent, 1 failed: 15 signed up for Rev. Berry Behr, 81 Phase 2 registrants not signed up, 81 Phase 1/legacy with Phase 2 interest, 0 newsletter-only. The failure was claudiusvanwyk@gmail.org/ (audience A), SES InvalidParameterValue "Domain contains illegal character": a mistyped address, not retried. Log: session scratchpad send-logs/berry-behr-live.log.
- 2026-10-13: Jeremy Lent reminder ("This Friday: Jeremy Lent, What Would a Truly Holistic Civilization Look Like?, 18h00 CEST") sent live to 166 recipients, 0 failures: 16 signed up for Jeremy Lent, 71 Phase 2 registrants not signed up, 79 Phase 1/legacy with Phase 2 interest, 0 newsletter-only. Mark ran the live command himself after the permission classifier blocked the agent. Log: session scratchpad jeremy-live-2026-10-13.log.
- 2026-10-13: deepdigital-lambda holos_broadcast/copy/jeremy-lent.md was rewritten from the single-list schedule-change email to the four-audience reminder shape; still uncommitted.
- 2026-09-21: Llewellyn van Wyk reminder ("This Wednesday: Llewellyn van Wyk, Holism and Architecture, 20h00 CEST") sent live to 163 recipients, 0 failures: 18 signed up for Llewellyn, 66 Phase 2 registrants not signed up, 79 Phase 1/legacy with Phase 2 interest, 0 newsletter-only. Log: session scratchpad llewellyn-live-2026-09-21.log.
- 2026-09-21: broadcast_reminder.py (deepdigital-lambda/holos_broadcast) now supports four priority-ordered audiences A/B/C/D with per-audience copy sections and `--as A|B|C|D` for single-address smoke; single-list copy files (jeremy-lent.md) still work. COPY_DIR now resolves to holos_broadcast/copy/ next to the script; the 10 September copy was recovered from that session's transcript after the scratchpad was lost.
- 2026-09-21: Owed: deepdigital-lambda repo has no commits; holos_broadcast/ (script, README, copy/) is untracked and should be committed. Also the "Register for Phase Two" button links to /register-2.
- 2026-09-21: Fact: every newsletter signup row carries phase_2 = TRUE, so newsletter-only people always land in the "ticked interest" audience; the D list will be empty unless that changes.
- 2026-09-10: Llewellyn +1h, Jeremy Lent to Fri 16 Oct 18h00 (per Claudius). Site deployed
  (a08468c), stable calendar UID (b3f22f7), counts tabulated (81/80), smoke to Mark, live send
  both talks, 0 failures. Sender rebuilt into deepdigital-lambda/holos_broadcast. Password
  literal caught and removed before commit. Internet outage ~20 min mid-session; all external
  results re-verified afterwards.

## BOOK MAILER window: questions to Mark (counter `bookmailer-Q<n>`, never reused)

| Id | Asked | Question | Default | Mark's ruling (verbatim) |
|---|---|---|---|---|
| bookmailer-Q1 | 2026-11-23 | Record (claudius-book STATUS.md, 21 Nov): "Leave Tarryn out of this"; book-window Q51 on sending her the smoke test is still open. Today Mark listed Tarryn for the Cohort B smoke test. Send her the smoke test? | Hold Tarryn; smoke goes to Mark, Claudius, Michelle | |
| bookmailer-Q2 | 2026-11-23 | No subject line is on record for the Cohort B book email (only smoke-test labels). What is the subject? | Michelle's headline: "What if reading a book could change the way you see the world?" | |
| bookmailer-Q3 | 2026-11-23 | 9 of the 139 came only through the newsletter card, which ticks the book box by default; they never registered, and B opens "When you registered to participate". Include them? | Leave the 9 out; send to the 130 who ticked in the registration form | |
| bookmailer-Q4 | 2026-11-23 | Record (claudius-book Q46, 21 Nov): "per person would be great" for click tracking. No per-person token exists on the site. Send B with campaign tags only, or hold until the token is built? | Send with campaign tags only | |
| bookmailer-Q5 | 2026-11-23 | "Available in Paperback or Kindle" under the button comes from the Cohort A build; Michelle's B mock-up has no such line. Keep it? | Keep | |

Mark's rulings, 2026-11-23 (verbatim):
- bookmailer-Q1: "Q1 no send it to her". Read as: send Tarryn the smoke test. Supersedes, for this smoke test only, the 21 Nov "Leave Tarryn out of this" (restated by Mark after hearing the record). Sent 2026-11-23.
- bookmailer-Q2: "Q2 Could reading a book change the way you see the world?" (the subject line)
- bookmailer-Q3: "Q3 No" (the 9 newsletter-only people are left out; audience is the 130 who ticked in the registration form)
- bookmailer-Q4: "Q4 Build it first. It's suppossed to be built." (per-person click token is built before the full send)
- bookmailer-Q5: "Q5 Yes" (keep "Available in Paperback or Kindle")

| Id | Asked | Question | Default | Mark's ruling (verbatim) |
|---|---|---|---|---|
| bookmailer-Q6 | 2026-11-23 | Record names a first-party `/go/<store>/<format>` redirect for store clicks. The site is static, so the build logs clicks by a background message to the Lambda and opens Amazon directly. Accept? | Accept | |
| bookmailer-Q7 | 2026-11-23 | 7 people registered but their only book tick came from the newsletter card (ticked by default). Include them in Cohort B? | Leave out; send to 123 | |
| bookmailer-Q8 | 2026-11-23 | Correction: book-window Q46 "per person would be great" was about OPENS, not clicks. Per-person opens are not built and were flagged as needing consent in UK/EU. Hold the send for them? | Send without per-person opens | |
| bookmailer-Q9 | 2026-11-23 | Book-window Q45 approved click tracking "with a plain line in the privacy notice". /privacy is 404. Hold the Cohort B send until the privacy page is live? | Hold; page drafted now for Mark's approval and shipped with the site deploy | |
| bookmailer-Q10 | 2026-11-23 | Approve production steps in order: (a) RDS migration adding two click-tracking tables, (b) formToDb Lambda deploy from branch book-click-tracking, (c) push main to deploy. | None: each needs Mark's word | |

Mark, 2026-11-23, on bookmailer-Q6 (verbatim): "Q6 So it seems like the question if we should build the task seemed like it could be a yes but because we have a static F/E and we need to ask consent in the UK, we shouldn't build it." Read as a proposal to drop per-person click tracking; not yet a ruling. Record quoted back and bookmailer-Q11 asked.

| Id | Asked | Question | Default | Mark's ruling (verbatim) |
|---|---|---|---|---|
| bookmailer-Q11 | 2026-11-23 | Drop per-person click tracking for the Cohort B send and send with campaign tags only (totals, no names)? Would supersede book-window Q45 "yes" (21 Nov) and bookmailer-Q4 "Build it first" (23 Nov) for this send. | Plan stands: tracking ships first | |
| bookmailer-Q12 | 2026-11-24 | The totals-only tracker is a new, separate Lambda. What is its function name? The record holds no name for it. Candidates drawn from existing keys: `holosEmailClick` (from the existing action `email_click`), `holosBookClick` (from the branch `book-click-tracking`). Existing Lambdas for pattern: `formToDb`, `holosFestivalBroadcast`, `holosBounceHandler`. | None. A name is Mark's to give. Build proceeds; deploy waits on the name. | Mark, 2026-11-24: "Name the trackers whatever you like." Claude chose `holosBookClick`, from the branch `book-click-tracking` and the pattern of `holosFestivalBroadcast`. |
| bookmailer-Q13 | 2026-11-24 | The drafted /privacy page has a section "The book email" describing per-person click tracking ("we record it against your email address"). That tracking is parked and not live. What happens to the section? | Remove it now. Add a short totals-only paragraph when the totals tracker goes live. | Mark, 2026-11-24: "Please accept defaults for all and deploy." Default taken. |
| bookmailer-Q14 | 2026-11-24 | The /privacy draft has a placeholder for the legal name and address of the organisation behind Holos Earth Academy. What are they? | Ship without a name or address, with the contact line info@holosearthacademy.org only. | Mark, 2026-11-24: "Please accept defaults for all and deploy." Default taken. |
| bookmailer-Q15 | 2026-11-24 | The /privacy draft has a placeholder for who else can open the database and how long data is kept. What should it say? | Leave both out. | Mark, 2026-11-24: "Please accept defaults for all and deploy." Default taken. |
| bookmailer-Q16 | 2026-11-24 | The /privacy draft asks whether Mark wants a consent banner for UK and EU visitors, since Google Analytics loads with no prompt. Banner, no banner, or remove Google Analytics? | No banner now. The page states plainly that Google Analytics runs, with the opt-out line. | Mark, 2026-11-24: "Please accept defaults for all and deploy." Default taken. |
| bookmailer-Q17 | 2026-11-24 | Main carries the parked per-person click log code (97c0f93), not live. Deploying main would ship it with the privacy page. What goes live? | The live build plus the privacy page, the footer link and the one-word book quote fix (ebd8942). The per-person click log stays out. | Mark, 2026-11-24: "Please accept defaults for all and deploy." Default taken. |
| bookmailer-Q18 | 2026-11-24 | The only shared footer (FooterCard) shows on the home page, /phase-1 and /alliance. The Privacy link sits there. Add a link on every other page too? That needs a new shared footer line. | Leave as is: footer link on those three pages only. | Mark, 2026-11-24: "Please accept defaults for all and deploy." Default taken. |
| bookmailer-Q19 | 2026-11-24 | formToDb connects to the database as the `postgres` superuser, under the role `lambda-write-to-rds`, which also carries SES and Secrets Manager access. Should the new public tracker Lambda reuse both, or get its own insert-only database user and a logging-only role? Its own would need two more names from Mark. | Reuse formToDb's role and database user, so the tracker ships now. Tighten later. | Mark, 2026-11-24: "Name the trackers whatever you like." Claude's reading, not Mark's words: this frees the two extra names, so the tracker gets its own insert-only database user `holos_book_click` and logging-only role `holosBookClick-role`. Not the default. |
| bookmailer-Q20 | 2026-11-26 | LinkedIn post for the book: the tracker only counts the tags cohort-a, -b, -d and -e, and no tag for social posts is on record. Use a link with utm_source=linkedin, utm_medium=social, utm_campaign=what-is-looking-launch and no utm_content, or give a new tag (needs a Lambda redeploy)? | No new tag. Link carries utm_source=linkedin and utm_medium=social only; GA4 and the tracker both record the source. | Mark, 2026-11-26, after hearing the link works without a redeploy: "Great." Claude reads this as the default taken: no new tag, no redeploy. |
| bookmailer-Q21 | 2026-11-26 | Social banner quotes a reader by name. Three published quotes exist on the book page (Dr Jude Currivan, Michael Stock, Denise Brouder). Which one goes on the banner? | Dr Jude Currivan, word for word as on the book page. | Mark, 2026-11-26: "Q21 you choose, the shortest and mosst impactful one." Claude chose Dr Jude Currivan: the shortest of the three, and the banner already carries it. |

Mark's ruling, 2026-11-23 (verbatim): bookmailer-Q11: "Q11 yes, once I've looked at the smoke." So: per-person click tracking is dropped for the Cohort B send (dated supersession of book-window Q45 "yes" of 21 Nov and bookmailer-Q4 "Build it first" of 23 Nov, for this send only); campaign tags only. Full send waits for Mark to look at the smoke and say okay to send. bookmailer-Q6, Q8, Q9, Q10 closed for this send by Q11. bookmailer-Q7 still open. Built tracking stays parked (Nuxt main 97c0f93, lambda branch book-click-tracking, sender e925916); privacy draft parked on branch privacy-notice 6df10a2.
Mark's ruling, 2026-11-23 (verbatim): bookmailer-Q7: "Q7 no". The 7 whose only book tick came from the newsletter card are left out; Cohort B audience is 123.

Mark, 2026-11-24, after hearing the Q6 and Q11 record quoted back (verbatim): "Can we make a small lambda function that JavaScript calls when someone hits the book page and when someone clicks the go-to-marketplace?" This supersedes his Q6 reply of 23 Nov ("we shouldn't build it") for a totals-only tracker. No per-person token, no names, no email, no IP or user agent stored, nothing written to the browser. Per-person click tracking stays parked. Build is on branches only. The RDS migration, the Lambda deploy and the push to deploy each still need Mark's word.

Totals-only tracker build state, 2026-11-24 (branches only, nothing deployed).

Mark's design instruction, 2026-11-24 (verbatim): "The /book url and just call the lambda function with whatever tag it gets and pass it to the lambda. The lambda will know whether it's a valid tag or not. The spammers won't."

As built: the page sends campaign tags untouched and holds no list. The Lambda holds the list (`VALID_TAGS`, today `cohort-b`). Unknown tags are dropped with the same reply as stored ones.

Assumption by Claude, not Mark's words: visits with no tag are stored with an empty `utm_content`, for an overall page total. One switch, `STORE_UNTAGGED`, turns this off. Awaiting Mark's confirmation.

Stored per event: event_type (`landing` or `store_click`), store_key, edition, utm_source, utm_medium, utm_campaign, utm_content, page_path, created_at. No token, email, name, IP or user agent.

Build state:
- Frontend: branch `book-totals-tracking`, commit 1e73b5b. `nuxt build` completes.
- Backend: branch `book-totals-tracking` in deepdigital-lambda, commit 193bed7. Worktree at /Users/sparkyspider/IdeaProjects/deepdigital-lambda-wt-book-totals. 14 unit tests pass.
- Not verified: typecheck (tooling missing from the repo), and any end to end test (no endpoint exists yet).

Known limits:
- No per-IP rate limiting, by design.
- Anyone holding an emailed link knows the tag `cohort-b`. A determined sender can still inflate tagged counts.
- Changing the tag list needs a redeploy.

Hazard: the parked migration `2026-11-21-email-click-tracking.sql` defines the same table name, `holos_email_click_events`, in the per-person shape. Never run it alongside `2026-11-24-email-click-totals.sql`. The new migration aborts if the old shape exists.

Steps awaiting Mark's word, in order:
1. Retire the 2026-11-21 migration.
2. Run the 2026-11-24 migration.
3. Create the Lambda. Name per bookmailer-Q12, placeholder `LAMBDA_NAME_PENDING_Q12`.
4. Create its Function URL, with CORS limited to https://holosearthacademy.org.
5. Smoke test.
6. Set `ENDPOINT` in `useBookClickLog.ts`.
7. Merge and deploy the site. The /privacy page (branch `privacy-notice`) ships with it.

Deploy word, 2026-11-24. Mark gave his word to deploy with: "Please accept defaults for all and deploy."

Going live on that word:
- The live build (0ff7c1d), plus the privacy page.
- The "Privacy" link in FooterCard.
- The one-word book quote fix (ebd8942).
- The parked per-person click log (97c0f93) stays out.

Privacy page edits made under the defaults:
- The "book email" section is removed.
- The three drafting placeholders are removed.
- The unsubscribe wording is corrected. Registration and calendar confirmations carry no unsubscribe link.

Not deployed:
- The totals tracker (Lambda, migration, page change). It waits on the Lambda name (bookmailer-Q12) and Mark's word.

Found today:
- The SES account counts opens and clicks at account level on every send. This is the Virtual Deliverability Manager engagement metrics.
- Since the Cohort B send, to about 16:00 UTC on 24 Nov: 61 opens and 7 clicks across all Holos mail.
- Nothing was changed.

GA4 is now readable by API: property 528472619.
- Cohort B in GA so far: 3 book page views and 3 store clicks from 2 people.

Deploy outcome: deployed 2026-11-24.
- origin/deploy moved from 0ff7c1d to 018a996 by fast-forward push.
- Amplify job 89 succeeded at 18:16 +02:00.
- Live checks passed. /privacy/ returns 200 with no drafting notes. The home page links to /privacy. /book/ and /book/region/ return 200. The sitemap lists /privacy/.
- The totals tracker is still not live. It waits on bookmailer-Q12 (name), bookmailer-Q19 (credentials) and the database migration.
- The permission system blocked the migration for the agent, so Mark runs it.
- Backend tracker branch `book-totals-tracking` is at db9f667. The go-live runbook was written to the session scratchpad.

Remaining audiences send, 2026-11-24.

What worked: the sender's dry-run plan proved the numbers before anything went out. 77 sent, 0 failed, 0 duplicates.

Mark's request, 2026-11-24 (verbatim): "I think the pri is (1. Asked for the book, 2. Newsletter, 3. Phase 2 Registrants, 4. Claudius Recent Contacts, 5. Phase 1 Registrants. Each one below won't send to the same user as the one above." He also asked for it to be done without questions and fired off.

- This supersedes bookmailer-Q7 "no" (23 Nov) for newsletter subscribers: they are now included, as priority 2.
- Sent live on 2026-11-24, subject "Could reading a book change the way you see the world?"
- Counts: asked for the book 1, newsletter 15, Phase 2 registrants 26, Phase 1 registrants 35.
- Total: 77 sent, 0 failed.
- NOT sent: Claudius's contacts, 55 people, the "real-correspondence" tier only. Held by Claude because the record (claudius-book Q50, 21 Nov) gives them "a new opening written by Claudius", and Mark ruled "Q50 yes but not to send now." The opening now in the template was written by the agent. Claudius has not seen it. Waiting on Mark's word.
- Held out entirely: the "thin-or-calendar-only" contacts tier, with no record of approval to contact them.
- Held out: 19 second addresses of people already covered (one person, one email).
- Held out: 8 unsubscribed or suppressed.
- Held out: 1 do-not-contact.
- Held out: 1 team test address.

Plan proofs before sending: 132 planned, 132 distinct addresses.
- 0 overlap with the 123 Cohort B recipients.
- 0 same-person duplicates.
- Database: 306 addresses = 123 Cohort B + 132 planned + 51 unreached.

Found:
- Cohort A never went out live before today.
- The cohort-a traffic in GA was team smoke tests.
- Cohort B went to 4 people twice, on two addresses each.

Templates:
- Asked uses Michelle's Cohort B.
- Phase 2 and Phase 1 use Michelle's Cohort A wording in the Cohort B layout. Cohort A's layout had recorded Gmail faults.
- Newsletter and contacts are new. They use the Cohort B body with a new opening sentence.
- The "We trust that you have enjoyed being part of the Festival" sentence is removed.

Link tags:
- Asked `cohort-b`. Newsletter `cohort-e`. Phase 2 and Phase 1 `cohort-a`. Contacts `cohort-d`.
- No per-person tokens.
- The totals tracker's valid-tag list needs `cohort-a`, `cohort-d` and `cohort-e` added before it goes live.

Sender:
- deepdigital-lambda holos_broadcast/broadcast_book.py at commit 9143512, not pushed.
- Previews in holos_broadcast/preview/.
- Recipient lists and send logs in holos_broadcast/sendlog/.

To send the contacts later:
- `broadcast_book.py --segment contacts --subject "Could reading a book change the way you see the world?" --yes-send-to-everyone`
- The sender skips anyone already in a book send log.

Contacts send, 2026-11-24.

- Mark, 2026-11-24, first: "Send to Claudius also." Read as test copies for Claudius.
- Four test emails went to Claudius's Gmail, one per template. Subjects prefixed [TEST asked], [TEST newsletter], [TEST phase2], [TEST contacts]. All accepted by SES. Logged as tests.
- Mark, 2026-11-24, then: "Send to all Claudius' personal contacts now."
- This supersedes "Q50 yes but not to send now" (21 Nov) and lifts the hold recorded above.
- Sent live: the contacts audience, 55 people, the "real-correspondence" tier, tag `cohort-d`, with the agent-written opening.
- Claudius had the test copy. No reply from him is on record.
- After the send, the sender's plan shows 0 left to send.
- Book send logs hold 255 addresses: 123 Cohort B on 23 Nov, 77 and 55 on 24 Nov.
- Still unreached, 51 addresses: 41 in no audience, 8 unsubscribed or suppressed, 1 do-not-contact, 1 team test address.
- The 41 are the "thin-or-calendar-only" contacts tier and second addresses of people already covered.
- The "thin-or-calendar-only" tier stays held. The opening says they and Claudius "have been in touch during the past year". That may be untrue for them. Mark has been told.

Maybes send, 2026-11-24.

Mark, 2026-11-24 (verbatim): "Send the maybe's." This lifts the hold on the "thin-or-calendar-only" contacts tier.

Plan row, before sending:
- In the tier: 51.
- Already sent: 28.
- Claimed by a higher audience: 1.
- Held as second addresses: 6.
- Final: 16.

Sent live: 16 people, 0 failed. Tag `cohort-d`. Sender segment key `maybe`, template `contacts-maybe`.
- deepdigital-lambda commit 333c959, not pushed.

The opening was changed so it is true for thin contact:

"You are receiving this because you and Claudius van Wyk have been in contact during the past year, and we would like you to hear about his book publication."

The rest matches the contacts email.

Book send logs now hold 271 addresses: 123 on 23 Nov, then 77, 55 and 16 on 24 Nov. The plan shows 0 left to send.

Unreached, 35 addresses:
- 25 second addresses of people already emailed.
- 8 unsubscribed or suppressed.
- 1 do-not-contact.
- 1 team test address.

Side effect: a later plan run emptied the five earlier recipient list files. The send logs are intact and are the record.

Tracker live, 2026-11-24.

What worked: the go-live script ran clean first time, and the unknown-tag test stored nothing.

- Mark ran `deploy/holosBookClick-go-live.sh` himself at about 19:00 +02:00. It ended `GO_LIVE_OK`.
- Live: table `holos_email_click_events`.
- Live: database user `holos_book_click`, with INSERT on that table only.
- Live: role `holosBookClick-role`, with basic logging only.
- Live: Lambda `holosBookClick`, reserved concurrency 5.
- Live: Function URL https://ymwrh3pgxxyu6ep3mguxrmaz3u0dwzkn.lambda-url.eu-west-1.on.aws/, limited to the site's origin.
- Smoke: valid tag page load returned 204 and was stored.
- Smoke: valid tag store click returned 204 and was stored.
- Smoke: unknown tag returned 204 and was not stored.
- Smoke: wrong origin returned 403.
- Smoke rows were deleted. The table is left empty.
- Valid tags: cohort-a, cohort-b, cohort-d, cohort-e.
- Untagged visits are stored with an empty tag. The switch is `STORE_UNTAGGED`.
- A new campaign tag needs a Lambda redeploy.
- Site: origin/deploy b3c34c6. Amplify job 90 succeeded at 19:12 +02:00.
- The book page now posts `landing` and `store_click` to the Lambda.
- The privacy page gained the section "The book page".
- Live check with the dummy tag `deploy-check`: both posts returned 204.
- That check showed no console errors and added nothing to browser storage.
- Known small defect: `landing` sends page_path `/book/region`. `store_click` sends `/book/region/`.
- Totals by path can split on the slash.
- Not proven live: the browser actually arriving on Amazon after a click. The test blocked Amazon requests.
- Backend code: deepdigital-lambda branch `book-totals-tracking`, commits b8fd358 and e3e5815.
- That branch is not merged to that repo's main and not pushed.
- Totals query: `reports/email-click-totals.sql`. Rollback: `deploy/holosBookClick-rollback.sh`.
- Per-person click tracking stays parked.
- The old 2026-11-21 migration is marked superseded and must not be run.

## COOKE + BOOK EMAIL: questions to Mark (counter `cooke-Q<n>`, never reused)

Second invitation for Christopher Cooke, Wednesday 2 December 2026 at 19h00 CET, with the book panel. Built and previewed 2026-12-02. Nothing sent.

| Id | Asked | Question | Default | Mark's ruling (verbatim) |
|---|---|---|---|---|
| cooke-Q1 | 2026-12-02 | The 17 Nov invitation already reached 183 people. Send this second email to everyone in range now (about 200), which needs the new talk key `christopher-cooke-2-december`? | Yes, all audiences (A 27, B 95, C 78, D 0 = 200) | |
| cooke-Q2 | 2026-12-02 | Book button click tracking: the tracker (holosBookClick) accepts only utm_content cohort-a/b/d/e. This email uses utm_content=christopher-cooke. The book page works normally; the click is silently dropped (HTTP 204, nothing stored). Send with the tag untracked? | Yes, send untracked | |
| cooke-Q3 | 2026-12-02 | Smoke variants. | Mark receives A, B and C; Claudius and Michelle each receive B | Default taken; Mark ran the five smoke sends himself 2026-12-02, all accepted by SES |
| cooke-Q4 | 2026-12-02 | Keep the builder's headings "Three reasons to be there" and "If Smuts draws you in"? | Keep both | |
| cooke-Q6 | 2026-12-02 | Mark, after the send began: "I would like to count books clicks wherever possible without overruning previous decisions about needing to make the front-end dynamic or breaking privacy rules." Deploy the one-line tracker change (add tag `christopher-cooke` to holosBookClick's allow-list; Lambda code only, site untouched, same non-personal fields)? This supersedes cooke-Q2's "send untracked" default. | Deploy on Mark's word only | Mark 2026-12-02: "You can deeploy a change for tracking yes, as long as we don't need to resend out the emails." Deployed 2026-12-02 08:39 UTC (code only, CodeSha256 NjyPV0E9…, state Active). No resend needed; the link in the sent emails is unchanged. Supersedes cooke-Q2's "untracked" default. Valid tags are now cohort-a, cohort-b, cohort-d, cohort-e, christopher-cooke. Worktree change uncommitted. |
| cooke-Q7 | 2026-12-02 | Mark wants book response split by Phase 1, Phase 2 registrants, Phase 2 attendees and Claudius's three contact tiers. Today Phase 1 and Phase 2 share tag cohort-a and all contacts share cohort-d. On future sends, give each group its own tag (totals only, no person; counter redeploy per tag)? | Yes, one tag per group on future sends, tag = the documented segment or tier key | |
| cooke-Q8 | 2026-12-02 | Mark: "I'd like to know WHO is responding." Per-person click token is built and parked under bookmailer-Q6 ("because we have a static F/E and we need to ask consent in the UK, we shouldn't build it") and bookmailer-Q11/Q17. Reopen it for future sends? | No, stays parked; learn "who" from replies in Claudius's inbox and from new book-box ticks | |
| cooke-Q9 | 2026-12-02 | Phase 2 attendance is not recorded anywhere. Ask whoever hosts the Zoom webinar to export the attendee report after each talk, starting with Christopher Cooke on 2 Dec? | Yes, ask the host for the Zoom attendee report | |
| cooke-Q5 | 2026-12-02 | Claudius wants "today" in the email. Standing rule (feedback-no-timezone-language) bans time-of-day words because attendees are global. Add "Today" beside the full date ("Today, Wednesday 2 December, 19h00 CET") in subject and opening line, for this same-day send only? | Yes: "Today" always paired with the date; "tonight" stays banned | Mark 2026-12-02: "Q5 yes. When you are done, send the emails to all 200 recipients (or however many there are). Then give me a send status update." (This also rules cooke-Q1 yes; Q2 and Q4 went out on their defaults.) |

## Talk pages: Berry Behr (11 Nov) and Christopher Cooke (2 Dec), opened 2026-12-08

Branch `talk-pages-behr-cooke` (b0e0d6f, b2d5614, 512bc47): transcripts and PDFs committed; recording blocks added in cf3c375 (2026-12-08). Not merged, pushed or deployed: waits on talkpages-Q4.

| Id | Date | Question | Default | Ruling |
|---|---|---|---|---|
| talkpages-Q1 | 2026-12-08 | Tarryn's two transcript mails (6 Dec) carry no YouTube link. What are the YouTube IDs for Berry Behr (11 Nov) and Christopher Cooke (2 Dec)? | Wait. Both pages stay "coming soon" and the branch stays unmerged until the IDs arrive. | Mark, 2026-12-08, relaying Tarryn (verbatim): "christopher https://youtu.be/DGIcUJLKYSA" / "Berry https://youtu.be/4Ek8cLfLwFQ" |
| talkpages-Q2 | 2026-12-08 | The Behr recording is dated 11 Nov. Attach it to the existing event `berry-behr-11-november`, leaving the 4 Nov `berry-behr` event without a recording? | Yes, `berry-behr-11-november`. | Mark, 2026-12-08 (verbatim): "Yes Berry is the second one. The first was a disaster." |
| talkpages-Q3 | 2026-12-08 | In the Cooke recording one speaker's Zoom label reads "EARTH CONSTITUTION INSTITUTE". The transcript names him "Glen Martin" (Claudius says "Dr Martin" and "Glenn"; Dr Glen Martin is in the 2 Dec event data). Keep? | Keep "Glen Martin", with the inference recorded in the transcription notes. | Mark, 2026-12-08 (verbatim): "Q3 yes" |
| talkpages-Q4 | 2026-12-08 | Both talk pages are finished on branch `talk-pages-behr-cooke`. Merge to main, push main and deploy to the live site? | Hold on the branch until Mark says. | Mark, 2026-12-08 (verbatim): "Q4 go ahead" |
| talkpages-Q5 | 2026-12-08 | Main is merged and pushed (cf3c375). Deploying main would also put live `5db2adb` (2 Dec, book page: store chooser defaults to the paperback link, Kindle only where a store has no paperback), which is on main but not yet live. Deploy with it riding along? | Hold the deploy until Mark says. | Mark, 2026-12-08 (verbatim): "yeah q5" |

## Two Maps, One Loom (Anthology lenses), opened and sent 2026-12-09

Mark's open brief, 2026-12-09: read the 9 Dec call (Claudius, Michelle, Mark), Michelle's Anthology email and chat's lens bubbles on Jude's paper, read all P1 and P2 transcripts, find common themes, put a holistic lens on them, email the three of them. Mark: "you do not need permission to send the email... Just sign it as yourself."

### What worked

- Reading all 16 transcripts together gave the finding: Jude's sample carries six of nine recurring lenses; attention, restraint and shadow live in other papers. Evidence: `docs/two-maps-one-loom/source/talks/THEMES.md`.
- Quote check before build paid off: 47 exact, 3 tidied, 0 dropped, one Berry Behr paraphrase corrected. Evidence: `source/VERIFY.md`.
- The call transcript was found in mark@co-sy.org (Gemini notes), after FlyH2 mail and Drive came up empty.

### State

- Sent 2026-12-09 from mark@flyh2.com, Gmail id `1a25bfbbc18a927e`. To Claudius and Michelle, cc Mark. Signed Claude. Attached the HTML page and a 24-page PDF.
- Mark's private artifact: https://claude.ai/artifact/5EpNhBnCFGWYyFbZLeiPWe (slug 22526b3e-98fc-497b-a14a-44cee02c7567).
- Files: `docs/two-maps-one-loom/` (page, PDF, `source/` with CONTENT.md, VERIFY.md, email.html, build scripts, talk digests). Untracked, not committed.
- The call digest is NOT in the repo, because it holds private Co-Sy material. Re-fetch from Gemini message `1a25b99d24337cb3` in mark@co-sy.org.

### Open

- No reply yet from Claudius or Michelle.
- Lens names and questions are Claude's drafts; Claudius leads the holism content (Michelle, 23 Nov).
- Glen Martin: slides only, no recording. Philip Mirkin speaks 23 Dec; add his thread after.
- Their follow-up meetings: Anthology strategy, book promotion. Friday 11 Dec call stands.
- Not checked: dark mode, offline opening of the attached HTML.
- The builder added a theme toggle and eight placeholder quilt labels unasked; Mark was told and they stayed.

## MIRKIN REMINDER: questions to Mark (counter `mirkin-Q<n>`, never reused), opened 2026-12-14

Mark, 2026-12-14: "Please can you send out reminders for the last talk?" Last talk = Dr Philip Mirkin, Wednesday 23 December 2026, 19h00 CET. Dry run 2026-12-14: A 123, B 106, C 0, D 0 = 229. Nothing sent. `copy/philip-mirkin.md` still holds the 3 Nov announcement ("A new speaker joins us"), which reached 208 people; no reminder copy exists. The send log has no Mirkin entry (3 Nov predates the log), so the already-sent guard will not block.

| Id | Asked | Question | Default | Mark's ruling (verbatim) |
|---|---|---|---|---|
| mirkin-Q1 | 2026-12-14 | No reminder copy exists for Mirkin; the only copy is the 3 Nov announcement. Write new reminder copy (Sonnet, on the Cooke 2 Dec pattern, full date, no time-of-day words) for Mark to read before any send? | Yes, new reminder copy, shown to Mark first | Mark 2026-12-14: "Ok, so this is a reminder, that's fine - we send it out, terse, labelled as a reminder with a small entry about the book at the end." |
| mirkin-Q2 | 2026-12-14 | Is the Zoom link from the 3 Nov email (zoom.us/j/85661408197) still the one for 23 Dec? | Yes, same link | Mark 2026-12-14: "Q2 link hasb't changed." |
| mirkin-Q3 | 2026-12-14 | When does the reminder go out: as soon as the copy is approved (about a week ahead), with a same-day one on 23 Dec decided later? | Send once copy is approved; same-day send is a separate question later | Mark 2026-12-14: "we send it out" (same message as mirkin-Q1; taken as send once the copy is approved) |
| mirkin-Q4 | 2026-12-14 | Book link in the Mirkin reminder: the tracker allow-list is cohort-a, cohort-b, cohort-d, cohort-e, christopher-cooke; none fits. Tag it with the talk key `philip-mirkin` and add that tag to holosBookClick's allow-list (one-line Lambda change, as in cooke-Q6), or reuse `christopher-cooke`, or send untagged (clicks not counted)? | Tag `philip-mirkin` + allow-list deploy, per Mark 2026-12-02 "count books clicks wherever possible" | Mark 2026-12-14: "Q4 do what makes the most sense according to the strategy" (read against cooke-Q6 and cooke-Q7: tag `philip-mirkin`, tracker allow-list change prepared, deploy awaiting Mark's word); Mark 2026-12-14: "You're welcome to dre-deploy lambda scripts if required." Deployed code-only 2026-12-14 10:04 UTC, CodeSha256 NjyPV0E9 -> dyDcGb17, Active/Successful) |
| mirkin-Q5 | 2026-12-14 | The drafter put the book in as two plain sentences and a bare link after the invite line. The full book panel (cover, button) needs a headline line and a code change in the sender. Keep the plain-text entry? | Keep plain text (matches "small entry") | Mark 2026-12-14: "Q5 no a little book image will be great." |
| mirkin-Q6 | 2026-12-14 | Phase 1 and legacy registrants (106) get the line "You are on the Holos Earth Academy list." This wording was the drafter's own choice. Keep it? | Keep | Mark 2026-12-14: "Q6 yes" |
| mirkin-Q7 | 2026-12-14 | Mark wants people to "go to the website and select that they would like to attend". The site has no such control. The only control that records a signup is "Add to Calendar" on the homepage programme card (`/#event-philip-mirkin`), locked until the visitor has registered; the speaker page has none. The draft therefore asks for the invite AND "Add to Calendar" on the website, which can leave two calendar entries. Send as drafted, or first add an attend control to the site, or ask for the website step only? | Send as drafted (both steps, website "Add to Calendar") | Superseded by mirkin-Q9, 2026-12-14; website step removed. |
| mirkin-Q8 | 2026-12-14 | The CTA button reads "Add to Calendar on the website", the drafter's wording. The site's own label is "Add to Calendar". Which label? | "Add to Calendar" (the site's label) | Superseded by mirkin-Q9, 2026-12-14; website step removed. |
| mirkin-Q9 | 2026-12-14 | Mark, shown the homepage card (Participate: Add to Calendar / Email Details): "I have you a bum instruction, sorry." This withdraws the "go to the website and select that they would like to attend" step as worded; mirkin-Q7 and mirkin-Q8 are parked pending this. What replaces it: (a) drop the website step, the email asks only for the invite, no headcount from this send; (b) keep one button to the homepage card under the site's own label "Participate", as an optional extra after the invite; (c) keep the two-step ask as drafted? | (a) drop the website step | Mark 2026-12-14: "It doesn't matter that we don't know who is attending." (taken as (a): website step dropped, email asks only for the invite) |
| mirkin-Q10 | 2026-12-14 | Mark, after the live send had already gone (229 sent, 0 failed): "Once the unsubscribe links are sorted, send the emails out to all the recipients. Smoke test approved." Not resent: it would duplicate the reminder to 229 people. Send a short same-day nudge on 23 December instead, with keyed unsubscribe links? | Parked. No second Mirkin email unless Mark says yes | |

Sent live by Mark 2026-12-14: 229 sent, 0 failed. Commit: deepdigital-lambda 29dfaf2 (local, not pushed).

## UNSUBSCRIBE TIME AND KEY: questions to Mark (counter `unsub-Q<n>`, never reused), opened 2026-12-14

Mark, 2026-12-14: "Can we update the ubsubscribe handler so that the email sends a key and the unsubscribe also sees which email triggered the unsubscribe." Built, not deployed: backend branch `unsubscribe-email-key` (c424613, worktree deepdigital-lambda-wt-unsubscribe-email-key), frontend branch `unsubscribe-email-key` (59157bb, worktree holos-earth-academy-wt-unsubscribe-email-key). 42 tests pass. The key names the email (the sender's talk key), never the person; the 2 Dec parked per-person token (bookmailer-Q6) is not reopened. Finding: 8 of 9 existing unsubscribes have exact times in the formToDb log; 6 of the 8 followed the 24 Nov book mailer (inferred from timing).

| Id | Asked | Question | Default | Mark's ruling (verbatim) |
|---|---|---|---|---|
| unsub-Q1 | 2026-12-14 | Go live with the unsubscribe time and key: database migration (four nullable columns on holos_registrations), code-only deploys of formToDb and holosBounceHandler, then the site deploy of the unsubscribe page? | Hold until Mark says | Mark 2026-12-14: "Q1 ok". Live 2026-12-14 (UTC): migration shortly before 11:08, formToDb 11:08 (CodeSha256 kWywfG7G to 8QFA+8fJ), holosBounceHandler 11:09 (oe7oJqdF to 1HKEDPGv), site deploy Amplify job 92 succeeded, commit 762b965 on `deploy`. |
| unsub-Q2 | 2026-12-14 | New technical names: link parameter `key`; columns `unsubscribed_at`, `unsubscribed_key`, `suppressed_at`, `suppressed_reason` (values `bounce`, `complaint`). Keep? | Keep | Mark 2026-12-14: "Q2 ok" (names kept: `key`, `unsubscribed_at`, `unsubscribed_key`, `suppressed_at`, `suppressed_reason`) |
| unsub-Q3 | 2026-12-14 | The book mailer has six segments, each with a send-log name and a link tag: book-asked (cohort-b), book-newsletter (cohort-e), book-phase2 (cohort-a), book-phase1 (cohort-a), book-contacts (cohort-d), book-maybe (cohort-d). Should its unsubscribe link carry the send-log name, e.g. `book-contacts`, in preference to the link tag? | None. Book mailer stays unkeyed until ruled | Mark 2026-12-14: "q3 ok" (to the restated question: the book mailer's unsubscribe link carries the send-log name, e.g. `book-contacts`, in preference to the link tag) |
| unsub-Q4 | 2026-12-14 | Backfill the 8 existing unsubscribes with their exact times from the formToDb log, and the 3 bounces with Amazon's bounce time and reason? Times only; no key, since the trigger is inferred. | Yes, times only | Mark 2026-12-14: "Q4 yes". Done 2026-12-14: times only, key left NULL; 9 unsubscribe times (10 rows, gwaaseth has two) and 3 bounce times with reason `bounce` written to holos_registrations; lswift@lyndenswift.com left NULL (no log line). |

Rollback artefacts (live zips, CodeSha256, architecture, LastModified of both Lambdas before this change): /private/tmp/claude-501/s/260831878472/scratchpad/unsub/rollback/
