# Job Tracker · Next steps

**Unofficial prototype with made-up data.** Not affiliated with Handshake. All people, employers, jobs, dates and messages are fictional.

[Live demo](https://udshah31.github.io/handshake-next-steps/) · [Public code](https://github.com/udshah31/handshake-next-steps)

![Screenshot of Smart Action Plan and Next steps in the student Job Tracker](docs/cover.png)

[Mobile-sized screenshot](docs/cover-phone.png)

## 1. What I picked and why

Handshake's My Jobs already tracks applications and their statuses. The project owner's stated goal was to help students track weekly job-search tasks across applications, so they know what to do next without opening every job separately.

The prototype adds a **Next steps** panel within the tracker and a **Smart Action Plan** showing today's top three open tasks, their deadlines, reasons and time estimates. Students can select their available time, edit, snooze or complete tasks. A warning identifies urgent tasks left out of a short plan. Interview prep comes before the interview; thank-you reminders become actionable afterward. Search, filtering, responsive layout, loading, error and empty states are included.

The data is fictional and progress stays in the browser; nothing is sent to Handshake or employers. Skill matching is not a hiring probability.

## 2. AI tools and rules

Freebuff generated the prototype, tests and documentation. ChatGPT (Max) inspected the student tracker with permission, helped refine the design and requirements, reviewed the code, tested the interface and deployed the GitHub Pages demo. The project owner approved the Smart Action Plan and its weekly-task goal.

Rules: keep work in this project, use fictional data only, avoid external dependencies and paid services, preserve existing behavior, and test changes before release. No real student or recruiter records, credentials, copied screenshots or private files are included.

## 3. One AI output changed and why

The initial AI-generated design was a separate application tracker with marketing-style cards. It was changed to a compact, light **Next steps** panel within the student Job Tracker after the design review. The owner pointed out existing weekly follow-up filters, so the Smart Action Plan focuses on prioritizing concrete tasks, not duplicating those filters. This makes the enhancement fit the existing product rather than replacing it.

*This example reflects the actual development history; final personal wording is for the owner to review.*

## 4. One engineering choice and why

The prototype uses plain HTML, CSS and JavaScript. The AI-assisted implementation keeps the task ranking, date rules and step changes in testable functions in `app.js`, separate from rendering. Browser `localStorage` preserves fictional progress without a backend. This makes rules easy to test and avoids sending data externally. The trade-off is that progress stays in one browser and does not sync across devices.

*This engineering explanation is for the owner's final review.*

**Assumptions:** priority rules, task durations and skill levels are illustrative; dates are relative to a fresh demo session; only Tracker works, and other navigation is illustrative. Design spacing and colors approximate the real page.

**How to measure improvement:** compare time to identify the next correct action, unaided task completion, and student feedback with and without the plan. This is a proposed evaluation, not a measured result; see [the evaluation plan](docs/QA.md#3-evaluation-plan-no-results-yet).

Run locally with Node.js 20 or newer:

```bash
npm start
npm test
```

Open http://127.0.0.1:4173. No installation, API keys or build step needed.

**Verification:** 45 automated tests passed. The final application release (`788d6b7`) is live: GitHub Pages built successfully; HTML, JS, CSS and screenshots matched the tested files. Desktop and 390px Chrome checks covered the time-budget warning, interview guard, renamed tasks, job row sorting and saved progress. Details: [QA notes](docs/QA.md). Real phones, Safari, Firefox and screen readers were not independently tested. No Handshake submission has been made.

### Submission description (draft for owner review)

<!-- submission-description:start -->
Handshake's My Jobs tracks statuses. My addition is a Next steps panel in each job plus a compact Today's top 3 plan above the tracker: open steps across all jobs, urgent deadlines and overdue follow-ups first, each with why and time needed. Edit, snooze, or mark done; changes stay in your browser. I wanted students to track weekly job-search tasks and prioritize their next actions. Unofficial prototype with made-up data. Demo: https://udshah31.github.io/handshake-next-steps/
<!-- submission-description:end -->
