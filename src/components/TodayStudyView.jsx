import React, { useState } from 'react';
import {
  CalendarDays, CheckCircle2, Circle, ExternalLink, Clock, AlertTriangle,
  Sparkles, Award, NotebookPen, Plus, BookOpen, RefreshCw, WifiOff
} from 'lucide-react';
import studyPlan from '../data/studyplan.json';
import { LESSON_BY_ID, QUIZZES } from '../utils/catalog';
import { getRiyadhToday } from '../utils/dateRiyadh';
import {
  buildEffectiveDays,
  calculateDelayDays,
  computeExpectedDayNumber,
  redistributeMissedToBuffer,
  shiftStartDateForDay,
  computeDayMinutes,
} from '../utils/studyPlanEngine';
import { getLessonStatus } from '../utils/quizEngine';

export default function TodayStudyView({
  state,
  onToggleLecture,
  onSelectLesson,
  onOpenExam,
  onCompleteDay,
  onRedistributeBuffer,
  onShiftSchedule,
  onAddFutureLecture,
  onOpenCampaignLog,
}) {
  const today = getRiyadhToday();
  const planId = state.activePlanId || 'd10';
  const totalPlanDays = planId === 'd14' ? 14 : 10;
  const bufferDayNum = planId === 'd14' ? 14 : 10;
  const passScore = state.passScore || 0.7;

  const effectiveDays = buildEffectiveDays(studyPlan, state);
  const completedDaysSet = new Set(state.completedDays || []);

  // Default to first incomplete day
  const defaultDayObj =
    effectiveDays.find((d) => !completedDaysSet.has(d.day)) ||
    effectiveDays[effectiveDays.length - 1];

  const [selectedDayKey, setSelectedDayKey] = useState(defaultDayObj?.day || 1);
  const [showRedistributeModal, setShowRedistributeModal] = useState(false);
  const [showSummaryCard, setShowSummaryCard] = useState(false);
  const [offlineAlert, setOfflineAlert] = useState(false);

  // Manual Future Lecture Form (P0.6 item 7)
  const [newLecTitle, setNewLecTitle] = useState('');
  const [newLecMins, setNewLecMins] = useState(20);
  const [newLecSection, setNewLecSection] = useState('Google Ads');

  const activeDay =
    effectiveDays.find((d) => d.day === selectedDayKey) || defaultDayObj;

  const currentUnfinishedNumericDay =
    typeof defaultDayObj?.day === 'number' ? defaultDayObj.day : totalPlanDays;
  const expectedDayNum = computeExpectedDayNumber(state.startDate, today, totalPlanDays);
  const delayDays = calculateDelayDays(state.startDate, today, currentUnfinishedNumericDay, totalPlanDays);

  const timeEstimate = computeDayMinutes(
    activeDay,
    state.checkedLectures || {},
    state.playbackSpeed || 1
  );

  // Check if all lectures, lessons & quiz in activeDay are finished
  const lecturesDone = (activeDay.course_lectures || []).every(
    (l) => Boolean((state.checkedLectures || {})[l.id])
  );
  const quizScore = activeDay.quiz ? (state.examScores || {})[activeDay.quiz] : 100;
  const quizPassed = !activeDay.quiz || (quizScore !== undefined && quizScore >= passScore * 100);

  // Auto-generate end-of-day takeaways (P0.6 item 4)
  const dayTakeaways = [];
  for (const lid of activeDay.app_lessons || []) {
    const les = LESSON_BY_ID[lid];
    if (les && Array.isArray(les.takeaways)) {
      dayTakeaways.push({ lessonTitle: les.title, points: les.takeaways.slice(0, 3) });
    }
  }

  const handleOpenUdemy = () => {
    if (typeof navigator !== 'undefined' && !navigator.onLine) {
      setOfflineAlert(true);
      setTimeout(() => setOfflineAlert(false), 4000);
      return;
    }
    window.open(studyPlan.course.url, '_blank', 'noopener,noreferrer');
  };

  const handleApplyBufferOption = () => {
    const res = redistributeMissedToBuffer({
      days: effectiveDays,
      bufferDayNum,
      currentDayNum: currentUnfinishedNumericDay,
      expectedDayNum,
      checkedLectures: state.checkedLectures || {},
      maxBufferMinutes: 180,
    });
    const newStartDate = res.needsShiftForOverflow
      ? shiftStartDateForDay(today, currentUnfinishedNumericDay)
      : state.startDate;
    onRedistributeBuffer({
      bufferDayNum,
      assignedToBuffer: res.assignedToBuffer,
      reassignedAwayIds: res.reassignedAwayIds,
      newStartDate,
    });
    setShowRedistributeModal(false);
  };

  const handleApplyShiftOption = () => {
    const newStartDate = shiftStartDateForDay(today, currentUnfinishedNumericDay);
    onShiftSchedule(newStartDate);
    setShowRedistributeModal(false);
  };

  const handleAddManualLecture = (e) => {
    e.preventDefault();
    if (!newLecTitle.trim()) return;
    onAddFutureLecture({
      id: `FUT-${Date.now()}`,
      title: newLecTitle.trim(),
      minutes: Number(newLecMins) || 15,
      section: newLecSection,
    });
    setNewLecTitle('');
  };

  return (
    <div className="space-y-6 anim-enter">
      {/* Delay Banner (P0.6 item 5) */}
      {delayDays >= 1 && (
        <div className="p-4 rounded-2xl bg-[#EF4444]/10 border border-[#EF4444]/40 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 text-xs sm:text-sm text-white font-bold">
            <AlertTriangle className="w-5 h-5 text-[#EF4444] shrink-0" />
            <span>متأخر {delayDays} يوم عن الجدول الزمني — يمكنك المتابعة أو إعادة التوزيع بسهولة.</span>
          </div>
          <button
            onClick={() => setShowRedistributeModal(true)}
            className="px-4 py-2 rounded-xl bg-[#EF4444] text-white text-xs font-black flex items-center gap-1.5 shrink-0 cursor-pointer hover:brightness-110"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>أعد توزيع الأيام</span>
          </button>
        </div>
      )}

      {/* Offline Udemy warning (P5.1) */}
      {offlineAlert && (
        <div className="p-3.5 rounded-2xl bg-[#F59E0B]/15 border border-[#F59E0B]/40 text-xs font-bold text-[#F59E0B] flex items-center gap-2">
          <WifiOff className="w-4 h-4 shrink-0" />
          <span>أنت الآن أوفلاين — رابط Udemy يحتاج إنترنت لفتحه، بينما كل دروس التطبيق وحاسباته شغّالة بدون إنترنت.</span>
        </div>
      )}

      {/* Day Header & Switcher */}
      <div className="p-5 sm:p-7 rounded-3xl bg-gradient-to-br from-[#181822] via-[#121217] to-[#0B0B0E] border border-[#2D2D38] space-y-5 shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F59E0B]/15 border border-[#F59E0B]/35 text-xs font-extrabold text-[#F59E0B] font-heading">
            <CalendarDays className="w-4 h-4" />
            <span>
              {activeDay.isFutureDay
                ? 'حلقات جديدة من الكورس'
                : `اليوم ${activeDay.day} من ${totalPlanDays}`}
            </span>
          </div>

          <div className="text-xs text-[#D4D4D8] flex items-center gap-2 bg-[#111116] px-3 py-1.5 rounded-xl border border-[#242430]">
            <Clock className="w-3.5 h-3.5 text-[#F59E0B]" />
            <span>
              الوقت المتوقع النهاردة (سرعة {state.playbackSpeed || 1}x):{' '}
              <b className="text-[#F59E0B] font-latin">{timeEstimate.totalEstimatedMinutes} دقيقة</b>
              <span className="text-[#71717A] mr-1">(هدفك: {state.hoursPerDay || 2.5} س/يوم)</span>
            </span>
          </div>
        </div>

        <div>
          <h1 className="text-xl sm:text-3xl font-black text-white font-heading">{activeDay.title}</h1>
          <p className="text-xs sm:text-sm text-[#10B981] font-bold mt-1.5">{activeDay.outcome}</p>
        </div>

        {/* Day Selector Pills */}
        <div className="flex overflow-x-auto gap-1.5 pb-1 pt-2 border-t border-[#242430]">
          {effectiveDays.map((d) => {
            const isSelected = activeDay.day === d.day;
            const isDone = completedDaysSet.has(d.day);
            return (
              <button
                key={String(d.day)}
                onClick={() => {
                  setSelectedDayKey(d.day);
                  setShowSummaryCard(false);
                }}
                className={`shrink-0 px-3 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-[#F59E0B] text-black border-[#F59E0B]'
                    : isDone
                    ? 'bg-[#10B981]/15 text-[#10B981] border-[#10B981]/35'
                    : 'bg-[#14141A] text-[#A1A1AA] border-[#252532] hover:text-white'
                }`}
              >
                {d.isFutureDay ? 'جديد +' : `يوم ${d.day}${isDone ? ' ✓' : ''}`}
              </button>
            );
          })}
        </div>
      </div>

      {/* Checklist Section 1: Udemy Course Lectures */}
      <div className="p-5 sm:p-6 rounded-3xl bg-[#131318] border border-[#262632] space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-base sm:text-lg font-black text-white font-heading">
              1. حلقات كورس محمد قطب (Udemy)
            </h2>
            <p className="text-xs text-[#A1A1AA]">
              شاهد الحلقات وأشّر عليها يدوياً عند الانتهاء (الحلقات غير منسوخة احتراماً لحقوق الكورس).
            </p>
          </div>
          <button
            onClick={handleOpenUdemy}
            className="px-4 py-2 rounded-xl bg-[#8B5CF6] hover:brightness-110 text-white text-xs font-extrabold flex items-center gap-1.5 shrink-0 cursor-pointer"
          >
            <span>افتح في Udemy</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </button>
        </div>

        {(activeDay.course_lectures || []).length > 0 ? (
          <div className="space-y-2.5">
            {activeDay.course_lectures.map((lec) => {
              const checked = Boolean((state.checkedLectures || {})[lec.id]);
              return (
                <div
                  key={lec.id}
                  onClick={() => onToggleLecture(lec.id)}
                  className={`p-3.5 rounded-2xl border cursor-pointer transition-all flex items-center justify-between gap-3 ${
                    checked
                      ? 'bg-[#10B981]/10 border-[#10B981]/35 text-[#A1A1AA]'
                      : 'bg-[#181820] border-[#262632] hover:border-[#F59E0B]/60 text-white'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    {checked ? (
                      <CheckCircle2 className="w-5 h-5 text-[#10B981] shrink-0" />
                    ) : (
                      <Circle className="w-5 h-5 text-[#71717A] shrink-0" />
                    )}
                    <div className="min-w-0">
                      <span className={`text-xs sm:text-sm font-bold block ${checked ? 'line-through text-[#71717A]' : 'text-white'}`}>
                        {lec.title}
                      </span>
                      <span className="text-[11px] text-[#71717A] block">{lec.section}</span>
                    </div>
                  </div>
                  <span className="text-xs font-latin font-bold text-[#F59E0B] shrink-0">
                    {lec.minutes} دقيقة
                  </span>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="space-y-2">
            <p className="text-xs text-[#10B981] font-bold">يوم مرن بدون حلقات جديدة ثابتة:</p>
            {(activeDay.buffer_tasks || []).map((bt, idx) => (
              <div key={idx} className="p-3 rounded-xl bg-[#181820] border border-[#262632] text-xs text-[#E4E4E7]">
                • {bt}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Checklist Section 2: App Lessons + Instinct Feed Topics */}
      <div className="p-5 sm:p-6 rounded-3xl bg-[#131318] border border-[#262632] space-y-4">
        <h2 className="text-base sm:text-lg font-black text-white font-heading">
          2. دروس التطبيق ومواضيع فيد Instinct
        </h2>

        {(activeDay.feed_topics || []).length > 0 && (
          <div className="flex flex-wrap gap-2">
            {activeDay.feed_topics.map((ft, idx) => (
              <span
                key={idx}
                className="text-xs px-3 py-1 rounded-full bg-[#3B82F6]/15 border border-[#3B82F6]/30 text-[#60A5FA] font-bold"
              >
                {ft}
              </span>
            ))}
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {(activeDay.app_lessons || []).map((lid) => {
            const les = LESSON_BY_ID[lid];
            if (!les) return null;
            const status = getLessonStatus({
              lesson: les,
              startedLessons: state.startedLessons,
              completedLessons: state.completedLessons,
              examScores: state.examScores,
              spacedQueue: state.spacedQueue,
              todayRiyadh: today,
              passScore,
            });
            const badgeMap = {
              done: { text: 'خلص ✓', cls: 'bg-[#10B981]/20 text-[#10B981]' },
              in_progress: { text: 'شغّال', cls: 'bg-[#3B82F6]/20 text-[#60A5FA]' },
              needs_review: { text: 'مراجعة', cls: 'bg-[#F59E0B]/20 text-[#F59E0B]' },
              not_started: { text: 'لسه', cls: 'bg-[#272732] text-[#A1A1AA]' },
            };
            const b = badgeMap[status];

            return (
              <button
                key={lid}
                onClick={() => onSelectLesson(les.courseId, les.id)}
                className="p-3.5 rounded-2xl bg-[#181820] border border-[#262632] hover:border-[#F59E0B] text-right flex items-center justify-between gap-2 transition-all cursor-pointer"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <BookOpen className="w-4 h-4 text-[#F59E0B] shrink-0" />
                  <span className="text-xs sm:text-sm font-bold text-white truncate">{les.title}</span>
                </div>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full shrink-0 ${b.cls}`}>
                  {b.text}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Checklist Section 3 & 4: Today's Quiz + 15-Min Practical Exercise & Campaign Log */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Quiz Card */}
        <div className="p-5 rounded-3xl bg-[#131318] border border-[#262632] flex flex-col justify-between space-y-4">
          <div>
            <h3 className="text-base font-black text-white flex items-center gap-2 font-heading">
              <Award className="w-5 h-5 text-[#F59E0B]" />
              <span>3. امتحان اليوم</span>
            </h3>
            <p className="text-xs text-[#A1A1AA] mt-1">
              {activeDay.quiz ? QUIZZES[activeDay.quiz]?.title : 'لا يوجد امتحان مخصص اليوم'}
            </p>
          </div>
          {activeDay.quiz && (
            <button
              onClick={() => onOpenExam(QUIZZES[activeDay.quiz])}
              className={`w-full py-2.5 px-4 rounded-xl text-xs font-black cursor-pointer transition-all ${
                quizPassed
                  ? 'bg-[#10B981]/20 text-[#10B981] border border-[#10B981]/40'
                  : 'bg-[#F59E0B] text-black hover:brightness-110'
              }`}
            >
              {quizScore !== undefined
                ? `نتيجتك: ${quizScore}% — إعادة الاختبار`
                : 'ابدأ امتحان اليوم الآن'}
            </button>
          )}
        </div>

        {/* Exercise & Campaign Log */}
        <div className="p-5 rounded-3xl bg-[#131318] border border-[#262632] flex flex-col justify-between space-y-4">
          <div>
            <h3 className="text-base font-black text-white flex items-center gap-2 font-heading">
              <NotebookPen className="w-5 h-5 text-[#10B981]" />
              <span>4. تمرين اليوم وسجل الحملات</span>
            </h3>
            <p className="text-xs text-[#D4D4D8] mt-1.5 leading-relaxed">{activeDay.exercise}</p>
          </div>
          <button
            onClick={onOpenCampaignLog}
            className="w-full py-2.5 px-4 rounded-xl bg-[#181820] border border-[#2E2E3A] hover:border-[#10B981] text-white text-xs font-bold cursor-pointer"
          >
            سجّل ملاحظة أو قرار في سجل الحملات ⬅
          </button>
        </div>
      </div>

      {/* End of Day "استفدت إيه النهاردة" + Complete Day CTA */}
      <div className="p-6 rounded-3xl bg-gradient-to-br from-[#18150D] to-[#131318] border border-[#F59E0B]/40 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-lg font-black text-white flex items-center gap-2 font-heading">
              <Sparkles className="w-5 h-5 text-[#F59E0B]" />
              <span>استفدت إيه النهاردة؟</span>
            </h3>
            <p className="text-xs text-[#A1A1AA]">ملخص تلقائي لنقاط اليوم التعليمية ونتيجتك</p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowSummaryCard(!showSummaryCard)}
              className="px-3.5 py-2 rounded-xl bg-[#181820] border border-[#2D2D38] text-xs font-bold text-[#F59E0B] cursor-pointer"
            >
              {showSummaryCard ? 'إخفاء الملخص' : 'اعرض خلاصة اليوم'}
            </button>
            <button
              onClick={() => {
                setShowSummaryCard(true);
                onCompleteDay(activeDay.day);
              }}
              className="px-4 py-2 rounded-xl bg-[#10B981] text-black text-xs font-black cursor-pointer hover:brightness-110"
            >
              {completedDaysSet.has(activeDay.day) ? 'تم إنهاء اليوم ✓' : 'خلّصت اليوم ✓'}
            </button>
          </div>
        </div>

        {(showSummaryCard || (lecturesDone && quizPassed)) && (
          <div className="pt-4 border-t border-[#2E2A1E] space-y-3 anim-enter">
            {activeDay.quiz && quizScore !== undefined && (
              <div className="text-xs font-bold text-[#10B981]">
                • نتيجة امتحان اليوم: {quizScore}% ({quizPassed ? 'اجتياز بنجاح' : 'يحتاج مراجعة'})
              </div>
            )}
            {dayTakeaways.map((dt, idx) => (
              <div key={idx} className="p-3.5 rounded-2xl bg-[#101014] border border-[#24242E] space-y-1">
                <div className="text-xs font-extrabold text-[#F59E0B]">{dt.lessonTitle}</div>
                {dt.points.map((pt, pIdx) => (
                  <p key={pIdx} className="text-xs text-[#E4E4E7]">• {pt}</p>
                ))}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Add Future Lectures (Google Ads / TikTok) - P0.6 item 7 */}
      <form
        onSubmit={handleAddManualLecture}
        className="p-5 rounded-3xl bg-[#131318] border border-[#242430] space-y-3"
      >
        <div className="text-xs font-extrabold text-[#A1A1AA] flex items-center gap-1.5 font-heading">
          <Plus className="w-4 h-4 text-[#F59E0B]" />
          <span>إضافة حلقة جديدة من الكورس يدوياً (Google Ads / TikTok المتجددة):</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5">
          <input
            type="text"
            value={newLecTitle}
            onChange={(e) => setNewLecTitle(e.target.value)}
            placeholder="عنوان الحلقة الجديدة..."
            className="sm:col-span-6 bg-[#181820] border border-[#2A2A36] rounded-xl px-3.5 py-2 text-white"
          />
          <input
            type="number"
            min="1"
            value={newLecMins}
            onChange={(e) => setNewLecMins(e.target.value)}
            placeholder="المدة بالدقائق"
            className="sm:col-span-2 bg-[#181820] border border-[#2A2A36] rounded-xl px-3 py-2 text-white"
          />
          <select
            value={newLecSection}
            onChange={(e) => setNewLecSection(e.target.value)}
            className="sm:col-span-2 bg-[#181820] border border-[#2A2A36] rounded-xl px-2.5 py-2 text-white"
          >
            <option value="Google Ads">Google Ads</option>
            <option value="TikTok Ads">TikTok Ads</option>
            <option value="Meta Ads">Meta Ads</option>
          </select>
          <button
            type="submit"
            className="sm:col-span-2 py-2.5 rounded-xl bg-[#F59E0B] text-black text-xs font-black cursor-pointer"
          >
            إضافة
          </button>
        </div>
      </form>

      {/* Redistribute Modal (P0.6 item 5) */}
      {showRedistributeModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          onClick={() => setShowRedistributeModal(false)}
        >
          <div
            className="w-full max-w-md bg-[#14141A] border border-[#2D2D38] rounded-3xl p-6 space-y-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-lg font-black text-white font-heading">إعادة توزيع الحلقات المتأخرة</h3>
            <p className="text-xs text-[#D4D4D8] leading-relaxed">
              أنت متأخر {delayDays} يوم عن تاريخ البداية. اختر الطريقة الأنسب لإعادة الجدولة مع الحفاظ على كل ما أنجزته:
            </p>
            <div className="space-y-2.5">
              <button
                onClick={handleApplyBufferOption}
                className="w-full p-4 rounded-2xl bg-[#F59E0B] text-black text-right font-extrabold text-xs sm:text-sm cursor-pointer hover:brightness-110"
              >
                <span className="block">1. حطّ الحلقات الفايتة في اليوم {bufferDayNum} (افتراضي)</span>
                <span className="text-[11px] font-medium opacity-80 block mt-0.5">
                  ينقل الفايت للاحتياطي (حتى 3 ساعات) دون تحريك بقية الأيام، ويزحّح الزائد تلقائياً إن وجد.
                </span>
              </button>
              <button
                onClick={handleApplyShiftOption}
                className="w-full p-4 rounded-2xl bg-[#181822] border border-[#2D2D3A] hover:border-[#F59E0B] text-white text-right font-bold text-xs sm:text-sm cursor-pointer"
              >
                <span className="block">2. زحّح كل الأيام من النهاردة</span>
                <span className="text-[11px] text-[#A1A1AA] block mt-0.5">
                  يبدأ العدّ من اليوم الحاضر مع الإبقاء على تقدمك كما هو.
                </span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
