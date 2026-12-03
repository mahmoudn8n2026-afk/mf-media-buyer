import { getRiyadhToday } from './dateRiyadh.js';

export const APP_DATA_VERSION = 3;
const DB_NAME = 'mf-media-buyer-db';
const STORE_NAME = 'app_state';
const STATE_KEY = 'mahmoud_state';

export function getDefaultState() {
  const today = getRiyadhToday();
  return {
    version: APP_DATA_VERSION,
    onboardingDone: false,
    startDate: today,
    activePlanId: 'd10',
    hoursPerDay: 2.5,
    playbackSpeed: 1,
    passScore: 0.7,
    fontSize: 'medium', // 'small', 'medium', 'large'
    startedLessons: [],
    completedLessons: [],
    bookmarkedLessons: [],
    examScores: {}, // { [quizId]: bestPercentage0to100 }
    passedExams: [],
    spacedQueue: {}, // { [questionId]: { questionId, examId, topic, intervalIndex, intervalDays, nextReviewDate, wrongCount } }
    checkedLectures: {}, // { L01: true }
    completedDays: [], // [1, 2, ...]
    bufferAssignments: {}, // { 10: [lecObj] }
    reassignedAwayIds: [], // ['L01']
    userFutureLectures: [], // [{ id, title, minutes, section }]
    campaigns: [], // Campaign Log entries
    notes: [], // Personal general notes
    checklistStates: {
      launch: {},
      daily: { date: today, items: {} },
      weekly: { weekKey: '', items: {} },
      health: { weekKey: '', items: {} },
    },
    recentActivity: [], // Last 10 opened items [{ type, id, title, courseId, lessonId, timestamp }]
    lastPosition: null, // { type, courseId, lessonId, scrollY, timestamp }
    studyDates: [], // ['2026-12-03', ...] for streak calculation
  };
}

function openDb() {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('IndexedDB unavailable'));
      return;
    }
    const req = indexedDB.open(DB_NAME, 1);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

export async function loadAppState() {
  const defaults = getDefaultState();
  try {
    const db = await openDb();
    const saved = await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const req = store.get(STATE_KEY);
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
    if (saved) {
      return { ...defaults, ...saved };
    }
  } catch {
    // Fallback to localStorage if IndexedDB fails
  }

  try {
    const rawBackup = localStorage.getItem('mf_v3_state_backup');
    if (rawBackup) {
      return { ...defaults, ...JSON.parse(rawBackup) };
    }
    // Migrate legacy v1/v2 keys if they exist
    const legacyCompleted = JSON.parse(localStorage.getItem('mf_completed_lessons') || '[]');
    const legacyBookmarks = JSON.parse(localStorage.getItem('mf_bookmarked_lessons') || '[]');
    const legacyPassed = JSON.parse(localStorage.getItem('mf_passed_exams') || '[]');
    if (legacyCompleted.length || legacyBookmarks.length || legacyPassed.length) {
      return {
        ...defaults,
        completedLessons: legacyCompleted,
        startedLessons: legacyCompleted,
        bookmarkedLessons: legacyBookmarks,
        passedExams: legacyPassed,
      };
    }
  } catch {
    // Ignore storage parse error
  }
  return defaults;
}

export async function saveAppState(state) {
  try {
    localStorage.setItem('mf_v3_state_backup', JSON.stringify(state));
  } catch {
    // Ignore quota errors on backup
  }
  try {
    const db = await openDb();
    await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      const req = store.put(state, STATE_KEY);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error || req.error);
    });
  } catch {
    // Fallback handled by localStorage
  }
}

export function exportStateToJson(state) {
  return JSON.stringify(
    {
      app: 'mf-media-buyer',
      version: APP_DATA_VERSION,
      exported_at: new Date().toISOString(),
      state,
    },
    null,
    2
  );
}

export function validateAndImportState(jsonString, currentState, mode = 'replace') {
  let parsed;
  try {
    parsed = JSON.parse(jsonString);
  } catch {
    return { ok: false, error: 'الملف غير صالح: تأكد من أنه ملف JSON سليم تم تصديره من التطبيق.' };
  }

  if (!parsed || typeof parsed !== 'object' || !parsed.state) {
    return { ok: false, error: 'بنية الملف غير صحيحة ولا يحتوي على بيانات التقدم.' };
  }

  const fileVersion = Number(parsed.version || parsed.state.version || 1);
  if (fileVersion > APP_DATA_VERSION) {
    return {
      ok: false,
      error: `نسخة الملف (${fileVersion}) أحدث من نسخة التطبيق الحالية (${APP_DATA_VERSION}). يرجى تحديث التطبيق أولاً.`,
    };
  }

  const defaults = getDefaultState();
  const incoming = { ...defaults, ...parsed.state, version: APP_DATA_VERSION };

  if (mode === 'replace') {
    return { ok: true, state: incoming };
  }

  // Merge mode: union arrays/objects safely
  const mergeUnique = (a = [], b = []) => Array.from(new Set([...a, ...b]));
  const mergedExamScores = { ...(currentState.examScores || {}) };
  for (const [k, v] of Object.entries(incoming.examScores || {})) {
    mergedExamScores[k] = Math.max(mergedExamScores[k] || 0, v);
  }

  const mergedCampaignsMap = new Map();
  [...(currentState.campaigns || []), ...(incoming.campaigns || [])].forEach((c) => {
    mergedCampaignsMap.set(c.id, c);
  });

  const mergedNotesMap = new Map();
  [...(currentState.notes || []), ...(incoming.notes || [])].forEach((n) => {
    mergedNotesMap.set(n.id, n);
  });

  return {
    ok: true,
    state: {
      ...currentState,
      onboardingDone: currentState.onboardingDone || incoming.onboardingDone,
      startedLessons: mergeUnique(currentState.startedLessons, incoming.startedLessons),
      completedLessons: mergeUnique(currentState.completedLessons, incoming.completedLessons),
      bookmarkedLessons: mergeUnique(currentState.bookmarkedLessons, incoming.bookmarkedLessons),
      passedExams: mergeUnique(currentState.passedExams, incoming.passedExams),
      examScores: mergedExamScores,
      spacedQueue: { ...(currentState.spacedQueue || {}), ...(incoming.spacedQueue || {}) },
      checkedLectures: { ...(currentState.checkedLectures || {}), ...(incoming.checkedLectures || {}) },
      completedDays: mergeUnique(currentState.completedDays, incoming.completedDays),
      campaigns: Array.from(mergedCampaignsMap.values()),
      notes: Array.from(mergedNotesMap.values()),
      studyDates: mergeUnique(currentState.studyDates, incoming.studyDates),
      version: APP_DATA_VERSION,
    },
  };
}
