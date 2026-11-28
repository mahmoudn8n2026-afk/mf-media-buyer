import React, { useState } from 'react';
import { 
  CheckCircle2, Circle, Clock, Award, ChevronDown, ChevronUp, 
  Sparkles, BookOpen, Layers, PlayCircle, Lock
} from 'lucide-react';

export default function CourseCurriculum({
  course,
  completedLessonIds,
  bookmarkedLessonIds,
  passedExamIds,
  onSelectLesson,
  onOpenExam
}) {
  const [openStages, setOpenStages] = useState({ 0: true, 1: true });

  const toggleStage = (idx) => {
    setOpenStages((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  // Calculate course completion stats
  let totalLessons = 0;
  let completedInCourse = 0;
  course.stages.forEach((s) => {
    s.lessons.forEach((l) => {
      totalLessons++;
      if (completedLessonIds.includes(l.id)) completedInCourse++;
    });
  });
  const percent = totalLessons > 0 ? Math.round((completedInCourse / totalLessons) * 100) : 0;

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Course Hero Card */}
      <div className="p-6 rounded-3xl bg-gradient-to-br from-[#16161A] to-[#101013] border border-[#27272A] relative overflow-hidden">
        <div className="max-w-2xl relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F59E0B]/10 border border-[#F59E0B]/30 text-xs font-bold text-[#F59E0B] mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            {course.badge}
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-white leading-tight">
            {course.title}
          </h1>
          <p className="text-sm text-[#A1A1AA] mt-2 leading-relaxed">
            {course.description}
          </p>

          {/* Stats Bar */}
          <div className="flex flex-wrap items-center gap-4 text-xs text-[#71717A] mt-4 pt-3 border-t border-[#24242A]">
            <span className="flex items-center gap-1.5 text-white font-medium">
              <Clock className="w-4 h-4 text-[#F59E0B]" />
              {course.duration}
            </span>
            <span>•</span>
            <span>{course.stages.length} مراحل دراسية</span>
            <span>•</span>
            <span>{totalLessons} درساً متاحاً</span>
          </div>

          {/* Progress Bar */}
          <div className="mt-4 space-y-1.5">
            <div className="flex justify-between text-xs">
              <span className="text-[#A1A1AA]">نسبة إنجازك في هذا الكورس:</span>
              <b className="font-latin text-[#F59E0B]">{percent}% ({completedInCourse} من {totalLessons} درس)</b>
            </div>
            <div className="w-full h-2 bg-[#1B1B20] rounded-full overflow-hidden border border-[#27272A]">
              <div
                className="h-full bg-gradient-to-r from-[#F59E0B] to-[#D97706] transition-all duration-500 rounded-full"
                style={{ width: `${percent}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Stages List */}
      <div className="space-y-4">
        {course.stages.map((stage, sIdx) => {
          const isOpen = openStages[sIdx] ?? false;

          // Stage completion
          const stageCompletedCount = stage.lessons.filter((l) =>
            completedLessonIds.includes(l.id)
          ).length;
          const isStageFinished = stageCompletedCount === stage.lessons.length;
          const isExamPassed = stage.exam && passedExamIds.includes(stage.exam.id);

          return (
            <div
              key={stage.id}
              className="rounded-2xl bg-[#131316] border border-[#24242A] overflow-hidden transition-all"
            >
              {/* Stage Header */}
              <div
                onClick={() => toggleStage(sIdx)}
                className="p-4 sm:p-5 flex items-center justify-between gap-4 cursor-pointer hover:bg-[#18181D] transition-colors"
              >
                <div className="flex items-start gap-3.5">
                  <div className={`w-8 h-8 rounded-xl flex items-center justify-center text-xs font-bold shrink-0 mt-0.5 ${
                    isStageFinished
                      ? 'bg-[#10B981]/15 text-[#10B981] border border-[#10B981]/30'
                      : 'bg-[#1F1F26] text-[#F59E0B] border border-[#2E2E38]'
                  }`}>
                    {isStageFinished ? '✓' : stage.number}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-[#F59E0B]">المرحلة {stage.number}</span>
                      <span className="text-[11px] text-[#71717A]">• {stage.lessons.length} دروس</span>
                    </div>
                    <h3 className="text-base font-extrabold text-white mt-0.5">
                      {stage.title}
                    </h3>
                    <p className="text-xs text-[#71717A] mt-1 line-clamp-1">
                      {stage.description}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <div className="hidden sm:block text-left text-xs font-latin text-[#71717A]">
                    {stageCompletedCount}/{stage.lessons.length}
                  </div>
                  <button className="p-1 rounded-lg text-[#71717A]">
                    {isOpen ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              {/* Stage Lessons Drawer */}
              {isOpen && (
                <div className="border-t border-[#1F1F24] divide-y divide-[#1B1B20] bg-[#0E0E11]">
                  {stage.lessons.map((lesson) => {
                    const isCompleted = completedLessonIds.includes(lesson.id);
                    const isBookmarked = bookmarkedLessonIds.includes(lesson.id);

                    return (
                      <div
                        key={lesson.id}
                        onClick={() => onSelectLesson(course.id, lesson.id)}
                        className="p-3.5 sm:px-5 flex items-center justify-between gap-3 hover:bg-[#15151A] cursor-pointer transition-colors group"
                      >
                        <div className="flex items-center gap-3">
                          <div className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 ${
                            isCompleted ? 'text-[#10B981]' : 'text-[#3F3F4A]'
                          }`}>
                            {isCompleted ? (
                              <CheckCircle2 className="w-5 h-5" />
                            ) : (
                              <Circle className="w-4 h-4" />
                            )}
                          </div>
                          <div>
                            <h4 className="text-xs sm:text-sm font-bold text-[#F4F4F5] group-hover:text-[#F59E0B] transition-colors">
                              {lesson.title}
                            </h4>
                            <p className="text-[11px] text-[#71717A] line-clamp-1 mt-0.5">
                              {lesson.summary}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-3 shrink-0">
                          {isBookmarked && (
                            <span className="text-[10px] text-[#F59E0B] bg-[#F59E0B]/10 px-1.5 py-0.5 rounded">
                              محفوظ
                            </span>
                          )}
                          <span className="text-xs text-[#71717A] font-latin">
                            {lesson.duration}
                          </span>
                        </div>
                      </div>
                    );
                  })}

                  {/* Stage Exam Box */}
                  {stage.exam && (
                    <div className="p-4 bg-[#14130F] border-t border-[#2B2312] flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5">
                        <Award className="w-5 h-5 text-[#F59E0B]" />
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-bold text-white">
                              {stage.exam.title}
                            </span>
                            {isExamPassed && (
                              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#10B981]/20 text-[#10B981]">
                                تم الاجتياز ✓
                              </span>
                            )}
                          </div>
                          <span className="text-[11px] text-[#A1A1AA]">
                            {stage.exam.questions.length} أسئلة لتقييم استيعابك
                          </span>
                        </div>
                      </div>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onOpenExam(stage.exam);
                        }}
                        className="px-4 py-1.5 rounded-xl bg-[#F59E0B] hover:bg-[#D97706] text-black text-xs font-extrabold shadow"
                      >
                        {isExamPassed ? 'إعادة الاختبار' : 'بدء الامتحان 📝'}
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
