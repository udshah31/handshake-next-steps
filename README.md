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

**Public repo:** <https://github.com/udshah31/handshake-next-steps>  
**Live demo (GitHub Pages):** <https://udshah31.github.io/handshake-next-steps/>

ChatGPT created the repo and enabled GitHub Pages. **The live deployment is
verified:** GitHub Pages status is built, the public HTML, CSS, JS and both
cover PNGs return HTTP 200 with SHA-256 hashes matching the local files, and
ChatGPT tested the live demo in Chrome (remind, edit and cancel, mark done,
reload persistence, Error → Try again, reset to clean demo data). Freebuff
also opened the live URL and confirmed the prototype, README links and both
screenshots load with no console errors. **No project submission has been
made.**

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
  services; no project submission. Freebuff did not commit, push or publish;
  ChatGPT later created the public repo and enabled GitHub Pages.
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
- The live demo was checked in Chrome at the GitHub Pages URL and in a local
  `/repo/` test. A real phone, Safari, Firefox and screen readers were not
  checked.
- Student evaluation is optional and has not been run. The plan in
  `docs/QA.md` has no results.

## User to fill in: personal rationale

> **Blank on purpose. The user has not written or confirmed this yet.**
> Freebuff did not write it. Write 2–4 sentences in your own words: why this
> Next steps idea, what problem it solves for students, and why it matters to
> you.

```text

```

## Submission description (500 characters or fewer)

> **User action needed:** replace `[your reason]` with your own reason; it is
> the only placeholder left. The demo link is already filled in with the public
> GitHub Pages URL. A test checks that the description stays at or below 500
> characters (423 now), includes the live demo URL, keeps the “Unofficial
> prototype with made-up data” label and has no `[demo link]` placeholder. It
> does **not** require `[your reason]`, so it still passes after you write your
> own reason. Run `npm test` after editing.

<!-- submission-description:start -->
Handshake's My Jobs already tracks application statuses. My addition is a Next steps panel inside My Jobs: overdue follow-ups come first, then interview prep and skill-gap practice. Each step explains why it is shown. Students can edit a step, snooze a reminder, or mark it done, and changes stay in their browser. [your reason] Unofficial prototype with made-up data. Demo: https://udshah31.github.io/handshake-next-steps/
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

Done: the light Job Tracker, the Next steps panel with edit, remind and mark
done, local saving, simulated states, the narrow layout, 28 passing tests,
browser checks in a fresh Chrome context, and the screenshots. ChatGPT created
the public repo at <https://github.com/udshah31/handshake-next-steps> and
enabled GitHub Pages at <https://udshah31.github.io/handshake-next-steps/>.
**Live deployment verified:** GitHub Pages status is built; the public HTML,
CSS, JS and both cover PNGs return HTTP 200, and their SHA-256 hashes match
the local files. ChatGPT tested the live demo in Chrome: remind, edit and
cancel, mark done, reload persistence, Error → Try again, and reset to clean
demo. Freebuff opened the live URL and confirmed the prototype, README links
and both screenshots load with no console errors.

User-only, still open (the AI drafts above are not confirmed, and **no project
submission has been made**):

- Confirm or rewrite the two AI drafts above (kept / changed / discarded, and
  the engineering choice).
- Write the personal rationale and replace `[your reason]` in the submission
  description.
- Optional: run the private-window check in `docs/QA.md` on the deployed URL,
  a real phone and a second browser.
- Optional: run student evaluation sessions and fill in real results. Student
  evaluation is optional and unrun.
- Submit the project yourself if you choose to.
