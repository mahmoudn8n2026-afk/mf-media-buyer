import { diffDaysRiyadh, addDaysRiyadh } from './dateRiyadh.js';

export function buildEffectiveDays(studyPlan, state) {
  const planId = state.activePlanId || studyPlan.settings.default_plan || 'd10';
  const baseDays = studyPlan.days[planId] ? [...studyPlan.days[planId]] : [...studyPlan.days.d10];
  const bufferDayNum = studyPlan.plans.find((p) => p.id === planId)?.buffer_day || baseDays.length;

  const extraLecturesByDay = state.bufferAssignments || {};
  const skippedLectureIds = new Set(state.reassignedAwayIds || []);
  const allFuture = [
    ...(studyPlan.future_lectures || []),
    ...(state.userFutureLectures || []),
  ];

  // Deep copy and apply buffer redistributions
  let days = baseDays.map((d) => {
    let lectures = (d.course_lectures || []).filter((l) => !skippedLectureIds.has(l.id));
    if (d.day === bufferDayNum && extraLecturesByDay[bufferDayNum]) {
      // Avoid duplicates
      const existingIds = new Set(lectures.map((l) => l.id));
      for (const ex of extraLecturesByDay[bufferDayNum]) {
        if (!existingIds.has(ex.id)) {
          lectures.push(ex);
        }
      }
    }
    return {
      ...d,
      course_lectures: lectures,
    };
  });

  // Insert "حلقات جديدة من الكورس" right before the buffer (last) day if future lectures exist
  if (allFuture.length > 0) {
    const bufferIdx = days.findIndex((d) => d.day === bufferDayNum);
    const futureDay = {
      day: 'new',
      isFutureDay: true,
      type: 'study',
      title: 'حلقات جديدة من الكورس (Google Ads & TikTok)',
      outcome: 'هتخرج اليوم بـ: متابعة الإضافات الجديدة في الكورس دون كسر خطتك الأساسية',
      course_lectures: allFuture,
      app_lessons: [],
      feed_topics: ['تحديثات Google Ads وTikTok الجديدة'],
      quiz: null,
      exercise: 'سجّل ملاحظاتك على الحلقات المضافة وجرب خطواتها عملياً.',
      done_when: 'مشاهدة الحلقات الجديدة المضافة',
    };
    if (bufferIdx >= 0) {
      days.splice(bufferIdx, 0, futureDay);
    } else {
      days.push(futureDay);
    }
  }

  return days;
}

export function computeExpectedDayNumber(startDate, todayRiyadh, maxDays) {
  if (!startDate) return 1;
  const elapsed = diffDaysRiyadh(startDate, todayRiyadh);
  if (elapsed < 0) return 1;
  return Math.min(maxDays, elapsed + 1);
}

export function calculateDelayDays(startDate, todayRiyadh, currentDayNum, maxDays) {
  const expected = computeExpectedDayNumber(startDate, todayRiyadh, maxDays);
  return Math.max(0, expected - currentDayNum);
}

export function redistributeMissedToBuffer({
  days,
  bufferDayNum,
  currentDayNum,
  expectedDayNum,
  checkedLectures = {},
  maxBufferMinutes = 180,
}) {
  const missedLectures = [];
  for (const d of days) {
    if (typeof d.day === 'number' && d.day < expectedDayNum && d.day !== bufferDayNum) {
      for (const lec of d.course_lectures || []) {
        if (!checkedLectures[lec.id]) {
          missedLectures.push(lec);
        }
      }
    }
  }

  let accMinutes = 0;
  const assignedToBuffer = [];
  const reassignedAwayIds = [];
  const overflowLectures = [];

  for (const lec of missedLectures) {
    if (accMinutes + (lec.minutes || 0) <= maxBufferMinutes || assignedToBuffer.length === 0) {
      assignedToBuffer.push(lec);
      reassignedAwayIds.push(lec.id);
      accMinutes += lec.minutes || 0;
    } else {
      overflowLectures.push(lec);
    }
  }

  return {
    assignedToBuffer,
    reassignedAwayIds,
    overflowLectures,
    needsShiftForOverflow: overflowLectures.length > 0,
  };
}

export function shiftStartDateForDay(todayRiyadh, targetCurrentDayNum) {
  return addDaysRiyadh(todayRiyadh, -(Math.max(1, targetCurrentDayNum) - 1));
}

export function computeDayMinutes(dayObj, checkedLectures = {}, playbackSpeed = 1) {
  const rawMinutes = (dayObj?.course_lectures || []).reduce(
    (sum, lec) => sum + (checkedLectures[lec.id] ? 0 : lec.minutes || 0),
    0
  );
  const adjustedVideoMins = Math.round(rawMinutes / (playbackSpeed || 1));
  const lessonMins = (dayObj?.app_lessons || []).length * 12;
  const exerciseMins = dayObj?.type === 'buffer' ? 30 : 15;
  return {
    rawVideoMinutes: rawMinutes,
    adjustedVideoMinutes: adjustedVideoMins,
    totalEstimatedMinutes: adjustedVideoMins + lessonMins + exerciseMins,
  };
}
