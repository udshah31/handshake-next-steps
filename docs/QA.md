# QA, design notes, evaluation plan and screenshot notes

Detailed backup for the short reviewer README. **Unofficial prototype with
made-up data. Not affiliated with Handshake.** Nothing here contains real
student records or evaluation results.

**Who did what (disclosure):**

- **ChatGPT (Max)** inspected the signed-in Handshake student Job Tracker UI
  with the user's permission and relayed the visual findings to Freebuff.
  ChatGPT also gave the brief analysis, the design and refinement instructions,
  and did independent QA of Freebuff's work. ChatGPT later created the public
  repo and enabled GitHub Pages.
- **Freebuff** (AI coding agent) produced the code, demo data, tests, local
  server, README, this QA file and the screenshots. Freebuff did not commit,
  push or publish anything.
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
| New addition | — | Next steps side panel on the right; own view on narrow screens |

Prototype additions that the real table does not have:

- a small “Next: …” line under each role in the Role column, so urgency shows
  without opening the panel;
- the demo banner, “Made-up data” pill, Reset demo data button and simulated
  state controls;
- the whole Next steps panel.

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
  Pages enabled by ChatGPT, serving the repo root). **Verified live:** GitHub
  Pages status is built; public `index.html`, `styles.css`, `app.js` and both
  cover PNGs return HTTP 200 and their SHA-256 hashes match the local files.
  ChatGPT tested the live demo in Chrome: remind, edit and cancel, mark done,
  reload persistence, Error → Try again, and reset to clean demo. Freebuff
  opened the live URL and confirmed the prototype, README links and both
  screenshots load with no console errors. **No project
  submission has been made.**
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
- The submission description already contains the live demo URL. Only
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
`https://udshah31.github.io/handshake-next-steps/`, in a fresh
**private/incognito** window. Mark each line when you see it work.

- [ ] Light screen: white page, pale gray sidebar with the lime H mark, top bar
      Jobs / Search / Saved (Saved underlined), title **Tracker**, and the demo
      banner “Unofficial prototype with made-up data.”
- [ ] Six jobs in a table with columns Company, Role, Date updated, Location,
      Status. Tab counts are All 6, Saved 1, Applied 2, Interviewing 1,
      Hired 1, Declined 1. The panel shows Cobalt Analytics with an overdue
      follow-up first and a “Why this step” line. Applied chips are yellow,
      Interviewing is lavender.
- [ ] Click the Northstar Health row (not just the role): the panel switches to
      interview prep, first with “Wed, Dec 30 at 2:00 PM (video call,
      fictional)”; “Remind me tomorrow” is not offered on future steps.
- [ ] Click Cobalt Analytics, then **Mark done** on the follow-up: a success
      message appears, the step moves to Completed steps, and a new follow-up
      for 7 days later appears. **Reload the page** and confirm it is still
      there.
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
- [ ] Open the browser console: no errors. In the Network panel, only local
      files load; no external requests. Close the private window and reopen the
      site: changes are gone (private windows do not keep storage).

Result: `[ ] passed  [ ] failed — notes:` (fill in after running).

## 5. Screenshots

Captured on 2026-12-27 from a fresh isolated Chrome context (clean demo data,
Normal state, no saved browser state, focus on the page body, no feedback
message shown), and recaptured after the code-review cleanup:

| File | Window | What it shows |
| --- | --- | --- |
| `docs/cover.png` | 1440 × 907 | Final light desktop view: pale gray sidebar with lime H, top bar Jobs / Search / Saved, Tracker title and count line, simulated-state controls, Search and Filters, six tabs, the rounded five-column table with colored status chips, and the Next steps panel for Cobalt Analytics with the overdue follow-up, its “Why this step” line and all three actions (Mark done, Remind me tomorrow, Edit) above the fold |
| `docs/cover-phone.png` | 500 × 844 | Final light narrow view: “H Tracker” top bar with the “Made-up data” pill and Reset button, Back to Tracker, Next steps header, order line, the overdue follow-up with its actions, and the next skill-gap step |

Notes for future captures:

- Chrome's desktop window would not go below 500 px wide or above 907 px tall
  in this environment, so the phone image is 500 px wide (it uses the same
  ≤ 1340 px and ≤ 820 px layout rules). Capture a 390 px image on a real device
  or with device emulation later if needed.
- The cover image was captured at the top of the page, so the full first step
  and its buttons are visible without scrolling.
- In the phone Next steps view the list-only sections (banner, title, state
  controls, toolbar, tabs) are hidden, so the first step sits near the top; the
  top bar keeps the demo pill.
- The screenshot tool could not write directly into the project folder, so
  images were captured to a temp folder and copied into `docs/`; temp files
  were removed.

## 6. Implementation notes

- **Files:** `index.html` (shell), `styles.css` (light theme), `app.js` (demo
  data, pure rules and UI), `server.mjs` (local static server), `tests/`
  (23 logic + 5 server tests), `docs/` (this file and two screenshots).
- **Pure rules in `app.js`:** `matchApplication`, `stepPriority`,
  `stepTiming`, `explainStep`, `sortSteps`, `doneSteps`, `topOpenStep`,
  `followUpBucket`, `statusCounts`, `filterApplications`, `sortApplications`,
  `completeStep`, `remindStep`, `editStep`, plus date helpers
  (`formatShortDate`, `updatedOn`, and others). Tests import them in Node with
  no DOM.
- **Priority order:** overdue follow-up → interview prep → application task →
  follow-up → skill-gap prep; ties by due date, then title.
- **Skill matching:** met = full credit, below required level = half, missing =
  zero; rounded; shown as a requirement check, never a hiring probability.
- **Saved state:** `localStorage` key `handshake-myjobs-next-steps-v2`,
  `{ version: 2, apps }`. Marking a follow-up done adds a suggested follow-up 7
  days later. Remind moves a due-today or overdue step by one day. Edit checks
  title (non-empty, ≤ 90), note (≤ 220) and due date (valid ISO date); changing
  the due date clears a snooze.
- **Table:** rendered as one semantic `<table>`; a row click and a role button
  both call `selectJob`. At ≤ 820 px CSS turns rows into grid cards and adds
  “Date updated:” and “Location:” labels from `data-label`.
- **Narrow flow:** at ≤ 1340 px the sidebar is hidden, the side panel becomes
  a separate view (`show-steps` on the workspace, `steps-view` on `<body>`),
  and `Esc` returns to the list with focus back on the job button.
- **Local server:** `server.mjs` serves only `/`, `/index.html`, `/styles.css`,
  `/app.js`, `/docs/cover.png` and `/docs/cover-phone.png`. Dotfiles (including
  `.freebuff` and `.gitignore`), `..` traversal, backslashes and null bytes get
  403; other paths get 404; methods other than GET and HEAD get 405.

## 7. Local verification log (2026-12-27)

Environment: Node 24.24.0, Chrome through DevTools automation with fresh
isolated browser contexts, local server on `127.0.0.1:4173`.

Automated tests (`npm test`, 28 tests, all pass):

- 23 logic tests in `tests/next-steps.test.mjs`: dates and the short date
  format, skill matching, priority tiers, sorting, due badges, snooze, mark
  done (including the 7-day follow-up and safe repeats), edit validation,
  “Why this step” text, a concrete prep step for every gap, status counts, the
  Hired/Declined label mapping, “date updated”, filters, follow-up buckets,
  sorting, demo data integrity, and the README submission description (500
  characters or fewer, includes the live demo URL, keeps the made-up-data
  label, has no `[demo link]` placeholder; `[your reason]` is not required, so
  the test still passes after the user writes their own reason; 423 characters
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

Not checked: a real 390 px phone, Safari, Firefox, screen readers, the live
Handshake product side by side with this prototype, and any student evaluation
session.

## 8. Known limits and possible next steps

- The light layout follows the visual findings that ChatGPT (Max) relayed from
  the real signed-in Tracker. Freebuff matched that description; exact spacing,
  type sizes and secondary colors are approximations. No real records, names,
  logos, screenshots or assets were copied.
- The static “Saved” underline copies the real top bar; the working Saved
  status filter is the Saved tab.
- No undo for a completed step; **Reset demo data** restores everything.
- Priority rules and skill levels are illustrative, not personalised.
- On a static host, all tracked files are public; keep private notes out of the
  repo.
- Deployment status: ChatGPT created the public repo at
  <https://github.com/udshah31/handshake-next-steps> and enabled GitHub Pages at
  <https://udshah31.github.io/handshake-next-steps/>. The live deployment is
  verified: Pages status is built, the public HTML, CSS, JS and both cover PNGs
  return HTTP 200 with SHA-256 hashes matching local, and ChatGPT tested the
  live flows in Chrome (remind, edit and cancel, mark done, reload persistence,
  Error → Try again, reset to clean demo). Freebuff did not commit, push or
  publish anything. **No project submission has been made.**
- User-only items still open: confirm or rewrite the kept/changed/discarded
  draft and the engineering-choice draft, write the personal rationale, replace
  `[your reason]` in the submission description, and submit the project if you
  choose to. Optional: the private-window check on the deployed URL (section 4)
  and student evaluation sessions (optional and unrun).
