import React, { useState } from 'react';
import { 
  ArrowRight, ArrowLeft, CheckCircle2, Bookmark, BookmarkCheck, 
  Clock, Share2, ZoomIn, ZoomOut, Award, ChevronLeft, ChevronRight, Check
} from 'lucide-react';

export default function LessonViewer({
  course,
  stage,
  lesson,
  isCompleted,
  isBookmarked,
  onToggleComplete,
  onToggleBookmark,
  onPrevLesson,
  onNextLesson,
  onOpenExam,
  onBackToCourse
}) {
  const [fontSize, setFontSize] = useState(16); // px

  return (
    <div className="max-w-3xl mx-auto space-y-6 animate-in fade-in duration-200 pb-20">
      {/* Top Breadcrumb & Controls */}
      <div className="flex items-center justify-between gap-3 text-xs border-b border-[#24242A] pb-3">
        <button
          onClick={onBackToCourse}
          className="flex items-center gap-1.5 text-[#F59E0B] hover:text-[#D97706] font-bold"
        >
          <ArrowRight className="w-4 h-4" />
          <span>الرجوع لفهرس الكورس</span>
        </button>

        {/* Text Size Controls & Bookmark */}
        <div className="flex items-center gap-2">
          <div className="flex items-center bg-[#18181D] border border-[#27272A] rounded-lg p-0.5">
            <button
              onClick={() => setFontSize(Math.max(14, fontSize - 1))}
              className="px-2 py-1 text-xs text-[#A1A1AA] hover:text-white"
              title="تصغير الخط"
            >
              A-
            </button>
            <span className="w-px h-3 bg-[#2E2E36]" />
            <button
              onClick={() => setFontSize(Math.min(22, fontSize + 1))}
              className="px-2 py-1 text-xs text-[#A1A1AA] hover:text-white"
              title="تكبير الخط"
            >
              A+
            </button>
          </div>

          <button
            onClick={() => onToggleBookmark(lesson.id)}
            className={`p-2 rounded-lg border transition-all ${
              isBookmarked
                ? 'bg-[#F59E0B]/15 border-[#F59E0B] text-[#F59E0B]'
                : 'bg-[#18181D] border-[#27272A] text-[#71717A] hover:text-[#A1A1AA]'
            }`}
            title="حفظ الدرس في المفضلة"
          >
            {isBookmarked ? <BookmarkCheck className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Lesson Meta Header */}
      <div className="space-y-2">
        <div className="flex items-center gap-2 text-xs font-bold text-[#F59E0B]">
          <span>{course.title}</span>
          <span>•</span>
          <span className="text-[#A1A1AA]">المرحلة {stage.number}: {stage.title}</span>
        </div>

        <h1 className="text-2xl sm:text-3xl font-extrabold text-white leading-tight">
          {lesson.title}
        </h1>

        <div className="flex items-center gap-3 text-xs text-[#71717A] pt-1">
          <span className="flex items-center gap-1 font-latin">
            <Clock className="w-3.5 h-3.5 text-[#F59E0B]" />
            {lesson.duration} قراءة وتطبيق
          </span>
          <span>•</span>
          <span>الدرس رقم {lesson.number}</span>
        </div>
      </div>

      {/* Summary Highlight Box */}
      <div className="p-4 rounded-2xl bg-[#141418] border border-[#26262E] text-xs sm:text-sm text-[#A1A1AA] leading-relaxed">
        <b className="text-[#F59E0B] block mb-1">🎯 ملخص الدرس السريع:</b>
        {lesson.summary}
      </div>

      {/* Main Lesson Body HTML */}
      <div 
        className="lesson-body text-[#F4F4F5] leading-loose space-y-4 pt-2"
        style={{ fontSize: `${fontSize}px` }}
        dangerouslySetInnerHTML={{ __html: lesson.content }}
      />

      {/* Completion Action Box */}
      <div className="p-5 rounded-2xl bg-[#141418] border border-[#27272A] flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h4 className="font-extrabold text-sm text-white">
            هل استوعبت هذا الدرس جيداً؟
          </h4>
          <p className="text-xs text-[#71717A] mt-0.5">
            علّم على الدرس كـ «مكتمل» لتسجيل تقدمك وحفظه على جهازك.
          </p>
        </div>
        <button
          onClick={() => onToggleComplete(lesson.id)}
          className={`w-full sm:w-auto px-5 py-2.5 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all ${
            isCompleted
              ? 'bg-[#10B981] text-black shadow-lg shadow-[#10B981]/20'
              : 'bg-[#1E1E24] hover:bg-[#282832] text-white border border-[#32323D]'
          }`}
        >
          <CheckCircle2 className="w-4 h-4" />
          {isCompleted ? 'تمت دراسة الدرس ✓' : 'تحديد كـ مكتمل'}
        </button>
      </div>

      {/* Stage Exam Callout if available */}
      {stage.exam && (
        <div className="p-4 rounded-2xl bg-gradient-to-r from-[#1A1810] to-[#141417] border border-[#F59E0B]/30 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#F59E0B]/15 border border-[#F59E0B]/40 flex items-center justify-center text-[#F59E0B]">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <h5 className="font-extrabold text-sm text-white">
                امتحان المرحلة {stage.number} متاح الآن
              </h5>
              <p className="text-xs text-[#A1A1AA] mt-0.5">
                اختبر فهمك لمفاهيم هذه المرحلة وتأكد من استيعابك للمادة.
              </p>
            </div>
          </div>
          <button
            onClick={() => onOpenExam(stage.exam)}
            className="px-4 py-2 rounded-xl bg-[#F59E0B] hover:bg-[#D97706] text-black text-xs font-extrabold shrink-0"
          >
            بدء الامتحان
          </button>
        </div>
      )}

      {/* Bottom Navigation (Next / Prev Lessons) */}
      <div className="pt-4 border-t border-[#24242A] flex items-center justify-between gap-3">
        {onPrevLesson ? (
          <button
            onClick={onPrevLesson}
            className="flex-1 p-3 rounded-xl bg-[#141418] border border-[#27272A] hover:border-[#383842] text-right flex items-center gap-2 transition-all group"
          >
            <ChevronRight className="w-5 h-5 text-[#F59E0B] shrink-0 group-hover:translate-x-1 transition-transform" />
            <div>
              <span className="text-[10px] text-[#71717A] block">الدرس السابق</span>
              <span className="text-xs font-bold text-white line-clamp-1">الرجوع للسابق</span>
            </div>
          </button>
        ) : <div className="flex-1" />}

        {onNextLesson ? (
          <button
            onClick={onNextLesson}
            className="flex-1 p-3 rounded-xl bg-[#141418] border border-[#27272A] hover:border-[#F59E0B]/50 text-left flex items-center justify-end gap-2 transition-all group"
          >
            <div>
              <span className="text-[10px] text-[#71717A] block">الدرس القادم</span>
              <span className="text-xs font-bold text-white line-clamp-1">الانتقال للتالي</span>
            </div>
            <ChevronLeft className="w-5 h-5 text-[#F59E0B] shrink-0 group-hover:-translate-x-1 transition-transform" />
          </button>
        ) : <div className="flex-1" />}
      </div>
    </div>
  );
}
