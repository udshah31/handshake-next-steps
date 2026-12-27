# Job Tracker · Next steps — unofficial Handshake prototype

**Unofficial prototype with made-up data.** Not affiliated with Handshake. All
people, employers, jobs, dates and messages are fictional.

Handshake's student Job Tracker already lists applications, statuses and
filters. This prototype keeps that flow in a light, compact layout and adds one
thing: a **Next steps** side panel for the selected job. Steps come in a fixed
order (overdue follow-ups, interview prep, application tasks, follow-ups,
skill-gap prep), and each one has a plain “Why this step” line. Students can
edit a step, snooze a reminder, or mark it done. Changes stay in the browser.
Skill matching is a requirement check, **not** a hiring probability.

![Cover screenshot: light Job Tracker table with the Next steps panel open for the selected job](docs/cover.png)

Narrow-window view: [docs/cover-phone.png](docs/cover-phone.png)

## Run locally

Node.js 20 or newer (checked on Node 24). No dependencies, no `npm install`, no
keys, no network calls. From this folder:

```bash
npm start                  # http://127.0.0.1:4173
npm start -- --port=8080   # optional other port
npm test                   # 28 tests: 23 logic + 5 server
```

Open `http://127.0.0.1:4173`. Do not open `index.html` through `file://`.
**Reset demo data** in the top bar clears saved browser state.

**Static hosting (for example GitHub Pages):** publish `index.html`,
`styles.css`, `app.js` and `docs/` as they are. Every link and asset path is
relative. The local `server.mjs` allowlist does not apply on a static host;
details are in [docs/QA.md](docs/QA.md).

## What works

- **Tracker shell:** pale gray sidebar with a tiny lime H, top bar
  Jobs / Search / Saved (Saved underlined), title **Tracker** with a made-up
  count line, Search and Filters, tabs All / Saved / Applied / Interviewing /
  Hired / Declined.
- **Compact table:** Company, Role (plus a short “Next: …” line), Date updated,
  Location, Status chip (Applied yellow, Interviewing lavender, Hired soft
  green, Declined soft red, Saved gray). Click a row or a role to open its steps.
- **Next steps panel:** ordered steps with due badges and a “Why this step”
  line; **Mark done** (a done follow-up suggests the next one 7 days later);
  **Remind me tomorrow** (one-day snooze on due or overdue steps); **Edit** with
  plain validation. Completed steps are listed below.
- **Skill-gap prep:** each gap gets one small concrete task and an honest
  explanation. It is not a hiring score.
- **Local saving:** edits, snoozes and done steps survive a reload in the same
  browser.
- **Simulated states (demo only):** Loading, Error with **Try again**, Empty
  with **Restore demo data**, plus a filtered-empty state with **Clear filters**.
- **Narrow layout:** the sidebar becomes a top bar; the table becomes cards;
  choosing a job opens the Next steps view with **Back to Tracker** (`Esc` also
  goes back). The top bar keeps the “Made-up data” pill.
- **Keyboard and screen readers:** native controls, visible focus rings, arrow
  keys on tabs, polite live regions.

Not included: accounts, real Handshake data, network calls, notifications,
login, export, or undo (use **Reset demo data**). Inert placeholders: the other
sidebar items, top-bar Jobs and Search, and the static Saved underline.

## Demo data (all fictional)

Student **Maya Chen**, Lakeside University. Six made-up jobs: Cobalt Analytics
(Applied, overdue follow-up), Northstar Health (Interviewing), Brightwave
Studio (Saved), Lumen Labs (Hired), Summit Grid (Applied, follow-up due today),
Harbor & Pine (Declined, no steps). Demo dates target late December 2026 to
early January 2027; urgency labels use the real date. Details:
[docs/QA.md](docs/QA.md).

## Design and AI disclosure

- **ChatGPT (Max)** inspected the signed-in Handshake student Job Tracker UI
  with the user's permission, and relayed the visual findings to Freebuff
  (white canvas, pale gray sidebar about 200 px, charcoal type, tiny lime H,
  top bar Jobs | Search | Saved with Saved underlined, title Tracker, total and
  interview counts, Search and Filters, tabs All / Saved / Applied /
  Interviewing / Hired / Declined, compact table with Company, Role, Date
  updated, Location, Status, Applied yellow, Interviewing lavender). ChatGPT
  also gave brief analysis, design and refinement instructions, and
  independent QA of Freebuff's work.
- **Freebuff** (AI coding agent) wrote the code, demo data, tests, local
  server, README, QA notes and screenshots from those instructions.
- **Rules both worked under:** this project folder only; plain HTML, CSS and
  JavaScript; no new installs or dependencies; fictional data only; no real
  Handshake data, secrets, API calls, scraping or copied screenshots; no paid
  services; no publishing, remote commits or submission.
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
- Checked in Chrome only, at 1440, 1341, 1100 and 500 px widths. A 390 px
  phone, Safari, Firefox and screen readers were not checked.
- No student evaluation has run. The plan in `docs/QA.md` has no results.

## User to fill in: personal rationale

> **Blank on purpose. The user has not written or confirmed this yet.**
> Freebuff did not write it. Write 2–4 sentences in your own words: why this
> Next steps idea, what problem it solves for students, and why it matters to
> you.

```text

```

## Submission description (500 characters or fewer)

> **User action needed:** replace `[your reason]` with your own reason and
> `[demo link]` with the public URL. A test checks the length stays at or below
> 500 characters (386 with placeholders), so run `npm test` after editing. Do
> not submit with placeholders left in.

<!-- submission-description:start -->
Handshake's My Jobs already tracks application statuses. My addition is a Next steps panel inside My Jobs: overdue follow-ups come first, then interview prep and skill-gap practice. Each step explains why it is shown. Students can edit a step, snooze a reminder, or mark it done, and changes stay in their browser. [your reason] Unofficial prototype with made-up data. Demo: [demo link]
<!-- submission-description:end -->

## Files and docs

| File | Purpose |
| --- | --- |
| `index.html`, `styles.css`, `app.js` | The prototype (no dependencies, no network calls, light theme) |
| `server.mjs` | Local static server with an explicit public asset list |
| `tests/next-steps.test.mjs`, `tests/server.test.mjs` | 23 logic tests and 5 server tests |
| [docs/QA.md](docs/QA.md) | Detailed design comparison, label mapping, static-host notes, evaluation plan, private-window check, screenshot notes, verification log |
| `docs/cover.png`, `docs/cover-phone.png` | Final light screenshots: desktop 1440 × 907, narrow window 500 × 844 |
| `package.json`, `.gitignore` | Scripts and local ignore rules |

## Status

Done and checked locally: the light Job Tracker, the Next steps panel with edit,
remind and mark done, local saving, simulated states, the narrow layout, 28
passing tests, browser checks in a fresh Chrome context, and the screenshots.

Outstanding for the user: confirm or rewrite the two drafts above, fill the
personal rationale and `[your reason]`, run the private-window check on a real
phone and a second browser, run evaluation sessions and fill in real results,
then create the repo, deploy, add `[demo link]` and submit. Nothing has been
published, committed or submitted.
