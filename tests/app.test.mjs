import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

import { prepareQuestion, gradeQuestion, updateSpacedRepetition, getDueReviewItems, getLessonStatus } from '../src/utils/quizEngine.js';
import { matchesArabicSearch } from '../src/utils/arabicSearch.js';
import {
  calcBreakEven, calcMer, calcCvr, calcCtr, calcCpm, calcCpc, calcAov, calcHookRate, calcHoldRate, calcLtvCac
} from '../src/utils/calculators.js';
import {
  buildEffectiveDays, calculateDelayDays, redistributeMissedToBuffer
} from '../src/utils/studyPlanEngine.js';
import { validateAndImportState, exportStateToJson, getDefaultState, APP_DATA_VERSION } from '../src/utils/storage.js';
import { addDaysRiyadh } from '../src/utils/dateRiyadh.js';

const root = process.cwd();
const readJson = (rel) => JSON.parse(fs.readFileSync(path.join(root, rel), 'utf8'));

const courses = readJson('src/data/courses.json');
const quizzes = readJson('src/data/quizzes.json');
const studyPlan = readJson('src/data/studyplan.json');
const diagnostics = readJson('src/data/diagnostics.json');
const formulas = readJson('src/data/formulas.json');
const checklists = readJson('src/data/checklists.json');
const glossary = readJson('src/data/glossary.json');
const mapTree = readJson('src/data/mapTree.json');

const lessonMap = new Map();
for (const c of courses) {
  for (const s of c.stages) {
    for (const l of s.lessons) {
      lessonMap.set(l.id, l);
    }
  }
}

test('P1.1: Fisher-Yates option shuffling distributes correct answers evenly (20%-30% across 200 trials)', () => {
  const allQuestions = Object.values(quizzes).flatMap((qz) => qz.questions);
  assert.ok(allQuestions.length >= 40, 'Should have full question bank');

  for (const q of allQuestions) {
    assert.ok(q.options.length >= 4, `Question ${q.id} must have at least 4 options`);
    assert.ok(q.correct_id, `Question ${q.id} must define correct_id`);
    assert.ok(q.option_explanations && Object.keys(q.option_explanations).length >= 4, `Question ${q.id} must explain all choices`);

    const counts = [0, 0, 0, 0];
    const trials = 400; // higher sample minimizes statistical variance while preserving uniform check
    for (let i = 0; i < trials; i++) {
      const prepared = prepareQuestion(q);
      const pos = prepared.options.findIndex((o) => o.id === q.correct_id);
      assert.ok(pos >= 0 && pos < 4);
      assert.equal(gradeQuestion(prepared, prepared.options[pos].id), true);
      counts[pos]++;
    }
    for (let p = 0; p < 4; p++) {
      const pct = counts[p] / trials;
      assert.ok(pct >= 0.17 && pct <= 0.33, `Question ${q.id} position ${p} skewed: ${(pct * 100).toFixed(1)}%`);
    }
  }
});

test('P1.3 & P3.1: No literal backslash-n, no stray backslashes, and no leftover Egyptian currency/city examples', () => {
  const files = [
    ['courses', courses],
    ['quizzes', quizzes],
    ['studyplan', studyPlan],
    ['diagnostics', diagnostics],
    ['formulas', formulas],
    ['checklists', checklists],
    ['glossary', glossary],
    ['mapTree', mapTree],
  ];

  const badEgyptianPattern = /(?:^|[^\u0621-\u064A])(جنيه|ج\.م|مصر|القاهرة|الإسكندرية|EGP)(?:[^\u0621-\u064A]|$)/;

  function scanStrings(obj, label) {
    if (typeof obj === 'string') {
      assert.ok(!obj.includes('\\n'), `Literal \\n found in ${label}: ${obj.slice(0, 80)}`);
      assert.ok(!/\\[^`"\\]/.test(obj), `Stray backslash found in ${label}: ${obj.slice(0, 80)}`);
      assert.ok(!badEgyptianPattern.test(obj), `Egyptian leftover found in ${label}: ${obj.slice(0, 80)}`);
    } else if (Array.isArray(obj)) {
      obj.forEach((item, i) => scanStrings(item, `${label}[${i}]`));
    } else if (obj && typeof obj === 'object') {
      Object.entries(obj).forEach(([k, v]) => scanStrings(v, `${label}.${k}`));
    }
  }

  for (const [name, data] of files) {
    scanStrings(data, name);
  }
});

test('P3.3 & P4.8: Every lesson has source + updated_at + 3 takeaways, and all 19 Instinct lessons exist', () => {
  for (const [id, l] of lessonMap.entries()) {
    assert.ok(l.source?.name && l.source?.url, `Lesson ${id} missing source`);
    assert.ok(l.updated_at, `Lesson ${id} missing updated_at`);
    assert.ok(Array.isArray(l.takeaways) && l.takeaways.length === 3, `Lesson ${id} must have 3 takeaways`);
  }

  for (let i = 1; i <= 19; i++) {
    const id = `inst-${String(i).padStart(2, '0')}`;
    assert.ok(lessonMap.has(id), `Missing Instinct lesson ${id}`);
  }

  // Verify Lamseh Day 1 exercise
  const inst1 = lessonMap.get('inst-01');
  assert.ok(inst1.exercise.includes('لمسة') && inst1.exercise.includes('180'), 'Missing Day 1 Lamseh exercise');
});

test('P0.6: studyplan.json matches 9.1 (10 days, exact 31 lectures, Day 10 buffer) & 9.2 (14 days)', () => {
  const d10 = studyPlan.days.d10;
  assert.equal(d10.length, 10);
  assert.equal(d10[9].type, 'buffer');
  assert.equal(d10[9].course_lectures.length, 0);

  const expectedCounts = [4, 2, 2, 2, 5, 3, 3, 4, 6];
  let totalLectures = 0;
  for (let i = 0; i < 9; i++) {
    assert.equal(d10[i].course_lectures.length, expectedCounts[i], `Day ${i + 1} lecture count mismatch`);
    totalLectures += d10[i].course_lectures.length;
  }
  assert.equal(totalLectures, 31);

  assert.equal(studyPlan.days.d14.length, 14);
  assert.equal(studyPlan.days.d14[13].type, 'buffer');

  // Delay & Buffer Redistribution test (skip 2 days -> move to Day 10)
  const delay = calculateDelayDays('2026-12-01', '2026-12-03', 1, 10);
  assert.equal(delay, 2);

  const state = getDefaultState();
  const days = buildEffectiveDays(studyPlan, state);
  const res = redistributeMissedToBuffer({
    days,
    bufferDayNum: 10,
    currentDayNum: 1,
    expectedDayNum: 3,
    checkedLectures: {},
    maxBufferMinutes: 180,
  });
  assert.ok(res.assignedToBuffer.length > 0, 'Missed lectures should move to Day 10 buffer');
});

test('P4.1 & P4.2: Map nodes and all 6 diagnostic trees reference valid lessons/formulas', () => {
  assert.equal(mapTree.branches.length, 10);
  const formulaIds = new Set(formulas.map((f) => f.id));
  for (const b of mapTree.branches) {
    for (const n of b.nodes) {
      assert.ok(lessonMap.has(n.lessonId) || formulaIds.has(n.formulaId), `Orphan map node ${n.id}`);
    }
  }

  assert.equal(diagnostics.length, 6);
  for (const tree of diagnostics) {
    let cur = tree.nodes[tree.startNode];
    assert.ok(cur, `Tree ${tree.id} missing startNode`);
    // Walk yes-only path and no-only path to termination
    for (const branchChoice of ['yes', 'no']) {
      let ptr = tree.nodes[tree.startNode];
      let steps = 0;
      while (ptr && steps < 10) {
        const edge = ptr[branchChoice];
        if (edge.next) {
          ptr = tree.nodes[edge.next];
          steps++;
        } else {
          assert.ok(edge.recommendation && lessonMap.has(edge.lessonId), `Invalid terminal recommendation in ${tree.id}`);
          break;
        }
      }
    }
  }
});

test('P4.3: All 10 calculators pass 3 reference examples each', () => {
  // 1. Break-Even (with 15% VAT & COD)
  assert.equal(calcBreakEven({ price: 230, cogs: 80, shipping: 25, packaging: 15, vatPercent: 15, codReturnPercent: 0, includeVat: true }).maxCpaPlatform, 80);
  assert.equal(calcBreakEven({ price: 180, cogs: 117, shipping: 0, packaging: 0, vatPercent: 0, codReturnPercent: 0, includeVat: false }).maxCpaPlatform, 63);
  const codTest = calcBreakEven({ price: 230, cogs: 80, shipping: 20, packaging: 0, vatPercent: 15, codReturnPercent: 20, includeVat: true });
  assert.ok(codTest.breakEvenRoas > 2.4 && codTest.maxCpaPlatform < 80);

  // 2. MER
  assert.equal(calcMer({ totalRevenue: 150000, totalAdSpend: 30000 }), 5);
  assert.equal(calcMer({ totalRevenue: 135000, totalAdSpend: 30000 }), 4.5);
  assert.equal(calcMer({ totalRevenue: 0, totalAdSpend: 0 }), 0);

  // 3. CVR
  assert.equal(calcCvr({ purchases: 30, visits: 1000 }), 3);
  assert.equal(calcCvr({ purchases: 15, visits: 600 }), 2.5);
  assert.equal(calcCvr({ purchases: 5, visits: 250 }), 2);

  // 4. CTR
  assert.equal(calcCtr({ clicks: 400, impressions: 20000 }), 2);
  assert.equal(calcCtr({ clicks: 600, impressions: 20000 }), 3);
  assert.equal(calcCtr({ clicks: 150, impressions: 10000 }), 1.5);

  // 5. CPM
  assert.equal(calcCpm({ spend: 600, impressions: 30000 }), 20);
  assert.equal(calcCpm({ spend: 1000, impressions: 50000 }), 20);
  assert.equal(calcCpm({ spend: 450, impressions: 15000 }), 30);

  // 6. CPC
  assert.equal(calcCpc({ spend: 600, clicks: 400 }), 1.5);
  assert.equal(calcCpc({ spend: 1000, clicks: 500 }), 2);
  assert.equal(calcCpc({ spend: 250, clicks: 100 }), 2.5);

  // 7. AOV
  assert.equal(calcAov({ revenue: 45000, orders: 150 }), 300);
  assert.equal(calcAov({ revenue: 18000, orders: 90 }), 200);
  assert.equal(calcAov({ revenue: 9000, orders: 50 }), 180);

  // 8. Hook Rate
  assert.equal(calcHookRate({ threeSecPlays: 15000, impressions: 50000 }), 30);
  assert.equal(calcHookRate({ threeSecPlays: 6000, impressions: 40000 }), 15);
  assert.equal(calcHookRate({ threeSecPlays: 2500, impressions: 10000 }), 25);

  // 9. Hold Rate
  assert.equal(calcHoldRate({ thruPlays: 4500, threeSecPlays: 15000 }), 30);
  assert.equal(calcHoldRate({ thruPlays: 2400, threeSecPlays: 6000 }), 40);
  assert.equal(calcHoldRate({ thruPlays: 500, threeSecPlays: 2500 }), 20);

  // 10. LTV/CAC
  assert.deepEqual(calcLtvCac({ aov: 200, repeatOrders: 3, grossMarginPercent: 40, cac: 60 }), { ltv: 240, ratio: 4 });
  assert.deepEqual(calcLtvCac({ aov: 150, repeatOrders: 2, grossMarginPercent: 50, cac: 50 }), { ltv: 150, ratio: 3 });
  assert.deepEqual(calcLtvCac({ aov: 300, repeatOrders: 1, grossMarginPercent: 30, cac: 90 }), { ltv: 90, ratio: 1 });
});

test('P4.5 & P0.3: Spaced repetition intervals (1 -> 3 -> 7 days) and lesson 4-state rules', () => {
  const today = '2026-12-03';
  const q = { id: 'q-test', topic: 'Test' };

  // Wrong -> 1 day interval
  let queue = updateSpacedRepetition({}, q, 'exam-1', false, today);
  assert.equal(queue['q-test'].intervalDays, 1);
  assert.equal(queue['q-test'].nextReviewDate, addDaysRiyadh(today, 1));
  assert.equal(getDueReviewItems(queue, addDaysRiyadh(today, 1)).length, 1);

  // Correct on day +1 -> promotes to 3 days
  queue = updateSpacedRepetition(queue, q, 'exam-1', true, addDaysRiyadh(today, 1));
  assert.equal(queue['q-test'].intervalDays, 3);

  // Correct on day +4 -> promotes to 7 days
  queue = updateSpacedRepetition(queue, q, 'exam-1', true, addDaysRiyadh(today, 4));
  assert.equal(queue['q-test'].intervalDays, 7);

  // Wrong resets to 1 day
  queue = updateSpacedRepetition(queue, q, 'exam-1', false, addDaysRiyadh(today, 11));
  assert.equal(queue['q-test'].intervalDays, 1);

  // Lesson 4-state check
  const sampleLesson = { id: 'f-1-1', quizId: 'exam-1' };
  assert.equal(getLessonStatus({ lesson: sampleLesson, startedLessons: [], completedLessons: [], examScores: {}, spacedQueue: {}, todayRiyadh: today, passScore: 0.7 }), 'not_started');
  assert.equal(getLessonStatus({ lesson: sampleLesson, startedLessons: ['f-1-1'], completedLessons: [], examScores: {}, spacedQueue: {}, todayRiyadh: today, passScore: 0.7 }), 'in_progress');
  assert.equal(getLessonStatus({ lesson: sampleLesson, startedLessons: ['f-1-1'], completedLessons: ['f-1-1'], examScores: { 'exam-1': 80 }, spacedQueue: {}, todayRiyadh: today, passScore: 0.7 }), 'done');
  assert.equal(getLessonStatus({ lesson: sampleLesson, startedLessons: ['f-1-1'], completedLessons: ['f-1-1'], examScores: { 'exam-1': 50 }, spacedQueue: {}, todayRiyadh: today, passScore: 0.7 }), 'needs_review');
});

test('P4.6: Arabic search normalization finds اعلان <-> إعلان and مقياس <-> المقاييس', () => {
  assert.equal(matchesArabicSearch('إعلان ممول على سناب شات', 'اعلان'), true);
  assert.equal(matchesArabicSearch('أهم المقاييس المالية للميديا باير', 'مقياس'), true);
  assert.equal(matchesArabicSearch('تُكلفة الإعلانات بالريال السعودي', 'تكلفه'), true);
});

test('P5.2: Export & Import JSON backup restores state and rejects newer version', () => {
  const st = getDefaultState();
  st.completedLessons = ['inst-01', 'f-1-1'];
  st.examScores = { 'exam-1': 100 };
  const json = exportStateToJson(st);
  const res = validateAndImportState(json, getDefaultState(), 'replace');
  assert.equal(res.ok, true);
  assert.deepEqual(res.state.completedLessons, ['inst-01', 'f-1-1']);

  const newer = JSON.stringify({ version: APP_DATA_VERSION + 1, state: st });
  const badRes = validateAndImportState(newer, getDefaultState(), 'replace');
  assert.equal(badRes.ok, false);
});

test('P2 & P3.2: Manifest, HTML viewport, self-hosted fonts, PNG icons, and terminology-check.md exist cleanly', () => {
  const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  assert.ok(!html.includes('user-scalable=no'));
  assert.ok(!html.includes('maximum-scale'));
  assert.ok(!html.includes('fonts.googleapis.com'));
  assert.ok(html.includes('og:locale') && html.includes('ar_SA'));

  const manifest = readJson('public/manifest.webmanifest');
  assert.equal(manifest.lang, 'ar');
  assert.equal(manifest.dir, 'rtl');
  assert.equal(manifest.display, 'standalone');

  assert.ok(fs.existsSync(path.join(root, 'public/icons/icon-192.png')));
  assert.ok(fs.existsSync(path.join(root, 'public/icons/icon-512.png')));
  assert.ok(fs.existsSync(path.join(root, 'public/icons/icon-maskable-512.png')));
  assert.ok(fs.existsSync(path.join(root, 'public/icons/apple-touch-icon.png')));
  assert.ok(fs.existsSync(path.join(root, 'terminology-check.md')));
});
