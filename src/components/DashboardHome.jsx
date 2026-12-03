import React from 'react';
import {
  Play, CalendarDays, CheckCircle2, Clock, Activity, AlertTriangle,
  Flame, RotateCcw, ArrowLeft, Map, BookOpen, GitBranch, Calculator,
  CheckSquare, NotebookPen, Globe, Layers, BookA, Cpu
} from 'lucide-react';
import {
  FLAT_LESSONS, TOTAL_LESSONS_COUNT, LESSON_BY_ID, QUIZZES
} from '../utils/catalog';
import { getRiyadhToday } from '../utils/dateRiyadh';
import { getDueReviewItems, getLessonStatus } from '../utils/quizEngine';
import { buildEffectiveDays, calculateDelayDays } from '../utils/studyPlanEngine';
import studyPlan from '../data/studyplan.json';

function computeStreak(studyDates = [], today) {
  if (!studyDates || studyDates.length === 0) return 0;
  const set = new Set(studyDates);
  let streak = 0;
  let [y, m, d] = today.split('-').map(Number);
  // Count backwards from today (or yesterday if today hasn't been logged yet)
  let dt = new Date(Date.UTC(y, m - 1, d));
  const fmt = (dateObj) => dateObj.toISOString().slice(0, 10);
  if (!set.has(fmt(dt))) {
    dt.setUTCDate(dt.getUTCDate() - 1);
  }
  while (set.has(fmt(dt))) {
    streak++;
    dt.setUTCDate(dt.getUTCDate() - 1);
  }
  return streak;
}

export default function DashboardHome({
  state,
  onResumeLastPosition,
  onOpenToday,
  onSelectLesson,
  onStartSpacedReview,
  onNavigateTab,
}) {
  const today = getRiyadhToday();
  const passScore = state.passScore || 0.7;

  // Compute statuses for all lessons dynamically (P0.3 & P1.4)
  let doneCount = 0;
  let remainingMinutes = 0;
  let nextLesson = null;

  for (const lesson of FLAT_LESSONS) {
    const status = getLessonStatus({
      lesson,
      startedLessons: state.startedLessons,
      completedLessons: state.completedLessons,
      examScores: state.examScores,
      spacedQueue: state.spacedQueue,
      todayRiyadh: today,
      passScore,
    });
    if (status === 'done') {
      doneCount++;
    } else {
      remainingMinutes += Number(lesson.durationMinutes) || 15;
      if (!nextLesson) nextLesson = lesson;
    }
  }

  const remainingCount = TOTAL_LESSONS_COUNT - doneCount;
  const progressPercent = TOTAL_LESSONS_COUNT > 0
    ? Math.round((doneCount / TOTAL_LESSONS_COUNT) * 100)
    : 0;
  const remainingHours = (remainingMinutes / 60).toFixed(1);

  // Today's study plan day info (P0.6)
  const effectiveDays = buildEffectiveDays(studyPlan, state);
  const completedDaysSet = new Set(state.completedDays || []);
  const activeDayObj =
    effectiveDays.find((d) => !completedDaysSet.has(d.day)) ||
    effectiveDays[effectiveDays.length - 1];
  const activePlanTotalDays = state.activePlanId === 'd14' ? 14 : 10;
  const currentDayNum = typeof activeDayObj?.day === 'number' ? activeDayObj.day : activePlanTotalDays;
  const delayDays = calculateDelayDays(state.startDate, today, currentDayNum, activePlanTotalDays);

  // Recent Activity (last 3)
  const recent3 = (state.recentActivity || []).slice(0, 3);

  // Weakest 3 topics from quiz scores (< 100% or failed)
  const weakTopics = Object.entries(state.examScores || {})
    .map(([quizId, score]) => ({
      quizId,
      score,
      topic: QUIZZES[quizId]?.topic || QUIZZES[quizId]?.title || quizId,
    }))
    .filter((item) => item.score < 90)
    .sort((a, b) => a.score - b.score)
    .slice(0, 3);

  // Spaced repetition due today (P4.5)
  const dueReviews = getDueReviewItems(state.spacedQueue, today);

  // Study streak
  const streak = computeStreak(state.studyDates, today);

  const lastLessonTitle = state.lastPosition?.lessonId
    ? LESSON_BY_ID[state.lastPosition.lessonId]?.title
    : null;

  return (
    <div className="space-y-6 anim-enter">
      {/* P0.4 Fixed / Top Resume Button */}
      <button
        onClick={onResumeLastPosition}
        className="w-full p-4 rounded-2xl bg-gradient-to-r from-[#1D1B12] via-[#17171D] to-[#131318] border border-[#F59E0B]/40 hover:border-[#F59E0B] flex items-center justify-between gap-3 transition-all shadow-lg group cursor-pointer"
      >
        <div className="flex items-center gap-3 text-right min-w-0">
          <div className="w-10 h-10 rounded-xl bg-[#F59E0B] text-black flex items-center justify-center shrink-0 shadow-md">
            <Play className="w-5 h-5 fill-current" />
          </div>
          <div className="min-w-0">
            <span className="text-xs sm:text-sm font-black text-[#F59E0B] block font-heading">
              كمّل من حيث وقفت
            </span>
            <span className="text-xs text-[#D4D4D8] truncate block">
              {lastLessonTitle ? `آخر درس: ${lastLessonTitle}` : `افتح اليوم ${currentDayNum} من ${activePlanTotalDays}`}
            </span>
          </div>
        </div>
        <ArrowLeft className="w-5 h-5 text-[#F59E0B] group-hover:-translate-x-1 transition-transform shrink-0" />
      </button>

      {/* P0.5(1) Big "اليوم" Card at the top */}
      <div
        onClick={onOpenToday}
        className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-[#191922] via-[#131318] to-[#0D0D11] border border-[#F59E0B]/45 interactive-card cursor-pointer relative overflow-hidden shadow-2xl"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F59E0B]/15 border border-[#F59E0B]/35 text-xs font-extrabold text-[#F59E0B] font-heading">
            <CalendarDays className="w-4 h-4" />
            <span>
              {activeDayObj?.isFutureDay
                ? 'حلقات جديدة من الكورس'
                : `اليوم ${currentDayNum} من ${activePlanTotalDays}`}
            </span>
          </div>

          {delayDays > 0 && (
            <span className="text-xs font-extrabold px-3 py-1 rounded-full bg-[#EF4444]/15 border border-[#EF4444]/40 text-[#EF4444]">
              متأخر {delayDays} يوم — أعد التوزيع
            </span>
          )}
        </div>

        <h1 className="text-xl sm:text-3xl font-black text-white font-heading leading-snug">
          {activeDayObj?.title || 'خطة اليوم'}
        </h1>
        <p className="text-xs sm:text-sm text-[#D4D4D8] mt-2 leading-relaxed">
          {activeDayObj?.outcome}
        </p>

        <div className="mt-5 pt-4 border-t border-[#262632] flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-4 text-xs text-[#A1A1AA]">
            <span>🎬 {(activeDayObj?.course_lectures || []).length} حلقات كورس</span>
            <span>📘 {(activeDayObj?.app_lessons || []).length} دروس تطبيق</span>
          </div>
          <span className="px-4 py-2 rounded-xl bg-[#F59E0B] text-black text-xs font-black flex items-center gap-1.5 font-heading">
            <span>افتح مهام اليوم</span>
            <ArrowLeft className="w-4 h-4" />
          </span>
        </div>
      </div>

      {/* P0.5(2) Overall Progress Bar + "خلصت X من Y درس" */}
      <div className="p-5 rounded-3xl bg-[#131318] border border-[#262632] space-y-3">
        <div className="flex items-center justify-between text-xs sm:text-sm font-bold">
          <span className="text-white font-heading">التقدم العام في المنهج</span>
          <span className="text-[#10B981] font-latin font-black">
            خلصت {doneCount} من {TOTAL_LESSONS_COUNT} درس ({progressPercent}%)
          </span>
        </div>
        <div className="w-full h-3 bg-[#0B0B0E] rounded-full overflow-hidden border border-[#242430] p-0.5">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#F59E0B] to-[#10B981] transition-all duration-500"
            style={{ width: `${Math.max(progressPercent, 2)}%` }}
          />
        </div>
      </div>

      {/* P0.5(3 & 4) Next Lesson & Remaining */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div
          onClick={() => nextLesson && onSelectLesson(nextLesson.courseId, nextLesson.id)}
          className="p-5 rounded-2xl bg-[#131318] border border-[#262632] hover:border-[#3B82F6] transition-all cursor-pointer flex flex-col justify-between"
        >
          <div>
            <span className="text-[11px] font-bold text-[#3B82F6] uppercase tracking-wider block mb-1 font-heading">
              الدرس الجاي
            </span>
            <h3 className="text-sm sm:text-base font-extrabold text-white font-heading">
              {nextLesson ? nextLesson.title : 'مبروك! أنهيت جميع الدروس 🎉'}
            </h3>
          </div>
          {nextLesson && (
            <div className="flex items-center justify-between mt-3 pt-3 border-t border-[#20202A] text-xs text-[#A1A1AA]">
              <span className="flex items-center gap-1 font-latin">
                <Clock className="w-3.5 h-3.5 text-[#3B82F6]" />
                {nextLesson.duration}
              </span>
              <span className="text-[#3B82F6] font-bold">افتح الدرس ⬅</span>
            </div>
          )}
        </div>

        <div className="p-5 rounded-2xl bg-[#131318] border border-[#262632] flex flex-col justify-between">
          <div>
            <span className="text-[11px] font-bold text-[#A1A1AA] uppercase tracking-wider block mb-1 font-heading">
              المتبقي لإنهاء المنهج
            </span>
            <div className="text-xl sm:text-2xl font-black text-white font-latin">
              {remainingCount} درساً
            </div>
          </div>
          <div className="text-xs text-[#A1A1AA] mt-3 pt-3 border-t border-[#20202A]">
            الوقت التقريبي المتبقي للدروس: <b className="text-[#F59E0B] font-latin">{remainingHours} ساعة</b>
          </div>
        </div>
      </div>

      {/* P0.5(5, 6, 7) Recent Activity, Weak Topics, Spaced Review & Streak */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* 5. Recent Activity */}
        <div className="p-5 rounded-2xl bg-[#131318] border border-[#262632] space-y-3">
          <div className="flex items-center gap-2 text-xs font-extrabold text-white font-heading">
            <Activity className="w-4 h-4 text-[#3B82F6]" />
            <span>آخر نشاط</span>
          </div>
          {recent3.length > 0 ? (
            <div className="space-y-2">
              {recent3.map((act, i) => (
                <button
                  key={i}
                  onClick={() => act.lessonId && onSelectLesson(act.courseId, act.lessonId)}
                  className="w-full text-right p-2.5 rounded-xl bg-[#181820] border border-[#242430] hover:border-[#F59E0B] text-xs text-[#E4E4E7] truncate block cursor-pointer"
                >
                  • {act.title}
                </button>
              ))}
            </div>
          ) : (
            <p className="text-xs text-[#71717A]">لم تفتح دروساً بعد — ابدأ باليوم 1!</p>
          )}
        </div>

        {/* 6. Weak Topics */}
        <div className="p-5 rounded-2xl bg-[#131318] border border-[#262632] space-y-3">
          <div className="flex items-center gap-2 text-xs font-extrabold text-white font-heading">
            <AlertTriangle className="w-4 h-4 text-[#F59E0B]" />
            <span>نقاط ضعف (من الامتحانات)</span>
          </div>
          {weakTopics.length > 0 ? (
            <div className="space-y-2">
              {weakTopics.map((wt) => (
                <div
                  key={wt.quizId}
                  className="p-2.5 rounded-xl bg-[#181820] border border-[#F59E0B]/30 flex items-center justify-between text-xs"
                >
                  <span className="text-[#E4E4E7] truncate">{wt.topic}</span>
                  <span className="font-latin font-bold text-[#F59E0B] shrink-0">{wt.score}%</span>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-xs text-[#71717A]">لا توجد نقاط ضعف مسجلة حتى الآن.</p>
          )}
        </div>

        {/* 7. Review Today + Streak */}
        <div className="p-5 rounded-2xl bg-[#131318] border border-[#262632] flex flex-col justify-between space-y-4">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-extrabold text-white flex items-center gap-1.5 font-heading">
                <RotateCcw className="w-4 h-4 text-[#F59E0B]" />
                للمراجعة النهاردة
              </span>
              <span className="text-xs font-black px-2 py-0.5 rounded-full bg-[#F59E0B]/15 text-[#F59E0B] font-latin">
                {dueReviews.length}
              </span>
            </div>
            {dueReviews.length > 0 ? (
              <button
                onClick={onStartSpacedReview}
                className="w-full py-2.5 rounded-xl bg-[#F59E0B] text-black text-xs font-black hover:brightness-110 transition-all cursor-pointer"
              >
                ابدأ مراجعة الأخطاء ({dueReviews.length} سؤال)
              </button>
            ) : (
              <p className="text-xs text-[#10B981]">مفيش أخطاء مستحقة للمراجعة اليوم ✓</p>
            )}
          </div>

          <div className="pt-3 border-t border-[#22222C] flex items-center justify-between">
            <span className="text-xs text-[#A1A1AA] flex items-center gap-1.5">
              <Flame className="w-4 h-4 text-[#F59E0B]" />
              <span>أيام متتالية (Streak):</span>
            </span>
            <span className="text-sm font-black text-white font-latin">{streak} يوم</span>
          </div>
        </div>
      </div>

      {/* Quick Tools & Tracks Grid */}
      <div>
        <h2 className="text-sm font-extrabold text-[#A1A1AA] mb-3 font-heading">الوصول السريع للأقسام والأدوات</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { id: 'map', label: 'خريطة التعلم', sub: '10 فروع متدرجة', icon: Map, color: '#10B981' },
            { id: 'diagnostics', label: 'أشجار التشخيص', sub: '6 أشجار نعم/لا', icon: GitBranch, color: '#EF4444' },
            { id: 'formulas', label: 'شيت المعادلات', sub: 'ضريبة 15% وCOD', icon: Calculator, color: '#F59E0B' },
            { id: 'checklists', label: 'التشيك ليست', sub: 'يومي وأسبوعي', icon: CheckSquare, color: '#3B82F6' },
            { id: 'courses', label: 'كل الكورسات', sub: `${TOTAL_LESSONS_COUNT} درساً`, icon: BookOpen, color: '#F59E0B' },
            { id: 'log', label: 'سجل الحملات', sub: 'ملاحظاتك وقراراتك', icon: NotebookPen, color: '#8B5CF6' },
            { id: 'platforms', label: 'المنصات الخمس', sub: 'Meta/Snap/TikTok/Google', icon: Globe, color: '#06B6D4' },
            { id: 'glossary', label: 'القاموس والبحث', sub: 'بحث عربي شامل', icon: BookA, color: '#EC4899' },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => onNavigateTab(item.id)}
                className="p-3.5 rounded-2xl bg-[#131318] border border-[#242430] hover:border-[#F59E0B]/60 text-right transition-all group cursor-pointer"
              >
                <Icon className="w-5 h-5 mb-2" style={{ color: item.color }} />
                <div className="text-xs sm:text-sm font-extrabold text-white group-hover:text-[#F59E0B] font-heading">
                  {item.label}
                </div>
                <div className="text-[11px] text-[#71717A] mt-0.5">{item.sub}</div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
