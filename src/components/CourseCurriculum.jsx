import React, { useState } from 'react';
import { CheckCircle2, Circle, Clock, Award, ChevronDown, ChevronUp, Sparkles, AlertCircle } from 'lucide-react';
import { QUIZZES } from '../utils/catalog';
import { getRiyadhToday } from '../utils/dateRiyadh';
import { getLessonStatus, getStageStatus } from '../utils/quizEngine';

export default function CourseCurriculum({
  course,
  state,
  onSelectLesson,
  onOpenExam,
}) {
  const [openStages, setOpenStages] = useState({ 0: true, 1: true });
  const today = getRiyadhToday();
  const passScore = state.passScore || 0.7;

  const toggleStage = (idx) => {
    setOpenStages((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  // Build lesson status map dynamically (P0.3 & P1.4)
  const lessonStatusMap = {};
  let totalLessons = 0;
  let doneCount = 0;

  course.stages.forEach((s) => {
    s.lessons.forEach((l) => {
      totalLessons++;
      const st = getLessonStatus({
        lesson: l,
        startedLessons: state.startedLessons,
        completedLessons: state.completedLessons,
        examScores: state.examScores,
        spacedQueue: state.spacedQueue,
        todayRiyadh: today,
        passScore,
      });
      lessonStatusMap[l.id] = st;
      if (st === 'done') doneCount++;
    });
  });

  const percent = totalLessons > 0 ? Math.round((doneCount / totalLessons) * 100) : 0;

  const badgeStyles = {
    not_started: { text: 'لسه', cls: 'bg-[#22222A] text-[#A1A1AA]', dot: 'text-[#52525B]' },
    in_progress: { text: 'شغّال', cls: 'bg-[#3B82F6]/20 text-[#60A5FA]', dot: 'text-[#3B82F6]' },
    done: { text: 'خلص ✓', cls: 'bg-[#10B981]/20 text-[#10B981]', dot: 'text-[#10B981]' },
    needs_review: { text: 'مراجعة', cls: 'bg-[#F59E0B]/20 text-[#F59E0B]', dot: 'text-[#F59E0B]' },
  };

  return (
    <div className="space-y-6 anim-enter">
      {/* Course Hero Card */}
      <div className="p-6 rounded-3xl bg-gradient-to-br from-[#16161C] to-[#101014] border border-[#272732]">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F59E0B]/15 border border-[#F59E0B]/30 text-xs font-bold text-[#F59E0B] mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{course.badge}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-white leading-tight font-heading">
            {course.title}
          </h1>
          <p className="text-xs sm:text-sm text-[#D4D4D8] mt-2 leading-relaxed">
            {course.description}
          </p>

          <div className="flex flex-wrap items-center gap-4 text-xs text-[#A1A1AA] mt-4 pt-3 border-t border-[#242430]">
            <span>{course.stages.length} مراحل دراسية</span>
            <span>•</span>
            <span>{totalLessons} درساً متاحاً</span>
          </div>

          <div className="mt-4 space-y-1.5">
            <div className="flex justify-between text-xs">
              <span className="text-[#A1A1AA]">الإنجاز الفعلي:</span>
              <b className="font-latin text-[#F59E0B]">{percent}% ({doneCount} من {totalLessons} درس)</b>
            </div>
            <div className="w-full h-2 bg-[#1B1B22] rounded-full overflow-hidden border border-[#272732]">
              <div
                className="h-full bg-gradient-to-r from-[#F59E0B] to-[#10B981] transition-all duration-500 rounded-full"
                style={{ width: `${percent}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Stages */}
      <div className="space-y-4">
        {course.stages.map((stage, sIdx) => {
          const isOpen = openStages[sIdx] ?? false;
          const stageStatus = getStageStatus(stage, lessonStatusMap);
          const stageDoneCount = stage.lessons.filter((l) => lessonStatusMap[l.id] === 'done').length;
          const stageExam = stage.examId ? QUIZZES[stage.examId] : null;
          const examScore = stageExam ? (state.examScores || {})[stageExam.id] : undefined;
          const isExamPassed = examScore !== undefined && examScore >= passScore * 100;

          const stStyle = badgeStyles[stageStatus];

          return (
            <div key={stage.id} className="rounded-2xl bg-[#131318] border border-[#242430] overflow-hidden">
              <div
                onClick={() => toggleStage(sIdx)}
                className="p-4 sm:p-5 flex items-center justify-between gap-4 cursor-pointer hover:bg-[#181820] transition-colors"
              >
                <div className="flex items-start gap-3.5">
                  <div className={`w-9 h-9 rounded-xl flex items-center justify-center text-xs font-black shrink-0 mt-0.5 border ${
                    stageStatus === 'done'
                      ? 'bg-[#10B981]/15 text-[#10B981] border-[#10B981]/35'
                      : stageStatus === 'in_progress'
                      ? 'bg-[#3B82F6]/15 text-[#60A5FA] border-[#3B82F6]/35'
                      : 'bg-[#1F1F26] text-[#A1A1AA] border-[#2E2E38]'
                  }`}>
                    {stageStatus === 'done' ? '✓' : stage.number}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-[#F59E0B]">المرحلة {stage.number}</span>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${stStyle.cls}`}>
                        {stStyle.text}
                      </span>
                    </div>
                    <h3 className="text-base font-extrabold text-white mt-0.5 font-heading">
                      {stage.title}
                    </h3>
                    <p className="text-xs text-[#A1A1AA] mt-0.5 line-clamp-1">{stage.description}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <span className="hidden sm:inline text-xs font-latin text-[#A1A1AA]">
                    {stageDoneCount}/{stage.lessons.length}
                  </span>
                  {isOpen ? <ChevronUp className="w-5 h-5 text-[#F59E0B]" /> : <ChevronDown className="w-5 h-5 text-[#71717A]" />}
                </div>
              </div>

              {isOpen && (
                <div className="border-t border-[#1F1F26] divide-y divide-[#1B1B22] bg-[#0E0E12]">
                  {stage.lessons.map((lesson) => {
                    const status = lessonStatusMap[lesson.id];
                    const b = badgeStyles[status];
                    const isBookmarked = (state.bookmarkedLessons || []).includes(lesson.id);

                    return (
                      <div
                        key={lesson.id}
                        onClick={() => onSelectLesson(course.id, lesson.id)}
                        className="p-3.5 sm:px-5 flex items-center justify-between gap-3 hover:bg-[#15151C] cursor-pointer transition-colors group"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 ${b.dot}`}>
                            {status === 'done' ? (
                              <CheckCircle2 className="w-5 h-5" />
                            ) : status === 'needs_review' ? (
                              <AlertCircle className="w-4 h-4" />
                            ) : (
                              <Circle className="w-4 h-4" />
                            )}
                          </div>
                          <div className="min-w-0">
                            <h4 className="text-xs sm:text-sm font-bold text-[#F4F4F5] group-hover:text-[#F59E0B] transition-colors truncate">
                              {stage.number}.{lesson.number} — {lesson.title}
                            </h4>
                            <p className="text-[11px] text-[#71717A] line-clamp-1 mt-0.5">{lesson.summary}</p>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          {isBookmarked && (
                            <span className="text-[10px] text-[#F59E0B] bg-[#F59E0B]/10 px-1.5 py-0.5 rounded">محفوظ</span>
                          )}
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${b.cls}`}>
                            {b.text}
                          </span>
                          <span className="hidden sm:inline text-xs text-[#71717A] font-latin">{lesson.duration}</span>
                        </div>
                      </div>
                    );
                  })}

                  {stageExam && (
                    <div className="p-4 bg-[#14130F] border-t border-[#2B2312] flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5">
                        <Award className="w-5 h-5 text-[#F59E0B] shrink-0" />
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-bold text-white">{stageExam.title}</span>
                            {examScore !== undefined && (
                              <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${isExamPassed ? 'bg-[#10B981]/20 text-[#10B981]' : 'bg-[#F59E0B]/20 text-[#F59E0B]'}`}>
                                {examScore}% {isExamPassed ? '✓' : ''}
                              </span>
                            )}
                          </div>
                          <span className="text-[11px] text-[#A1A1AA]">
                            {stageExam.questions.length} أسئلة
                          </span>
                        </div>
                      </div>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onOpenExam(stageExam);
                        }}
                        className="px-4 py-1.5 rounded-xl bg-[#F59E0B] text-black text-xs font-extrabold cursor-pointer shrink-0"
                      >
                        {isExamPassed ? 'إعادة الاختبار' : 'بدء الامتحان'}
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
