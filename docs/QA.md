# QA, design notes, evaluation plan and screenshot notes

Detailed backup for the short reviewer README. **Unofficial prototype with
made-up data. Not affiliated with Handshake.** Nothing here contains real
student records or evaluation results.

**Who did what (disclosure):**

- **ChatGPT (Max)** inspected the signed-in Handshake student Job Tracker UI
  with the user's permission and relayed the visual findings to Freebuff.
  ChatGPT also gave the brief analysis, the design and refinement instructions,
  and did independent QA of Freebuff's work. ChatGPT later created the public
  repo and enabled GitHub Pages. For the Smart Action Plan, the user approved
  the Today’s top 3 idea; Max (ChatGPT) reviewed and deployed this update.
- **Freebuff** (AI coding agent) produced the code, demo data, tests, local
  server, README, this QA file and the screenshots, including the approved
  Today’s top 3 Smart Action Plan and its regression tests. Freebuff did not
  commit, push or publish anything, and did not deploy the new update.
- The **user** owns the project, gave permission for the inspection, set the
  rules, and still has to write the personal rationale, replace `[your reason]`
  in the submission description, confirm the AI drafts and decide whether to
  submit the project. **No project submission has been made.**
- **No real records, names, logos, screenshots or other assets were copied**
  from the signed-in UI. The real Tracker was never available to Freebuff for a
  side-by-side comparison; only the description relayed by ChatGPT was used.

## 1. Design comparison in detail

Source of the comparison: ChatGPT (Max) inspected the real signed-in UI and
relayed these findings; Freebuff reworked the prototype to match them.

| Area | Real student Job Tracker (relayed finding) | This prototype |
| --- | --- | --- |
| Canvas and type | White canvas, charcoal text | White `#ffffff`, charcoal `#23282b` |
| Left sidebar | Pale gray, about 200 px | Pale gray `#f5f6f4`, 204 px, tree-shaped menu with inert items |
| Logo | Tiny lime H | Plain lime square with the letter H, 26 px, drawn in CSS |
| Top bar | Jobs \| Search \| Saved, Saved underlined | Same three labels, dark underline under Saved; right side adds the “Made-up data” pill and Reset demo button |
| Page title | Tracker | Tracker, with “6 made-up applications · 1 interviewing” |
| Controls | Search and Filters | “Search” field and “Filters” group (follow-up, sort) |
| Tabs | All / Saved / Applied / Interviewing / Hired / Declined | Same six tabs with live counts |
| List | Compact table: Company, Role, Date updated, Location, Status | Same five columns, each row clickable for Next steps |
| Status colors | Applied yellow, Interviewing lavender | Applied `#fdf0c4`, Interviewing `#ebe4ff`; our additions: Saved `#eef0f2`, Hired `#e2f6cc`, Declined `#fbe6e1` |
| New addition | — | Today’s top 3 Smart Action Plan above the tracker (across jobs) plus the Next steps side panel on the right; the panel has its own view on narrow screens |

Prototype additions that the real table does not have:

- a small “Next: …” line under each role in the Role column, so urgency shows
  without opening the panel;
- the demo banner, “Made-up data” pill, Reset demo data button and simulated
  state controls;
- the whole Next steps panel;
- the whole Today’s top 3 Smart Action Plan panel above the tracker (an
  approved addition, not a copy of a real Handshake feature).

**Label mapping:** **Hired** (`status: 'offer'`) shows an application with a
job offer; **Declined** (`status: 'closed'`) shows a closed application. Saved
browser data keeps the internal keys `offer` and `closed`, so earlier edits and
snoozes still load. Tests check the tab labels, tab order and internal keys.

**“Date updated”** in the table is the applied or saved date, or the latest day
a step was marked done. Snoozing or editing a step does not change it.

## 2. Deployment and static-host compatibility (GitHub Pages)

- **Public repo:** <https://github.com/udshah31/handshake-next-steps> (created by
  ChatGPT).
- **Live demo:** <https://udshah31.github.io/handshake-next-steps/> (GitHub
  Pages enabled by ChatGPT, serving the repo root). **Earlier build verified
  live (before Today’s top 3):** GitHub Pages status was built; public
  `index.html`, `styles.css`, `app.js` and both cover PNGs returned HTTP 200
  and their SHA-256 hashes matched the local files then; live checks covered
  remind, edit and cancel, mark done, reload persistence, Error → Try again
  and reset to clean demo. **Today’s top 3 update is live and verified:** Max (ChatGPT) deployed
  application commit `a4e8aac` on Dec 27, 2026, and verified the live behavior
  and matching HTML, CSS and JS hashes. **No project submission has been
  made.**
- `index.html` loads `./styles.css` and `./app.js` with relative paths, and the
  favicon is an inline data URI. The app makes no network requests.
- README images and links are relative (`docs/cover.png`, `docs/cover-phone.png`,
  `docs/QA.md`), so they resolve under the `/handshake-next-steps/` subpath.
- **Local subpath check (passed, 2026-12-27):** the project files were copied to
  a temporary folder at `/repo/` and served with Python's plain static server,
  the same path layout GitHub Pages uses. `/repo/`, `/repo/styles.css`,
  `/repo/app.js`, the README links (`docs/cover.png`, `docs/cover-phone.png`,
  `docs/QA.md`) and both screenshots returned 200; styles and script loaded only
  from `/repo/`; `/styles.css` at the site root returned 404. The prototype
  rendered in Chrome with no console errors. The temporary folder and server
  were removed afterwards. This checks the subpath layout locally; the live
  Pages site is checked separately above.
- **Static-host difference:** on GitHub Pages every tracked file in the repo is
  public. `server.mjs` and its allowlist apply only to local runs; they do not
  protect a static host. Do not commit private notes, real student data or
  credentials. `.gitignore` already excludes `.freebuff/`, `node_modules/`,
  `.DS_Store` and local logs.
- The submission description already contains the live demo URL and mentions
  Today’s top 3. It is 408 characters including the 13-character `[your reason]`
  placeholder, so the user’s reason can be up to 106 characters. Only
  `[your reason]` is still a placeholder, for the user. The README description
  test does not require `[your reason]`, so it still passes after the user
  writes their own reason.

## 3. Evaluation plan (no results yet)

**Student evaluation is optional for this project and has not been run.** The
plan below is kept ready in case the user chooses to run it. Goal: check
whether the Next steps panel helps a student find and finish the right action
quickly. Run only with the made-up demo data. Do not record real
names or real application details. **No numbers have been collected yet; do not
publish results until sessions are run.**

**Participants (planned):** 5 students, on their own laptop or phone, in a
private window. Think-aloud, no help from the facilitator during tasks.

| # | Question | Task | Measure | Planned signal (not a result) | Result (fill in) |
| --- | --- | --- | --- | --- | --- |
| 1 | Time to find the next action | Show the default Job Tracker screen. Ask: “What is the first thing to do for this job, and why is it first?” | Seconds from screen shown to a correct answer; note whether they read the “Why this step” line | Under 20 s and names the overdue follow-up | `[ ]` |
| 2 | Action completion | Ask: “Mark the overdue follow-up done. Then snooze the Summit Grid follow-up to tomorrow. Then change one step's title.” | Completed without help (count out of 5); errors; whether they reload to check saving | 4 of 5 complete all three without help | `[ ]` |
| 3 | Student feedback | Five-point scale plus one open question: (a) Is the order of steps clear? (b) Did “Why this step” help you trust it? (c) Would you use this inside the Job Tracker? (d) What would you change? | Mean or range per item; quote one comment | — | `[ ]` |

Also note for each session: device (laptop/phone), browser, and any moment the
participant looked for a feature that is not in the prototype.

## 4. Private-window end-to-end check (optional, for the user to run)

This check is optional and has not been run as a user session. Start the server
with `npm start` and open `http://127.0.0.1:4173`, or open the deployed URL
`https://udshah31.github.io/handshake-next-steps/` after Max deploys the
Today’s top 3 update, in a fresh **private/incognito** window. Mark each line
when you see it work.

- [ ] Light screen: white page, pale gray sidebar with the lime H mark, top bar
      Jobs / Search / Saved (Saved underlined), title **Tracker**, and the demo
      banner “Unofficial prototype with made-up data.”
- [ ] Today’s top 3 Smart Action Plan panel above the tracker shows three
      items, each with company and role, task, due badge, plain reason,
      estimated minutes, and a total above them (“overdue or due in the next
      14 days”). The order is Northstar interview prep (Due in 2 days, 45 min,
      “Prep due Tue, Dec 29 for the interview on Wed, Dec 30 at 2:00 PM.”),
      Cobalt overdue follow-up (10 min), then Brightwave application task
      (30 min). Clicking the Cobalt item opens Cobalt Analytics with focus on
      the overdue follow-up step.
- [ ] In **Time I have**, click the 15 min or 30 min pill: the active pill is
      dark, the plan keeps only steps that fit the time, and the summary starts
      “Plan for 15 min:” or “Plan for 30 min:”. With 15 or 30 min, a compact
      warning says “Urgent step left out: Northstar Health — Prepare for your
      interview with Jordan Ellis (45 min, due Wed, Dec 30).” and offers
      “Show 45 min plan”; 30 min shows only Cobalt and Summit follow-ups
      (2 of 10 open steps, about 20 min) and no thank-you note; 45 or 60 min
      shows the prep and no warning. Click Any
      time to restore the default top 3. If no step fits, the panel states the
      shortest step time and offers a one-click longer time (or Any time); if an
      urgent step is also left out, the warning names it and gives the action.
- [ ] Six jobs in a table with columns Company, Role, Date updated, Location,
      Status. Tab counts are All 6, Saved 1, Applied 2, Interviewing 1,
      Hired 1, Declined 1. The panel shows Cobalt Analytics with an overdue
      follow-up first and a “Why this step” line. Applied chips are yellow,
      Interviewing is lavender.
- [ ] Click the Northstar Health row (not just the role): the panel switches to
      interview prep with “Due Tue, Dec 29 · Interview Wed, Dec 30 at 2:00 PM”.
      The “Why this step” line says the interview is Wed, Dec 30 at 2:00 PM
      (video call, fictional) and that prep is due Tue, Dec 29, before the
      interview. The Edit form labels the date “Prep due date”; entering
      Dec 30 or a later date shows “Pick a prep due date before the interview
      on Wed, Dec 30.” and saves nothing. “Remind me tomorrow” is not offered
      on future steps, and it is hidden on Dec 29 when tomorrow is the
      interview day. The thank-you note step sits below the prep and is due
      the day after the interview, never before it; its Edit form labels the
      field “Due date” and rejects a date on or before the interview day with
      “Pick a date after the interview on Wed, Dec 30.” (shifted with the demo
      dates on a clean load). The note stays out of the Today’s top 3 plan and
      shows “Mark done is available after the interview on Wed, Dec 30.”
      instead of a Mark done button until the interview day has passed; on the
      day after, it can appear in the plan as Due today and Mark done works.
- [ ] Click Cobalt Analytics, then **Mark done** on the follow-up: a success
      message appears, the step moves to Completed steps, and a new follow-up
      for 7 days later appears. A small “Done today: 1 step” line appears
      under the plan summary. **Reload the page** and confirm the step and the
      line are still there. **Reset demo data** hides the line again.
- [ ] Click Summit Grid: **Remind me tomorrow** changes the badge to “Due in
      1 day”, shows “Snoozed to …”, and the table row's next-step line updates.
- [ ] Click **Edit** on a step: clear the title, press Save changes, and see
      the error message with the typed text kept. Enter a valid title and see
      the confirmation. Try Cancel.
- [ ] Use the tabs (and Left/Right arrow keys on them), search, follow-up
      filter and sort. Use a filter combination with no matches and click
      **Clear filters**.
- [ ] Simulated states: **Loading** shows skeleton rows, then returns to
      normal. **Error** shows “We could not load your jobs”; **Try again**
      recovers. **Empty** shows “No applications yet”; **Restore demo data**
      brings the demo back.
- [ ] Narrow the window below 1341 px wide: the sidebar becomes a top bar and
      the table fills the width. Below 821 px each row becomes a card. Tap a
      job and the Next steps view opens with **Back to Tracker**; there is no
      sideways scrolling and the “Made-up data” pill stays visible. `Esc` also
      goes back.
- [ ] Keyboard only: Tab to a role button and press Enter; Tab through Mark
      done, Remind me tomorrow and Edit. The focus ring is always visible.
- [ ] Click **Reset demo data** (also while the Next steps view is open), then
      reload: original data and “Normal” state are back.
- [ ] Clean-load demo dates: open the site in a new private window or after
      **Reset demo data**. The plan keeps its relative timing on today’s dates
      (Cobalt follow-up overdue by 4 days; Northstar prep due in 2 days, with
      the interview on the next day; Brightwave task due in 3 days). After an
      edit and reload, the edit keeps its date.
- [ ] Open the browser console: no errors. In the Network panel, only local
      files load; no external requests. Close the private window and reopen the
      site: changes are gone (private windows do not keep storage).

Result: `[ ] passed  [ ] failed — notes:` (fill in after running).

## 5. Screenshots

Recaptured for the Today’s top 3 Smart Action Plan update, again for the
Time I have choice, again for the one-tap pills update, again after the
interview prep schedule update, again after the thank-you note and
urgent-step warning update, and again after the thank-you note plan exclusion
and Mark done hold update from a fresh isolated Chrome context (clean demo
data, Normal state, no saved browser state, top of the page, focus on the
page body, no feedback message shown) and viewed after capture. The latest
capture ran on 2026-12-28, so the clean-load date shift moved every demo date
one day ahead of the 2026-12-27 demo dates:

| File | Window | What it shows |
| --- | --- | --- |
| `docs/cover.png` | 1440 × 907 | Latest light desktop view (captured 2026-12-28 from a clean load, so every demo date shifts one day to today): pale gray sidebar with lime H, top bar Jobs / Search / Saved, demo banner, Tracker title and count line (“6 made-up applications · 1 interviewing”), simulated-state controls, the Today’s top 3 Smart Action Plan above the tracker with the Time I have row of pills (Any time active, 15/30/45/60 min) on the title line (Northstar Health interview prep 45 min, “Due in 2 days”, “Prep due Wed, Dec 30 for the interview on Thu, Dec 31 at 2:00 PM.”; Cobalt Analytics overdue follow-up 10 min, “Overdue by 4 days”, “Flexible follow-up reminder from Thu, Dec 24; now overdue.”; Brightwave Studio application task 30 min, “Due in 3 days”, “Dated application task due Thu, Dec 31.”; “Top 3 of 10 open steps overdue or due in the next 14 days · about 85 min total”), the ranking note, Search and Filters, six tabs, the rounded five-column table with colored status chips (Cobalt’s next step due Thu, Dec 24), and the Next steps panel for Cobalt Analytics with its overdue follow-up and the start of its “Why this step” line at the bottom edge. Any time shows no warning. The first step’s action buttons sit just below the fold. |
| `docs/cover-phone.png` | 500 × 844 | Latest light narrow view (captured 2026-12-28 from the same clean load): “H Tracker” top bar with the “Made-up data” pill and Reset button, demo banner, Tracker title and count line, simulated states, the Today’s top 3 panel with the Time I have row of pills (Any time active) on its own line under the title and stacked as three cards (Northstar interview prep with the “Prep due Wed, Dec 30 for the interview on Thu, Dec 31 at 2:00 PM.” reason, Cobalt overdue follow-up, Brightwave application task; company, role, task, due badge, plain reason, type badge, minutes), the two-line summary “Top 3 of 10 open steps overdue or due in the next 14 days · about 85 min total”, and the ranking note cut at the bottom edge of the 844 px capture (the note ends below the window; Search and Filters are below the fold). Any time shows no warning. |

Notes for future captures:

- Chrome's desktop window would not go below 500 px wide in this environment,
  so the saved phone image is 500 px wide. A separate headless Chrome run with
  device metrics checked 390 × 844 (see section 7); no 390 px image is saved.
- The cover image is at the top of the page now that the plan panel sits above
  the tracker; the next-steps action buttons are just below the 907 px fold.
- After the pills update the 500 × 844 cover was captured with headless Chrome
  device metrics: the pills sit on their own row, the ranking note ends at
  737 px, and Search plus the top of Filters are visible at the bottom.
- After the interview prep schedule update the 500 × 844 cover was recaptured
  the same way: the first card (Northstar prep) sits at the top, the pills
  start at y 307 px, and the ranking note ends at 863 px (below the 844 px
  window), so only the start of the note is visible and Search/Filters are
  below the fold. The 1440 × 907 cover still shows Search and Filters.
- After the thank-you note and urgent-step warning update the covers were
  recaptured on 2026-12-28 from a clean load, so the dates show the one-day
  shift (prep due Wed, Dec 30 for the Thu, Dec 31 interview; Cobalt overdue
  from Thu, Dec 24; Brightwave task due Thu, Dec 31). Any time is active and
  no warning shows in either cover; the desktop view still shows Search,
  Filters, tabs and the table, and the phone ranking note is cut at the
  844 px bottom edge.
- After the thank-you note plan exclusion and Mark done hold update (captured
  again on 2026-12-28 from a clean load), the covers still show Any time with
  no warning, and the summary now reads “Top 3 of 10 open steps overdue or due
  in the next 14 days · about 85 min total” because the thank-you note waits
  outside the plan. The desktop still shows Search, Filters, tabs and the
  table; the phone ranking note is cut at the 844 px bottom edge.
- In the narrow Next steps view the list-only sections (banner, title, state
  controls, plan panel, toolbar, tabs) are hidden, so the focused step sits
  near the top; the top bar keeps the demo pill.
- The screenshot tool could not write directly into the project folder, so
  images were captured to a temp folder and copied into `docs/`; temp files
  were removed.

## 6. Implementation notes

- **Files:** `index.html` (shell, including the `#plan-panel` section),
  `styles.css` (light theme), `app.js` (demo data, pure rules and UI),
  `server.mjs` (local static server), `tests/` (40 logic + 5 server tests),
  `docs/` (this file and two screenshots).
- **Pure rules in `app.js`:** `matchApplication`, `stepPriority`,
  `stepTiming`, `explainStep`, `sortSteps`, `doneSteps`, `topOpenStep`,
  `followUpBucket`, `statusCounts`, `filterApplications`, `sortApplications`,
  `completeStep`, `remindStep`, `editStep`, `demoAppsFor`, `countDoneToday`,
  `interviewSchedule`, `interviewDay`, `isThankYouNote`, `isThankYouNoteLocked`,
  `normalizeApps`, plus the Smart Action Plan rules `estimateMinutes`, `planTier`,
  `isPlanCandidate`, `planReason`, `buildActionPlan`, `nextPlanTime` and
  constants `DEMO_DATE` (2026-12-27),
  `PLAN_SIZE` (3), `PLAN_TIME_OPTIONS` (15, 30, 45, 60), `PLAN_HORIZON_DAYS`
  (14), `PLAN_URGENT_DAYS` (2), `ESTIMATED_MINUTES`, and date helpers
  (`formatShortDate`, `updatedOn`, and others). Tests import them in Node with
  no DOM.
- **Priority order (side panel):** overdue follow-up → interview prep →
  application task → follow-up → skill-gap prep; ties by due date, then title.
- **Today’s top 3 Smart Action Plan:** built by `buildActionPlan(apps, today)`
  from open steps only, across active jobs (`saved`, `applied`, `interviewing`).
  It includes overdue steps and steps due up to 14 days ahead. It excludes done
  steps, Hired and Declined jobs, far-future steps (due more than 14 days past
  today), and steps with a future active snooze (`snoozedTo > today` and
  `snoozedTo > due`). A snooze until tomorrow hides the step today only; on the
  snoozed date (`snoozedTo === today`) the step is due again and returns to the
  plan with a “Due today” badge, while the per-job panel still shows “Snoozed
  to …” and keeps the Remind action. After the snoozed date, normal expiry
  makes it overdue again. Plan tiers: urgent dated step, interview or task, due
  within 48 hours (`PLAN_URGENT_DAYS = 2`, including overdue) (0); overdue
  follow-up (1); future dated step beyond 48 hours (2); other follow-up (3);
  gap practice (4). Interviews and tasks share tiers 0 and 2, so they sort by
  effective due date across types; a far deadline does not suppress a past-due
  follow-up or a nearer dated step. Ties: tier, effective due date, company,
  role, title, step id, app id. Estimated minutes: a “for N minutes” title
  (5–180) wins; otherwise interview 45, task 30, follow-up 10, gap 20, unknown
  15. The panel shows the top 3 items, the count of all open candidates
  (overdue or due in the next 14 days), the sum of shown minutes, and a plain
  reason per item (“Prep due… for the interview on…”, “Dated application
  task…”, “Flexible follow-up reminder…”, “Flexible skill practice…; not a
  deadline.”). The panel note states the same ranking: urgent dated steps due
  within 48 hours (scheduled interviews, application tasks), overdue
  follow-ups, future dated steps by due date, other reminders, then skill
  practice; it also says the panel includes overdue steps and the next 14 days
  and skips done steps, steps snoozed to a later day, hired or declined jobs,
  and far-future steps.
  **Time I have:** the panel has a row of pill buttons in a labelled group
  (`role="group"`, `aria-labelledby="plan-time-label"`): “Any time” (default),
  15, 30, 45 and 60 min. The active pill has `aria-pressed="true"` and a dark
  fill. Any time keeps the normal top 3. A time choice walks the
  ranked open candidates and keeps each step that fits the remaining time,
  skipping steps that do not fit, until it reaches `PLAN_SIZE` (3) or no more
  steps fit. It uses the same ranking and `estimateMinutes`, so total minutes
  never exceed the chosen time. The summary becomes “Plan for 30 min: 2 of 10
  open steps · about 20 min total” (Cobalt and Summit follow-ups; the
  thank-you note waits until after the interview) (or “N open steps” when all
  candidates fit). `buildActionPlan` also returns `shortestMinutes` (the shortest open
  candidate, or 0 when none) and `omittedUrgent` (the highest-ranked tier 0
  urgent dated candidate not in the shown items, or `null`). If candidates
  exist but none fit, the summary reads “No open steps fit in 15 min”.
  `nextPlanTime(minutes, shortestMinutes)` picks the first longer option in
  `PLAN_TIME_OPTIONS` that fits the requested minutes, or 0 for Any time. The
  body says “The shortest open step takes 25 min.” and shows a button “Show
  30 min plan” (or “Show Any time plan”).
  **Left-out urgent step warning:** for a timed plan, if `omittedUrgent` is
  set, the panel shows a compact warning with `role="status"` and
  `id="plan-warning"` above the items (or inside the no-fit message): “Urgent
  step left out:” plus the company, task title, minutes and due date, with one
  button for the next longer time that fits that step's minutes
  (`nextPlanTime(currentMinutes, omittedUrgent.minutes)`) or Any time when no
  fixed time fits. No warning shows at Any time, when the urgent step fits,
  when no urgent step is left out, or in simulated Loading, Error and Empty
  states. In the no-fit case with an omitted urgent step, the warning's
  button replaces the separate shortest-step button so there is one action.
  Ranking, the top 3 cap and the skip-non-fitting-steps behavior do not
  change. Clicking the warning button sets that time, focuses the active pill
  and clears the warning; the live announcement includes the warning text.
  The choice is in-memory view state only: it resets to Any time on reload and
  **Reset demo data**, and the pills are disabled in simulated Loading, Error
  and Empty states. Clicking a pill or the no-fit button updates the choice,
  re-renders only the plan summary and body and announces the new summary.
  Pill clicks keep focus on the pill; the button moves focus to the active
  pill.
  `renderAll()` rebuilds the plan after every edit, snooze, completion, reset,
  state change and reload. Clicking a plan item calls
  `openPlanItem(appId, stepId)`: it clears filters only when they hide that
  job, selects the job, marks the target step, opens the narrow Next steps
  view at ≤ 1340 px, and moves focus to the step `<li tabindex="-1">` with a
  visible focus ring and target border. Plan items are native buttons
  (Enter/Space). Loading, Error (with its own Try again), Empty and “none
  overdue or due” states render in the same panel. No network calls, messages
  or external data are added.
  **Demo dates on a clean load:** demo dates are written for `DEMO_DATE`
  (2026-12-27). `demoAppsFor(today)` moves every demo date (`savedOn`,
  `appliedOn`, step `due`, `interviewDate`, `doneOn`, `snoozedTo`) by the same
  day offset, so the plan keeps the same order, badges, totals and time plans
  near today. The thank-you note's due date shifts with the interview date, so
  it stays one day after the interview.
  `loadApps(today)` returns saved browser data after `normalizeApps`, so edits,
  snoozes and done steps keep their dates, while an older saved thank-you note
  still due on or before the interview day is moved to the day after the
  interview; it calls `demoAppsFor(today)` only when no valid saved data
  exists. **Reset demo data** also calls `demoAppsFor(state.today)`. The shift
  runs on a clean load only and adds no network calls.
  **Interview prep before the interview:** the demo Northstar step
  `n-interview` stores `due: '2026-12-29'` (prep due) and
  `interviewDate: '2026-12-30'`, with `time: '2:00 PM'` and
  `where: 'video call'`. The badge, timing, plan tier and plan fit use the
  prep due date, so on Dec 27 the prep is due in 2 days and is an urgent
  dated step within 48 hours; it ranks first in the default plan. The plan
  reason reads “Prep due Tue, Dec 29 for the interview on Wed, Dec 30 at
  2:00 PM.”, `explainStep` and the step card show the prep due date and the
  interview date separately, and the Edit form labels the date field “Prep due
  date”. The prep stays before the interview: `editStep` rejects a prep date on
  or after `interviewDate` (“Pick a prep due date before the interview on
  Wed, Dec 30.”), the edit date input has `max` set to the day before the
  interview, `remindStep` ignores a snooze that would reach the interview day,
  and `stepTiming.canRemind` is false when tomorrow is the interview day. An
  interview step with no separate `interviewDate` keeps the older “Scheduled
  interview date: …” plan wording and due-date display.
  **Thank-you note after the interview:** the Northstar follow-up
  `n-followup` (“Send a thank-you note to Jordan Ellis”) stores
  `due: '2026-12-31'`, the day after the `2026-12-30` interview, and its note
  says to send it the day after the interview, and the step stores
  `thankYou: true` so renaming it does not remove the hold. The badge, timing,
  plan reason and sort use that date. `isThankYouNote(step)` matches a
  follow-up with `thankYou: true` or, for older saved data, a title that
  contains “thank-you” or “thank you”; `interviewDay(app)` uses the job's
  interview step `interviewDate`, else its `due`. `normalizeApps(apps)` copies
  only a changed app, marks a thank-you note with `thankYou: true`, and moves
  it from on or before the interview day to the day after it (clearing an
  earlier snooze) while keeping other saved fields and later dates; it is used
  by `demoAppsFor`, `loadApps` and `buildActionPlan`, and returns unchanged
  apps as the same objects. This safely fixes a legacy saved fixture with the
  old `2026-12-29` due date and older data with no `interviewDate`. `editStep` rejects a thank-you note due
  on or before the interview day with “Pick a date after the interview on
  Wed, Dec 30.” (date shifted with the demo). `isThankYouNoteLocked(app, step,
  today)` is true for a thank-you note while the interview day is today or
  later. `isPlanCandidate` leaves a locked note out of every plan, so Any
  time, each time choice and a larger plan limit never include it (the default
  candidate count is 10 and 30 min holds Cobalt and Summit, 20 min),   and `completeStep` returns the app unchanged for a locked note. The step
  card hides the Mark done button and shows “Mark done is available after the
  interview on [date].” with a lock icon; `explainStep` says the note waits
  and Mark done opens after the interview day. `topOpenStep` also skips a
  locked note, so after prep is marked done the row’s “Next: …” line and the
  priority row sort fall back to the next open step (Northstar’s SQL gap)
  instead of the note; the full Next steps list still shows the waiting note.
  On the day after the interview the note returns to the plan and row
  suggestion as “Due today”, and Mark done works.
  **Done today:** `countDoneToday(apps, today)` counts steps across all jobs
  with `status === 'done'` and `doneOn === today`. The panel shows a small green
  line above the items, “Done today: 2 steps” (or “1 step”), only when the
  count is above zero. It updates after Mark done, reload and **Reset demo
  data**, and is hidden in simulated Loading, Error and Empty states.
- **Skill matching:** met = full credit, below required level = half, missing =
  zero; rounded; shown as a requirement check, never a hiring probability.
- **Saved state:** `localStorage` key `handshake-myjobs-next-steps-v2`,
  `{ version: 2, apps }`. Marking a follow-up done adds a suggested follow-up 7
  days later. Remind moves a due-today or overdue step by one day. Edit checks
  title (non-empty, ≤ 90), note (≤ 220) and due date (valid ISO date, before
  the interview date when one is stored, and after the interview day for a
  thank-you note); changing the due date clears a snooze. Loading saved state
  runs `normalizeApps` so an older saved thank-you note due before the
  interview moves safely to the day after it. Marking a locked thank-you note
  done is blocked in `completeStep` and the Mark done button is hidden.
- **Table:** rendered as one semantic `<table>`; a row click and a role button
  both call `selectJob`. At ≤ 820 px CSS turns rows into grid cards and adds
  “Date updated:” and “Location:” labels from `data-label`.
- **Narrow flow:** at ≤ 1340 px the sidebar is hidden, the side panel becomes
  a separate view (`show-steps` on the workspace, `steps-view` on `<body>`),
  and `Esc` returns to the list with focus back on the job button. The plan
  panel stacks to one column at ≤ 900 px, hides its “Open step →” hint there,
  and is hidden in `steps-view`; a plan item opened from a filtered list first
  clears the filters in the background, then shows the step with focus.
- **Local server:** `server.mjs` serves only `/`, `/index.html`, `/styles.css`,
  `/app.js`, `/docs/cover.png` and `/docs/cover-phone.png`. Dotfiles (including
  `.freebuff` and `.gitignore`), `..` traversal, backslashes and null bytes get
  403; other paths get 404; methods other than GET and HEAD get 405.

## 7. Local verification log

Earlier runs (2026-12-27, before Today’s top 3) covered the light tracker as
recorded below. The Smart Action Plan update was checked later the same day
(2026-12-27).
Environment for all runs: Node 24.24.0, Chrome through DevTools automation
with fresh isolated browser contexts, local server on `127.0.0.1:4173`.

Automated tests (`npm test`, 45 tests, all pass; earlier runs 28, 35, 36, 38,
39, 40, 41, 42 and 44 tests):

- 40 logic tests in `tests/next-steps.test.mjs`: dates and the short date
  format, skill matching, priority tiers, sorting, due badges, snooze, mark
  done (including the 7-day follow-up and safe repeats), edit validation
  (including a prep date on or after the interview date), “Why this step” text
  (including prep due before the interview), snooze keeping prep before the
  interview and hiding Remind when tomorrow is the interview day, a concrete
  prep step for every gap, status counts, the Hired/Declined label mapping,
  “date updated”, filters, follow-up buckets, sorting, demo data integrity
  (including a valid interview date after the prep due date), demo dates
  shifting together near today on a clean load with the same plan and time
  plans (the interview date shifts with the prep due date; null dates stay
  null and an invalid today is safe), the Done today count (today only, done
  steps only, across all jobs, no double count), the thank-you note due after
  the interview with legacy fixture normalization, missing interviewDate and
  done-note safety, saved later dates kept and edit rejection on or before the
  interview day, the thank-you note plan exclusion and Mark done hold before
  and on the interview day with return to the plan and completion the day
  after, plus the row Next step and priority row sort skipping the waiting
  note after prep is done, the Smart Action Plan
  tests (estimated minutes; top 3 ranking with the Northstar prep due before
  its interview and hired/declined exclusion; time-choice plans for
  15/30/45/60 min using ranking and minute estimates, including the top 3 cap;
  time-plan edge cases for skipping non-fitting steps, empty fits and title
  estimates; the no-fit fallback (shortest step minutes and next time choice);
  the omitted-urgent warning for partial fit, no fit, no omitted urgent, empty
  candidates and the top 3 cap while keeping ranking; 48-hour urgent tiers
  and far-deadline precedence; exact-date snooze return with per-job action
  retention; done, future-snoozed, far-future and inactive exclusions plus
  past snooze and horizon boundary; recompute after remind, edit and
  completion; deterministic ties independent of input order; plain plan
  reasons and empty plan), the Time I have pills matching the choices and
  Any time in `index.html`, and the README submission description (500
  characters or fewer, includes the live demo URL, keeps the made-up-data
  label, has no `[demo link]` placeholder; `[your reason]` is not required, so
  the test still passes after the user writes their own reason; 408 characters
  now).
- 5 server tests in `tests/server.test.mjs`: explicit public asset list;
  allowed paths return 200 with the right content type; `docs/cover.png` and
  `docs/cover-phone.png` are PNGs; dotfiles and traversal return 403; README,
  package files, server code, tests and `docs/QA.md` are not served
  (404/403); malformed paths 400; other methods 405.

Browser checks after the light restyle (1440 × 907):

- Look: white body, charcoal text, pale gray 204 px sidebar with no clipping or
  scrollbar, Jobs / Search / Saved with a dark Saved underline, “Tracker”
  title and “6 made-up applications · 1 interviewing”, demo banner and
  simulated-state controls not clipped, no sideways scrolling, empty storage.
- Table: five columns, six rows, status chip colors (Applied yellow,
  Interviewing lavender, Saved gray, Hired green, Declined soft red), dates Dec
  10, Dec 2, Dec 21, Nov 14, Dec 5, Nov 28, selected row tinted with lime bar,
  “Next: …” lines matching the panel's top steps.
- Row click and role button both select the job and move focus; panel switches
  to interview prep for Northstar.
- Remind on Summit: badge “Due in 1 day”, “Snoozed to Mon, Dec 28”, Remind
  button removed, row line updated, focus on feedback.
- Edit: empty title gives “A step needs a short title.” with typed note kept and
  nothing saved; empty due date gives “Pick a valid due date.”; valid save
  shows “Step saved: …”, closes the form, updates the row line.
- Mark done on Summit: Completed steps shows the old step, a follow-up for Sun,
  Jan 3 is added, row line becomes “Follow up again with Alex · Due in 7 days”,
  and Date updated becomes Dec 27.
- Reload: changes persist (Summit 2 open, 1 done, Date updated Dec 27); default
  selection returns to Cobalt.
- Hired tab shows only Lumen Labs (“Hired”); Declined tab shows only Harbor &
  Pine (“Declined”) and its panel reads “No next steps needed … This
  application was declined. There is nothing to follow up on.”
- Tabs keyboard: ArrowRight on the last tab wraps to All. Search “design” shows
  1 of 6; “zzz” shows the filtered-empty box; Clear filters restores six rows.
  Follow-up “Overdue” shows Cobalt only; company sort orders Brightwave,
  Cobalt, Harbor & Pine, Lumen, Northstar, Summit.
- Simulated states: Error → “We could not load your jobs” + panel placeholder;
  Try again → 6 rows, Normal pressed, focus on “Your jobs”; Empty → “No
  applications yet”; Restore demo data → 6 rows, Cobalt selected, storage
  cleared; Loading → 3 skeleton rows + panel skeleton, then automatic return to
  “Showing 6 of 6 jobs”.
- No console errors or warnings in the final runs.

Browser checks after the code-review cleanup (same behavior, simplified code):

- Desktop 1440 × 907: 6 rows; table radius 12px; selected row tint correct;
  role button and row click both select once; edit open shows no `.form-field`
  wrappers, error sets `aria-invalid` and `aria-describedby` on the right
  fields and keeps storage empty; cancel returns focus to Edit; remind and mark
  done update the row; Error, Empty, Loading and filtered-empty states pass.
- Narrow 500 × 844: cards show the three grid rows (company + status, role,
  updated + location), transparent cell backgrounds, lime tint and bar on the
  selected card, equal card widths, no sideways scrolling; tapping a card opens
  the Next steps view with actions above the fold (bottom at 494 px); `Esc`
  returns focus to the role button; demo pill visible.
- Screenshots `docs/cover.png` and `docs/cover-phone.png` recaptured from a
  clean state after the cleanup and viewed.

Browser checks on narrow and intermediate widths (light restyle run):

- 500 × 844 list: cards, no clipping, demo pill and Reset button inside the
  window.
- 1341 × 900: sidebar and side panel together; table 692 px inside a 694 px
  container; first step actions above the fold.
- 1100 × 900: single-column list view, table 1047 px, no sideways scrolling,
  demo pill visible.

Live server spot checks on `127.0.0.1:4173` with `curl`:

- `/`, `/index.html`, `/app.js`, `/styles.css`, `/docs/cover.png`,
  `/docs/cover-phone.png` → 200.
- `/README.md`, `/server.mjs`, `/package.json`, `/tests/next-steps.test.mjs`,
  `/docs/QA.md` → 404.
- `/.freebuff/project-id`, `/.freebuff/.gitignore`, `/.gitignore`,
  `/..%2f..%2fetc/passwd` → 403.
- `POST /` → 405.

Static subpath check (temporary local setup under `/repo/`, removed afterwards):

- Copied the project files to a temp folder at `/repo/` and served the parent
  folder with a plain Python static server on a free local port, like GitHub
  Pages serving `/handshake-next-steps/`.
- `/repo/` returned 200; the browser loaded only `/repo/styles.css` and
  `/repo/app.js`; `/styles.css` at the site root returned 404.
- README links `docs/cover.png`, `docs/cover-phone.png` and `docs/QA.md`
  returned 200 relative to `/repo/README.md`; both screenshots returned
  `image/png` and decoded in Chrome at 1440 × 907 and 500 × 844.
- The prototype rendered at 1440 × 907 (sidebar 204 px, six rows, Next steps
  panel, first step actions above the fold, no sideways scrolling), the row
  click opened the correct job, and there were no console errors or warnings.
- The temporary folder, screenshots and server were removed; nothing was
  published or pushed.

Live GitHub Pages check (2026-12-27):

- User: GitHub Pages status is built. Public HTML, JS, CSS and both cover PNGs
  returned HTTP 200, and their SHA-256 hashes matched the local files. In
  Chrome on the live URL: remind, edit and cancel, mark done, reload
  persistence, Error → Try again, and reset to clean demo all worked.
- Freebuff: opened <https://udshah31.github.io/handshake-next-steps/> in Chrome.
  The prototype loaded at 1440 × 907 (sidebar 204 px, six rows, tabs, Next
  steps panel, first step actions above the fold) and in the first narrow load.
  Only `/handshake-next-steps/styles.css` and `/handshake-next-steps/app.js`
  loaded (200). `README.md`, `docs/QA.md`, `docs/cover.png` and
  `docs/cover-phone.png` returned 200 under the subpath; the PNGs decoded at
  1440 × 907 and 500 × 844. A row click opened the correct job. No console
  messages or errors. At check time the live `README.md` and `docs/QA.md` were
  the previous doc version (the doc update was not pushed yet); app files and
  screenshots matched local.

Smart Action Plan browser checks after the independent-review fixes
(2026-12-27, local `127.0.0.1:4173`, fresh isolated Chrome context; final run
then 36 tests, 36 pass; the desktop Chrome window clamps to a 500 px minimum,
so 390 × 844 was checked separately with headless Chrome and device metrics):

- Desktop 1440 × 907, clean state: plan panel shows “Today’s top 3” and “Top 3
  of 11 open steps overdue or due in the next 14 days · about 85 min total”;
  items are Cobalt Analytics overdue follow-up (Overdue by 4 days, 10 min),
  Brightwave Studio application task (Due in 3 days, 30 min) and Northstar
  Health interview prep (Due in 3 days, 45 min); aria labels include “Flexible
  follow-up reminder from Wed, Dec 23; now overdue.”, “Dated application task
  due Wed, Dec 30.” and “Scheduled interview date: Wed, Dec 30 at 2:00 PM.”;
  the plan note states the 48-hour ranking, overdue-follow-up tier, future
  dated steps, other reminders, then skill practice, and says it includes
  overdue steps and the next 14 days; rows = 6; scroll width 1425 ≤ 1440 (no
  sideways scrolling); zero console messages or warnings; zero XHR/fetch
  requests.
- Filter hiding a job: search “design” left only Brightwave Studio; clicking
  the Cobalt plan item cleared the search, follow-up filter and tabs, restored
  all 6 rows, selected Cobalt, kept the row visible, focused the step
  `<li id="step-cobalt-analytics-c-followup" tabindex="-1">` (target border
  set) and announced “Filters cleared to show this job. Opened Cobalt
  Analytics: …”.
- Keyboard: focused the first plan item (Cobalt overdue follow-up) and pressed
  Enter; the plan opened Cobalt Analytics and focused
  `step-cobalt-analytics-c-followup` inside the side panel, with the live
  message “Opened Cobalt Analytics: Follow up with Sam Okafor about your
  application.”
- Mark done recompute: pressing Mark done on Cobalt’s overdue follow-up
  showed “Step marked done: … A suggested follow-up was added for Sun, Jan 3.”;
  the plan became Brightwave application task (30 min), Northstar interview
  prep (45 min), Summit Grid follow-up (10 min), “Top 3 of 11 open steps
  overdue or due in the next 14 days · about 85 min total”, and saved to
  `localStorage`.
- Edit recompute: editing Brightwave’s application task due date to
  2027-02-15 removed it from the plan; the plan became Cobalt overdue
  follow-up (10 min), Northstar interview prep (45 min), Summit Grid follow-up
  (10 min), “Top 3 of 10 open steps overdue or due in the next 14 days · about
  65 min total”. Reset demo data restored Cobalt follow-up, Brightwave task,
  Northstar interview prep, “about 85 min total”, and cleared storage.
- Snooze recompute: Remind me tomorrow on Cobalt’s overdue follow-up showed
  “Snoozed to Mon, Dec 28” and kept the step in the side panel with the Remind
  action; the step left the plan and Brightwave task, Northstar interview,
  Summit follow-up became the top 3 (“Top 3 of 10 open steps overdue or due in
  the next 14 days · about 85 min total”), saved to `localStorage`.
- Exact snoozed date in the UI: with saved data set so Cobalt’s follow-up was
  snoozed from Dec 23 to the current day (Dec 27, 2026), a reload showed it
  back in the plan as “Due today” with the reason “Flexible follow-up reminder
  for Sun, Dec 27.”; clicking it focused `c-followup`, and the side panel kept
  “Snoozed to Sun, Dec 27”, the “Due today” badge, the Remind me tomorrow
  button and the snooze “Why this step” line. Reset demo data restored the
  default plan and cleared storage.
- States: Error showed “Unavailable”, “Today’s top 3 could not load. This is
  the simulated error. Use Try again to recover.” and its own Try again, which
  recovered the default plan; Loading showed “Loading today’s plan…” and
  returned after about 1.1 s with Normal pressed; Empty showed “No jobs yet”
  and Restore demo data restored the plan.
- 390 × 844 device metrics (headless Chrome, mobile true, scale 2):
  innerWidth 390, document client and scroll width 390, no horizontal
  overflow; plan width 366 px, three single-column items 344 px wide and
  159/124/124 px tall (Cobalt, Brightwave, Northstar); summary and note do not
  overflow; no overflowing elements. Focusing the first plan item and pressing
  Enter opened the narrow Next steps view on Cobalt’s `c-followup` step with
  focus, the step in the viewport, target class set, plan hidden and widths
  still 390; Esc returned to the list with focus on the Cobalt role button,
  the selected row visible and the plan shown. With search “design” active
  (only Brightwave visible), clicking the Cobalt plan item cleared the search,
  restored all 6 rows, opened the narrow view on `c-followup` in the viewport
  with focus, plan hidden, widths still 390 and announced “Filters cleared to
  show this job. Opened Cobalt Analytics: …”. Zero console errors or warnings;
  zero failed network requests.
- Narrow 500 × 844 list: plan stacks in one column (439 px items), summary
  wraps to two lines, the full ranking note ends at 841 px inside the 844 px
  window, “Open step →” hidden, no sideways scrolling (485 px client width).
- Screenshots `docs/cover.png` (1440 × 907) and `docs/cover-phone.png`
  (500 × 844) recaptured from a clean top-of-page state after the review
  cleanup and viewed; the phone note now says “hired or declined jobs” and
  still fits inside the 844 px capture (bottom at 841 px).

Time I have choice browser checks (2026-12-27 local, fresh isolated headless
Chrome context with timezone America/Los_Angeles so the demo date matched
Dec 27; final run 38 tests, 38 pass):

- Desktop 1440 × 907: the plan showed “Today’s top 3” with a Time I have select
  offering Any time, 15, 30, 45 and 60 min. Any time showed the default top 3
  (Cobalt overdue follow-up 10 min, Brightwave task 30 min, Northstar interview
  prep 45 min; “Top 3 of 11 open steps overdue or due in the next 14 days ·
  about 85 min total”). The choices produced: 15 min → Cobalt follow-up only,
  “Plan for 15 min: 1 of 11 open steps · about 10 min total”; 30 min → Cobalt,
  Summit and Northstar follow-ups, “Plan for 30 min: 3 of 11 open steps ·
  about 30 min total”; 45 min → Cobalt follow-up and Brightwave task, “Plan
  for 45 min: 2 of 11 open steps · about 40 min total”; 60 min → Cobalt
  follow-up, Brightwave task and Summit follow-up, “Plan for 60 min: 3 of 11
  open steps · about 50 min total”. Focus stayed on the select, the live region
  announced each summary, and widths stayed at 1425 px with no sideways
  scrolling.
- Clicking a plan item while 45 min was active still selected Cobalt Analytics
  and focused `c-followup`; 45 min remained selected. **Reset demo data**
  restored Any time, the 85-minute default plan, cleared storage and announced
  “Demo data restored. Filters and time choice are cleared.” Simulated Error
  disabled the select; Try again re-enabled it at Any time.
- No-fit branch: with saved demo data edited so every follow-up and gap step
  took 90 minutes, choosing 15 min showed summary “No open steps fit in 15
  min” and body “Nothing overdue or due in the next 14 days fits in 15 min.
  Try a longer time or choose Any time.”; Reset demo data restored the default.
- Narrow 500 × 844: the Time I have select sat beside the plan title, the
  summary wrapped to two lines, the full note ended at 840 px inside the
  844 px window, and scroll width was 485 px. At 390 × 844 with mobile device
  metrics, scroll and client width were 390 px, the select stayed visible at
  263–367 px, and plan content stayed inside the viewport. The covers
  `docs/cover.png` and `docs/cover-phone.png` were recaptured after this
  update and viewed. Zero console errors or warnings; zero failed requests.

Demo-date shift browser checks (2026-12-28 local, fresh isolated headless
Chrome context, 1440 × 907 device metrics; final run 39 tests, 39 pass):

- Clean load: the plan showed the same default “Top 3 of 11 open steps overdue
  or due in the next 14 days · about 85 min total” with dates shifted by one
  day to today (Dec 28, 2026): Cobalt follow-up “Overdue by 4 days” from Thu,
  Dec 24; Brightwave task and Northstar interview “Due in 3 days” for Thu,
  Dec 31 (interview at 2:00 PM). No saved browser data existed before the
  first edit.
- Saved edits: edited Cobalt’s follow-up due date to 2027-01-05. The plan
  dropped it from the top 3 and showed Brightwave task, Northstar interview
  and Summit follow-up (due today, Mon, Dec 28). After a reload, the saved due
  date was still 2027-01-05 and the plan matched; the shift did not run again.
- **Reset demo data** restored the shifted clean demo (Cobalt overdue from
  Thu, Dec 24; Brightwave task and Northstar interview due Thu, Dec 31), and
  cleared storage. Zero console errors or warnings; zero failed requests.
- The saved covers were captured on the demo date (Dec 27, 2026, shift 0), so
  they stay accurate and were not recaptured.

Done today line browser checks (2026-12-28 local, fresh isolated headless
Chrome context, 1440 × 907 and 390 × 844 device metrics; final run 40 tests,
40 pass):

- Clean load: `#plan-progress` was hidden (`display: none`), so the default
  plan looked the same.
- Mark done on Cobalt’s follow-up showed “Done today: 1 step” in green
  (11.84 px, rgb(60, 85, 15)) under the summary; reload kept both the done
  step and the line. Marking Brightwave’s application task done changed it to
  “Done today: 2 steps”.
- Loading, Error and Empty hid the line; Normal showed “Done today: 2 steps”
  again. **Reset demo data** hid it and cleared storage. At 390 × 844 the line
  stayed inside the viewport (scroll width 390 = client width 390). Zero
  console errors or warnings; zero failed requests.
- The saved covers show a clean load (no done steps), so the hidden line
  leaves them unchanged and they were not recaptured.

No-fit fallback browser checks (2026-12-28 local, fresh isolated headless
Chrome context, 1440 × 907 and 390 × 844 device metrics; final run 41 tests,
41 pass):

- With every open step title changed to “Step for 25 minutes” in saved data and
  15 min chosen, the summary read “No open steps fit in 15 min” and the body
  read “Nothing overdue or due in the next 14 days fits in 15 min. The
  shortest open step takes 25 min.” with the button “Show 30 min plan”
  (`data-minutes="30"`). The live region announced the summary. At 390 × 844
  the message and button stayed inside the viewport (scroll width 390).
- Clicking “Show 30 min plan” set the select to 30, focused the select,
  announced “Plan for 30 min: 1 of 11 open steps · about 25 min total”, and
  showed Cobalt’s follow-up (25 min).
- With every step at 90 minutes and 15 min chosen, the body said “The shortest
  open step takes 90 min.” and the button read “Show Any time plan”
  (`data-minutes="0"`). Clicking it set the select to Any time, focused the
  select, announced “Top 3 of 11 open steps overdue or due in the next 14
  days · about 270 min total”, and showed the three 90-minute steps.
- Zero console errors or warnings; zero failed requests. The default covers
  still show the clean plan, so they were not recaptured.

One-tap pills browser checks (2026-12-27 local via America/Los_Angeles
timezone override, fresh isolated headless Chrome context, 1440 × 907,
500 × 844 and 390 × 844 device metrics; final run 42 tests, 42 pass):

- Clean load: the Time I have group had five buttons (Any time, 15, 30, 45,
  60 min) with Any time pressed; no `#plan-time` select existed.
- Clicking 15 min set `aria-pressed` on that pill, kept focus on it, announced
  “Plan for 15 min: 1 of 11 open steps · about 10 min total” and showed one
  item. Clicking 30 min showed “Plan for 30 min: 3 of 11 open steps · about
  30 min total”; 60 min showed “Plan for 60 min: 3 of 11 open steps · about
  50 min total”.
- Simulated Error disabled all five pills and kept the 60 min pressed state;
  Try again re-enabled them and restored the 60 min plan. **Reset demo data**
  restored Any time as the active pill.
- The no-fit fallback still worked with pills: with every step at 25 minutes
  and 15 min pressed, “Show 30 min plan” set the 30 min pill active and moved
  focus to it. Zero console errors or warnings; zero failed requests.
- At 390 × 844 the five pills sat in one row (x 26–336 px), the ranking note
  ended at 826 px and scroll width was 390 px. At 500 × 844 the pills sat on
  their own row under the title (x 149–459 px), note bottom 737 px, scroll
  width 485 px. Covers `docs/cover.png` (1440 × 907) and
  `docs/cover-phone.png` (500 × 844) were recaptured with the pills and
  viewed.

Interview prep schedule browser checks (2026-12-28 local via
America/Los_Angeles timezone override, fresh isolated headless Chrome
context, 1440 × 907, 500 × 844 and 390 × 844 device metrics; final run 42
tests, 42 pass):

- Clean load (today Dec 27, 2026): the default plan summary was “Top 3 of 11
  open steps overdue or due in the next 14 days · about 85 min total” with
  Northstar Health interview prep first (“Due in 2 days”, 45 min, “Prep due
  Tue, Dec 29 for the interview on Wed, Dec 30 at 2:00 PM.”), then Cobalt
  Analytics overdue follow-up (“Overdue by 4 days”, 10 min) and Brightwave
  Studio application task (“Due in 3 days”, 30 min). The 45 min pill showed
  “Plan for 45 min: 1 of 11 open steps · about 45 min total” (Northstar prep
  only); the 60 min pill showed “Plan for 60 min: 2 of 11 open steps · about
  55 min total” (Northstar prep and Cobalt follow-up). Pills kept focus and
  their pressed state. In simulated Error all pills were disabled with Any
  time still pressed; Try again re-enabled them at Any time.
- Clicking the Northstar plan item opened Northstar Health with focus on
  `step-northstar-health-n-interview`. The step card showed “Due Tue, Dec 29 ·
  Interview Wed, Dec 30 at 2:00 PM”, the badge “Due in 2 days”, and the “Why
  this step” line: “Your interview is Wed, Dec 30 at 2:00 PM (video call,
  fictional). Prep is due Tue, Dec 29, before the interview. Interview prep
  comes after overdue follow-ups and before application tasks, follow-ups and
  skill-gap prep.” Edit showed the date label “Prep due date”.
- At 390 × 844 the five pills stayed in one row (x 26–336 px), client and
  scroll width were 390 px, cards stacked Northstar, Cobalt, Brightwave, and
  the ranking note ended at 986 px. At 500 × 844 the cards stacked in the same
  order and the ranking note ended at 863 px (below the 844 px capture).
- Zero console messages or warnings. Covers `docs/cover.png` (1440 × 907) and
  `docs/cover-phone.png` (500 × 844) were recaptured from a clean load after
  the change and viewed; the desktop cover still shows Search, Filters, tabs
  and the table, and the phone cover shows the three cards and the start of
  the ranking note.

Interview prep guard checks (2026-12-28 local via America/Los_Angeles timezone
override, fresh isolated headless Chrome context, 1440 × 907; final run 42
tests, 42 pass):

- Clean load: the plan still showed Northstar first with “Prep due Tue, Dec 29
  for the interview on Wed, Dec 30 at 2:00 PM.” and the step card showed “Due
  Tue, Dec 29 · Interview Wed, Dec 30 at 2:00 PM”. On Dec 27 the step is not
  due, so Remind was not offered.
- Edit opened with label “Prep due date”, `max="2026-12-29"` and value
  `2026-12-29`. Submitting `2026-12-30` kept the form open with the error “Pick
  a prep due date before the interview on Wed, Dec 30.” and saved nothing
  (`localStorage` stayed empty). Submitting `2026-12-28` saved; the step card
  showed “Due Mon, Dec 28 · Interview Wed, Dec 30 at 2:00 PM” (badge “Due in 1
  day”) and the plan reason showed “Prep due Mon, Dec 28 for the interview on
  Wed, Dec 30 at 2:00 PM.” **Reset demo data** restored Dec 29.
- Zero console messages or warnings. The default clean-load visuals did not
  change, so the covers were not recaptured.

Final thank-you note and urgent-step warning browser checks (2026-12-28 local,
fresh isolated headless Chrome context, 1440 × 907, 500 × 844 and 390 × 844
device metrics; final run 44 tests, 44 pass; 54 scripted checks passed):

- Clean load (today Dec 28, 2026, so the clean-load shift is one day): the
  default Any time plan kept “Top 3 of 11 open steps overdue or due in the next
  14 days · about 85 min total” with Northstar interview prep first (“Prep due
  Wed, Dec 30 for the interview on Thu, Dec 31 at 2:00 PM.”), Cobalt overdue
  follow-up and Brightwave application task; no warning was shown at Any time.
- Northstar panel: the prep remained first; the thank-you note below it showed
  “Due Fri, Jan 1” and badge “Due in 4 days”, with the note “Send it the day
  after your interview.” Its Edit form labeled the field “Due date”, had value
  `2027-01-01` and no `max`; submitting `2026-12-31` kept the form open with
  “Pick a date after the interview on Thu, Dec 31.” and left storage empty. The
  prep Edit still showed “Prep due date” with `max="2026-12-30"`.
- Time I have with the shifted demo: 15 min gave “Plan for 15 min: 1 of 11 open
  steps · about 10 min total” (Cobalt follow-up only) and a `role="status"`
  warning “Urgent step left out: Northstar Health — Prepare for your interview
  with Jordan Ellis (45 min, due Wed, Dec 30).” with button “Show 45 min plan”
  (`data-minutes="45"`); the live message included the warning. 30 min kept
  Cobalt, Summit and Northstar follow-ups (the thank-you item said “Flexible
  follow-up reminder for Fri, Jan 1.”) with the same warning and button. 45 min
  showed only Northstar prep (45 min total) with no warning; 60 min showed
  prep and Cobalt (55 min total) with no warning. Clicking the warning button
  switched to 45 min, removed the warning and focused the 45 min pill.
- Keyboard: focused the 15 min pill and pressed Enter; 15 min became active
  with the warning and focus stayed on the pill. Tab moved through 30, 45 and
  60 min to the warning button; Enter on “Show 45 min plan” showed only the
  prep, cleared the warning and moved focus to the 45 min pill.
- No-fit and partial-fit: with saved data holding an urgent 40-minute task and
  a 25-minute gap, 15 min showed “No open steps fit in 15 min”, “The shortest
  open step takes 25 min.” and a warning naming “Alpha Co — Finish big task for
  40 minutes (40 min, …)” with one button “Show 45 min plan”. A gap-only
  fixture showed no warning and kept the single “Show 30 min plan” button. A
  10-minute urgent task that fit at 15 min while a 30-minute follow-up was
  skipped showed no warning.
- Loading, Error and Empty with 15 min active: Loading showed “Loading today’s
  plan…” with pills disabled and no warning, then returned to the 15 min plan
  with the warning; Error showed “Unavailable” and the error message with no
  warning; Empty showed “No jobs yet” and the empty message with no warning;
  Normal restored the 15 min warning.
- 390 × 844 device metrics with the 15 min warning: window inner, client and
  scroll width were 390 px; the warning and its button stayed inside the
  viewport and the text named the task, 45 min and the due date. Clicking the
  warning button switched to the 45 min plan with no overflow. At Any time,
  activating the Northstar plan item opened the narrow Next steps view on the
  prep step with focus and scroll width 390 px; Esc returned to the list with
  focus on the Northstar role button.
- Legacy saved fixture: stored version 2 Northstar data with `n-followup` due
  `2026-12-29` and saved detail “My saved note”; after reload the note showed
  “Due Thu, Dec 31”, badge “Due in 3 days”, kept “My saved note”, and the plan
  showed no thank-you note due before the interview. A later saved edit to
  `2027-01-05` with detail “Saved later note” stayed after reload (“Due Tue,
  Jan 5”). **Reset demo data** restored the clean demo.
- Regression: clicking the Cobalt follow-up plan item selected Cobalt Analytics
  and focused `step-cobalt-analytics-c-followup`. Zero console messages or
  warnings; zero failed network requests.
- Covers `docs/cover.png` (1440 × 907) and `docs/cover-phone.png` (500 × 844)
  were recaptured from a clean load on 2026-12-28 (dates shifted one day) and
  viewed; Any time is active and no warning appears in either cover.

Thank-you note plan exclusion and Mark done hold browser checks (2026-12-28
local, fresh isolated headless Chrome context, 1440 × 907, 500 × 844 and
390 × 844 device metrics; final run 45 tests, 45 pass; 39 scripted checks
passed):

- Clean load (today Dec 28, 2026, shift one day): summary “Top 3 of 10 open
  steps overdue or due in the next 14 days · about 85 min total”, same three
  items (Northstar interview prep, Cobalt follow-up, Brightwave task), and no
  thank-you note in the plan.
- Northstar panel: the thank-you note stayed below the prep and showed “Due
  Fri, Jan 1” and “Due in 4 days” with no Mark done button; a lock line read
  “Mark done is available after the interview on Thu, Dec 31.” The “Why this
  step” line read “Send this thank-you note after your interview on Thu,
  Dec 31. It stays out of today’s plan, and Mark done opens after the
  interview day.” The prep and gap steps still had Mark done buttons.
- Time I have: 15 min gave “Plan for 15 min: 1 of 10 open steps · about 10 min
  total” (Cobalt only) with the urgent-step warning naming the 45-minute prep
  due Wed, Dec 30 and “Show 45 min plan”; 30 min gave “Plan for 30 min: 2 of 10
  open steps · about 20 min total” with Cobalt and Summit follow-ups only, no
  thank-you text in the body, and the same warning; 45 min gave “Plan for 45
  min: 1 of 10 open steps · about 45 min total” (prep only) with no warning; 60
  min gave “Plan for 60 min: 2 of 10 open steps · about 55 min total” (prep and
  Cobalt) with no warning. The warning button switched to 45 min and focused
  the 45 min pill; Enter on the focused 15 min pill showed the warning, Tab
  reached the warning button and Enter switched to 45 min with focus on that
  pill.
- Loading, Error and Empty with 15 min active: Loading showed “Loading today’s
  plan…” with pills disabled and no warning, then returned to the 15 min plan
  with the warning; Error (“Unavailable”) and Empty (“No jobs yet”) showed no
  warning; Normal restored the 15 min warning.
- 390 × 844 device metrics: the 15 min warning and its button stayed inside
  the viewport with scroll width 390 px and the button switched to the 45 min
  plan without overflow. In the narrow Northstar panel the thank-you note hid
  Mark done, showed the lock line inside the viewport and had scroll width
  390 px; Esc returned to the list.
- Day-after fixture (saved data with the interview yesterday and the note due
  today): the note appeared in the plan as “Due today”, the step card showed a
  Mark done button and no lock line, and clicking Mark done showed “Step marked
  done: “Send a thank-you note to Jordan Ellis”. A suggested follow-up was
  added for Mon, Jan 4.”; the note left the open list, appeared in Completed
  steps and was saved to `localStorage`.
- Legacy saved fixture (old note due `2026-12-29`, interview Wed Dec 30, loaded
  on Dec 28): the note still normalized to “Due Thu, Dec 31” (“Due in 3 days”),
  kept the saved detail “My saved note”, stayed out of the plan, and showed no
  Mark done button with “Mark done is available after the interview on Wed,
  Dec 30.”
- Covers `docs/cover.png` (1440 × 907) and `docs/cover-phone.png` (500 × 844)
  were recaptured from a clean load and viewed; both show “Top 3 of 10 open
  steps overdue or due in the next 14 days · about 85 min total”, the same
  three items and no warning at Any time. Zero console messages or warnings;
  zero failed network requests.

Thank-you note title-edit browser recheck (2026-12-28 local, fresh isolated
headless Chrome context, 1440 × 907 and 390 × 844 device metrics; final run 45
tests, 45 pass; 47 scripted checks passed):

- Clean load (today Dec 28, 2026, shift one day): “Top 3 of 10 open steps
  overdue or due in the next 14 days · about 85 min total”, no thank-you note,
  no warning at Any time. On Northstar the note showed “Due Fri, Jan 1” and hid
  Mark done behind “Mark done is available after the interview on Thu,
  Dec 31.”
- Title edit: changed the note title to “Thank Jordan for the interview” (no
  “thank-you” words) and saved. The confirmation appeared, the title changed,
  `thankYou: true` stayed in the saved data, Mark done stayed hidden with the
  same lock line, and the waiting explanation stayed. Any time and 15, 30, 45
  and 60 min all excluded the note and showed no “thank-you” text. After reload
  the renamed note was still locked and still out of the plan.
- Time I have on the clean demo: 15 min “1 of 10 … about 10 min” (Cobalt
  only) with the urgent-step warning for the 45-minute prep; 30 min “2 of 10 …
  about 20 min” (Cobalt and Summit) with the same warning; 45 min “1 of 10 …
  about 45 min” (prep only) and 60 min “2 of 10 … about 55 min” (prep and
  Cobalt) with no warning. The warning button and Enter/Tab keyboard path still
  worked. Loading, Error, Empty and Normal still hid and restored the warning.
- 390 × 844: the 15 min warning and button fit with scroll width 390 px and the
  button switched to the 45 min plan. In the narrow Northstar view the note hid
  Mark done, the lock line fit inside the viewport and scroll width stayed
  390 px. After renaming the note in that view it stayed locked and fit; Esc
  returned to the list.
- Day-after fixtures: with the interview yesterday and the renamed note due
  today (`thankYou: true`), the note appeared in the plan as “Due today”, showed
  Mark done, and clicking it completed the note, showed the suggested follow-up
  and saved. The same check with the original title also passed.
- Legacy saved fixture with no marker and the note due the day before the
  interview: on load the note moved to the day after the interview, stayed out
  of the plan and hid Mark done; renaming it still kept the lock because
  `normalizeApps` added the marker.
- Zero console messages or warnings; zero failed network requests. The covers
  were not recaptured because the clean-load visuals did not change.

Job row Next line and priority sort browser checks after prep done (2026-12-28
local, fresh isolated headless Chrome context, 1440 × 907 and 390 × 844 device
metrics; final run 45 tests, 45 pass; 15 scripted checks passed):

- Clean 1440 × 907: the Northstar row read “Next: Prepare for your interview
  with Jordan Ellis · Due in 2 days” and the row order was Cobalt, Northstar,
  Brightwave, Lumen, Summit, Harbor & Pine.
- After pressing Mark done on Northstar’s interview prep: the row read “Next:
  Practice SQL for 20 minutes · Due in 2 days” and no row’s Next line contained
  “thank-you”. The row order became Cobalt, Brightwave, Lumen, Summit,
  Northstar, Harbor & Pine (the gap step is tier 4, not the note’s tier 3).
  The plan showed “Top 3 of 9 open steps overdue or due in the next 14 days ·
  about 50 min total” with no thank-you note, and the Next steps list still
  showed the waiting note with no Mark done button and its lock line.
- Custom priority sort fixture with prep-done Northstar and a gap-only job due
  today: the gap job came first, both rows showed gap steps, and the plan
  excluded the note. With the interview yesterday and the note due today, the
  Northstar row read “Next: Send a thank-you note to Jordan Ellis · Due today”
  and the plan included it.
- 390 × 844: after prep was marked done and Back to Tracker was pressed, the
  Northstar card read “Next: Practice SQL for 20 minutes · Due in 2 days” and
  scroll and client widths stayed 390 px.
- Zero console messages or warnings; zero failed network requests. The covers
  were not recaptured because the clean-load visuals did not change.

Independent release verification by Max (ChatGPT), Dec 27, 2026:
- All 36 automated tests passed; syntax and diff checks passed. Local Chrome
  verified filtered cross-job navigation and exact task focus, snooze and
  completion reprioritization, reload persistence, error retry and reset.
  These checks covered the Smart Action Plan update at commit `a4e8aac`,
  before the Time I have choice.
- Application commit `a4e8aac` was pushed to main and Pages reported built.
  Public HTML, CSS and JS returned HTTP 200 with SHA-256 matching local.
- On the published site in Chrome the default plan showed 3 of 11 open steps,
  85 estimated minutes, and the revised ranking; clicking Cobalt focused its
  exact follow-up, snoozing it promoted Summit Grid, reload preserved the change,
  and reset restored the clean six-job demo. Final covers were inspected and
  included in the documentation follow-up.

Not checked: a real 390 px phone (390 px was checked with headless Chrome device metrics,
not a physical device), Safari, Firefox, screen readers, the live Handshake
product side by side with this prototype, and any student evaluation session.

## 8. Known limits and possible next steps

- The light layout follows the visual findings that ChatGPT (Max) relayed from
  the real signed-in Tracker. Freebuff matched that description; exact spacing,
  type sizes and secondary colors are approximations. No real records, names,
  logos, screenshots or assets were copied.
- The static “Saved” underline copies the real top bar; the working Saved
  status filter is the Saved tab.
- No undo for a completed step; **Reset demo data** restores everything.
- Priority rules and skill levels are illustrative, not personalised.
- The Time I have choice is view state only and resets to Any time on reload.
- Demo dates (including the Northstar interview date and the thank-you note)
  shift only on a clean load or **Reset demo data**. Saved edits keep the dates
  they were saved with.
- A thank-you note is recognized by `thankYou: true` (or, for older saved
  data, a follow-up whose title contains “thank-you” or “thank you”) on a job
  with an interview step; other follow-ups are not moved. A thank-you note
  stays out of every plan, out of the row’s “Next: …” line and priority row
  sort, and has no Mark done button until the interview day has passed.
- On a static host, all tracked files are public; keep private notes out of the
  repo.
- Release status: this revision includes the final time-budget warning,
  date-relative demo, Done today line, interview prep date, post-interview
  thank-you schedule and completion guard. The local regression suite passed
  45 tests, and the 39 initial, 47 title-edit, and 15 row/sort scripted browser
  checks are documented above.
  GitHub Pages serves main at <https://udshah31.github.io/handshake-next-steps/>.
  The previous release was independently verified; verification of this
  revision on GitHub Pages follows the push. **No challenge submission has
  been made.**
- User-only items still open: Confirm or rewrite the kept/changed/discarded
  draft and the
  engineering-choice draft, review the personal rationale and submission
  description, and submit the project if you
  choose to. Optional: the private-window check on the deployed URL (section 4)
  and student evaluation sessions (optional and unrun).
