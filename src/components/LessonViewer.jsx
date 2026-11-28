import React, { useState } from 'react';
import { 
  ArrowRight, ArrowLeft, CheckCircle2, Bookmark, BookmarkCheck, 
  Clock, Share2, ZoomIn, ZoomOut, Award, ChevronLeft, ChevronRight, Check, Sparkles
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
  const [fontSize, setFontSize] = useState(17); // px

  return (
    <div className="max-w-3xl mx-auto space-y-7 pb-24 anim-enter">
      {/* Top Breadcrumb & Controls */}
      <div className="flex items-center justify-between gap-3 text-xs border-b border-[#242430] pb-4">
        <button
          onClick={onBackToCourse}
          className="flex items-center gap-2 text-[#F59E0B] hover:text-[#D97706] font-bold font-heading transition-colors"
        >
          <ArrowRight className="w-4 h-4" />
          <span>الرجوع لفهرس الكورس</span>
        </button>

        {/* Text Size Controls & Bookmark */}
        <div className="flex items-center gap-2.5">
          <div className="flex items-center bg-[#181822] border border-[#272734] rounded-xl p-1 shadow-inner">
            <button
              onClick={() => setFontSize(Math.max(15, fontSize - 1))}
              className="px-2.5 py-1 text-xs text-[#A1A1AA] hover:text-white font-bold"
              title="تصغير الخط"
            >
              A-
            </button>
            <span className="w-px h-3.5 bg-[#2E2E3C]" />
            <button
              onClick={() => setFontSize(Math.min(23, fontSize + 1))}
              className="px-2.5 py-1 text-xs text-[#A1A1AA] hover:text-white font-bold"
              title="تكبير الخط"
            >
              A+
            </button>
          </div>

          <button
            onClick={() => onToggleBookmark(lesson.id)}
            className={`p-2.5 rounded-xl border transition-all ${
              isBookmarked
                ? 'bg-[#F59E0B]/20 border-[#F59E0B] text-[#F59E0B]'
                : 'bg-[#181822] border-[#272734] text-[#71717A] hover:text-[#A1A1AA]'
            }`}
            title="حفظ الدرس في المفضلة"
          >
            {isBookmarked ? <BookmarkCheck className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Lesson Meta Header */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-[#F59E0B] font-heading">
          <span className="px-2.5 py-0.5 rounded-md bg-[#F59E0B]/15 border border-[#F59E0B]/30">{course.title}</span>
          <span className="text-[#71717A]">•</span>
          <span className="text-[#A1A1AA]">المرحلة {stage.number}: {stage.title}</span>
        </div>

        <h1 className="text-2xl sm:text-4xl font-black text-white leading-tight font-heading">
          {lesson.title}
        </h1>

        <div className="flex items-center gap-3 text-xs text-[#A1A1AA] pt-1">
          <span className="flex items-center gap-1.5 font-latin text-[#F59E0B] font-bold">
            <Clock className="w-4 h-4" />
            {lesson.duration} قراءة وتطبيق
          </span>
          <span>•</span>
          <span>الدرس رقم {lesson.number}</span>
        </div>
      </div>

      {/* Summary Highlight Box */}
      <div className="p-5 rounded-2xl bg-gradient-to-r from-[#1A1810] to-[#14141A] border border-[#F59E0B]/30 text-sm text-[#D4D4D8] leading-relaxed shadow-md">
        <div className="flex items-center gap-2 text-[#F59E0B] font-bold font-heading mb-1.5">
          <Sparkles className="w-4 h-4" />
          <span>ملخص الدرس السريع:</span>
        </div>
        <p className="text-xs sm:text-sm text-[#E4E4E7] leading-relaxed">
          {lesson.summary}
        </p>
      </div>

      {/* Main Lesson Body HTML with font size control */}
      <div 
        className="lesson-body text-[#F4F4F5] leading-loose space-y-4 pt-2"
        style={{ fontSize: `${fontSize}px` }}
        dangerouslySetInnerHTML={{ __html: lesson.content }}
      />

      {/* Completion Action Box */}
      <div className="p-6 rounded-3xl bg-[#14141A] border border-[#272734] flex flex-col sm:flex-row items-center justify-between gap-4 shadow-lg">
        <div>
          <h4 className="font-extrabold text-base text-white font-heading">
            هل استوعبت هذا الدرس جيداً؟
          </h4>
          <p className="text-xs sm:text-sm text-[#A1A1AA] mt-0.5">
            علّم على الدرس كـ «مكتمل» لتسجيل إنجازك وحفظه على جهازك.
          </p>
        </div>
        <button
          onClick={() => onToggleComplete(lesson.id)}
          className={`w-full sm:w-auto px-6 py-3 rounded-2xl font-black text-xs sm:text-sm flex items-center justify-center gap-2 transition-all font-heading ${
            isCompleted
              ? 'bg-gradient-to-r from-[#10B981] to-[#059669] text-black shadow-lg shadow-[#10B981]/25 scale-100'
              : 'bg-[#1E1E26] hover:bg-[#282834] text-white border border-[#343444]'
          }`}
        >
          <CheckCircle2 className="w-4 h-4" />
          <span>{isCompleted ? 'تمت دراسة الدرس بنجاح ✓' : 'تحديد كـ مكتمل'}</span>
        </button>
      </div>

      {/* Stage Exam Callout if available */}
      {stage.exam && (
        <div className="p-5 sm:p-6 rounded-3xl bg-gradient-to-r from-[#1A1810] via-[#16161C] to-[#121216] border border-[#F59E0B]/40 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xl">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-[#F59E0B]/20 border border-[#F59E0B]/45 flex items-center justify-center text-[#F59E0B] shrink-0 shadow-sm">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <h5 className="font-black text-base text-white font-heading">
                امتحان المرحلة {stage.number} متاح الآن
              </h5>
              <p className="text-xs sm:text-sm text-[#D4D4D8] mt-0.5">
                اختبر فهمك لمفاهيم هذه المرحلة وتأكد من استيعابك للمادة النظرية والتطبيقية.
              </p>
            </div>
          </div>
          <button
            onClick={() => onOpenExam(stage.exam)}
            className="w-full sm:w-auto px-5 py-3 rounded-xl bg-gradient-to-r from-[#F59E0B] to-[#D97706] hover:brightness-110 text-black text-xs sm:text-sm font-black shrink-0 font-heading shadow-md"
          >
            بدء الامتحان
          </button>
        </div>
      )}

      {/* Bottom Navigation (Next / Prev Lessons) */}
      <div className="pt-6 border-t border-[#242430] flex items-center justify-between gap-3.5">
        {onPrevLesson ? (
          <button
            onClick={onPrevLesson}
            className="flex-1 p-4 rounded-2xl bg-[#14141A] border border-[#262632] hover:border-[#3A3A4A] text-right flex items-center gap-3 transition-all group interactive-card"
          >
            <ChevronRight className="w-5 h-5 text-[#F59E0B] shrink-0 group-hover:translate-x-1.5 transition-transform" />
            <div>
              <span className="text-[10px] text-[#A1A1AA] block font-heading">الدرس السابق</span>
              <span className="text-xs sm:text-sm font-bold text-white line-clamp-1 font-heading">الرجوع للسابق</span>
            </div>
          </button>
        ) : <div className="flex-1" />}

        {onNextLesson ? (
          <button
            onClick={onNextLesson}
            className="flex-1 p-4 rounded-2xl bg-[#14141A] border border-[#262632] hover:border-[#F59E0B]/60 text-left flex items-center justify-end gap-3 transition-all group interactive-card"
          >
            <div>
              <span className="text-[10px] text-[#A1A1AA] block font-heading">الدرس القادم</span>
              <span className="text-xs sm:text-sm font-bold text-white line-clamp-1 font-heading">الانتقال للتالي</span>
            </div>
            <ChevronLeft className="w-5 h-5 text-[#F59E0B] shrink-0 group-hover:-translate-x-1.5 transition-transform" />
          </button>
        ) : <div className="flex-1" />}
      </div>
    </div>
  );
}
