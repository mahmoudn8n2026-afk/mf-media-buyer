import { addDaysRiyadh } from './dateRiyadh.js';

export function shuffleFisherYates(items, rng = Math.random) {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

const PIN_LAST_PATTERNS = [
  'كل ما سبق',
  'جميع ما سبق',
  'لا شيء مما سبق',
  'كل الإجابات صحيحة',
  'جميع الإجابات صحيحة',
];

export function shouldPinOptionLast(optionText = '') {
  const txt = String(optionText);
  return PIN_LAST_PATTERNS.some((p) => txt.includes(p));
}

export function prepareQuestion(question, rng = Math.random) {
  const normalOpts = [];
  const pinnedLastOpts = [];

  for (const opt of question.options) {
    if (shouldPinOptionLast(opt.text)) {
      pinnedLastOpts.push(opt);
    } else {
      normalOpts.push(opt);
    }
  }

  const shuffledNormal = shuffleFisherYates(normalOpts, rng);
  return {
    ...question,
    options: [...shuffledNormal, ...pinnedLastOpts],
  };
}

export function prepareExam(exam, rng = Math.random) {
  const shuffledQuestions = shuffleFisherYates(exam.questions || [], rng).map((q) =>
    prepareQuestion(q, rng)
  );
  return {
    ...exam,
    questions: shuffledQuestions,
  };
}

export function gradeQuestion(question, selectedOptionId) {
  return selectedOptionId === question.correct_id;
}

export const SPACED_INTERVALS = [1, 3, 7];

export function updateSpacedRepetition(queue = {}, question, examId, isCorrect, todayRiyadh) {
  const next = { ...queue };
  const existing = next[question.id];

  if (!isCorrect) {
    next[question.id] = {
      questionId: question.id,
      examId,
      topic: question.topic || 'مراجعة عامة',
      intervalIndex: 0,
      intervalDays: SPACED_INTERVALS[0],
      nextReviewDate: addDaysRiyadh(todayRiyadh, SPACED_INTERVALS[0]),
      wrongCount: (existing?.wrongCount || 0) + 1,
      lastAnswered: todayRiyadh,
    };
    return next;
  }

  // Answered correctly
  if (existing) {
    const nextIdx = (existing.intervalIndex ?? 0) + 1;
    if (nextIdx >= SPACED_INTERVALS.length) {
      delete next[question.id]; // Mastered after 7-day interval!
    } else {
      const days = SPACED_INTERVALS[nextIdx];
      next[question.id] = {
        ...existing,
        intervalIndex: nextIdx,
        intervalDays: days,
        nextReviewDate: addDaysRiyadh(todayRiyadh, days),
        lastAnswered: todayRiyadh,
      };
    }
  }
  return next;
}

export function getDueReviewItems(spacedQueue = {}, todayRiyadh) {
  return Object.values(spacedQueue).filter(
    (item) => item && item.nextReviewDate <= todayRiyadh
  );
}

export function getLessonStatus({
  lesson,
  startedLessons = [],
  completedLessons = [],
  examScores = {},
  spacedQueue = {},
  todayRiyadh,
  passScore = 0.7,
}) {
  const quizId = lesson.quizId;
  const bestScore = quizId ? examScores[quizId] : undefined;
  const hasFailedQuiz = bestScore !== undefined && bestScore < passScore * 100;

  // Check if any spaced repetition item from this lesson's quiz is due today or overdue
  const hasDueSpacedReview = Object.values(spacedQueue).some(
    (item) => item.examId === quizId && item.nextReviewDate <= todayRiyadh
  );

  if (hasFailedQuiz || hasDueSpacedReview) {
    return 'needs_review';
  }

  const isMarkedDone = completedLessons.includes(lesson.id);
  const isQuizPassed = !quizId || (bestScore !== undefined && bestScore >= passScore * 100);

  if (isMarkedDone && isQuizPassed) {
    return 'done';
  }

  if (startedLessons.includes(lesson.id) || isMarkedDone) {
    return 'in_progress';
  }

  return 'not_started';
}

export function getStageStatus(stage, lessonStatusMap = {}) {
  const statuses = (stage.lessons || []).map((l) => lessonStatusMap[l.id] || 'not_started');
  if (statuses.length > 0 && statuses.every((s) => s === 'done')) {
    return 'done';
  }
  if (statuses.some((s) => s === 'in_progress' || s === 'done' || s === 'needs_review')) {
    return 'in_progress';
  }
  return 'not_started';
}
