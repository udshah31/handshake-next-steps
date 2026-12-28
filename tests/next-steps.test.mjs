// Focused tests for the Next steps logic in app.js. No DOM is needed.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import * as app from '../app.js';

const TODAY = '2026-12-27';
const {
  STUDENT, DEMO_APPS, DEMO_DATE, STEP_TYPES, STATUS_META, SKILL_LEVELS,
  addDays, diffInDays, isIsoDate, todayIsoLocal, demoAppsFor, normalizeApps, interviewDay, isThankYouNote, isThankYouNoteLocked, formatWeekdayDate, formatFullDate, formatEventDate, formatShortDate,
  updatedOn, matchSkills, matchApplication,
  stepEffectiveDue, stepPriority, stepTiming, explainStep, sortSteps, doneSteps, countDoneToday, topOpenStep,
  followUpBucket, statusCounts, filterApplications, sortApplications,
  completeStep, remindStep, editStep,
  PLAN_SIZE, PLAN_TIME_OPTIONS, PLAN_HORIZON_DAYS, PLAN_URGENT_DAYS, ESTIMATED_MINUTES, estimateMinutes, planTier, planReason, isPlanCandidate, buildActionPlan, nextPlanTime,
} = app;

const byId = (id) => DEMO_APPS.find((item) => item.id === id);
const cobalt = () => byId('cobalt-analytics');
const stepOf = (application, stepId) => application.steps.find((step) => step.id === stepId);

test('date helpers work across the year boundary', () => {
  assert.equal(addDays('2026-12-29', 7), '2027-01-05');
  assert.equal(diffInDays('2026-12-23', '2026-12-27'), 4);
  assert.equal(isIsoDate('2026-12-27'), true);
  assert.equal(isIsoDate('2026-02-31'), false);
  assert.equal(todayIsoLocal(new Date(2026, 11, 27, 23, 30)), '2026-12-27');
  assert.equal(formatWeekdayDate('2026-12-29'), 'Tue, Dec 29');
  assert.equal(formatFullDate('2026-12-29'), 'Tuesday, December 29, 2026');
  assert.equal(formatEventDate('2026-12-29', TODAY), 'Tue, Dec 29');
  assert.equal(formatEventDate('2027-01-04', TODAY), 'Mon, Jan 4, 2027');
  assert.equal(formatShortDate('2026-12-10', TODAY), 'Dec 10');
  assert.equal(formatShortDate('2027-01-04', TODAY), 'Jan 4, 2027');
  assert.equal(formatShortDate('2025-12-10', TODAY), 'Dec 10, 2025');
});

test('skill matching gives full, half or zero credit and is not a hiring score', () => {
  const result = matchApplication(cobalt(), STUDENT);
  assert.equal(result.total, 4);
  assert.equal(result.metCount, 2);
  assert.equal(result.partialCount, 1);
  assert.equal(result.missingCount, 1);
  assert.equal(result.gapCount, 2);
  assert.equal(result.score, 63);
  assert.equal(result.band, 'good');

  const northstar = matchApplication(byId('northstar-health'), STUDENT);
  assert.equal(northstar.score, 75);
  assert.equal(stepOf(byId('northstar-health'), 'n-gap-sql').skill, 'SQL');
  assert.equal(northstar.items.find((item) => item.name === 'SQL').status, 'missing');

  const lumen = matchApplication(byId('lumen-labs'), STUDENT);
  assert.equal(lumen.score, 80);
  assert.equal(lumen.band, 'strong');

  const harbor = matchApplication(byId('harbor-pine'), STUDENT);
  assert.equal(harbor.metCount, 1);
  assert.equal(harbor.partialCount, 1);
  assert.equal(harbor.missingCount, 2);
  assert.equal(harbor.score, 38);
  assert.equal(harbor.band, 'building');
});

test('skill matching edge cases: equal level counts, names ignore case, no requirements', () => {
  const equal = matchSkills([{ name: 'HTML & CSS', level: 2 }], [{ name: 'html & css', level: 2 }]);
  assert.equal(equal.items[0].status, 'met');
  assert.equal(equal.score, 100);
  const empty = matchSkills(STUDENT.skills, []);
  assert.equal(empty.score, 0);
  assert.equal(empty.band, 'none');
  assert.equal(empty.gapCount, 0);
});

test('priority tiers: overdue follow-ups, interviews, tasks, follow-ups, then gap prep', () => {
  assert.equal(stepPriority({ type: 'follow-up', due: '2026-12-23' }, TODAY), 0);
  assert.equal(stepPriority({ type: 'follow-up', due: '2026-12-27' }, TODAY), 3);
  assert.equal(stepPriority({ type: 'interview', due: '2026-12-30' }, TODAY), 1);
  assert.equal(stepPriority({ type: 'task', due: '2027-01-04' }, TODAY), 2);
  assert.equal(stepPriority({ type: 'gap', due: '2026-12-23' }, TODAY), 4);
});

test('open steps are sorted by priority, then due date, then title', () => {
  const ids = (id) => sortSteps(byId(id).steps, TODAY).map((step) => step.id);
  assert.deepEqual(ids('cobalt-analytics'), ['c-followup', 'c-gap-data', 'c-gap-sql']);
  assert.deepEqual(ids('northstar-health'), ['n-interview', 'n-followup', 'n-gap-sql']);
  assert.deepEqual(ids('brightwave-studio'), ['b-apply', 'b-gap-figma', 'b-gap-prototyping']);
  assert.deepEqual(ids('summit-grid'), ['s-followup', 's-gap-rest']);
  assert.deepEqual(ids('lumen-labs'), ['l-offer', 'l-gap-ts']);
  assert.deepEqual(ids('harbor-pine'), []);
  assert.equal(topOpenStep(cobalt(), TODAY).id, 'c-followup');
  assert.equal(topOpenStep(byId('harbor-pine'), TODAY), null);
});

test('sortSteps leaves the input alone and skips done steps', () => {
  const original = cobalt();
  const snapshot = structuredClone(original);
  const sorted = sortSteps(original.steps, TODAY);
  assert.notEqual(sorted, original.steps);
  assert.deepEqual(original, snapshot);
  const withDone = [{ id: 'd', type: 'follow-up', title: 'Done step', due: '2026-12-01', status: 'done', doneOn: '2026-12-02' }, ...original.steps];
  assert.equal(sortSteps(withDone, TODAY).some((step) => step.id === 'd'), false);
  assert.equal(doneSteps({ steps: withDone }).length, 1);
});

test('step timing gives clear badges and boundaries', () => {
  const overdue = stepTiming(stepOf(cobalt(), 'c-followup'), TODAY);
  assert.equal(overdue.tone, 'overdue');
  assert.equal(overdue.days, -4);
  assert.equal(overdue.badge, 'Overdue by 4 days');
  assert.equal(overdue.canRemind, true);

  const today = stepTiming(stepOf(byId('summit-grid'), 's-followup'), TODAY);
  assert.equal(today.tone, 'today');
  assert.equal(today.badge, 'Due today');
  assert.equal(today.canRemind, true);

  const soon = stepTiming(stepOf(byId('northstar-health'), 'n-gap-sql'), TODAY);
  assert.equal(soon.tone, 'soon');
  assert.equal(soon.badge, 'Due in 2 days');
  assert.equal(soon.canRemind, false);

  // The thank-you note is scheduled for the day after the interview.
  const note = stepTiming(stepOf(byId('northstar-health'), 'n-followup'), TODAY);
  assert.equal(note.tone, 'soon');
  assert.equal(note.badge, 'Due in 4 days');
  assert.equal(note.days, 4);
  assert.equal(note.canRemind, false);

  const sevenDays = stepTiming({ type: 'follow-up', due: '2027-01-03' }, TODAY);
  assert.equal(sevenDays.tone, 'soon');
  assert.equal(sevenDays.badge, 'Due in 7 days');
  const eightDays = stepTiming({ type: 'follow-up', due: '2027-01-04' }, TODAY);
  assert.equal(eightDays.tone, 'later');
  assert.equal(eightDays.badge, 'In 8 days');
});

test('remind snoozes a due or overdue step to tomorrow', () => {
  const original = cobalt();
  const updated = remindStep(original, 'c-followup', TODAY);
  assert.notEqual(updated, original);
  assert.equal(stepOf(original, 'c-followup').snoozedTo, null);
  const step = stepOf(updated, 'c-followup');
  assert.equal(step.snoozedTo, '2026-12-28');

  const timing = stepTiming(step, TODAY);
  assert.equal(timing.tone, 'soon');
  assert.equal(timing.badge, 'Due in 1 day');
  assert.equal(timing.snoozed, true);
  assert.equal(timing.snoozedTo, '2026-12-28');
  assert.equal(timing.canRemind, false);
  assert.equal(stepEffectiveDue(step, TODAY), '2026-12-28');
  assert.equal(stepPriority(step, TODAY), 3);
  assert.equal(followUpBucket(updated, TODAY), 'soon');

  const threeDays = remindStep(cobalt(), 'c-followup', TODAY, 3);
  assert.equal(stepOf(threeDays, 'c-followup').snoozedTo, '2026-12-30');
});

test('remind does nothing to future, done or unknown steps; past snoozes are ignored', () => {
  const lumen = byId('lumen-labs');
  assert.equal(remindStep(lumen, 'l-offer', TODAY), lumen);
  const base = cobalt();
  assert.equal(remindStep(base, 'no-such-step', TODAY), base);
  const done = completeStep(cobalt(), 'c-followup', TODAY);
  assert.equal(remindStep(done, 'c-followup', TODAY), done);
  assert.equal(stepEffectiveDue({ due: '2026-12-23', snoozedTo: '2026-12-24' }, TODAY), '2026-12-23');

  // Interview prep never moves onto or past the interview day.
  const northstar = byId('northstar-health');
  assert.equal(remindStep(northstar, 'n-interview', '2026-12-29'), northstar);
  assert.equal(stepTiming(stepOf(northstar, 'n-interview'), '2026-12-29').canRemind, false);
  const earlyPrep = {
    ...northstar,
    steps: northstar.steps.map((step) => (step.id === 'n-interview' ? { ...step, due: '2026-12-28' } : step)),
  };
  assert.equal(stepTiming(stepOf(earlyPrep, 'n-interview'), '2026-12-28').canRemind, true);
  assert.equal(stepOf(remindStep(earlyPrep, 'n-interview', '2026-12-28'), 'n-interview').snoozedTo, '2026-12-29');
});

test('mark done closes the step and keeps history without changing the original', () => {
  const original = cobalt();
  const snapshot = structuredClone(original);
  const updated = completeStep(original, 'c-followup', TODAY);
  assert.deepEqual(original, snapshot);
  assert.equal(updated.steps.length, original.steps.length + 1);

  const done = stepOf(updated, 'c-followup');
  assert.equal(done.status, 'done');
  assert.equal(done.doneOn, TODAY);
  assert.equal(done.snoozedTo, null);
  assert.equal(doneSteps(updated).length, 1);

  const spawned = updated.steps.find((step) => !original.steps.some((old) => old.id === step.id));
  assert.equal(spawned.id, 'cobalt-analytics-follow-up-2026-12-27');
  assert.equal(spawned.type, 'follow-up');
  assert.equal(spawned.due, '2027-01-03');
  assert.equal(spawned.status, 'open');
  assert.match(spawned.title, /^Follow up again with Sam$/);
  assert.ok(spawned.detail.length > 10);
  assert.equal(followUpBucket(updated, TODAY), 'soon');
});

test('mark done: gap steps add no follow-up, repeat and unknown ids are safe', () => {
  const gapDone = completeStep(cobalt(), 'c-gap-sql', TODAY);
  assert.equal(gapDone.steps.length, cobalt().steps.length);
  assert.equal(stepOf(gapDone, 'c-gap-sql').status, 'done');

  const once = completeStep(cobalt(), 'c-followup', TODAY);
  assert.equal(completeStep(once, 'c-followup', TODAY), once);
  const base = cobalt();
  assert.equal(completeStep(base, 'missing-id', TODAY), base);
  const harbor = byId('harbor-pine');
  assert.equal(completeStep(harbor, 'anything', TODAY), harbor);

  const firstFollow = stepOf(once, 'cobalt-analytics-follow-up-2026-12-27');
  const second = completeStep(once, firstFollow.id, '2027-01-03');
  const newStep = second.steps.find((step) => !once.steps.some((old) => old.id === step.id));
  assert.notEqual(newStep.id, firstFollow.id);
  assert.equal(newStep.due, '2027-01-10');
});

test('edit step saves trimmed changes and clears a snooze only when the due date changes', () => {
  const original = remindStep(cobalt(), 'c-followup', TODAY);
  const titleOnly = editStep(original, 'c-followup', { title: '  Email Sam a short check-in  ' });
  assert.equal(stepOf(titleOnly, 'c-followup').title, 'Email Sam a short check-in');
  assert.equal(stepOf(titleOnly, 'c-followup').snoozedTo, '2026-12-28');
  assert.equal(stepOf(original, 'c-followup').title, 'Follow up with Sam Okafor about your application');

  const moved = editStep(original, 'c-followup', { title: 'Email Sam', detail: 'New note', due: '2026-12-26' });
  const step = stepOf(moved, 'c-followup');
  assert.equal(step.detail, 'New note');
  assert.equal(step.due, '2026-12-26');
  assert.equal(step.snoozedTo, null);
  assert.equal(stepTiming(step, TODAY).tone, 'overdue');
});

test('edit step rejects bad input with plain messages and changes nothing', () => {
  const base = cobalt();
  assert.throws(() => editStep(base, 'c-followup', { title: '   ' }), /needs a short title/);
  assert.throws(() => editStep(base, 'c-followup', { title: 'x'.repeat(91) }), /90 characters/);
  assert.throws(() => editStep(base, 'c-followup', { title: 'Ok', detail: 'd'.repeat(221) }), /220 characters/);
  assert.throws(() => editStep(base, 'c-followup', { title: 'Ok', due: '2026-02-31' }), /valid due date/);
  assert.throws(() => editStep(base, 'c-followup', { title: 'Ok', due: '' }), /valid due date/);
  const northstar = byId('northstar-health');
  assert.throws(() => editStep(northstar, 'n-interview', { due: '2026-12-30' }), /Pick a prep due date before the interview on Wed, Dec 30/);
  assert.throws(() => editStep(northstar, 'n-interview', { due: '2027-01-02' }), /before the interview/);
  assert.equal(stepOf(editStep(northstar, 'n-interview', { due: '2026-12-28' }), 'n-interview').due, '2026-12-28');
  const same = editStep(base, 'c-followup', { title: base.steps[0].title, detail: base.steps[0].detail, due: '2026-12-23' });
  assert.equal(same, base);
  assert.equal(editStep(base, 'no-such-step', { title: 'New' }), base);
  const cleared = editStep(base, 'c-followup', { title: 'Short title', detail: '' });
  assert.equal(stepOf(cleared, 'c-followup').detail, '');
});

test('explanations state the reason and the priority rule in plain words', () => {
  const overdue = explainStep(stepOf(cobalt(), 'c-followup'), cobalt(), STUDENT, TODAY);
  assert.match(overdue, /Wed, Dec 23/);
  assert.match(overdue, /4 days overdue/);
  assert.match(overdue, /comes before everything else/);

  const snoozedApp = remindStep(cobalt(), 'c-followup', TODAY);
  assert.match(explainStep(stepOf(snoozedApp, 'c-followup'), snoozedApp, STUDENT, TODAY), /snoozed this follow-up to Mon, Dec 28/);

  const northstar = byId('northstar-health');
  const interview = explainStep(stepOf(northstar, 'n-interview'), northstar, STUDENT, TODAY);
  assert.match(interview, /Your interview is Wed, Dec 30 at 2:00 PM/);
  assert.match(interview, /Prep is due Tue, Dec 29, before the interview/);
  assert.match(interview, /video call, fictional/);
  assert.match(interview, /Interview prep comes after overdue follow-ups/);

  const sql = explainStep(stepOf(cobalt(), 'c-gap-sql'), cobalt(), STUDENT, TODAY);
  assert.match(sql, /Working level in SQL/);
  assert.match(sql, /does not list this skill yet/);
  assert.match(sql, /not a hiring probability/);

  const data = explainStep(stepOf(cobalt(), 'c-gap-data'), cobalt(), STUDENT, TODAY);
  assert.match(data, /Data analysis/);
  assert.match(data, /Basic level/);

  const summit = byId('summit-grid');
  assert.match(explainStep(stepOf(summit, 's-followup'), summit, STUDENT, TODAY), /keeps this application active/);

  const brightwave = byId('brightwave-studio');
  assert.match(explainStep(stepOf(brightwave, 'b-apply'), brightwave, STUDENT, TODAY), /date or a decision \(Wed, Dec 30\)/);
});

test('every skill gap on an open application has a concrete prep step', () => {
  for (const application of DEMO_APPS.filter((item) => item.status !== 'closed')) {
    const gaps = matchApplication(application, STUDENT).items.filter((item) => item.gap);
    for (const gap of gaps) {
      const step = application.steps.find(
        (item) => item.type === 'gap' && item.status !== 'done' && String(item.skill).toLowerCase() === gap.name.toLowerCase(),
      );
      assert.ok(step, `${application.id} is missing a prep step for ${gap.name}`);
      assert.match(step.title, /^(Practice|Sketch)/);
      assert.ok(step.detail.length > 20, `${application.id} prep step for ${gap.name} needs a concrete detail`);
    }
  }
});

test('status tabs count each made-up application once', () => {
  assert.deepEqual(statusCounts(DEMO_APPS), { all: 6, saved: 1, applied: 2, interviewing: 1, offer: 1, closed: 1 });
});

test('status labels use the Job Tracker wording: Hired and Declined', () => {
  // Tab order matches the tracker tabs: All, Saved, Applied, Interviewing, Hired, Declined.
  assert.deepEqual(
    app.STATUS_ORDER.map((id) => STATUS_META[id].label),
    ['Saved', 'Applied', 'Interviewing', 'Hired', 'Declined'],
  );
  // Internal keys stay 'offer' and 'closed' so saved data keeps working.
  assert.deepEqual(Object.keys(STATUS_META), ['saved', 'applied', 'interviewing', 'offer', 'closed']);
  assert.equal(STATUS_META.offer.label, 'Hired');
  assert.equal(STATUS_META.closed.label, 'Declined');
});

test('date updated is the latest applied/saved day or completed step', () => {
  assert.equal(updatedOn(cobalt()), '2026-12-10');
  assert.equal(updatedOn(byId('brightwave-studio')), '2026-12-21');
  assert.equal(updatedOn(byId('harbor-pine')), '2026-11-28');
  assert.equal(updatedOn(completeStep(cobalt(), 'c-followup', TODAY)), TODAY);
  // Snoozing or editing does not change the date updated; only a completed step does.
  assert.equal(updatedOn(remindStep(cobalt(), 'c-followup', TODAY)), '2026-12-10');
  assert.equal(updatedOn(editStep(cobalt(), 'c-followup', { title: 'Send a short note to Sam' })), '2026-12-10');
});

test('filters combine status, follow-up bucket and search', () => {
  const ids = (filters) => filterApplications(DEMO_APPS, filters, TODAY).map((item) => item.id);
  assert.deepEqual(ids({ status: 'applied' }), ['cobalt-analytics', 'summit-grid']);
  assert.deepEqual(ids({ status: 'closed' }), ['harbor-pine']);
  assert.deepEqual(ids({ followUp: 'overdue' }), ['cobalt-analytics']);
  assert.deepEqual(ids({ followUp: 'soon' }), ['northstar-health', 'summit-grid']);
  assert.deepEqual(ids({ followUp: 'later' }), []);
  assert.deepEqual(ids({ followUp: 'none' }), ['brightwave-studio', 'lumen-labs', 'harbor-pine']);
  assert.deepEqual(ids({ search: 'design' }), ['brightwave-studio']);
  assert.deepEqual(ids({ search: '  NORTHSTAR ' }), ['northstar-health']);
  assert.deepEqual(ids({ search: 'remote' }), ['northstar-health', 'lumen-labs']);
  assert.deepEqual(ids({ search: 'zzz' }), []);
  assert.deepEqual(ids({ status: 'applied', followUp: 'soon' }), ['summit-grid']);
  assert.deepEqual(ids({ status: 'applied', followUp: 'soon', search: 'cobalt' }), []);
});

test('follow-up bucket follows snooze and completion', () => {
  assert.equal(followUpBucket(cobalt(), TODAY), 'overdue');
  assert.equal(followUpBucket(byId('lumen-labs'), TODAY), 'none');
  assert.equal(followUpBucket(byId('harbor-pine'), TODAY), 'none');
  assert.equal(followUpBucket(remindStep(cobalt(), 'c-followup', TODAY), TODAY), 'soon');
  assert.equal(followUpBucket(completeStep(cobalt(), 'c-followup', TODAY), TODAY), 'soon');
});

test('job list sorting: next step priority, newest applied, company A-Z', () => {
  const ids = (sort) => sortApplications(DEMO_APPS, sort, TODAY).map((item) => item.id);
  assert.deepEqual(ids('priority'), ['cobalt-analytics', 'northstar-health', 'brightwave-studio', 'lumen-labs', 'summit-grid', 'harbor-pine']);
  assert.deepEqual(ids('applied'), ['cobalt-analytics', 'summit-grid', 'northstar-health', 'harbor-pine', 'lumen-labs', 'brightwave-studio']);
  assert.deepEqual(ids('company'), ['brightwave-studio', 'cobalt-analytics', 'harbor-pine', 'lumen-labs', 'northstar-health', 'summit-grid']);
  assert.deepEqual(DEMO_APPS.map((item) => item.id), ['northstar-health', 'brightwave-studio', 'cobalt-analytics', 'summit-grid', 'lumen-labs', 'harbor-pine']);
});

test('demo data is consistent and clearly fictional', () => {
  const ids = new Set();
  for (const application of DEMO_APPS) {
    assert.equal(ids.has(application.id), false);
    ids.add(application.id);
    assert.ok(STATUS_META[application.status], `unknown status on ${application.id}`);
    assert.ok(application.requiredSkills.length > 0);
    assert.ok(application.contact?.name);
    for (const field of ['savedOn', 'appliedOn']) {
      if (application[field] !== null) assert.ok(isIsoDate(application[field]), `${application.id}.${field}`);
    }
    const stepIds = new Set();
    for (const step of application.steps) {
      assert.ok(STEP_TYPES[step.type], `unknown step type on ${application.id}`);
      assert.ok(isIsoDate(step.due), `${step.id} needs a valid due date`);
      if (step.interviewDate) {
        assert.ok(isIsoDate(step.interviewDate), `${step.id} needs a valid interview date`);
        assert.ok(step.interviewDate > step.due, `${step.id} prep should be due before the interview`);
      }
      if (isThankYouNote(step)) {
        const day = interviewDay(application);
        assert.ok(day, `${step.id} needs an interview on its job`);
        assert.ok(step.due > day, `${step.id} thank-you note should be due after the interview`);
      }
      assert.equal(stepIds.has(step.id), false);
      stepIds.add(step.id);
      assert.ok(step.title.length > 4 && step.title.length <= 90);
      if (step.type === 'gap') {
        assert.ok(typeof step.skill === 'string' && step.skill.length > 0, `${step.id} needs a skill`);
        const required = application.requiredSkills.map((item) => item.name.toLowerCase());
        assert.ok(required.includes(step.skill.toLowerCase()), `${step.id} targets a skill the role asks for`);
      }
      assert.ok(Number.isInteger(step.skill ? 2 : 2) && SKILL_LEVELS[2] === 'Working');
    }
    if (application.status === 'closed') {
      assert.equal(sortSteps(application.steps, TODAY).length, 0);
    } else {
      assert.ok(sortSteps(application.steps, TODAY).length > 0, `${application.id} needs open steps`);
    }
  }
});

test('demo dates shift together near today on a clean load and keep their relative timing', () => {
  assert.equal(DEMO_DATE, '2026-12-27');
  assert.deepEqual(demoAppsFor(DEMO_DATE), DEMO_APPS);
  assert.notEqual(demoAppsFor(DEMO_DATE), DEMO_APPS);

  const snapshot = structuredClone(DEMO_APPS);
  const later = '2027-02-10';
  const offset = diffInDays(DEMO_DATE, later);
  const shifted = demoAppsFor(later);
  assert.deepEqual(DEMO_APPS, snapshot, 'shifting must not change DEMO_APPS');

  // The same jobs and steps remain, and every date moves by the same offset.
  assert.deepEqual(shifted.map((app) => app.id), DEMO_APPS.map((app) => app.id));
  const shiftedCobalt = shifted.find((app) => app.id === 'cobalt-analytics');
  const shiftedBrightwave = shifted.find((app) => app.id === 'brightwave-studio');
  const shiftedNorthstar = shifted.find((app) => app.id === 'northstar-health');
  assert.equal(stepOf(shiftedCobalt, 'c-followup').due, addDays('2026-12-23', offset));
  assert.equal(stepOf(shiftedCobalt, 'c-followup').snoozedTo, null);
  assert.equal(stepOf(shiftedCobalt, 'c-followup').doneOn, null);
  assert.equal('interviewDate' in stepOf(shiftedCobalt, 'c-followup'), false);
  assert.equal(stepOf(shiftedNorthstar, 'n-interview').due, addDays('2026-12-29', offset));
  assert.equal(stepOf(shiftedNorthstar, 'n-interview').interviewDate, addDays('2026-12-30', offset));
  assert.equal(stepOf(shiftedNorthstar, 'n-followup').due, addDays('2026-12-31', offset));
  assert.equal(stepOf(shiftedNorthstar, 'n-followup').due, addDays(stepOf(shiftedNorthstar, 'n-interview').interviewDate, 1));
  assert.equal(shiftedBrightwave.savedOn, addDays('2026-12-21', offset));
  assert.equal(shiftedBrightwave.appliedOn, null);

  // The plan keeps the same order, totals, badges and time plans near the new today.
  const plan = buildActionPlan(shifted, later);
  assert.deepEqual(
    plan.items.map(({ app: itemApp, step }) => `${itemApp.id}/${step.id}`),
    ['northstar-health/n-interview', 'cobalt-analytics/c-followup', 'brightwave-studio/b-apply'],
  );
  assert.equal(plan.totalMinutes, 85);
  assert.equal(plan.candidateCount, 10);
  assert.deepEqual(plan.items.map((item) => item.timing.badge), ['Due in 2 days', 'Overdue by 4 days', 'Due in 3 days']);
  assert.equal(
    plan.items[0].reason,
    `Prep due ${formatWeekdayDate(addDays('2026-12-29', offset))} for the interview on ${formatWeekdayDate(addDays('2026-12-30', offset))} at 2:00 PM.`,
  );
  assert.equal(
    plan.items[1].reason,
    `Flexible follow-up reminder from ${formatWeekdayDate(addDays('2026-12-23', offset))}; now overdue.`,
  );
  const timed = buildActionPlan(shifted, later, PLAN_SIZE, 30);
  assert.deepEqual(timed.items.map(({ step }) => step.id), ['c-followup', 's-followup']);
  assert.equal(timed.totalMinutes, 20);

  // Earlier dates shift backward the same way, and an invalid today is safe.
  const earlier = '2026-12-20';
  const back = demoAppsFor(earlier);
  assert.equal(stepOf(back.find((app) => app.id === 'cobalt-analytics'), 'c-followup').due, '2026-12-16');
  assert.deepEqual(
    buildActionPlan(back, earlier).items.map(({ step }) => step.id),
    ['n-interview', 'c-followup', 'b-apply'],
  );
  assert.deepEqual(demoAppsFor('not-a-date'), DEMO_APPS);
});

test('Done today counts steps marked done on that day across all jobs', () => {
  assert.equal(countDoneToday(DEMO_APPS, TODAY), 0);
  const cobaltDone = completeStep(cobalt(), 'c-followup', TODAY);
  // One done step; the new suggested follow-up is open and adds no count.
  assert.equal(countDoneToday([cobaltDone], TODAY), 1);
  // A step done on another day does not count, and an open step is ignored even with a doneOn date.
  assert.equal(countDoneToday([completeStep(cobalt(), 'c-followup', addDays(TODAY, -1))], TODAY), 0);
  const openWithDoneOn = { ...cobalt(), steps: [{ ...stepOf(cobalt(), 'c-gap-sql'), doneOn: TODAY }] };
  assert.equal(countDoneToday([openWithDoneOn], TODAY), 0);
  // Counts add across jobs, including a hired job. Repeat done and a snooze add nothing.
  const lumenDone = completeStep(byId('lumen-labs'), 'l-offer', TODAY);
  assert.equal(countDoneToday([cobaltDone, lumenDone], TODAY), 2);
  assert.equal(countDoneToday([completeStep(cobaltDone, 'c-followup', TODAY)], TODAY), 1);
  assert.equal(countDoneToday([remindStep(cobalt(), 'c-followup', TODAY)], TODAY), 0);
});

test('estimated minutes come from the title or a fixed default per step type', () => {
  assert.deepEqual(ESTIMATED_MINUTES, { interview: 45, task: 30, 'follow-up': 10, gap: 20 });
  assert.equal(estimateMinutes(stepOf(cobalt(), 'c-followup')), 10);
  assert.equal(estimateMinutes(stepOf(byId('northstar-health'), 'n-interview')), 45);
  assert.equal(estimateMinutes(stepOf(byId('brightwave-studio'), 'b-apply')), 30);
  assert.equal(estimateMinutes(stepOf(cobalt(), 'c-gap-sql')), 20);
  assert.equal(estimateMinutes(stepOf(cobalt(), 'c-gap-data')), 25);
  assert.equal(estimateMinutes({ type: 'gap', title: 'Sketch a clickable prototype' }), 20);
  assert.equal(estimateMinutes({ type: 'interview', title: 'Practice for 5 minutes' }), 5);
  assert.equal(estimateMinutes({ type: 'task', title: 'Read for 999 minutes' }), 30);
  assert.equal(estimateMinutes({ type: 'mystery', title: 'Other' }), 15);
  assert.equal(estimateMinutes(null), 15);
});

test('Today’s top 3 ranks an overdue follow-up before future dated steps and skips hired and declined jobs', () => {
  const snapshot = structuredClone(DEMO_APPS);
  const plan = buildActionPlan(DEMO_APPS, TODAY);
  assert.deepEqual(DEMO_APPS, snapshot, 'building the plan must not change the apps');
  assert.deepEqual(
    plan.items.map(({ app: itemApp, step }) => `${itemApp.id}/${step.id}`),
    ['northstar-health/n-interview', 'cobalt-analytics/c-followup', 'brightwave-studio/b-apply'],
  );
  assert.equal(plan.items.length, PLAN_SIZE);
  assert.equal(plan.totalMinutes, 85);
  assert.equal(plan.candidateCount, 10);
  assert.equal(plan.items.some(({ step }) => step.id === 'n-followup'), false);
  assert.deepEqual(plan.items.map((item) => item.timing.badge), ['Due in 2 days', 'Overdue by 4 days', 'Due in 3 days']);
  assert.deepEqual(plan.items.map((item) => item.minutes), [45, 10, 30]);
  const interviewStep = stepOf(byId('northstar-health'), 'n-interview');
  assert.equal(interviewStep.due, '2026-12-29');
  assert.equal(interviewStep.interviewDate, '2026-12-30');
  assert.equal(plan.items[0].reason, 'Prep due Tue, Dec 29 for the interview on Wed, Dec 30 at 2:00 PM.');
  assert.ok(plan.items.every((item) => item.reason.length > 10));
  assert.equal(plan.items.some(({ app: itemApp }) => ['lumen-labs', 'harbor-pine'].includes(itemApp.id)), false);
});

test('Northstar thank-you note is due after the interview and legacy data is fixed safely', () => {
  const northstar = byId('northstar-health');
  const note = stepOf(northstar, 'n-followup');
  const interview = stepOf(northstar, 'n-interview');
  assert.equal(isThankYouNote(note), true);
  assert.equal(note.thankYou, true);
  assert.equal(interviewDay(northstar), '2026-12-30');
  assert.equal(note.due, '2026-12-31');
  assert.equal(note.due, addDays(interview.interviewDate, 1));
  assert.equal(planReason(note, TODAY), 'Flexible follow-up reminder for Thu, Dec 31.');

  // Editing the note never schedules it on or before the interview day.
  assert.throws(() => editStep(northstar, 'n-followup', { due: '2026-12-30' }), /Pick a date after the interview on Wed, Dec 30/);
  assert.throws(() => editStep(northstar, 'n-followup', { due: '2026-12-29' }), /after the interview on Wed, Dec 30/);
  const later = editStep(northstar, 'n-followup', { due: '2027-01-08', title: 'Send a thank-you note and ask about next steps' });
  assert.equal(stepOf(later, 'n-followup').due, '2027-01-08');
  // A saved edit with a later date is kept by normalization.
  const kept = normalizeApps([later])[0];
  assert.equal(stepOf(kept, 'n-followup').due, '2027-01-08');
  assert.equal(stepOf(kept, 'n-followup').title, 'Send a thank-you note and ask about next steps');

  // Legacy saved fixture: the note was due the day before the interview.
  const legacy = {
    ...northstar,
    steps: northstar.steps.map((step) =>
      step.id === 'n-followup' ? { ...step, due: '2026-12-29', detail: 'My saved note' } : step,
    ),
  };
  const snapshot = structuredClone(legacy);
  const fixed = normalizeApps([legacy])[0];
  assert.deepEqual(legacy, snapshot, 'normalizing must not change the input');
  assert.equal(stepOf(fixed, 'n-followup').due, '2026-12-31');
  assert.equal(stepOf(fixed, 'n-followup').detail, 'My saved note');
  assert.equal(stepOf(fixed, 'n-followup').snoozedTo, null);
  assert.equal(stepOf(fixed, 'n-followup').thankYou, true);
  // The plan keeps the legacy note out until the interview day has passed.
  const legacyPlan = buildActionPlan([legacy], TODAY, 10);
  assert.equal(legacyPlan.items.some(({ step }) => step.id === 'n-followup'), false);
  assert.equal(buildActionPlan([legacy], '2026-12-30', 20).items.some(({ step }) => step.id === 'n-followup'), false);
  const legacyAfter = buildActionPlan([legacy], '2026-12-31', 20).items.find(({ step }) => step.id === 'n-followup');
  assert.equal(legacyAfter.timing.effectiveDue, '2026-12-31');
  assert.equal(legacyAfter.reason, 'Flexible follow-up reminder for Thu, Dec 31.');

  // Older fixture with no separate interviewDate uses the interview due date.
  const oldShape = {
    ...northstar,
    steps: northstar.steps.map((step) => {
      if (step.id === 'n-interview') return { id: step.id, type: step.type, title: step.title, due: '2026-12-30', status: 'open' };
      if (step.id === 'n-followup') return { ...step, due: '2026-12-29' };
      return step;
    }),
  };
  assert.equal(interviewDay(oldShape), '2026-12-30');
  assert.equal(stepOf(normalizeApps([oldShape])[0], 'n-followup').due, '2026-12-31');

  // Apps without an interview and done notes stay unchanged.
  assert.equal(normalizeApps([cobalt()])[0], cobalt());
  const doneNote = { ...legacy, steps: legacy.steps.map((step) => (step.id === 'n-followup' ? { ...step, status: 'done', doneOn: '2026-12-28' } : step)) };
  assert.equal(normalizeApps([doneNote])[0], doneNote);
  assert.deepEqual(normalizeApps([]), []);
  // Demo data and shifted demo data keep the note after the interview.
  const shifted = demoAppsFor('2027-02-10').find((item) => item.id === 'northstar-health');
  assert.equal(stepOf(shifted, 'n-followup').due, addDays(stepOf(shifted, 'n-interview').interviewDate, 1));
});

test('thank-you note stays out of the plan and cannot be marked done until the interview day has passed', () => {
  const northstar = byId('northstar-health');
  const note = stepOf(northstar, 'n-followup');
  const dayBefore = '2026-12-29';
  const interviewDayIso = '2026-12-30';
  const dayAfter = '2026-12-31';

  assert.equal(isThankYouNoteLocked(northstar, note, TODAY), true);
  assert.equal(isThankYouNoteLocked(northstar, note, dayBefore), true);
  assert.equal(isThankYouNoteLocked(northstar, note, interviewDayIso), true);
  assert.equal(isThankYouNoteLocked(northstar, note, dayAfter), false);
  // Only thank-you notes on a job with an interview are locked.
  assert.equal(isThankYouNoteLocked(northstar, stepOf(northstar, 'n-interview'), TODAY), false);
  assert.equal(isThankYouNoteLocked(cobalt(), stepOf(cobalt(), 'c-followup'), TODAY), false);
  const noInterview = { ...northstar, steps: northstar.steps.filter((step) => step.type !== 'interview') };
  assert.equal(isThankYouNoteLocked(noInterview, note, TODAY), false);

  // The note is not a plan candidate before or on the interview day, and is one the day after.
  assert.equal(isPlanCandidate(northstar, note, TODAY), false);
  assert.equal(isPlanCandidate(northstar, note, dayBefore), false);
  assert.equal(isPlanCandidate(northstar, note, interviewDayIso), false);
  assert.equal(isPlanCandidate(northstar, note, dayAfter), true);
  // Every plan keeps the note out: Any time, every time choice, plan size 3 or 20.
  for (const day of [TODAY, dayBefore, interviewDayIso]) {
    for (const minutes of [0, ...PLAN_TIME_OPTIONS]) {
      for (const limit of [PLAN_SIZE, 20]) {
        const plan = buildActionPlan(DEMO_APPS, day, limit, minutes);
        assert.equal(plan.items.some(({ step }) => step.id === 'n-followup'), false, `${day} ${minutes} min limit ${limit}`);
        assert.equal(plan.candidateCount, 10, `${day} ${minutes} min limit ${limit} candidate count`);
      }
    }
  }
  const afterPlan = buildActionPlan(DEMO_APPS, dayAfter, 20);
  const afterItem = afterPlan.items.find(({ step }) => step.id === 'n-followup');
  assert.ok(afterItem, 'the thank-you note should return to the plan after the interview day');
  assert.equal(afterItem.timing.tone, 'today');
  assert.equal(afterItem.timing.badge, 'Due today');
  assert.equal(afterItem.reason, 'Flexible follow-up reminder for Thu, Dec 31.');
  // The note still appears in the job’s Next steps list while it waits.
  assert.ok(sortSteps(northstar.steps, TODAY).some((step) => step.id === 'n-followup'));

  // After prep is done, the row’s Next step and row sorting skip the waiting note.
  const prepDone = completeStep(northstar, 'n-interview', TODAY);
  assert.equal(stepOf(prepDone, 'n-interview').status, 'done');
  assert.deepEqual(sortSteps(prepDone.steps, TODAY).map((step) => step.id), ['n-followup', 'n-gap-sql']);
  assert.equal(topOpenStep(prepDone, TODAY).id, 'n-gap-sql');
  assert.equal(topOpenStep(prepDone, dayBefore).id, 'n-gap-sql');
  assert.equal(topOpenStep(prepDone, interviewDayIso).id, 'n-gap-sql');
  assert.equal(topOpenStep(prepDone, dayAfter).id, 'n-followup');
  const noteOnly = { ...northstar, steps: [{ ...note }, { ...stepOf(northstar, 'n-interview'), status: 'done', doneOn: TODAY }] };
  assert.equal(topOpenStep(noteOnly, TODAY), null);
  assert.equal(topOpenStep(noteOnly, dayAfter).id, 'n-followup');
  const gapToday = {
    id: 'gap-today',
    company: 'Zeta Co',
    role: 'Intern',
    status: 'applied',
    requiredSkills: [],
    steps: [{ id: 'g', type: 'gap', skill: 'SQL', title: 'Practice SQL for 20 minutes', due: TODAY, status: 'open', doneOn: null, snoozedTo: null }],
  };
  assert.deepEqual(
    sortApplications([prepDone, gapToday], 'priority', TODAY).map((item) => item.id),
    ['gap-today', 'northstar-health'],
  );

  // Mark done is blocked before and on the interview day, then works the day after.
  assert.equal(completeStep(northstar, 'n-followup', TODAY), northstar);
  assert.equal(completeStep(northstar, 'n-followup', dayBefore), northstar);
  assert.equal(completeStep(northstar, 'n-followup', interviewDayIso), northstar);
  const completed = completeStep(northstar, 'n-followup', dayAfter);
  assert.equal(stepOf(completed, 'n-followup').status, 'done');
  assert.equal(stepOf(completed, 'n-followup').doneOn, dayAfter);

  // Renaming the note keeps the marker, so it stays locked until the interview day passes.
  const renamed = editStep(northstar, 'n-followup', { title: 'Thank Jordan for the interview' });
  const renamedNote = stepOf(renamed, 'n-followup');
  assert.equal(renamedNote.thankYou, true);
  assert.equal(isThankYouNoteLocked(renamed, renamedNote, TODAY), true);
  assert.equal(completeStep(renamed, 'n-followup', TODAY), renamed);
  assert.equal(buildActionPlan([renamed], TODAY, 20).items.some(({ step }) => step.id === 'n-followup'), false);
  assert.equal(stepOf(completeStep(renamed, 'n-followup', dayAfter), 'n-followup').status, 'done');

  // The explanation says the note waits, and the generic follow-up text returns later.
  assert.match(explainStep(note, northstar, STUDENT, TODAY), /Send this thank-you note after your interview on Wed, Dec 30/);
  assert.match(explainStep(note, northstar, STUDENT, TODAY), /stays out of today’s plan/);
  assert.doesNotMatch(explainStep(note, northstar, STUDENT, dayAfter), /Send this thank-you note after/);
});

test('plan for the time I have picks the highest-ranked steps that fit within 15, 30, 45 or 60 minutes', () => {
  assert.deepEqual(PLAN_TIME_OPTIONS, [15, 30, 45, 60]);
  const planFor = (minutes, limit = PLAN_SIZE) => buildActionPlan(DEMO_APPS, TODAY, limit, minutes);
  const ids = (plan) => plan.items.map(({ app: itemApp, step }) => `${itemApp.id}/${step.id}`);
  assert.deepEqual(planFor(0), buildActionPlan(DEMO_APPS, TODAY));

  const p15 = planFor(15);
  assert.deepEqual(ids(p15), ['cobalt-analytics/c-followup']);
  assert.equal(p15.totalMinutes, 10);
  assert.equal(p15.candidateCount, 10);
  assert.equal(p15.omittedUrgent.step.id, 'n-interview');

  // The thank-you note waits until after the interview, so 30 min holds two follow-ups.
  const p30 = planFor(30);
  assert.deepEqual(ids(p30), [
    'cobalt-analytics/c-followup',
    'summit-grid/s-followup',
  ]);
  assert.equal(p30.totalMinutes, 20);
  assert.equal(p30.candidateCount, 10);
  assert.equal(p30.items.some(({ step }) => step.id === 'n-followup'), false);
  assert.equal(p30.omittedUrgent.step.id, 'n-interview');

  // The 45-minute interview prep is first and fits on its own in a 45-minute plan.
  const p45 = planFor(45);
  assert.deepEqual(ids(p45), ['northstar-health/n-interview']);
  assert.equal(p45.totalMinutes, 45);
  assert.equal(p45.omittedUrgent, null);

  // In 60 minutes, the prep and Cobalt's follow-up fit; the next step is too long to add.
  const p60 = planFor(60);
  assert.deepEqual(ids(p60), [
    'northstar-health/n-interview',
    'cobalt-analytics/c-followup',
  ]);
  assert.equal(p60.totalMinutes, 55);
  assert.equal(p60.items.length, 2);
  assert.equal(p60.omittedUrgent, null);
  // A fourth item is allowed with a higher limit, but no remaining step fits in 5 minutes.
  const p60Four = planFor(60, 4);
  assert.deepEqual(ids(p60Four), ids(p60));
  assert.equal(p60Four.totalMinutes, 55);

  for (const minutes of PLAN_TIME_OPTIONS) {
    const plan = planFor(minutes);
    assert.ok(plan.totalMinutes <= minutes);
    assert.equal(plan.totalMinutes, plan.items.reduce((sum, item) => sum + item.minutes, 0));
    assert.ok(plan.items.length <= PLAN_SIZE);
  }
});

test('Time I have pills match the time choices and Any time', async () => {
  const html = await readFile(new URL('../index.html', import.meta.url), 'utf8');
  const pills = [...html.matchAll(/<button[^>]*data-plan-minutes="(\d+)"[^>]*>([^<]+)<\/button>/g)]
    .map((match) => [Number(match[1]), match[2].trim()]);
  assert.deepEqual(pills, [[0, 'Any time'], [15, '15 min'], [30, '30 min'], [45, '45 min'], [60, '60 min']]);
  assert.ok(html.includes('role="group" aria-labelledby="plan-time-label"'));
  assert.equal(html.includes('<select id="plan-time"'), false);
});

test('plan time skips steps that do not fit and handles empty fits and title minute estimates', () => {
  const makeApp = (id, company, step) => ({
    id,
    company,
    role: 'Intern',
    status: 'applied',
    savedOn: '2026-12-01',
    appliedOn: '2026-12-02',
    requiredSkills: [],
    steps: [step],
  });
  const step = (id, type, due, title) => ({ id, type, title, detail: '', due, status: 'open', doneOn: null, snoozedTo: null });
  const task = makeApp('a', 'Alpha', step('task-large', 'task', addDays(TODAY, 1), 'Finish big task'));
  const follow = makeApp('b', 'Beta', step('follow-small', 'follow-up', addDays(TODAY, -1), 'Send a short follow-up'));
  const gap = makeApp('c', 'Gamma', step('gap-25', 'gap', addDays(TODAY, 1), 'Practice SQL for 25 minutes'));
  const ids = (plan) => plan.items.map(({ step: itemStep }) => itemStep.id);

  // Rank order is task (30), follow-up (10), gap (25). A 15-minute plan skips the 30-minute task.
  const tight = buildActionPlan([task, follow, gap], TODAY, 3, 15);
  assert.deepEqual(ids(tight), ['follow-small']);
  assert.equal(tight.totalMinutes, 10);
  const full = buildActionPlan([task, follow, gap], TODAY, 3, 30);
  assert.deepEqual(ids(full), ['task-large']);
  assert.equal(full.totalMinutes, 30);

  // The gap estimate comes from its title (25), so 20 minutes does not fit and 25 does.
  const gapOnly20 = buildActionPlan([gap], TODAY, 3, 20);
  assert.deepEqual(gapOnly20.items, []);
  assert.equal(gapOnly20.totalMinutes, 0);
  assert.equal(gapOnly20.candidateCount, 1);
  assert.equal(gapOnly20.shortestMinutes, 25);
  assert.equal(buildActionPlan([gap], TODAY, 3, 25).totalMinutes, 25);
});

test('no-fit time plan reports the shortest step and the next time choice that fits', () => {
  const makeApp = (title) => ({
    id: 'a',
    company: 'Alpha',
    role: 'Intern',
    status: 'applied',
    savedOn: '2026-12-01',
    appliedOn: '2026-12-02',
    requiredSkills: [],
    steps: [{ id: 's', type: 'task', title, detail: '', due: addDays(TODAY, 1), status: 'open', doneOn: null, snoozedTo: null }],
  });

  assert.equal(nextPlanTime(15, 20), 30);
  assert.equal(nextPlanTime(15, 30), 30);
  assert.equal(nextPlanTime(15, 31), 45);
  assert.equal(nextPlanTime(30, 45), 45);
  assert.equal(nextPlanTime(45, 46), 60);
  assert.equal(nextPlanTime(60, 90), 0); // Any time

  const noFit = buildActionPlan([makeApp('Task for 40 minutes')], TODAY, PLAN_SIZE, 15);
  assert.deepEqual(noFit.items, []);
  assert.equal(noFit.candidateCount, 1);
  assert.equal(noFit.shortestMinutes, 40);
  assert.equal(nextPlanTime(15, noFit.shortestMinutes), 45);

  const tooLong = buildActionPlan([makeApp('Task for 90 minutes')], TODAY, PLAN_SIZE, 15);
  assert.equal(tooLong.shortestMinutes, 90);
  assert.equal(nextPlanTime(15, tooLong.shortestMinutes), 0);

  // A fitting plan also reports its shortest candidate, and an empty plan reports 0.
  assert.equal(buildActionPlan(DEMO_APPS, TODAY, PLAN_SIZE, 15).shortestMinutes, 10);
  assert.equal(buildActionPlan([], TODAY).shortestMinutes, 0);
});

test('time plan flags the highest-priority urgent step left out and keeps ranking and cap', () => {
  const makeApp = (id, company, step) => ({
    id,
    company,
    role: 'Intern',
    status: 'applied',
    savedOn: '2026-12-01',
    appliedOn: '2026-12-02',
    requiredSkills: [],
    steps: [step],
  });
  const makeStep = (id, type, due, title) => ({ id, type, title, detail: '', due, status: 'open', doneOn: null, snoozedTo: null });
  const urgentTask = makeApp('u', 'Ursa', makeStep('urgent-task', 'task', addDays(TODAY, 1), 'Finish urgent task for 45 minutes'));
  const shortFollow = makeApp('f', 'Fox', makeStep('short-follow', 'follow-up', addDays(TODAY, -1), 'Send a short follow-up'));
  const shortGap = makeApp('g', 'Gamma', makeStep('short-gap', 'gap', addDays(TODAY, 1), 'Practice SQL for 20 minutes'));

  // Partial fit: the 10-minute follow-up fits in 15 minutes; the 45-minute urgent task is named.
  const partial = buildActionPlan([urgentTask, shortFollow, shortGap], TODAY, 3, 15);
  assert.deepEqual(partial.items.map(({ step }) => step.id), ['short-follow']);
  assert.equal(partial.omittedUrgent.step.id, 'urgent-task');
  assert.equal(partial.omittedUrgent.app.company, 'Ursa');
  assert.equal(partial.omittedUrgent.minutes, 45);
  assert.equal(partial.omittedUrgent.timing.effectiveDue, addDays(TODAY, 1));
  assert.equal(nextPlanTime(15, partial.omittedUrgent.minutes), 45);

  // No fit: the shortest step is 20 minutes, but the urgent 45-minute task is still named.
  const noFit = buildActionPlan([urgentTask, shortGap], TODAY, 3, 15);
  assert.deepEqual(noFit.items, []);
  assert.equal(noFit.shortestMinutes, 20);
  assert.equal(noFit.omittedUrgent.step.id, 'urgent-task');
  assert.equal(noFit.omittedUrgent.minutes, 45);

  // No warning when the urgent step fits or when no urgent step is left out.
  const fits = buildActionPlan([urgentTask, shortFollow], TODAY, 3, 45);
  assert.deepEqual(fits.items.map(({ step }) => step.id), ['urgent-task']);
  assert.equal(fits.omittedUrgent, null);
  assert.equal(buildActionPlan([shortFollow, shortGap], TODAY, 3, 15).omittedUrgent, null);
  assert.equal(buildActionPlan([], TODAY, 3, 15).omittedUrgent, null);

  // The cap stays at 3; the next ranked urgent step is reported when the cap leaves it out.
  const many = ['a', 'b', 'c', 'd'].map((letter, index) =>
    makeApp(`app-${letter}`, `Company ${index}`, makeStep(`urgent-${letter}`, 'task', addDays(TODAY, 1), 'Urgent check for 10 minutes')));
  const capped = buildActionPlan(many, TODAY, PLAN_SIZE, 60);
  assert.deepEqual(capped.items.map(({ step }) => step.id), ['urgent-a', 'urgent-b', 'urgent-c']);
  assert.equal(capped.totalMinutes, 30);
  assert.equal(capped.omittedUrgent.step.id, 'urgent-d');
  assert.equal(capped.omittedUrgent.minutes, 10);
  // A tight budget still ranks by urgency, keeps the cap, and skips steps that do not fit.
  const tight = buildActionPlan(many, TODAY, PLAN_SIZE, 15);
  assert.deepEqual(tight.items.map(({ step }) => step.id), ['urgent-a']);
  assert.equal(tight.omittedUrgent.step.id, 'urgent-b');
  // Any time keeps the same cap and can still report an urgent step left out by the cap.
  assert.equal(buildActionPlan(many, TODAY).omittedUrgent.step.id, 'urgent-d');
  assert.equal(buildActionPlan(DEMO_APPS, TODAY).omittedUrgent, null);
});

test('plan tiers: urgent dated steps within 48h, overdue follow-ups, future dated steps, other reminders, gap prep', () => {
  assert.equal(PLAN_URGENT_DAYS, 2);
  assert.equal(planTier(stepOf(byId('northstar-health'), 'n-interview'), TODAY), 0); // prep due 2 days out, interview in 3 days
  assert.equal(planTier(stepOf(byId('brightwave-studio'), 'b-apply'), TODAY), 2);
  assert.equal(planTier(stepOf(cobalt(), 'c-followup'), TODAY), 1);
  assert.equal(planTier(stepOf(byId('summit-grid'), 's-followup'), TODAY), 3);
  assert.equal(planTier(stepOf(byId('northstar-health'), 'n-followup'), TODAY), 3);
  assert.equal(planTier(stepOf(cobalt(), 'c-gap-sql'), TODAY), 4);

  const makeApp = (id, company, step) => ({
    id,
    company,
    role: 'Intern',
    status: 'applied',
    savedOn: '2026-12-01',
    appliedOn: '2026-12-02',
    requiredSkills: [],
    steps: [step],
  });
  const makeStep = (id, type, due, title = 'Task') => ({ id, type, title, detail: '', due, status: 'open', doneOn: null, snoozedTo: null });
  const planIds = (apps) => buildActionPlan(apps, TODAY, 20).items.map(({ step }) => step.id);

  // Dated tasks and interviews due within 48 hours (including overdue) come first, across both types.
  assert.deepEqual(planIds([
    makeApp('a', 'Alpha', makeStep('overdue-follow', 'follow-up', addDays(TODAY, -5), 'Overdue follow-up')),
    makeApp('b', 'Beta', makeStep('task-in-2d', 'task', addDays(TODAY, 2), 'Task in 2 days')),
    makeApp('c', 'Gamma', makeStep('interview-in-1d', 'interview', addDays(TODAY, 1), 'Interview in 1 day')),
    makeApp('d', 'Delta', makeStep('task-overdue', 'task', addDays(TODAY, -1), 'Overdue task')),
    makeApp('e', 'Epsilon', makeStep('interview-in-3d', 'interview', addDays(TODAY, 3), 'Interview in 3 days')),
  ]), ['task-overdue', 'interview-in-1d', 'task-in-2d', 'overdue-follow', 'interview-in-3d']);

  // A deadline 14 days away does not suppress a past-due follow-up or a nearer hard deadline.
  const precedence = planIds([
    makeApp('z', 'Zeta', makeStep('far-task', 'task', addDays(TODAY, PLAN_HORIZON_DAYS), 'Far deadline task')),
    makeApp('x', 'Xeno', makeStep('far-interview', 'interview', addDays(TODAY, 10), 'Later interview')),
    makeApp('y', 'Yoyo', makeStep('nearer-interview', 'interview', addDays(TODAY, 4), 'Nearer interview')),
    makeApp('w', 'Wren', makeStep('past-follow', 'follow-up', addDays(TODAY, -2), 'Past due follow-up')),
    makeApp('v', 'Vale', makeStep('nearer-task', 'task', addDays(TODAY, 6), 'Nearer task')),
    makeApp('u', 'Ursa', makeStep('reminder-today', 'follow-up', TODAY, 'Reminder today')),
    makeApp('t', 'Tern', makeStep('gap-soon', 'gap', addDays(TODAY, 1), 'Gap soon')),
  ]);
  assert.deepEqual(precedence, ['past-follow', 'nearer-interview', 'nearer-task', 'far-interview', 'far-task', 'reminder-today', 'gap-soon']);
});

test('a step snoozed until tomorrow leaves the plan today and reappears on its snoozed date', () => {
  const snoozed = remindStep(cobalt(), 'c-followup', TODAY);
  assert.equal(stepOf(snoozed, 'c-followup').snoozedTo, '2026-12-28');
  // On the day the snooze is set, tomorrow is still in the future, so the step is hidden.
  assert.equal(buildActionPlan([snoozed], TODAY, 50).items.some(({ step }) => step.id === 'c-followup'), false);
  // Per-job actions and wording still see the snooze.
  assert.match(explainStep(stepOf(snoozed, 'c-followup'), snoozed, STUDENT, TODAY), /snoozed this follow-up to Mon, Dec 28/);
  // On the snoozed date the step is due again and returns to the plan.
  const snoozeDay = '2026-12-28';
  const onSnoozeDay = buildActionPlan([snoozed], snoozeDay, 50);
  const dueItem = onSnoozeDay.items.find(({ step }) => step.id === 'c-followup');
  assert.ok(dueItem, 'the snoozed follow-up should reappear on its snoozed date');
  assert.equal(dueItem.timing.effectiveDue, snoozeDay);
  assert.equal(dueItem.timing.days, 0);
  assert.equal(dueItem.timing.tone, 'today');
  assert.equal(dueItem.timing.badge, 'Due today');
  assert.equal(dueItem.timing.snoozed, true);
  assert.equal(dueItem.tier, 3);
  assert.equal(dueItem.reason, 'Flexible follow-up reminder for Mon, Dec 28.');
  assert.equal(onSnoozeDay.items[0].step.id, 'c-followup');
  // The day after, the snooze has expired: the step is overdue again and back in the overdue tier.
  const expired = buildActionPlan([snoozed], '2026-12-29', 50).items.find(({ step }) => step.id === 'c-followup');
  assert.equal(expired.timing.effectiveDue, '2026-12-23');
  assert.equal(expired.timing.tone, 'overdue');
  assert.equal(expired.tier, 1);
  assert.match(expired.reason, /now overdue/);
  // Building the plan never changes the stored snooze.
  assert.equal(stepOf(snoozed, 'c-followup').snoozedTo, '2026-12-28');
});

test('plan excludes done, future-snoozed, far-future and inactive steps; past snoozes count again', () => {
  const base = cobalt();
  const candidateIds = (apps) => buildActionPlan(apps, TODAY, 50).items.map(({ step }) => step.id);

  const done = completeStep(base, 'c-followup', TODAY);
  assert.equal(candidateIds([done]).includes('c-followup'), false);
  assert.ok(candidateIds([done]).includes('cobalt-analytics-follow-up-2026-12-27'));

  // Tomorrow's snooze is covered by the exact-date test; a longer future snooze is hidden too.
  const snoozedFiveDays = remindStep(base, 'c-followup', TODAY, 5);
  assert.equal(candidateIds([snoozedFiveDays]).includes('c-followup'), false);

  const pastSnooze = { ...base, steps: base.steps.map((step) => (step.id === 'c-followup' ? { ...step, snoozedTo: '2026-12-24' } : step)) };
  assert.equal(stepTiming(stepOf(pastSnooze, 'c-followup'), TODAY).snoozed, false);
  assert.equal(isPlanCandidate(pastSnooze, stepOf(pastSnooze, 'c-followup'), TODAY), true);

  const edge = (due) => ({ ...base, steps: [{ id: 'edge', type: 'task', title: 'Edge step', detail: '', due, status: 'open', doneOn: null, snoozedTo: null }] });
  const horizonEdge = edge(addDays(TODAY, PLAN_HORIZON_DAYS));
  assert.equal(isPlanCandidate(horizonEdge, horizonEdge.steps[0], TODAY), true);
  const farEdge = edge(addDays(TODAY, PLAN_HORIZON_DAYS + 1));
  assert.equal(isPlanCandidate(farEdge, farEdge.steps[0], TODAY), false);

  for (const inactive of [byId('lumen-labs'), byId('harbor-pine')]) {
    for (const step of inactive.steps) assert.equal(isPlanCandidate(inactive, step, TODAY), false);
  }
});

test('plan recomputes after remind, edit and completion; snoozes and far-future edits promote the next step', () => {
  const top = (apps) => buildActionPlan(apps, TODAY).items.map(({ app: itemApp, step }) => `${itemApp.id}/${step.id}`);
  const replace = (updated) => DEMO_APPS.map((item) => (item.id === updated.id ? updated : item));

  const reminded = replace(remindStep(cobalt(), 'c-followup', TODAY));
  assert.deepEqual(top(reminded), ['northstar-health/n-interview', 'brightwave-studio/b-apply', 'summit-grid/s-followup']);
  assert.equal(buildActionPlan(reminded, TODAY).totalMinutes, 45 + 30 + 10);

  const interviewDone = replace(completeStep(byId('northstar-health'), 'n-interview', TODAY));
  assert.deepEqual(top(interviewDone), ['cobalt-analytics/c-followup', 'brightwave-studio/b-apply', 'summit-grid/s-followup']);

  const farFuture = replace(editStep(cobalt(), 'c-followup', { due: addDays(TODAY, 60) }));
  assert.deepEqual(top(farFuture), ['northstar-health/n-interview', 'brightwave-studio/b-apply', 'summit-grid/s-followup']);
  assert.equal(buildActionPlan(farFuture, TODAY).totalMinutes, 45 + 30 + 10);

  const todayEdit = replace(editStep(cobalt(), 'c-followup', { due: TODAY }));
  const todayPlan = buildActionPlan(todayEdit, TODAY);
  assert.equal(top(todayEdit)[2], 'cobalt-analytics/c-followup');
  assert.equal(todayPlan.items[2].timing.badge, 'Due today');

  const empty = buildActionPlan([], TODAY);
  assert.deepEqual(empty.items, []);
  assert.equal(empty.totalMinutes, 0);
  assert.equal(empty.candidateCount, 0);
});

test('plan ties are deterministic and do not depend on input order', () => {
  const makeApp = (id, company, role, stepId, title) => ({
    id,
    company,
    role,
    status: 'applied',
    savedOn: '2026-12-01',
    appliedOn: '2026-12-02',
    requiredSkills: [],
    steps: [{ id: stepId, type: 'task', title, detail: '', due: '2026-12-30', status: 'open', doneOn: null, snoozedTo: null }],
  });
  const apps = [
    makeApp('z-app', 'Zeta Co', 'Analyst', 'z-1', 'Send transcript'),
    makeApp('a-app', 'Alpha Co', 'Analyst', 'a-1', 'Send transcript'),
    makeApp('b-app', 'Alpha Co', 'Analyst', 'b-2', 'Send transcript'),
    makeApp('b-app-2', 'Alpha Co', 'Analyst', 'b-1', 'Send transcript'),
  ];
  const forward = buildActionPlan(apps, TODAY, 10).items.map(({ app: itemApp, step }) => `${itemApp.id}/${step.id}`);
  const backward = buildActionPlan([...apps].reverse(), TODAY, 10).items.map(({ app: itemApp, step }) => `${itemApp.id}/${step.id}`);
  assert.deepEqual(forward, ['a-app/a-1', 'b-app-2/b-1', 'b-app/b-2', 'z-app/z-1']);
  assert.deepEqual(backward, forward);
});

test('plan reasons use plain words for scheduled interviews and flexible reminders', () => {
  assert.equal(planReason(stepOf(byId('northstar-health'), 'n-interview'), TODAY), 'Prep due Tue, Dec 29 for the interview on Wed, Dec 30 at 2:00 PM.');
  assert.equal(planReason({ type: 'interview', due: '2026-12-30', time: '2:00 PM' }, TODAY), 'Scheduled interview date: Wed, Dec 30 at 2:00 PM.');
  assert.equal(planReason(stepOf(byId('brightwave-studio'), 'b-apply'), TODAY), 'Dated application task due Wed, Dec 30.');
  assert.equal(planReason(stepOf(cobalt(), 'c-followup'), TODAY), 'Flexible follow-up reminder from Wed, Dec 23; now overdue.');
  assert.equal(planReason(stepOf(byId('northstar-health'), 'n-followup'), TODAY), 'Flexible follow-up reminder for Thu, Dec 31.');
  assert.equal(planReason(stepOf(cobalt(), 'c-gap-sql'), TODAY), 'Flexible skill practice (SQL) due Tue, Dec 29; not a deadline.');
  assert.equal(planReason({ type: 'other', due: '2026-12-29' }, TODAY), 'Open step due Tue, Dec 29.');
});

test('README submission description is 500 characters or fewer, with the live demo URL and no placeholders', async () => {
  const readme = await readFile(new URL('../README.md', import.meta.url), 'utf8');
  const start = '<!-- submission-description:start -->';
  const end = '<!-- submission-description:end -->';
  const from = readme.indexOf(start);
  const to = readme.indexOf(end);
  assert.ok(from !== -1 && to > from, 'README needs the submission-description markers');
  const description = readme.slice(from + start.length, to).replace(/\s+/g, ' ').trim();
  assert.ok(description.length > 0);
  assert.ok(description.length <= 500, `submission description is ${description.length} characters`);
  assert.match(description, /Unofficial prototype with made-up data/);
  assert.ok(description.includes('https://udshah31.github.io/handshake-next-steps/'));
  assert.ok(!description.includes('[demo link]'), 'the demo link placeholder should be replaced by the live URL');
  // The reason is personal text, so the test does not require the [your reason]
  // placeholder. It keeps passing after the user writes their own reason.
});
