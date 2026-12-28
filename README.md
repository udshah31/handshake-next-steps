# Job Tracker · Next steps — unofficial Handshake prototype

**Unofficial prototype with made-up data.** Not affiliated with Handshake. All
people, employers, jobs, dates and messages are fictional.

Handshake's student Job Tracker already lists applications, statuses and
filters. This prototype keeps that flow in a light, compact layout and adds
two things. First, a compact **Today’s top 3** Smart Action Plan above the
tracker picks the most urgent open steps across all jobs: urgent dated steps
due within 48 hours (scheduled interviews and application tasks), then overdue
follow-ups, future dated steps by due date across types, other reminders, then
skill practice. Each item shows company and role, the task, a due badge, a
plain reason and estimated minutes, with a total. Second, a **Next steps** side panel for the selected
job, where steps come in a fixed order (overdue follow-ups, interview prep,
application tasks, follow-ups, skill-gap prep) with a plain “Why this step”
line. Students can edit a step, snooze a reminder, or mark it done. Changes
stay in the browser. Skill matching is a requirement check, **not** a hiring
probability.

![Cover screenshot: light Job Tracker with the Today’s top 3 Smart Action Plan above the table and the Next steps panel open for the selected job](docs/cover.png)

Narrow-window view: [docs/cover-phone.png](docs/cover-phone.png)

**Public repo:** <https://github.com/udshah31/handshake-next-steps>  
**Live demo (GitHub Pages):** <https://udshah31.github.io/handshake-next-steps/>

ChatGPT created the repo and enabled GitHub Pages. **Live status:** the earlier
build (before Today’s top 3) was verified live. GitHub Pages status was built;
the public HTML, CSS, JS and both cover PNGs returned HTTP 200 with SHA-256
hashes matching the local files; live checks covered remind, edit and cancel,
mark done, reload persistence, Error → Try again and reset to clean demo. The
Today’s top 3 update in this folder is **local only and not deployed yet**: it
is not committed or pushed, and the live URL has not been checked for it. Max
(ChatGPT) reviews and deploys it. **No project submission has been made.**

## Run locally

Node.js 20 or newer (checked on Node 24). No dependencies, no `npm install`, no
keys, no network calls. From this folder:

```bash
npm start                  # http://127.0.0.1:4173
npm start -- --port=8080   # optional other port
npm test                   # 36 tests: 31 logic + 5 server
```

Open `http://127.0.0.1:4173`. Do not open `index.html` through `file://`.
**Reset demo data** in the top bar clears saved browser state.

**GitHub Pages:** the repo is at <https://github.com/udshah31/handshake-next-steps>
and Pages serves the repo root at <https://udshah31.github.io/handshake-next-steps/>.
`index.html`, `styles.css`, `app.js` and `docs/` are published as they are, and
every asset and README link is relative, so they resolve under that subpath.
The same layout was tested locally under `/repo/` with a plain static server.
The local `server.mjs` allowlist does not apply on a static host; details are
in [docs/QA.md](docs/QA.md).

## What works

- **Tracker shell:** pale gray sidebar with a tiny lime H, top bar
  Jobs / Search / Saved (Saved underlined), title **Tracker** with a made-up
  count line, Search and Filters, tabs All / Saved / Applied / Interviewing /
  Hired / Declined.
- **Compact table:** Company, Role (plus a short “Next: …” line), Date updated,
  Location, Status chip (Applied yellow, Interviewing lavender, Hired soft
  green, Declined soft red, Saved gray). Click a row or a role to open its steps.
- **Today’s top 3 Smart Action Plan:** a compact panel above the tracker, not a
  separate dashboard or filter. It covers open steps across active jobs,
  including overdue steps and steps due in the next 14 days. Ranking: urgent
  dated steps (scheduled interviews and application tasks) due within 48 hours,
  then overdue follow-ups, future dated steps sorted by due date across types,
  other follow-up reminders, then skill-gap practice; ties are deterministic.
  It leaves out done steps, Hired and Declined jobs, and far-future steps. A
  future snooze hides a step only until its snoozed day: a follow-up snoozed
  until tomorrow returns to the plan on that day. Each item shows company and
  role, the task, a due badge, a plain reason, estimated minutes and a total
  (about 85 min for the default top 3 of 11 open steps: overdue Cobalt
  follow-up, Brightwave application task, Northstar interview prep). Clicking
  an item opens the exact job and task with focus on that step, clears any
  filter that hides the job, and works in the narrow Next steps view. The plan
  updates after edits, snoozes, completion, reset and reload.
- **Next steps panel:** ordered steps with due badges and a “Why this step”
  line; **Mark done** (a done follow-up suggests the next one 7 days later);
  **Remind me tomorrow** (one-day snooze on due or overdue steps); **Edit** with
  plain validation. Completed steps are listed below.
- **Skill-gap prep:** each gap gets one small concrete task and an honest
  explanation. It is not a hiring score.
- **Local saving:** edits, snoozes and done steps survive a reload in the same
  browser.
- **Simulated states (demo only):** Loading, Error with **Try again** (in the
  tracker and in the plan panel), Empty with **Restore demo data**, plus a
  filtered-empty state with **Clear filters**. The plan panel has its own
  loading, error, empty and “none overdue or due” messages.
- **Narrow layout:** the sidebar becomes a top bar; the table becomes cards;
  the plan panel stacks its three items above the tracker; choosing a plan item
  or a job opens the Next steps view with focus on the task, and **Back to
  Tracker** (`Esc` also goes back). The top bar keeps the “Made-up data” pill.
- **Keyboard and screen readers:** native controls, visible focus rings, arrow
  keys on tabs, plan items that open with Enter or Space and move focus to the
  exact step, polite live regions.

Not included: accounts, real Handshake data, network calls, notifications,
login, export, or undo (use **Reset demo data**). Inert placeholders: the other
sidebar items, top-bar Jobs and Search, and the static Saved underline.

## Demo data (all fictional)

Student **Maya Chen**, Lakeside University. Six made-up jobs: Cobalt Analytics
(Applied, overdue follow-up), Northstar Health (Interviewing), Brightwave
Studio (Saved), Lumen Labs (Hired), Summit Grid (Applied, follow-up due today),
Harbor & Pine (Declined, no steps). On the demo date (Dec 27, 2026) Today’s top
3 is Cobalt Analytics overdue follow-up (10 min), Brightwave Studio
application task (30 min) and Northstar Health interview prep (45 min), about
85 min total. Demo dates target late December 2026 to early January 2027;
urgency labels use the real date. Details: [docs/QA.md](docs/QA.md).

## Design and AI disclosure

- **ChatGPT (Max)** inspected the signed-in Handshake student Job Tracker UI
  with the user's permission, and relayed the visual findings to Freebuff
  (white canvas, pale gray sidebar about 200 px, charcoal type, tiny lime H,
  top bar Jobs | Search | Saved with Saved underlined, title Tracker, total and
  interview counts, Search and Filters, tabs All / Saved / Applied /
  Interviewing / Hired / Declined, compact table with Company, Role, Date
  updated, Location, Status, Applied yellow, Interviewing lavender). ChatGPT
  also gave brief analysis, design and refinement instructions, and
  independent QA of Freebuff's work. The user approved the Smart Action Plan
  (Today’s top 3 cross-application panel); Max (ChatGPT) reviews and deploys
  this local update.
- **Freebuff** (AI coding agent) wrote the code, demo data, tests, local
  server, README, QA notes and screenshots from those instructions, including
  the approved Today’s top 3 Smart Action Plan and its regression tests.
- **Rules both worked under:** this project folder only; plain HTML, CSS and
  JavaScript; no new installs or dependencies; fictional data only; no real
  Handshake data, secrets, API calls, scraping or copied screenshots; no paid
  services; no project submission. Freebuff did not commit, push or publish;
  ChatGPT later created the public repo and enabled GitHub Pages. Max reviews
  and deploys future updates.
- **No real records, names, logos, screenshots or other assets were copied.**
  The H mark is a plain lime square with the letter H, company tiles are
  initials on flat colors, and every person, employer, job, date and message is
  invented. The full comparison and label mapping are in
  [docs/QA.md](docs/QA.md): **Hired** shows a job offer and **Declined** shows a
  closed application; saved browser data keeps the internal keys `offer` and
  `closed`.

### Draft for user review: one AI output kept, changed, discarded (not yet confirmed)

> Drafted by Freebuff for the user. It is not confirmed by the user. Keep,
> edit or replace it.

- **Kept:** the transparent skill-match rule (met / half / missing, never a
  hiring probability), the fixed priority order with a plain “Why this step”
  line for every step, and the six made-up jobs. The brief asks for transparent
  skill-gap preparation and clear priorities.
- **Changed:** the first local draft was a stand-alone “student application
  tracker” page with a marketing headline and stat cards. After the brief
  arrived, the AI rewrote it as a **Next steps panel inside My Jobs** with
  **edit / remind / mark-done** actions on individual steps. After a design
  review, the dark teal card layout was replaced by a **light Job Tracker with a
  compact table, pale gray sidebar, Tracker title, Hired/Declined tabs and the
  Next steps panel at the side**, because ChatGPT (Max) reported that the real
  student Tracker uses a white canvas and a compact table. Reason: match the
  real product and add one enhancement inside it, not pitch a new tracker.
- **Discarded:** the marketing headline “Keep every application moving.”, stat
  cards, an aggregate gap panel, a separate follow-up form and a message-copy
  box (they duplicated the tracker or created a second flow); and the dark
  theme colors, card list and “Offer / Closed” labels from the earlier restyle.

### Draft for user review: one engineering choice and why (not yet confirmed)

> Drafted by Freebuff for the user. It is not confirmed by the user. Keep,
> edit or replace it.

All prioritisation, timing, skill matching and step changes are pure functions
in `app.js` with no DOM inside them, and the browser saves only the job data in
`localStorage`. Why: the same functions drive the screen and the `node:test`
tests without a framework, a build step or a test browser, so each rule can be
checked directly. The table stays keyboard-friendly by making the role a real
button and letting a row click select the same job. Trade-off: `app.js` is one
long file, and data stays only in one browser on one device.

## Assumptions and limits

- The real Tracker UI was seen only by ChatGPT (Max), which inspected it with
  the user's permission. Freebuff matched the relayed description and never
  compared screens side by side. Spacing, type sizes and secondary colors are
  approximations.
- Priority rules and skill levels are invented and not personalised.
- Checked in Chrome only: 1440, 1341, 1100 and 500 px windows, plus a
  390 × 844 headless Chrome check with device metrics for the Smart Action Plan
  update. A real 390 px phone, Safari, Firefox and screen readers were not
  checked.
- The earlier live build was checked in Chrome at the GitHub Pages URL and in a
  local `/repo/` test. The Today’s top 3 update is local only and has not been
  deployed or checked on the live URL; Max reviews and deploys it.
- Student evaluation is optional and has not been run. The plan in
  `docs/QA.md` has no results.

## User to fill in: personal rationale

> **Blank on purpose. The user has not written or confirmed this yet.**
> Freebuff did not write it. Write 2–4 sentences in your own words: why this
> Next steps and Today’s top 3 idea, what problem it solves for students, and
> why it matters to you.

```text

```

## Submission description (500 characters or fewer)

> **User action needed:** replace `[your reason]` with your own reason; it is
> the only placeholder left. The demo link is already filled in with the public
> GitHub Pages URL. A test checks that the description stays at or below 500
> characters (408 now, including the 13-character placeholder, so your reason
> can be up to 106 characters), includes the live demo URL, keeps the
> “Unofficial prototype with made-up data” label and has no `[demo link]`
> placeholder. It does **not** require `[your reason]`, so it still passes
> after you write your own reason. Run `npm test` after editing.

<!-- submission-description:start -->
Handshake's My Jobs tracks statuses. My addition is a Next steps panel in each job plus a compact Today's top 3 plan above the tracker: open steps across all jobs, urgent deadlines and overdue follow-ups first, each with why and time needed. Edit, snooze, or mark done; changes stay in your browser. [your reason] Unofficial prototype with made-up data. Demo: https://udshah31.github.io/handshake-next-steps/
<!-- submission-description:end -->

## Files and docs

| File | Purpose |
| --- | --- |
| `index.html`, `styles.css`, `app.js` | The prototype (no dependencies, no network calls, light theme) |
| `server.mjs` | Local static server with an explicit public asset list |
| `tests/next-steps.test.mjs`, `tests/server.test.mjs` | 31 logic tests and 5 server tests |
| [docs/QA.md](docs/QA.md) | Detailed design comparison, label mapping, static-host notes, evaluation plan, private-window check, screenshot notes, verification log, Smart Action Plan rules |
| `docs/cover.png`, `docs/cover-phone.png` | Updated light screenshots with Today’s top 3: desktop 1440 × 907, narrow window 500 × 844 |
| `package.json`, `.gitignore` | Scripts and local ignore rules |

## Status

Done locally: the light Job Tracker, the Next steps panel with edit, remind and
mark done, the Today’s top 3 Smart Action Plan, local saving, simulated states,
the narrow layout, 36 passing tests (31 logic + 5 server), browser checks in
fresh Chrome contexts at desktop and 390 px mobile widths, and updated
screenshots. ChatGPT created the public repo at
<https://github.com/udshah31/handshake-next-steps> and enabled GitHub Pages at
<https://udshah31.github.io/handshake-next-steps/>.

**Deployment status:** the earlier build (before Today’s top 3) was verified
live as described above. The Today’s top 3 update is **not committed, not
pushed and not deployed**, and the live URL has not been checked for it. Max
(ChatGPT) reviews and deploys it; re-check the live URL after that deploy and
update this status. Freebuff did not commit, push or publish anything.

User-only, still open (the AI drafts above are not confirmed, and **no project
submission has been made**):

- Max (ChatGPT): review and deploy the local Today’s top 3 update; after that
  deploy, check the live URL and update the deployment status. The new
  deployment is not verified yet.
- Confirm or rewrite the two AI drafts above (kept / changed / discarded, and
  the engineering choice).
- Write the personal rationale and replace `[your reason]` in the submission
  description.
- Optional: run the private-window check in `docs/QA.md` on the deployed URL,
  a real phone and a second browser.
- Optional: run student evaluation sessions and fill in real results. Student
  evaluation is optional and unrun.
- Submit the project yourself if you choose to.
