// Unofficial prototype: a "Next steps" panel inside a Handshake-style My Jobs screen.
// All students, employers, jobs, dates and messages in this file are made up.
// This module makes no network calls and has no third-party dependencies.
// Pure logic is exported for tests. DOM code runs only in a browser.

/* ------------------------------------------------------------------ */
/* Demo data (fictional)                                              */
/* ------------------------------------------------------------------ */

export const STUDENT = {
  name: 'Maya Chen',
  school: 'Lakeside University',
  year: 'Junior',
  major: 'Computer Science',
  gradYear: 'Class of 2028',
  skills: [
    { name: 'JavaScript', level: 2 },
    { name: 'Python', level: 2 },
    { name: 'Git', level: 2 },
    { name: 'HTML & CSS', level: 2 },
    { name: 'Communication', level: 3 },
    { name: 'Data analysis', level: 1 },
    { name: 'Figma', level: 1 },
  ],
};

export const SKILL_LEVELS = { 0: 'Not on profile', 1: 'Basic', 2: 'Working', 3: 'Advanced' };

// Display labels follow the student Job Tracker wording: an offer shows as
// "Hired" and a closed application shows as "Declined". Internal keys stay
// 'offer' and 'closed' so saved demo data and logic keep working.
export const STATUS_META = {
  saved: { label: 'Saved' },
  applied: { label: 'Applied' },
  interviewing: { label: 'Interviewing' },
  offer: { label: 'Hired' },
  closed: { label: 'Declined' },
};

export const STATUS_ORDER = ['saved', 'applied', 'interviewing', 'offer', 'closed'];

// Step types and their default priority tier.
// Tier 0 is reserved for overdue follow-ups (see stepPriority).
export const STEP_TYPES = {
  interview: { label: 'Interview prep', priority: 1 },
  task: { label: 'Application task', priority: 2 },
  'follow-up': { label: 'Follow-up', priority: 3 },
  gap: { label: 'Skill-gap prep', priority: 4 },
};

export const PRIORITY_ORDER = [
  'overdue follow-ups',
  'interview prep',
  'application tasks',
  'follow-ups',
  'skill-gap prep',
];

// Demo dates are written for 2026-12-27 (DEMO_DATE). On a clean load,
// demoAppsFor(today) shifts every date by the same number of days so the demo
// keeps its relative timing near the real today. Relative labels such as
// "Overdue" and "Due in 7 days" are always calculated from today.
export const DEMO_DATE = '2026-12-27';
export const DEMO_APPS = [
  {
    id: 'northstar-health',
    company: 'Northstar Health',
    initials: 'NH',
    tile: 'lime',
    role: 'Software Engineering Intern',
    term: 'Summer 2027',
    location: 'Remote',
    pay: '$28/hr',
    status: 'interviewing',
    savedOn: '2026-11-30',
    appliedOn: '2026-12-02',
    contact: { name: 'Jordan Ellis', title: 'University Recruiter' },
    requiredSkills: [
      { name: 'JavaScript', level: 2 },
      { name: 'Git', level: 2 },
      { name: 'Communication', level: 2 },
      { name: 'SQL', level: 2 },
    ],
    steps: [
      {
        id: 'n-interview',
        type: 'interview',
        title: 'Prepare for your interview with Jordan Ellis',
        detail: 'Re-read the job posting, pick 3 project stories to share, and write 2 questions for the team.',
        due: '2026-12-29',
        interviewDate: '2026-12-30',
        time: '2:00 PM',
        where: 'video call',
        status: 'open',
        doneOn: null,
        snoozedTo: null,
      },
      {
        id: 'n-gap-sql',
        type: 'gap',
        skill: 'SQL',
        title: 'Practice SQL for 20 minutes',
        detail: 'Write one SELECT query with a JOIN on a free practice dataset.',
        due: '2026-12-29',
        status: 'open',
        doneOn: null,
        snoozedTo: null,
      },
      {
        id: 'n-followup',
        type: 'follow-up',
        title: 'Send a thank-you note to Jordan Ellis',
        detail: 'Thank your interviewer and ask about next steps. Send it the day after your interview.',
        due: '2026-12-31',
        thankYou: true,
        status: 'open',
        doneOn: null,
        snoozedTo: null,
      },
    ],
  },
  {
    id: 'brightwave-studio',
    company: 'Brightwave Studio',
    initials: 'BS',
    tile: 'orange',
    role: 'Product Design Intern',
    term: 'Spring 2027',
    location: 'Chicago, IL (hybrid)',
    pay: '$24/hr',
    status: 'saved',
    savedOn: '2026-12-21',
    appliedOn: null,
    contact: { name: 'Riley Park', title: 'Design Recruiter' },
    requiredSkills: [
      { name: 'Figma', level: 2 },
      { name: 'HTML & CSS', level: 2 },
      { name: 'Communication', level: 2 },
      { name: 'Prototyping', level: 2 },
    ],
    steps: [
      {
        id: 'b-apply',
        type: 'task',
        title: 'Finish your portfolio case study, then apply',
        detail: 'Add one case study, tailor your resume, and submit before the made-up Jan 5 deadline.',
        due: '2026-12-30',
        status: 'open',
        doneOn: null,
        snoozedTo: null,
      },
      {
        id: 'b-gap-figma',
        type: 'gap',
        skill: 'Figma',
        title: 'Practice Figma for 25 minutes',
        detail: 'Rebuild one screen from a screenshot using auto layout.',
        due: '2026-12-29',
        status: 'open',
        doneOn: null,
        snoozedTo: null,
      },
      {
        id: 'b-gap-prototyping',
        type: 'gap',
        skill: 'Prototyping',
        title: 'Sketch a clickable prototype',
        detail: 'Turn one Figma screen into a 3-step clickable flow.',
        due: '2026-12-29',
        status: 'open',
        doneOn: null,
        snoozedTo: null,
      },
    ],
  },
  {
    id: 'cobalt-analytics',
    company: 'Cobalt Analytics',
    initials: 'CA',
    tile: 'blue',
    role: 'Data Analyst Intern',
    term: 'Summer 2027',
    location: 'Austin, TX',
    pay: '$26/hr',
    status: 'applied',
    savedOn: '2026-12-08',
    appliedOn: '2026-12-10',
    contact: { name: 'Sam Okafor', title: 'People Operations Coordinator' },
    requiredSkills: [
      { name: 'SQL', level: 2 },
      { name: 'Python', level: 2 },
      { name: 'Data analysis', level: 2 },
      { name: 'Communication', level: 2 },
    ],
    steps: [
      {
        id: 'c-followup',
        type: 'follow-up',
        title: 'Follow up with Sam Okafor about your application',
        detail: 'Send a short email to Sam Okafor. It has been 13 days since you applied.',
        due: '2026-12-23',
        status: 'open',
        doneOn: null,
        snoozedTo: null,
      },
      {
        id: 'c-gap-sql',
        type: 'gap',
        skill: 'SQL',
        title: 'Practice SQL for 20 minutes',
        detail: 'Write one SELECT query with a JOIN on a free practice dataset.',
        due: '2026-12-29',
        status: 'open',
        doneOn: null,
        snoozedTo: null,
      },
      {
        id: 'c-gap-data',
        type: 'gap',
        skill: 'Data analysis',
        title: 'Practice data analysis for 25 minutes',
        detail: 'Summarize a small public dataset and write down 3 findings.',
        due: '2026-12-29',
        status: 'open',
        doneOn: null,
        snoozedTo: null,
      },
    ],
  },
  {
    id: 'summit-grid',
    company: 'Summit Grid',
    initials: 'SG',
    tile: 'violet',
    role: 'Software Engineer Intern, Platform',
    term: 'Summer 2027',
    location: 'Denver, CO (hybrid)',
    pay: '$30/hr',
    status: 'applied',
    savedOn: '2026-12-03',
    appliedOn: '2026-12-05',
    contact: { name: 'Alex Tran', title: 'Technical Recruiter' },
    requiredSkills: [
      { name: 'Python', level: 2 },
      { name: 'JavaScript', level: 2 },
      { name: 'Git', level: 2 },
      { name: 'REST APIs', level: 2 },
    ],
    steps: [
      {
        id: 's-followup',
        type: 'follow-up',
        title: 'Follow up with Alex Tran',
        detail: 'The made-up posting says the team replies within 3 weeks. You applied 22 days ago.',
        due: '2026-12-27',
        status: 'open',
        doneOn: null,
        snoozedTo: null,
      },
      {
        id: 's-gap-rest',
        type: 'gap',
        skill: 'REST APIs',
        title: 'Practice REST APIs for 25 minutes',
        detail: 'Call one public practice API and print the response in Python.',
        due: '2026-12-29',
        status: 'open',
        doneOn: null,
        snoozedTo: null,
      },
    ],
  },
  {
    id: 'lumen-labs',
    company: 'Lumen Labs',
    initials: 'LL',
    tile: 'aqua',
    role: 'Junior Web Developer (Co-op)',
    term: 'Spring–Summer 2027',
    location: 'Remote',
    pay: '$32/hr',
    status: 'offer',
    savedOn: '2026-11-10',
    appliedOn: '2026-11-14',
    contact: { name: 'Morgan Reyes', title: 'Engineering Manager' },
    requiredSkills: [
      { name: 'JavaScript', level: 2 },
      { name: 'HTML & CSS', level: 2 },
      { name: 'Git', level: 2 },
      { name: 'Communication', level: 2 },
      { name: 'TypeScript', level: 2 },
    ],
    steps: [
      {
        id: 'l-offer',
        type: 'task',
        title: 'Ask Morgan Reyes about the offer timeline',
        detail: 'Ask about the offer timeline, then decide before the made-up Jan 8 deadline.',
        due: '2027-01-04',
        status: 'open',
        doneOn: null,
        snoozedTo: null,
      },
      {
        id: 'l-gap-ts',
        type: 'gap',
        skill: 'TypeScript',
        title: 'Practice TypeScript for 25 minutes',
        detail: 'Add types to one small JavaScript function and fix the errors.',
        due: '2026-12-29',
        status: 'open',
        doneOn: null,
        snoozedTo: null,
      },
    ],
  },
  {
    id: 'harbor-pine',
    company: 'Harbor & Pine',
    initials: 'HP',
    tile: 'pink',
    role: 'Marketing Analytics Intern',
    term: 'Summer 2027',
    location: 'Seattle, WA',
    pay: '$22/hr',
    status: 'closed',
    savedOn: '2026-11-25',
    appliedOn: '2026-11-28',
    contact: { name: 'Casey Lin', title: 'Campus Recruiter' },
    requiredSkills: [
      { name: 'Data analysis', level: 2 },
      { name: 'Communication', level: 2 },
      { name: 'Excel', level: 2 },
      { name: 'SQL', level: 2 },
    ],
    steps: [],
  },
];

/* ------------------------------------------------------------------ */
/* Pure logic                                                         */
/* ------------------------------------------------------------------ */

export const DAY_MS = 24 * 60 * 60 * 1000;
const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;
export const TITLE_LIMIT = 90;
export const DETAIL_LIMIT = 220;
export const FOLLOW_UP_AFTER_DAYS = 7;

export function plural(count, singular, pluralForm = `${singular}s`) {
  return count === 1 ? singular : pluralForm;
}

/* ---------- dates ---------- */

export function todayIsoLocal(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function utcDate(iso) {
  if (typeof iso !== 'string' || !ISO_DATE.test(iso)) {
    throw new Error(`Invalid ISO date: ${iso}`);
  }
  const [year, month, day] = iso.split('-').map(Number);
  return new Date(Date.UTC(year, month - 1, day));
}

export function toIsoDate(date) {
  return date.toISOString().slice(0, 10);
}

export function isIsoDate(value) {
  if (typeof value !== 'string' || !ISO_DATE.test(value)) return false;
  try {
    return toIsoDate(utcDate(value)) === value;
  } catch {
    return false;
  }
}

export function addDays(iso, days) {
  const date = utcDate(iso);
  date.setUTCDate(date.getUTCDate() + Number(days));
  return toIsoDate(date);
}

export function diffInDays(fromIso, toIso) {
  return Math.round((utcDate(toIso).getTime() - utcDate(fromIso).getTime()) / DAY_MS);
}

const THANK_YOU_NOTE = /thank[- ]?you/i;

/** Interview day for a job: the stored interviewDate, else the interview step due date. */
export function interviewDay(app) {
  const interview = (app?.steps ?? []).find(
    (step) => step.type === 'interview' && (step.interviewDate || step.due),
  );
  return interview ? (interview.interviewDate ?? interview.due) : null;
}

/** A follow-up that thanks the interviewer belongs after the interview, not before it. */
export function isThankYouNote(step) {
  return step?.type === 'follow-up' && (step.thankYou === true || THANK_YOU_NOTE.test(String(step.title ?? '')));
}

/** A thank-you note stays out of the plan and cannot be marked done until the interview day has passed. */
export function isThankYouNoteLocked(app, step, today) {
  if (!isThankYouNote(step)) return false;
  const day = interviewDay(app);
  return Boolean(day && today <= day);
}

/**
 * Keeps a thank-you note on or after the day after the interview and marks it with
 * `thankYou: true` so later title edits keep the hold. Demo data already follows this
 * rule; older saved browser data with the note due before the interview is moved to
 * the day after it. Other saved fields and later dates are kept.
 * Returns a new array with changed apps copied; unchanged apps keep their object.
 */
export function normalizeApps(apps = []) {
  return apps.map((app) => {
    const day = interviewDay(app);
    if (!day) return app;
    const earliest = addDays(day, 1);
    let changed = false;
    const steps = (app.steps ?? []).map((step) => {
      if (step.status === 'done' || !isThankYouNote(step)) return step;
      const due = typeof step.due === 'string' && step.due >= earliest ? step.due : earliest;
      const snoozedTo = step.snoozedTo && step.snoozedTo < earliest ? null : step.snoozedTo ?? null;
      if (step.thankYou === true && due === step.due && snoozedTo === (step.snoozedTo ?? null)) return step;
      changed = true;
      return { ...step, thankYou: true, due, snoozedTo };
    });
    return changed ? { ...app, steps } : app;
  });
}

/**
 * Demo apps for a clean load: every demo date moves by the same number of days
 * from DEMO_DATE to today, so the plan keeps the same order and timing near
 * today. Null date fields stay null. Does not change DEMO_APPS.
 */
export function demoAppsFor(today) {
  const apps = structuredClone(DEMO_APPS);
  if (!isIsoDate(today)) return normalizeApps(apps);
  const offset = diffInDays(DEMO_DATE, today);
  if (offset === 0) return normalizeApps(apps);
  const shift = (date) => (date ? addDays(date, offset) : date);
  return normalizeApps(apps.map((app) => ({
    ...app,
    savedOn: shift(app.savedOn),
    appliedOn: shift(app.appliedOn),
    steps: app.steps.map((step) => ({
      ...step,
      due: shift(step.due),
      ...(step.interviewDate ? { interviewDate: shift(step.interviewDate) } : {}),
      doneOn: shift(step.doneOn),
      snoozedTo: shift(step.snoozedTo),
    })),
  })));
}

const weekdayFmt = new Intl.DateTimeFormat('en-US', {
  weekday: 'short',
  month: 'short',
  day: 'numeric',
  timeZone: 'UTC',
});
const fullFmt = new Intl.DateTimeFormat('en-US', {
  weekday: 'long',
  month: 'long',
  day: 'numeric',
  year: 'numeric',
  timeZone: 'UTC',
});

/** "Tue, Dec 29" */
export function formatWeekdayDate(iso) {
  return weekdayFmt.format(utcDate(iso));
}

/** "Tuesday, December 29, 2026" */
export function formatFullDate(iso) {
  return fullFmt.format(utcDate(iso));
}

/** Adds the year when the date is not in the same year as today. */
export function formatEventDate(iso, today) {
  const base = formatWeekdayDate(iso);
  return iso.slice(0, 4) === today.slice(0, 4) ? base : `${base}, ${iso.slice(0, 4)}`;
}

const shortFmt = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  day: 'numeric',
  timeZone: 'UTC',
});

/** "Dec 10", or "Jan 4, 2027" when the date is not in the same year as today. */
export function formatShortDate(iso, today) {
  const base = shortFmt.format(utcDate(iso));
  return iso.slice(0, 4) === today.slice(0, 4) ? base : `${base}, ${iso.slice(0, 4)}`;
}

/**
 * "Date updated" shown in the tracker table: the latest of the saved date,
 * the applied date and the days steps were marked done. Null if none exist.
 */
export function updatedOn(app) {
  const dates = [app.savedOn, app.appliedOn, ...(app.steps ?? []).map((step) => step.doneOn)].filter(Boolean);
  if (dates.length === 0) return null;
  return dates.slice().sort().at(-1);
}

/* ---------- transparent skill requirement matching ---------- */

/**
 * Compares the student's skills with the skills a role asks for.
 * Met = full credit, below required level = half credit, missing = zero.
 * This is a skill requirement check, not a hiring probability.
 */
export function matchSkills(studentSkills, requiredSkills) {
  const profile = new Map(
    (studentSkills ?? []).map((skill) => [String(skill.name).trim().toLowerCase(), skill.level]),
  );
  const items = (requiredSkills ?? []).map((req) => {
    const key = String(req.name).trim().toLowerCase();
    const has = profile.has(key);
    const level = has ? profile.get(key) : 0;
    const status = !has ? 'missing' : level < req.level ? 'below' : 'met';
    return { name: req.name, required: req.level, level, has, status, met: status === 'met', gap: status !== 'met' };
  });
  const total = items.length;
  const metCount = items.filter((item) => item.status === 'met').length;
  const partialCount = items.filter((item) => item.status === 'below').length;
  const missingCount = items.filter((item) => item.status === 'missing').length;
  const score = total ? Math.round(((metCount + 0.5 * partialCount) / total) * 100) : 0;
  const band = !total ? 'none' : score >= 80 ? 'strong' : score >= 60 ? 'good' : 'building';
  return {
    items,
    total,
    metCount,
    partialCount,
    missingCount,
    gapCount: partialCount + missingCount,
    score,
    band,
  };
}

export function matchApplication(app, student) {
  return matchSkills(student.skills, app.requiredSkills);
}

/* ---------- next-step ordering ---------- */

/** A snooze only moves the due date forward when it is later than the due date. */
export function stepEffectiveDue(step, today) {
  const snoozeActive = Boolean(step.snoozedTo && step.snoozedTo >= today && step.snoozedTo > step.due);
  return snoozeActive ? step.snoozedTo : step.due;
}

/**
 * Priority tier, lower comes first:
 * 0 overdue follow-up, 1 interview prep, 2 application task, 3 follow-up, 4 skill-gap prep.
 */
export function stepPriority(step, today) {
  const due = stepEffectiveDue(step, today);
  if (step.type === 'follow-up' && due < today) return 0;
  return STEP_TYPES[step.type]?.priority ?? 5;
}

export function stepTiming(step, today) {
  const due = stepEffectiveDue(step, today);
  const days = diffInDays(today, due);
  const snoozed = due === step.snoozedTo && step.snoozedTo > step.due;
  let tone;
  let badge;
  if (days < 0) {
    tone = 'overdue';
    badge = `Overdue by ${-days} ${plural(-days, 'day')}`;
  } else if (days === 0) {
    tone = 'today';
    badge = 'Due today';
  } else if (days <= 7) {
    tone = 'soon';
    badge = `Due in ${days} ${plural(days, 'day')}`;
  } else {
    tone = 'later';
    badge = `In ${days} days`;
  }
  return {
    effectiveDue: due,
    days,
    tone,
    badge,
    snoozed,
    snoozedTo: snoozed ? step.snoozedTo : null,
    canRemind: days <= 0 && (!step.interviewDate || addDays(today, 1) < step.interviewDate),
  };
}

/** Interview date and time when it is stored apart from the prep due date. */
export function interviewSchedule(step) {
  const dateText = formatWeekdayDate(step.interviewDate ?? step.due);
  return step.time ? `${dateText} at ${step.time}` : dateText;
}

/** Plain-language reason why this step sits where it sits. */
export function explainStep(step, app, student, today) {
  const timing = stepTiming(step, today);
  const dueText = formatWeekdayDate(timing.effectiveDue);
  const contactFirst = app.contact?.name ? String(app.contact.name).trim().split(/\s+/)[0] : 'the recruiter';
  switch (step.type) {
    case 'follow-up':
      if (isThankYouNoteLocked(app, step, today)) {
        return `Send this thank-you note after your interview on ${formatWeekdayDate(interviewDay(app))}. It stays out of today’s plan, and Mark done opens after the interview day.`;
      }
      if (timing.snoozed) {
        return `You snoozed this follow-up to ${dueText}. It stays on your list so you do not forget it.`;
      }
      if (timing.tone === 'overdue') {
        return `You planned this follow-up for ${dueText}. It is ${-timing.days} ${plural(-timing.days, 'day')} overdue, so it comes before everything else.`;
      }
      return `A follow-up keeps this application active. You planned it for ${dueText}, so it comes after overdue follow-ups, interview prep and application tasks.`;
    case 'interview': {
      const place = step.where ? ` (${step.where}, fictional)` : '';
      if (step.interviewDate) {
        return `Your interview is ${interviewSchedule(step)}${place}. Prep is due ${dueText}, before the interview. Interview prep comes after overdue follow-ups and before application tasks, follow-ups and skill-gap prep.`;
      }
      return `Your interview is ${interviewSchedule(step)}${place}. Interview prep comes after overdue follow-ups and before application tasks, follow-ups and skill-gap prep.`;
    }
    case 'task':
      return `This step is tied to a date or a decision (${dueText}). Time-bound application tasks come after overdue follow-ups and interview prep, and before follow-ups and skill-gap prep.`;
    case 'gap': {
      const item = matchSkills(student.skills, app.requiredSkills).items.find(
        (entry) => entry.name.toLowerCase() === String(step.skill ?? '').toLowerCase(),
      );
      const required = item ? SKILL_LEVELS[item.required] : 'the required';
      const profileText = !item || item.status === 'missing'
        ? 'Your profile does not list this skill yet.'
        : `Your profile lists it at ${SKILL_LEVELS[item.level]} level.`;
      return `Skill-gap prep comes after overdue follow-ups, interviews, dated tasks and scheduled follow-ups. This role asks for ${required} level in ${step.skill}. ${profileText} Skill match is not a hiring probability.`;
    }
    default:
      return `Keep this step moving for ${contactFirst}.`;
  }
}

/** Open steps, most urgent first. Done steps are left out. */
export function sortSteps(steps = [], today) {
  return steps
    .map((step, index) => ({ step, index }))
    .filter(({ step }) => (step.status ?? 'open') !== 'done')
    .sort((a, b) => {
      const priorityDiff = stepPriority(a.step, today) - stepPriority(b.step, today);
      if (priorityDiff !== 0) return priorityDiff;
      const dueA = stepEffectiveDue(a.step, today);
      const dueB = stepEffectiveDue(b.step, today);
      if (dueA !== dueB) return dueA < dueB ? -1 : 1;
      const byTitle = a.step.title.localeCompare(b.step.title);
      return byTitle !== 0 ? byTitle : a.index - b.index;
    })
    .map(({ step }) => step);
}

/** Completed steps, most recently completed first. */
export function doneSteps(app) {
  return (app.steps ?? [])
    .filter((step) => step.status === 'done')
    .slice()
    .sort((a, b) => String(b.doneOn ?? '').localeCompare(String(a.doneOn ?? '')) || a.title.localeCompare(b.title));
}

/** Steps marked done on today’s date, across all jobs. */
export function countDoneToday(apps = [], today) {
  return apps
    .flatMap((app) => app.steps ?? [])
    .filter((step) => step.status === 'done' && step.doneOn === today).length;
}

/** Next open step for the row “Next:” line and row sorting; a waiting thank-you note is skipped. */
export function topOpenStep(app, today) {
  return sortSteps(app.steps, today).find((step) => !isThankYouNoteLocked(app, step, today)) ?? null;
}

/* ---------- Smart Action Plan: Today’s top 3 across jobs ---------- */

export const PLAN_SIZE = 3;
export const PLAN_TIME_OPTIONS = [15, 30, 45, 60];
export const PLAN_HORIZON_DAYS = 14;
export const PLAN_URGENT_DAYS = 2;
export const ACTIVE_PLAN_STATUSES = ['saved', 'applied', 'interviewing'];
export const ESTIMATED_MINUTES = { interview: 45, task: 30, 'follow-up': 10, gap: 20 };
const DEFAULT_MINUTES = 15;

/** Estimated minutes for a step: a "for N minutes" title wins, else a fixed default per type. */
export function estimateMinutes(step) {
  const match = /for (\d{1,3}) minutes?\b/i.exec(String(step?.title ?? ''));
  if (match) {
    const value = Number(match[1]);
    if (value >= 5 && value <= 180) return value;
  }
  return ESTIMATED_MINUTES[step?.type] ?? DEFAULT_MINUTES;
}

/**
 * Plan tier, lower comes first:
 * 0 urgent dated step (interview or task) due within 48 hours, including overdue,
 * 1 overdue follow-up, 2 future dated step beyond 48 hours, 3 other follow-up, 4 gap practice.
 * Interviews and tasks share tiers 0 and 2, so they sort by effective due across types.
 */
export function planTier(step, today) {
  const timing = stepTiming(step, today);
  if (step.type === 'interview' || step.type === 'task') return timing.days <= PLAN_URGENT_DAYS ? 0 : 2;
  if (step.type === 'follow-up') return timing.tone === 'overdue' ? 1 : 3;
  return 4;
}

/**
 * A step is in today’s plan when its job is active (not hired or declined), the step
 * is open, it is not snoozed to a later day (a snooze until tomorrow hides the step
 * only today; on the snoozed day it is due again), and it is due within the horizon
 * or overdue.
 */
export function isPlanCandidate(app, step, today) {
  if (!app || !step) return false;
  if (!ACTIVE_PLAN_STATUSES.includes(app.status)) return false;
  if ((step.status ?? 'open') === 'done') return false;
  if (isThankYouNoteLocked(app, step, today)) return false;
  const futureSnooze = Boolean(step.snoozedTo && step.snoozedTo > today && step.snoozedTo > step.due);
  if (futureSnooze) return false;
  return stepTiming(step, today).days <= PLAN_HORIZON_DAYS;
}

/** Plain-language reason for the plan, with scheduled interviews and dated tasks named before flexible reminders. */
export function planReason(step, today) {
  const timing = stepTiming(step, today);
  const due = formatWeekdayDate(timing.effectiveDue);
  switch (step.type) {
    case 'interview':
      if (step.interviewDate) return `Prep due ${due} for the interview on ${interviewSchedule(step)}.`;
      return `Scheduled interview date: ${interviewSchedule(step)}.`;
    case 'task':
      return `Dated application task due ${due}.`;
    case 'follow-up':
      return timing.tone === 'overdue'
        ? `Flexible follow-up reminder from ${due}; now overdue.`
        : `Flexible follow-up reminder for ${due}.`;
    case 'gap':
      return `Flexible skill practice${step.skill ? ` (${step.skill})` : ''} due ${due}; not a deadline.`;
    default:
      return `Open step due ${due}.`;
  }
}

/**
 * Builds the cross-application plan. Excludes done steps, hired/declined jobs,
 * steps snoozed to a later day and steps due after the horizon. Ties are deterministic:
 * tier, due date, company, role, title, step id, app id. Does not change the input.
 * With a positive maxMinutes, walks the ranked candidates and keeps each step
 * that fits the time left, skipping steps that do not fit, up to limit steps.
 */
export function buildActionPlan(apps = [], today, limit = PLAN_SIZE, maxMinutes = 0) {
  const candidates = [];
  for (const app of normalizeApps(apps)) {
    for (const step of app.steps ?? []) {
      if (!isPlanCandidate(app, step, today)) continue;
      candidates.push({
        app,
        step,
        timing: stepTiming(step, today),
        tier: planTier(step, today),
        minutes: estimateMinutes(step),
        reason: planReason(step, today),
      });
    }
  }
  candidates.sort((a, b) => {
    if (a.tier !== b.tier) return a.tier - b.tier;
    if (a.timing.effectiveDue !== b.timing.effectiveDue) return a.timing.effectiveDue < b.timing.effectiveDue ? -1 : 1;
    const byCompany = a.app.company.localeCompare(b.app.company);
    if (byCompany !== 0) return byCompany;
    const byRole = String(a.app.role).localeCompare(String(b.app.role));
    if (byRole !== 0) return byRole;
    const byTitle = a.step.title.localeCompare(b.step.title);
    if (byTitle !== 0) return byTitle;
    const byStep = a.step.id.localeCompare(b.step.id);
    if (byStep !== 0) return byStep;
    return a.app.id.localeCompare(b.app.id);
  });
  const requested = Number(maxMinutes);
  const budget = Number.isFinite(requested) && requested > 0 ? requested : 0;
  const items = [];
  let used = 0;
  for (const candidate of candidates) {
    if (items.length >= limit) break;
    if (budget > 0 && used + candidate.minutes > budget) continue;
    items.push(candidate);
    used += candidate.minutes;
  }
  const shown = new Set(items);
  const omittedUrgent = candidates.find((item) => item.tier === 0 && !shown.has(item)) ?? null;
  return {
    items,
    totalMinutes: used,
    candidateCount: candidates.length,
    shortestMinutes: candidates.length ? Math.min(...candidates.map((item) => item.minutes)) : 0,
    omittedUrgent,
  };
}

/** First longer time choice that fits the shortest open step; 0 means Any time. */
export function nextPlanTime(currentMinutes, shortestMinutes) {
  if (!(shortestMinutes > 0)) return 0;
  return PLAN_TIME_OPTIONS.find((minutes) => minutes > currentMinutes && minutes >= shortestMinutes) ?? 0;
}

/* ---------- step actions (each returns a new app object) ---------- */

/** Marks a step done. A done follow-up adds a suggested follow-up 7 days later. */
export function completeStep(app, stepId, today) {
  const index = (app.steps ?? []).findIndex((step) => step.id === stepId);
  if (index === -1) return app;
  const step = app.steps[index];
  if (step.status === 'done') return app;
  if (isThankYouNoteLocked(app, step, today)) return app;
  const steps = app.steps.slice();
  steps[index] = { ...step, status: 'done', doneOn: today, snoozedTo: null };
  if (step.type === 'follow-up') {
    steps.push(makeNextFollowUpStep(app, steps, today));
  }
  return { ...app, steps };
}

function makeNextFollowUpStep(app, steps, today) {
  const base = `${app.id}-follow-up-${today}`;
  let id = base;
  let counter = 2;
  while (steps.some((step) => step.id === id)) {
    id = `${base}-${counter}`;
    counter += 1;
  }
  const contactFirst = app.contact?.name ? String(app.contact.name).trim().split(/\s+/)[0] : 'the recruiter';
  return {
    id,
    type: 'follow-up',
    title: `Follow up again with ${contactFirst}`,
    detail: `If ${contactFirst} has not replied by then, send a short check-in.`,
    due: addDays(today, FOLLOW_UP_AFTER_DAYS),
    status: 'open',
    doneOn: null,
    snoozedTo: null,
    source: 'suggested',
  };
}

/** Snoozes a step that is due today or overdue to the given number of days from today. */
export function remindStep(app, stepId, today, days = 1) {
  const index = (app.steps ?? []).findIndex((step) => step.id === stepId);
  if (index === -1) return app;
  const step = app.steps[index];
  if (step.status === 'done') return app;
  const snoozedTo = addDays(today, days);
  if (step.interviewDate && snoozedTo >= step.interviewDate) return app;
  if (snoozedTo <= stepEffectiveDue(step, today)) return app;
  const steps = app.steps.slice();
  steps[index] = { ...step, snoozedTo };
  return { ...app, steps };
}

/**
 * Edits a step's title, detail and due date.
 * Throws a plain-language Error on invalid input. Nothing changes on error.
 */
export function editStep(app, stepId, { title, detail, due } = {}) {
  const index = (app.steps ?? []).findIndex((step) => step.id === stepId);
  if (index === -1) return app;
  const current = app.steps[index];
  const nextTitle = title === undefined ? current.title : String(title).trim();
  if (!nextTitle) throw new Error('A step needs a short title.');
  if (nextTitle.length > TITLE_LIMIT) throw new Error(`Keep the title to ${TITLE_LIMIT} characters or fewer.`);
  const nextDetail = detail === undefined ? (current.detail ?? '') : String(detail).trim();
  if (nextDetail.length > DETAIL_LIMIT) throw new Error(`Keep the note to ${DETAIL_LIMIT} characters or fewer.`);
  const nextDue = due === undefined ? current.due : String(due).trim();
  if (!isIsoDate(nextDue)) throw new Error('Pick a valid due date.');
  if (current.interviewDate && nextDue >= current.interviewDate) {
    throw new Error(`Pick a prep due date before the interview on ${formatWeekdayDate(current.interviewDate)}.`);
  }
  const day = interviewDay(app);
  if (isThankYouNote(current) && day && nextDue <= day) {
    throw new Error(`Pick a date after the interview on ${formatWeekdayDate(day)}.`);
  }
  const dueChanged = nextDue !== current.due;
  if (nextTitle === current.title && nextDetail === (current.detail ?? '') && !dueChanged) return app;
  const steps = app.steps.slice();
  steps[index] = {
    ...current,
    title: nextTitle,
    detail: nextDetail,
    due: nextDue,
    ...(dueChanged ? { snoozedTo: null } : {}),
  };
  return { ...app, steps };
}

/* ---------- My Jobs filters, counts and sorting ---------- */

/** Follow-up bucket taken from the first open follow-up step. */
export function followUpBucket(app, today) {
  if (app.status === 'closed') return 'none';
  const next = sortSteps(app.steps, today).find((step) => step.type === 'follow-up');
  if (!next) return 'none';
  const timing = stepTiming(next, today);
  if (timing.tone === 'overdue') return 'overdue';
  return timing.days <= 7 ? 'soon' : 'later';
}

export function statusCounts(apps) {
  const counts = { all: apps.length };
  for (const status of STATUS_ORDER) counts[status] = apps.filter((app) => app.status === status).length;
  return counts;
}

export function filterApplications(apps, { status = 'all', followUp = 'all', search = '' } = {}, today) {
  const query = String(search ?? '').trim().toLowerCase();
  return apps.filter((app) => {
    if (status !== 'all' && app.status !== status) return false;
    if (followUp !== 'all' && followUpBucket(app, today) !== followUp) return false;
    if (query && !`${app.company} ${app.role} ${app.location}`.toLowerCase().includes(query)) return false;
    return true;
  });
}

/** Returns a new sorted array. Does not change the input order. */
export function sortApplications(apps, sort = 'priority', today) {
  const list = [...apps];
  const byCompany = (a, b) => a.company.localeCompare(b.company);
  if (sort === 'company') return list.sort(byCompany);
  if (sort === 'applied') {
    return list.sort((a, b) => {
      if (a.appliedOn && b.appliedOn) {
        return a.appliedOn === b.appliedOn ? byCompany(a, b) : a.appliedOn < b.appliedOn ? 1 : -1;
      }
      if (a.appliedOn) return -1;
      if (b.appliedOn) return 1;
      return byCompany(a, b);
    });
  }
  return list.sort((a, b) => {
    const topA = topOpenStep(a, today);
    const topB = topOpenStep(b, today);
    const priorityA = topA ? stepPriority(topA, today) : 99;
    const priorityB = topB ? stepPriority(topB, today) : 99;
    if (priorityA !== priorityB) return priorityA - priorityB;
    if (topA && topB) {
      const dueA = stepEffectiveDue(topA, today);
      const dueB = stepEffectiveDue(topB, today);
      if (dueA !== dueB) return dueA < dueB ? -1 : 1;
    }
    return byCompany(a, b);
  });
}

/* ------------------------------------------------------------------ */
/* Browser UI (runs only when a document exists)                      */
/* ------------------------------------------------------------------ */

const STORAGE_KEY = 'handshake-myjobs-next-steps-v2';
const LOADING_DELAY_MS = 1100;

const ICON = {
  check: '<svg class="icon" viewBox="0 0 20 20" aria-hidden="true" focusable="false"><path d="M4.5 10.5l3.6 3.6 7.4-8.2" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  bang: '<svg class="icon" viewBox="0 0 20 20" aria-hidden="true" focusable="false"><path d="M10 4.2v6.4" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><circle cx="10" cy="14.6" r="1.35" fill="currentColor"/></svg>',
  clock: '<svg class="icon" viewBox="0 0 20 20" aria-hidden="true" focusable="false"><circle cx="10" cy="10" r="7.4" fill="none" stroke="currentColor" stroke-width="1.9"/><path d="M10 5.8V10l2.8 1.8" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  calendar: '<svg class="icon" viewBox="0 0 20 20" aria-hidden="true" focusable="false"><rect x="3.2" y="4.6" width="13.6" height="12" rx="2.4" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M3.2 8.4h13.6M7 3.2v2.8M13 3.2v2.8" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
  alert: '<svg class="icon" viewBox="0 0 20 20" aria-hidden="true" focusable="false"><path d="M10 3.2L18 16.4H2L10 3.2z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M10 8v3.6" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/><circle cx="10" cy="13.9" r="1.05" fill="currentColor"/></svg>',
  back: '<svg class="icon" viewBox="0 0 20 20" aria-hidden="true" focusable="false"><path d="M11.5 4.5L6 10l5.5 5.5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  briefcase: '<svg class="icon icon--lg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect x="3" y="7.5" width="18" height="12" rx="2.5" fill="none" stroke="currentColor" stroke-width="1.9"/><path d="M9 7.5V6a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v1.5M3 12.5h18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>',
  lock: '<svg class="icon" viewBox="0 0 20 20" aria-hidden="true" focusable="false"><rect x="4.5" y="9" width="11" height="8" rx="2" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M7 9V7a3 3 0 0 1 6 0v2" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>',
};

const STEP_ICONS = {
  'follow-up': ICON.clock,
  interview: ICON.calendar,
  task: ICON.check,
  gap: ICON.bang,
};

let state = null;
let dom = null;
let mobileQuery = null;

const escapeHtml = (value) =>
  String(value ?? '').replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[ch]);

/* ---------- state and storage ---------- */

function isValidApp(app) {
  return Boolean(
    app &&
      typeof app.id === 'string' &&
      typeof app.company === 'string' &&
      typeof app.role === 'string' &&
      STATUS_META[app.status] &&
      Array.isArray(app.requiredSkills) &&
      Array.isArray(app.steps),
  );
}

function loadApps(today) {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && parsed.version === 2 && Array.isArray(parsed.apps) && parsed.apps.every(isValidApp)) {
        // Saved edits keep their own dates; only a clean load shifts the demo.
        // Older saved data may still have the thank-you note before the interview.
        return normalizeApps(parsed.apps);
      }
    }
  } catch (error) {
    console.warn('Could not read saved demo state. Demo data will be used.', error);
  }
  return demoAppsFor(today);
}

function saveApps() {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ version: 2, apps: state.apps }));
  } catch (error) {
    console.warn('Could not save demo state in this browser.', error);
  }
}

function getSelected() {
  return state.apps.find((app) => app.id === state.selectedId) ?? null;
}

function replaceApp(updated) {
  state.apps = state.apps.map((app) => (app.id === updated.id ? updated : app));
}

function announce(message) {
  if (dom?.live) dom.live.textContent = message;
}

function focusInSteps(selector) {
  const target = dom.stepsPanel.querySelector(selector);
  if (target) target.focus();
}

function initialSelectedId() {
  return sortApplications(state.apps, 'priority', state.today)[0]?.id ?? null;
}

/* ---------- status tabs ---------- */

function buildTabs() {
  const tabs = [{ id: 'all', label: 'All' }, ...STATUS_ORDER.map((id) => ({ id, label: STATUS_META[id].label }))];
  dom.tabs.innerHTML = tabs
    .map((tab) => `<button type="button" class="tab" data-status="${tab.id}" aria-pressed="false"><span>${tab.label}</span><span class="tab-count" data-tab-count="${tab.id}">0</span></button>`)
    .join('');
}

function updateTabs() {
  const counts = statusCounts(state.apps);
  for (const button of dom.tabs.querySelectorAll('.tab')) {
    const id = button.dataset.status;
    button.setAttribute('aria-pressed', String(state.filters.status === id));
    const count = button.querySelector('.tab-count');
    if (count) count.textContent = String(counts[id] ?? 0);
  }
}

function setStatusFilter(value) {
  if (state.filters.status === value) return;
  state.filters.status = value;
  updateTabs();
  renderJobs();
}

/* ---------- job list ---------- */

function syncDemoButtons() {
  for (const button of dom.demoStates.querySelectorAll('button[data-demo]')) {
    button.setAttribute('aria-pressed', String(button.dataset.demo === state.demo));
  }
}

function jobRowHtml(app) {
  const status = STATUS_META[app.status];
  const top = topOpenStep(app, state.today);
  const timing = top ? stepTiming(top, state.today) : null;
  const selected = app.id === state.selectedId;
  const updated = updatedOn(app);
  const nextHtml = top
    ? `<span class="row-next row-next--${timing.tone}">Next: ${escapeHtml(top.title)} · ${escapeHtml(timing.badge)}</span>`
    : `<span class="row-next row-next--none">${app.status === 'closed' ? 'No next steps needed' : 'No open next steps'}</span>`;
  return `
  <tr class="job-row${selected ? ' job-row--selected' : ''}" data-id="${escapeHtml(app.id)}">
    <td class="cell--company" data-label="Company">
      <span class="company-wrap"><span class="tile tile--${escapeHtml(app.tile)}" aria-hidden="true">${escapeHtml(app.initials)}</span><span class="company-name">${escapeHtml(app.company)}</span></span>
    </td>
    <td class="cell--role" data-label="Role">
      <button type="button" class="job-open" data-id="${escapeHtml(app.id)}" aria-pressed="${selected}" aria-label="${escapeHtml(app.role)} at ${escapeHtml(app.company)} — show next steps">${escapeHtml(app.role)}</button>
      ${nextHtml}
    </td>
    <td class="cell--updated" data-label="Date updated">${updated ? `<time datetime="${updated}">${escapeHtml(formatShortDate(updated, state.today))}</time>` : '—'}</td>
    <td class="cell--location" data-label="Location">${escapeHtml(app.location)}</td>
    <td class="cell--status" data-label="Status"><span class="status-chip status-chip--${app.status}">${status.label}</span></td>
  </tr>`;
}

function skeletonJobsHtml() {
  const cards = [0, 1, 2]
    .map(() => `<div class="skeleton-card" aria-hidden="true"><span class="sk sk-tile"></span><div class="sk-lines"><span class="sk sk-line sk-line--lg"></span><span class="sk sk-line sk-line--md"></span><span class="sk sk-line sk-line--sm"></span></div></div>`)
    .join('');
  return `<div class="skeleton-list" aria-hidden="true">${cards}</div><p class="state-caption">Simulated loading state. It returns to normal after about one second. No real request is made.</p>`;
}

function showListState(kind, countText, html) {
  dom.jobsCol.dataset.state = kind;
  dom.resultCount.textContent = countText;
  dom.tableWrap.hidden = true;
  dom.emptyFilter.hidden = true;
  dom.jobList.innerHTML = '';
  dom.stateView.hidden = false;
  dom.stateView.innerHTML = html;
}

function renderJobs() {
  if (state.demo === 'loading') {
    showListState('loading', 'Loading jobs…', skeletonJobsHtml());
    return;
  }
  if (state.demo === 'error') {
    showListState('error', '', `<div class="state-card state-card--error"><span class="state-icon" aria-hidden="true">${ICON.alert}</span><h2>We could not load your jobs</h2><p>This is a simulated load error for the demo. In a real app, this is where a retry message would go. Your saved demo data is safe.</p><button type="button" class="btn btn--primary" id="retry-load">Try again</button></div>`);
    return;
  }
  if (state.demo === 'empty') {
    showListState('empty', '', `<div class="state-card state-card--empty"><span class="state-icon" aria-hidden="true">${ICON.briefcase}</span><h2>No applications yet</h2><p>This is the simulated empty state. When a student saves or applies to a job, it appears here with its next steps.</p><button type="button" class="btn btn--primary" id="restore-demo">Restore demo data</button></div>`);
    return;
  }
  dom.jobsCol.dataset.state = 'normal';
  dom.stateView.hidden = true;
  dom.stateView.innerHTML = '';
  const visible = sortApplications(filterApplications(state.apps, state.filters, state.today), state.sort, state.today);
  dom.resultCount.textContent = `Showing ${visible.length} of ${state.apps.length} ${plural(state.apps.length, 'job')}`;
  dom.tableWrap.hidden = visible.length === 0;
  dom.jobList.innerHTML = visible.map(jobRowHtml).join('');
  dom.emptyFilter.hidden = visible.length > 0;
}

/* ---------- Next steps panel ---------- */

function backButtonHtml() {
  return `<button type="button" class="back-btn" data-action="back">${ICON.back}<span>Back to Tracker</span></button>`;
}

function emptyStepsHtml(isClosed) {
  const title = isClosed ? 'No next steps needed' : 'You are caught up';
  const text = isClosed
    ? 'This application was declined. There is nothing to follow up on.'
    : 'No open next steps for this job. Completed steps stay listed below.';
  return `<div class="steps-empty"><span class="steps-empty-icon" aria-hidden="true">${ICON.check}</span><p class="steps-empty-title">${title}</p><p>${text}</p></div>`;
}

function doneItemHtml(step) {
  const typeLabel = STEP_TYPES[step.type]?.label ?? 'Step';
  const doneOn = step.doneOn ? `Done ${formatEventDate(step.doneOn, state.today)}` : 'Done';
  return `<li class="done-item"><span class="done-check" aria-hidden="true">${ICON.check}</span><div><p class="done-title">${escapeHtml(step.title)}</p><p class="done-meta">${typeLabel} · ${doneOn}</p></div></li>`;
}

function stepCardHtml(app, step) {
  const timing = stepTiming(step, state.today);
  const type = STEP_TYPES[step.type] ?? { label: 'Step' };
  const badge = `<span class="step-badge step-badge--${escapeHtml(step.type)}">${STEP_ICONS[step.type] ?? ''}${escapeHtml(type.label)}</span>`;
  const due = `<span class="step-due step-due--${timing.tone}">${escapeHtml(timing.badge)}</span>`;
  const editing = state.editing && state.editing.stepId === step.id ? state.editing : null;
  const targetClass = state.targetStepId === step.id && state.selectedId === app.id ? ' step--target' : '';
  const stepDomId = `step-${app.id}-${step.id}`;
  const hasInterviewDate = step.type === 'interview' && Boolean(step.interviewDate);
  const locked = isThankYouNoteLocked(app, step, state.today);

  if (editing) {
    const draft = editing.draft;
    const dueMax = hasInterviewDate ? ` max="${escapeHtml(addDays(step.interviewDate, -1))}"` : '';
    const errorAttrs = editing.error ? ' aria-describedby="edit-error"' : '';
    const errorHtml = editing.error
      ? `<p class="step-error" id="edit-error" role="alert">${ICON.alert}<span>${escapeHtml(editing.error)}</span></p>`
      : '';
    const dueLabel = hasInterviewDate ? 'Prep due date' : 'Due date';
    return `<li class="step step--${timing.tone} step--editing${targetClass}" id="${escapeHtml(stepDomId)}" data-step-id="${escapeHtml(step.id)}" tabindex="-1">
      <div class="step-top">${badge}${due}</div>
      <form class="edit-form" id="edit-step-form" novalidate>
        ${errorHtml}
        <div>
          <label for="edit-title">Step title</label>
          <input type="text" id="edit-title" name="title" maxlength="${TITLE_LIMIT}" autocomplete="off" value="${escapeHtml(draft.title)}"${errorAttrs}${editing.error ? ' aria-invalid="true"' : ''}>
        </div>
        <div>
          <label for="edit-due">${dueLabel}</label>
          <input type="date" id="edit-due" name="due" value="${escapeHtml(draft.due)}"${dueMax}${errorAttrs}>
        </div>
        <div>
          <label for="edit-detail">What to do</label>
          <textarea id="edit-detail" name="detail" rows="2" maxlength="${DETAIL_LIMIT}">${escapeHtml(draft.detail)}</textarea>
        </div>
        <div class="form-actions">
          <button type="submit" class="btn btn--primary btn--small">Save changes</button>
          <button type="button" class="btn btn--ghost btn--small" data-action="cancel-edit">Cancel</button>
        </div>
      </form>
    </li>`;
  }

  const whenText = timing.snoozed
    ? `Snoozed to ${formatWeekdayDate(timing.snoozedTo)}`
    : `Due ${formatWeekdayDate(timing.effectiveDue)}`;
  const scheduleText = hasInterviewDate
    ? ` · Interview ${interviewSchedule(step)}`
    : step.time ? ` · ${step.time}` : '';
  return `<li class="step step--${timing.tone}${targetClass}" id="${escapeHtml(stepDomId)}" data-step-id="${escapeHtml(step.id)}" tabindex="-1">
    <div class="step-top">${badge}${due}</div>
    <h3 class="step-title">${escapeHtml(step.title)}</h3>
    ${step.detail ? `<p class="step-detail">${escapeHtml(step.detail)}</p>` : ''}
    <p class="step-when">${ICON.calendar}<span>${escapeHtml(whenText + scheduleText)}</span></p>
    <p class="step-why"><strong>Why this step:</strong> ${escapeHtml(explainStep(step, app, STUDENT, state.today))}</p>
    <div class="step-actions">
      ${locked
        ? `<span class="step-locked">${ICON.lock}<span>Mark done is available after the interview on ${escapeHtml(formatWeekdayDate(interviewDay(app)))}.</span></span>`
        : `<button type="button" class="btn btn--primary btn--small" data-action="done" data-step="${escapeHtml(step.id)}">Mark done</button>`}
      ${timing.canRemind ? `<button type="button" class="btn btn--ghost btn--small" data-action="remind" data-step="${escapeHtml(step.id)}">Remind me tomorrow</button>` : ''}
      <button type="button" class="btn btn--quiet btn--small" data-action="edit" data-step="${escapeHtml(step.id)}">Edit</button>
    </div>
  </li>`;
}

function stepsCardHtml(app) {
  const openSteps = sortSteps(app.steps, state.today);
  const done = doneSteps(app);
  const status = STATUS_META[app.status];
  const isClosed = app.status === 'closed';
  const countText = `${openSteps.length} open ${plural(openSteps.length, 'step')} · ${done.length} done`;
  return `<div class="steps-card">
    <div class="steps-head">
      ${backButtonHtml()}
      <p class="steps-kicker">Inside the Job Tracker</p>
      <h2 class="steps-title" id="steps-title" tabindex="-1">Next steps</h2>
      <p class="steps-role">${escapeHtml(app.role)} <span>· ${escapeHtml(app.company)} · ${status.label}</span></p>
      <p class="steps-count">${countText}</p>
      <p class="steps-order"><strong>Order:</strong> ${escapeHtml(PRIORITY_ORDER.join(' → '))}. Skill matching is not a hiring probability.</p>
    </div>
    ${state.feedback ? `<p class="steps-feedback" id="steps-feedback" role="status" tabindex="-1">${ICON.check}<span>${escapeHtml(state.feedback)}</span></p>` : ''}
    ${openSteps.length ? `<ol class="steps-list">${openSteps.map((step) => stepCardHtml(app, step)).join('')}</ol>` : emptyStepsHtml(isClosed)}
    ${done.length ? `<details class="steps-done"><summary>Completed steps (${done.length})</summary><ul>${done.map(doneItemHtml).join('')}</ul></details>` : ''}
    <p class="steps-note">${ICON.lock}<span>Changes save in this browser only. Nothing is sent to Handshake or employers.</span></p>
  </div>`;
}

function stepsSkeletonHtml() {
  const blocks = [0, 1]
    .map(() => `<div class="sk-card" aria-hidden="true"><span class="sk sk-line sk-line--sm" style="width:38%"></span><span class="sk sk-line sk-line--lg" style="width:82%"></span><span class="sk sk-line sk-line--sm" style="width:96%;height:44px"></span></div>`)
    .join('');
  return `<div class="steps-card steps-card--skeleton" aria-hidden="true"><span class="sk sk-line sk-line--sm" style="width:40%"></span><span class="sk sk-line sk-line--lg" style="width:70%"></span><span class="sk sk-line sk-line--md" style="width:52%"></span>${blocks}</div><p class="state-caption">Simulated loading state.</p>`;
}

function stepsPlaceholderHtml(title, text) {
  return `<div class="steps-card">
    ${backButtonHtml()}
    <p class="steps-kicker">Next steps</p>
    <h2 class="steps-title" id="steps-title" tabindex="-1">${title}</h2>
    <p class="steps-placeholder">${text}</p>
  </div>`;
}

function renderSteps() {
  if (state.demo === 'loading') {
    dom.stepsPanel.innerHTML = stepsSkeletonHtml();
    return;
  }
  if (state.demo === 'error') {
    dom.stepsPanel.innerHTML = stepsPlaceholderHtml('Next steps are waiting', 'Next steps appear when the tracker loads. Use “Try again” to recover.');
    return;
  }
  if (state.demo === 'empty') {
    dom.stepsPanel.innerHTML = stepsPlaceholderHtml('No next steps yet', 'When a student saves or applies to a job, its next steps appear here.');
    return;
  }
  const app = getSelected();
  if (!app) {
    dom.stepsPanel.innerHTML = stepsPlaceholderHtml('Select a job', 'Choose a job from the tracker to see its next steps.');
    return;
  }
  const previousScroll = dom.stepsPanel.querySelector('.steps-card')?.scrollTop ?? 0;
  dom.stepsPanel.innerHTML = stepsCardHtml(app);
  const card = dom.stepsPanel.querySelector('.steps-card');
  if (card) card.scrollTop = previousScroll;
}

/* ---------- Today’s top 3 Smart Action Plan ---------- */

function planItemHtml({ app, step, timing, minutes, reason }) {
  const type = STEP_TYPES[step.type] ?? { label: 'Step' };
  const targetClass = state.targetStepId === step.id && state.selectedId === app.id ? ' plan-item--target' : '';
  const label = `Open step for ${app.company}, ${app.role}: ${step.title}. ${timing.badge}. ${reason} Estimated ${minutes} minutes.`;
  return `<li class="plan-li"><button type="button" class="plan-item${targetClass}" data-plan-app="${escapeHtml(app.id)}" data-plan-step="${escapeHtml(step.id)}" aria-label="${escapeHtml(label)}">
    <span class="plan-item-head">
      <span class="plan-company">${escapeHtml(app.company)}</span>
      <span class="step-due step-due--${timing.tone}">${escapeHtml(timing.badge)}</span>
    </span>
    <span class="plan-role">${escapeHtml(app.role)}</span>
    <span class="plan-task">${escapeHtml(step.title)}</span>
    <span class="plan-reason">${escapeHtml(reason)}</span>
    <span class="plan-foot">
      <span class="step-badge step-badge--${escapeHtml(step.type)}">${STEP_ICONS[step.type] ?? ''}${escapeHtml(type.label)}</span>
      <span class="plan-min">${minutes} min</span>
      <span class="plan-go" aria-hidden="true">Open step →</span>
    </span>
  </button></li>`;
}

function planWarningHtml(urgent, currentMinutes) {
  const { app, step, timing, minutes } = urgent;
  const nextMinutes = nextPlanTime(currentMinutes, minutes);
  const nextLabel = nextMinutes > 0 ? `Show ${nextMinutes} min plan` : 'Show Any time plan';
  return `<div class="plan-warning" id="plan-warning" role="status">
    <span class="plan-warning-icon" aria-hidden="true">${ICON.alert}</span>
    <p><strong>Urgent step left out:</strong> ${escapeHtml(app.company)} — ${escapeHtml(step.title)} (${minutes} min, due ${escapeHtml(formatWeekdayDate(timing.effectiveDue))}).</p>
    <button type="button" class="btn btn--ghost btn--small" data-action="plan-time" data-minutes="${nextMinutes}">${nextLabel}</button>
  </div>`;
}

function planSkeletonHtml() {
  const cards = Array.from({ length: PLAN_SIZE }, () => `<div class="plan-sk" aria-hidden="true"><span class="sk sk-line sk-line--sm" style="width:42%"></span><span class="sk sk-line sk-line--lg" style="width:78%"></span><span class="sk sk-line sk-line--sm" style="width:56%"></span></div>`)
    .join('');
  return `<div class="plan-list" aria-hidden="true">${cards}</div>`;
}

function syncPlanTime() {
  for (const pill of dom.planTimes) {
    pill.disabled = state.demo !== 'normal';
    pill.setAttribute('aria-pressed', String(Number(pill.dataset.planMinutes) === state.planMinutes));
  }
}

function focusPlanTime(minutes) {
  const pill = dom.planTimes.find((button) => Number(button.dataset.planMinutes) === minutes);
  if (pill) pill.focus();
}

function renderPlan() {
  if (!dom.planPanel) return;
  syncPlanTime();
  const doneCount = state.demo === 'normal' ? countDoneToday(state.apps, state.today) : 0;
  if (dom.planProgress) {
    dom.planProgress.hidden = doneCount === 0;
    dom.planProgress.textContent = doneCount > 0 ? `Done today: ${doneCount} ${plural(doneCount, 'step')}` : '';
  }
  if (state.demo === 'loading') {
    dom.planSummary.textContent = 'Loading today’s plan…';
    dom.planBody.innerHTML = `${planSkeletonHtml()}<p class="state-caption">Simulated loading. Today’s top 3 appears shortly. No real request is made.</p>`;
    return;
  }
  if (state.demo === 'error') {
    dom.planSummary.textContent = 'Unavailable';
    dom.planBody.innerHTML = `<div class="plan-state"><p><strong>Today’s top 3 could not load.</strong> This is the simulated error. Use Try again to recover.</p><button type="button" class="btn btn--primary btn--small" data-action="plan-retry">Try again</button></div>`;
    return;
  }
  if (state.demo === 'empty') {
    dom.planSummary.textContent = 'No jobs yet';
    dom.planBody.innerHTML = '<p class="plan-state">No applications yet. When you save or apply to a job, its next steps appear here.</p>';
    return;
  }
  const timed = state.planMinutes > 0;
  const plan = buildActionPlan(state.apps, state.today, PLAN_SIZE, state.planMinutes);
  const urgent = timed ? plan.omittedUrgent : null;
  if (plan.items.length === 0) {
    if (timed && plan.candidateCount > 0) {
      dom.planSummary.textContent = `No open steps fit in ${state.planMinutes} min`;
      const nextMinutes = nextPlanTime(state.planMinutes, plan.shortestMinutes);
      const label = nextMinutes > 0 ? `Show ${nextMinutes} min plan` : 'Show Any time plan';
      const action = urgent ? '' : `<button type="button" class="btn btn--primary btn--small" data-action="plan-time" data-minutes="${nextMinutes}">${label}</button>`;
      const warning = urgent ? planWarningHtml(urgent, state.planMinutes) : '';
      dom.planBody.innerHTML = `<div class="plan-state"><p>Nothing overdue or due in the next ${PLAN_HORIZON_DAYS} days fits in ${state.planMinutes} min. The shortest open step takes ${plan.shortestMinutes} min.</p>${warning}${action}</div>`;
      return;
    }
    dom.planSummary.textContent = `None overdue or due in the next ${PLAN_HORIZON_DAYS} days`;
    dom.planBody.innerHTML = `<p class="plan-state">Nothing overdue or due in the next ${PLAN_HORIZON_DAYS} days. Done steps, steps snoozed to a later day, hired and declined jobs, and steps more than ${PLAN_HORIZON_DAYS} days away stay out of this plan.</p>`;
    return;
  }
  const shown = plan.items.length;
  let countText;
  if (timed) {
    const scope = plan.candidateCount > shown
      ? `${shown} of ${plan.candidateCount} open steps`
      : `${shown} open ${plural(shown, 'step')}`;
    countText = `Plan for ${state.planMinutes} min: ${scope}`;
  } else {
    countText = plan.candidateCount > shown
      ? `Top ${shown} of ${plan.candidateCount} open steps overdue or due in the next ${PLAN_HORIZON_DAYS} days`
      : `${shown} open ${plural(shown, 'step')} overdue or due in the next ${PLAN_HORIZON_DAYS} days`;
  }
  dom.planSummary.textContent = `${countText} · about ${plan.totalMinutes} min total`;
  const warning = urgent ? planWarningHtml(urgent, state.planMinutes) : '';
  dom.planBody.innerHTML = `${warning}<ol class="plan-list">${plan.items.map(planItemHtml).join('')}</ol>`;
}

function setPlanTime(minutes) {
  state.planMinutes = PLAN_TIME_OPTIONS.includes(minutes) ? minutes : 0;
  renderPlan();
  if (state.demo === 'normal') {
    const warning = dom.planBody.querySelector('.plan-warning p')?.textContent?.trim();
    announce(`${dom.planSummary.textContent}${warning ? ` ${warning}` : ''}`);
  }
}

/** Opens the exact job and task, clearing any filter that hides the job. */
function openPlanItem(appId, stepId) {
  const app = state.apps.find((item) => item.id === appId);
  const step = app?.steps.find((item) => item.id === stepId);
  if (!app || !step) return;
  const visible = filterApplications(state.apps, state.filters, state.today).some((item) => item.id === appId);
  let cleared = false;
  if (!visible) {
    state.filters = { status: 'all', followUp: 'all', search: '' };
    dom.search.value = '';
    dom.followupFilter.value = 'all';
    updateTabs();
    cleared = true;
  }
  state.selectedId = appId;
  state.editing = null;
  state.feedback = '';
  state.targetStepId = stepId;
  const mobile = mobileQuery.matches;
  if (mobile) state.mobilePanel = true;
  syncWorkspaceView();
  renderAll();
  const target = dom.stepsPanel.querySelector(`[data-step-id="${CSS.escape(stepId)}"]`);
  if (mobile) window.scrollTo(0, 0);
  if (target) {
    target.focus({ preventScroll: true });
    target.scrollIntoView({ block: 'nearest' });
  } else if (mobile) {
    focusInSteps('#steps-title');
  } else {
    const button = dom.jobList.querySelector(`.job-open[data-id="${CSS.escape(appId)}"]`);
    if (button) button.focus({ preventScroll: true });
  }
  const opened = `${app.company}: ${step.title}`;
  announce(cleared ? `Filters cleared to show this job. Opened ${opened}.` : `Opened ${opened}.`);
}

/* ---------- interactions ---------- */

function renderSummaryLine() {
  const counts = statusCounts(state.apps);
  dom.summary.textContent = `${state.apps.length} made-up ${plural(state.apps.length, 'application')} · ${counts.interviewing} interviewing`;
}

function renderAll() {
  updateTabs();
  renderSummaryLine();
  renderPlan();
  renderJobs();
  renderSteps();
}

function syncWorkspaceView() {
  const showSteps = Boolean(mobileQuery && mobileQuery.matches && state.mobilePanel);
  dom.workspace.classList.toggle('show-steps', showSteps);
  // In the narrow Next steps view, hide the list-only page sections so the
  // first step sits near the top. The top bar keeps the demo pill visible.
  document.body.classList.toggle('steps-view', showSteps);
}

function focusJobHeading() {
  if (dom.jobsHeading) dom.jobsHeading.focus();
}

function selectJob(id) {
  if (!state.apps.some((app) => app.id === id)) return;
  state.selectedId = id;
  state.editing = null;
  state.feedback = '';
  state.targetStepId = null;
  const mobile = mobileQuery.matches;
  if (mobile) state.mobilePanel = true;
  syncWorkspaceView();
  renderJobs();
  renderSteps();
  if (mobile) {
    window.scrollTo(0, 0);
    focusInSteps('#steps-title');
  } else {
    const button = dom.jobList.querySelector(`.job-open[data-id="${CSS.escape(id)}"]`);
    if (button) button.focus({ preventScroll: true });
  }
}

function closeMobilePanel() {
  const previousId = state.selectedId;
  state.mobilePanel = false;
  state.editing = null;
  state.feedback = '';
  state.targetStepId = null;
  syncWorkspaceView();
  renderAll();
  const button = previousId ? dom.jobList.querySelector(`.job-open[data-id="${CSS.escape(previousId)}"]`) : null;
  if (button) button.focus();
  else focusJobHeading();
}

function handleDone(stepId) {
  const app = getSelected();
  if (!app) return;
  const step = app.steps.find((item) => item.id === stepId);
  if (!step || step.status === 'done') return;
  const updated = completeStep(app, stepId, state.today);
  if (updated === app) return;
  replaceApp(updated);
  saveApps();
  state.editing = null;
  state.targetStepId = null;
  const spawned = updated.steps.find((item) => !app.steps.some((old) => old.id === item.id));
  state.feedback = `Step marked done: “${step.title}”.` +
    (spawned ? ` A suggested follow-up was added for ${formatWeekdayDate(spawned.due)}.` : '');
  renderAll();
  focusInSteps('#steps-feedback');
  announce(state.feedback);
}

function handleRemind(stepId) {
  const app = getSelected();
  if (!app) return;
  const updated = remindStep(app, stepId, state.today);
  if (updated === app) return;
  replaceApp(updated);
  saveApps();
  state.targetStepId = null;
  const changed = updated.steps.find((item) => item.id === stepId);
  state.feedback = `Reminder set. “${changed.title}” is snoozed to ${formatWeekdayDate(changed.snoozedTo)}.`;
  renderAll();
  focusInSteps('#steps-feedback');
  announce(state.feedback);
}

function handleEditOpen(stepId) {
  const app = getSelected();
  const step = app?.steps.find((item) => item.id === stepId);
  if (!step) return;
  state.targetStepId = null;
  state.editing = {
    stepId,
    error: '',
    draft: { title: step.title, due: step.due, detail: step.detail ?? '' },
  };
  state.feedback = '';
  renderSteps();
  focusInSteps('#edit-title');
}

function handleEditCancel() {
  const stepId = state.editing?.stepId;
  state.editing = null;
  state.targetStepId = null;
  renderSteps();
  if (stepId) focusInSteps(`[data-action="edit"][data-step="${CSS.escape(stepId)}"]`);
}

function handleEditSubmit(form) {
  const stepId = state.editing?.stepId;
  const app = getSelected();
  if (!stepId || !app) return;
  const data = new FormData(form);
  const draft = {
    title: String(data.get('title') ?? ''),
    due: String(data.get('due') ?? ''),
    detail: String(data.get('detail') ?? ''),
  };
  try {
    const updated = editStep(app, stepId, draft);
    state.editing = null;
    state.targetStepId = null;
    if (updated !== app) {
      replaceApp(updated);
      saveApps();
    }
    const changed = updated.steps.find((item) => item.id === stepId);
    state.feedback = `Step saved: “${changed.title}”.`;
    renderAll();
    focusInSteps('#steps-feedback');
    announce(state.feedback);
  } catch (error) {
    state.editing = { stepId, error: error.message || 'Could not save this step.', draft };
    renderSteps();
    focusInSteps('#edit-title');
    announce(`Could not save: ${state.editing.error}`);
  }
}

function clearFilters() {
  state.targetStepId = null;
  state.filters = { status: 'all', followUp: 'all', search: '' };
  dom.search.value = '';
  dom.followupFilter.value = 'all';
  updateTabs();
  renderJobs();
  const allTab = dom.tabs.querySelector('.tab[data-status="all"]');
  if (allTab) allTab.focus();
  announce('Filters cleared.');
}

function resetDemo() {
  clearTimeout(state.loadingTimer);
  state.apps = demoAppsFor(state.today);
  state.filters = { status: 'all', followUp: 'all', search: '' };
  state.sort = 'priority';
  state.planMinutes = 0;
  state.demo = 'normal';
  state.editing = null;
  state.feedback = '';
  state.targetStepId = null;
  state.mobilePanel = false;
  state.selectedId = initialSelectedId();
  dom.search.value = '';
  dom.followupFilter.value = 'all';
  dom.sort.value = 'priority';
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.warn('Could not clear saved demo state.', error);
  }
  syncDemoButtons();
  syncWorkspaceView();
  renderAll();
  announce('Demo data restored. Filters and time choice are cleared.');
  focusJobHeading();
}

function setDemoState(next) {
  clearTimeout(state.loadingTimer);
  state.demo = next;
  state.editing = null;
  state.feedback = '';
  state.targetStepId = null;
  syncDemoButtons();
  if (next === 'loading') {
    announce('Simulated loading state. It returns to normal in about one second.');
    state.loadingTimer = setTimeout(() => {
      if (state.demo !== 'loading') return;
      state.demo = 'normal';
      syncDemoButtons();
      renderAll();
      announce('Simulated loading finished.');
      focusJobHeading();
    }, LOADING_DELAY_MS);
  } else if (next === 'error') {
    announce('Simulated error state. Use Try again to recover.');
  } else if (next === 'empty') {
    announce('Simulated empty state. Use Restore demo data to recover.');
  } else {
    announce('Normal view.');
  }
  renderAll();
}

function retryLoad() {
  state.demo = 'normal';
  syncDemoButtons();
  renderAll();
  announce('Loaded. The error was simulated.');
  focusJobHeading();
}

/* ---------- setup ---------- */

function init() {
  dom = {
    profileCard: document.querySelector('#profile-card'),
    resetDemo: document.querySelector('#reset-demo'),
    tabs: document.querySelector('#tabs'),
    search: document.querySelector('#search'),
    followupFilter: document.querySelector('#followup-filter'),
    sort: document.querySelector('#sort'),
    demoStates: document.querySelector('#demo-states'),
    workspace: document.querySelector('#workspace'),
    jobsCol: document.querySelector('#jobs-col'),
    jobsHeading: document.querySelector('#table-caption'),
    summary: document.querySelector('#tracker-summary'),
    resultCount: document.querySelector('#result-count'),
    tableWrap: document.querySelector('#table-wrap'),
    jobList: document.querySelector('#job-list'),
    stateView: document.querySelector('#state-view'),
    emptyFilter: document.querySelector('#empty-filter'),
    clearFilters: document.querySelector('#clear-filters'),
    planPanel: document.querySelector('#plan-panel'),
    planBody: document.querySelector('#plan-body'),
    planSummary: document.querySelector('#plan-summary'),
    planProgress: document.querySelector('#plan-progress'),
    planTimes: [...document.querySelectorAll('[data-plan-minutes]')],
    stepsPanel: document.querySelector('#steps-panel'),
    live: document.querySelector('#live'),
  };

  const today = todayIsoLocal();
  state = {
    apps: loadApps(today),
    filters: { status: 'all', followUp: 'all', search: '' },
    sort: 'priority',
    planMinutes: 0,
    today,
    selectedId: null,
    editing: null,
    feedback: '',
    targetStepId: null,
    demo: 'normal',
    loadingTimer: null,
    mobilePanel: false,
  };
  state.selectedId = initialSelectedId();
  mobileQuery = window.matchMedia('(max-width: 1340px)');

  const initials = STUDENT.name.split(/\s+/).map((part) => part[0]).join('').slice(0, 2).toUpperCase();
  dom.profileCard.innerHTML = `<span class="avatar" aria-hidden="true">${escapeHtml(initials)}</span><span class="profile-text"><strong class="profile-name">${escapeHtml(STUDENT.name)}</strong><span class="profile-sub">${escapeHtml(STUDENT.year)} · ${escapeHtml(STUDENT.major)}</span><span class="profile-sub">${escapeHtml(STUDENT.school)}</span><span class="profile-tag">Demo profile</span></span>`;

  buildTabs();

  dom.tabs.addEventListener('click', (event) => {
    const tab = event.target.closest('.tab');
    if (tab) setStatusFilter(tab.dataset.status);
  });

  dom.tabs.addEventListener('keydown', (event) => {
    const keys = ['ArrowRight', 'ArrowLeft', 'Home', 'End'];
    if (!keys.includes(event.key)) return;
    const buttons = [...dom.tabs.querySelectorAll('.tab')];
    const current = buttons.indexOf(document.activeElement);
    if (current === -1) return;
    event.preventDefault();
    let next = current;
    if (event.key === 'ArrowRight') next = (current + 1) % buttons.length;
    if (event.key === 'ArrowLeft') next = (current - 1 + buttons.length) % buttons.length;
    if (event.key === 'Home') next = 0;
    if (event.key === 'End') next = buttons.length - 1;
    buttons[next].focus();
    setStatusFilter(buttons[next].dataset.status);
  });

  dom.search.addEventListener('input', () => {
    state.filters.search = dom.search.value;
    renderJobs();
  });

  dom.followupFilter.addEventListener('change', () => {
    state.filters.followUp = dom.followupFilter.value;
    renderJobs();
  });

  dom.sort.addEventListener('change', () => {
    state.sort = dom.sort.value;
    renderJobs();
  });

  // A click on the role button also bubbles here, so one path serves both.
  dom.jobList.addEventListener('click', (event) => {
    const row = event.target.closest('tr.job-row');
    if (row) selectJob(row.dataset.id);
  });

  dom.jobsCol.addEventListener('click', (event) => {
    if (event.target.closest('#retry-load')) retryLoad();
    else if (event.target.closest('#restore-demo')) resetDemo();
  });

  dom.clearFilters.addEventListener('click', clearFilters);
  dom.resetDemo.addEventListener('click', resetDemo);

  dom.demoStates.addEventListener('click', (event) => {
    const button = event.target.closest('button[data-demo]');
    if (button) setDemoState(button.dataset.demo);
  });

  dom.stepsPanel.addEventListener('click', (event) => {
    if (event.target.closest('[data-action="back"]')) {
      closeMobilePanel();
      return;
    }
    const actionEl = event.target.closest('[data-action]');
    if (!actionEl) return;
    const action = actionEl.dataset.action;
    const stepId = actionEl.dataset.step;
    if (action === 'done') handleDone(stepId);
    else if (action === 'remind') handleRemind(stepId);
    else if (action === 'edit') handleEditOpen(stepId);
    else if (action === 'cancel-edit') handleEditCancel();
  });

  dom.stepsPanel.addEventListener('submit', (event) => {
    if (event.target.id !== 'edit-step-form') return;
    event.preventDefault();
    handleEditSubmit(event.target);
  });

  dom.planPanel.addEventListener('click', (event) => {
    if (event.target.closest('[data-action="plan-retry"]')) {
      retryLoad();
      return;
    }
    const timeButton = event.target.closest('[data-action="plan-time"]');
    if (timeButton) {
      setPlanTime(Number(timeButton.dataset.minutes));
      focusPlanTime(state.planMinutes);
      return;
    }
    const pill = event.target.closest('button[data-plan-minutes]');
    if (pill) {
      setPlanTime(Number(pill.dataset.planMinutes));
      return;
    }
    const item = event.target.closest('button[data-plan-app]');
    if (item) openPlanItem(item.dataset.planApp, item.dataset.planStep);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape' || !mobileQuery.matches || !state.mobilePanel) return;
    const tag = event.target?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    closeMobilePanel();
  });

  mobileQuery.addEventListener('change', () => {
    state.mobilePanel = false;
    syncWorkspaceView();
  });

  renderAll();
}

if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
}
