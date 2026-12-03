import React, { useEffect } from 'react';
import {
  ArrowRight, CheckCircle2, Bookmark, BookmarkCheck,
  Clock, Award, ChevronLeft, ChevronRight, Sparkles, ExternalLink, AlertCircle
} from 'lucide-react';
import { QUIZZES } from '../utils/catalog';

function formatLessonContent(raw = '') {
  // Convert markdown blocks cleanly alongside existing HTML divs without touching HTML blocks
  const lines = String(raw).split('\n');
  let html = '';
  let inList = false;

  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed) {
      if (inList) {
        html += '</ul>';
        inList = false;
      }
      continue;
    }

    if (trimmed.startsWith('<div') || trimmed.startsWith('</div') || trimmed.startsWith('<span') || trimmed.startsWith('<b>')) {
      if (inList) {
        html += '</ul>';
        inList = false;
      }
      html += line + '\n';
      continue;
    }

    const formatInline = (txt) =>
      txt
        .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
        .replace(/`([^`]+)`/g, '<code class="px-1.5 py-0.5 rounded bg-[#1F1F28] text-[#F59E0B] font-mono text-xs" dir="ltr">$1</code>');

    if (trimmed === '---') {
      if (inList) {
        html += '</ul>';
        inList = false;
      }
      html += '<hr class="border-[#242430] my-4" />';
    } else if (trimmed.startsWith('### ')) {
      if (inList) {
        html += '</ul>';
        inList = false;
      }
      html += `<h3>${formatInline(trimmed.slice(4))}</h3>`;
    } else if (trimmed.startsWith('## ')) {
      if (inList) {
        html += '</ul>';
        inList = false;
      }
      html += `<h2>${formatInline(trimmed.slice(3))}</h2>`;
    } else if (trimmed.startsWith('> ')) {
      if (inList) {
        html += '</ul>';
        inList = false;
      }
      html += `<blockquote>${formatInline(trimmed.slice(2))}</blockquote>`;
    } else if (trimmed.startsWith('* ') || trimmed.startsWith('- ')) {
      if (!inList) {
        html += '<ul class="list-disc pr-5 space-y-1.5">';
        inList = true;
      }
      html += `<li>${formatInline(trimmed.slice(2))}</li>`;
    } else if (/^\d+\.\s/.test(trimmed)) {
      if (!inList) {
        html += '<ul class="list-decimal pr-5 space-y-1.5">';
        inList = true;
      }
      html += `<li>${formatInline(trimmed.replace(/^\d+\.\s/, ''))}</li>`;
    } else {
      if (inList) {
        html += '</ul>';
        inList = false;
      }
      html += `<p>${formatInline(trimmed)}</p>`;
    }
  }
  if (inList) html += '</ul>';
  return html;
}

export default function LessonViewer({
  course,
  stage,
  lesson,
  status,
  isCompleted,
  isBookmarked,
  passScore = 0.7,
  examScores = {},
  initialScrollY = 0,
  onSaveScroll,
  onToggleComplete,
  onToggleBookmark,
  onPrevLesson,
  onNextLesson,
  onOpenExam,
  onBackToCourse,
}) {
  const linkedExam = lesson.quizId ? QUIZZES[lesson.quizId] : QUIZZES[stage.examId];
  const bestQuizScore = linkedExam ? examScores[linkedExam.id] : undefined;
  const quizPassed = !linkedExam || (bestQuizScore !== undefined && bestQuizScore >= passScore * 100);

  useEffect(() => {
    if (initialScrollY > 0) {
      setTimeout(() => {
        window.scrollTo({ top: initialScrollY, behavior: 'auto' });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [lesson.id]);

  useEffect(() => {
    let timer;
    const handleScroll = () => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        if (onSaveScroll) onSaveScroll(lesson.courseId || course.id, lesson.id, window.scrollY);
      }, 250);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      clearTimeout(timer);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [lesson.id, course.id]);

  const statusConfig = {
    not_started: { text: 'لسه', cls: 'bg-[#272732] text-[#A1A1AA] border-[#383846]' },
    in_progress: { text: 'شغّال', cls: 'bg-[#3B82F6]/20 text-[#60A5FA] border-[#3B82F6]/40' },
    done: { text: 'خلص ✓', cls: 'bg-[#10B981]/20 text-[#10B981] border-[#10B981]/40' },
    needs_review: { text: 'محتاج مراجعة', cls: 'bg-[#F59E0B]/20 text-[#F59E0B] border-[#F59E0B]/40' },
  };
  const stBadge = statusConfig[status] || statusConfig.not_started;

  return (
    <div className="max-w-3xl mx-auto space-y-6 pb-24 anim-enter">
      {/* Top Bar */}
      <div className="flex items-center justify-between gap-3 text-xs border-b border-[#242430] pb-4">
        <button
          onClick={onBackToCourse}
          className="flex items-center gap-2 text-[#F59E0B] hover:text-[#D97706] font-bold font-heading cursor-pointer"
        >
          <ArrowRight className="w-4 h-4" />
          <span>الرجوع لفهرس الكورس</span>
        </button>

        <div className="flex items-center gap-2">
          <span className={`text-[11px] font-bold px-2.5 py-1 rounded-full border ${stBadge.cls}`}>
            {stBadge.text}
          </span>
          <button
            onClick={() => onToggleBookmark(lesson.id)}
            aria-label="حفظ الدرس"
            className={`p-2 rounded-xl border transition-all cursor-pointer ${
              isBookmarked
                ? 'bg-[#F59E0B]/20 border-[#F59E0B] text-[#F59E0B]'
                : 'bg-[#181822] border-[#272734] text-[#71717A] hover:text-[#A1A1AA]'
            }`}
          >
            {isBookmarked ? <BookmarkCheck className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Numbered Lesson Meta Header (P0.2) */}
      <div className="space-y-2.5">
        <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-[#F59E0B] font-heading">
          <span className="px-2.5 py-0.5 rounded-md bg-[#F59E0B]/15 border border-[#F59E0B]/30">
            {course.title}
          </span>
          <span className="text-[#71717A]">•</span>
          <span className="text-[#E4E4E7]">
            مرحلة {stage.number} / درس {stage.number}.{lesson.number}
          </span>
        </div>

        <h1 className="text-2xl sm:text-4xl font-black text-white leading-tight font-heading">
          {lesson.title}
        </h1>

        <div className="flex items-center gap-3 text-xs text-[#A1A1AA]">
          <span className="flex items-center gap-1.5 font-latin text-[#F59E0B] font-bold">
            <Clock className="w-4 h-4" />
            {lesson.duration}
          </span>
          <span>•</span>
          <span>الترتيب العام: #{lesson.globalIndex}</span>
        </div>
      </div>

      {/* Summary */}
      <div className="p-5 rounded-2xl bg-gradient-to-r from-[#1A1810] to-[#14141A] border border-[#F59E0B]/30 text-sm text-[#E4E4E7] leading-relaxed">
        <div className="flex items-center gap-2 text-[#F59E0B] font-bold font-heading mb-1">
          <Sparkles className="w-4 h-4" />
          <span>ملخص الدرس:</span>
        </div>
        <p className="text-xs sm:text-sm leading-relaxed">{lesson.summary}</p>
      </div>

      {/* Body HTML */}
      <div
        className="lesson-body text-[#F4F4F5] leading-loose space-y-4 pt-1"
        dangerouslySetInnerHTML={{ __html: formatLessonContent(lesson.content) }}
      />

      {/* Takeaways (3 points) */}
      {Array.isArray(lesson.takeaways) && lesson.takeaways.length > 0 && (
        <div className="p-5 rounded-2xl bg-[#131318] border border-[#10B981]/30 space-y-2">
          <div className="text-xs font-extrabold text-[#10B981] font-heading">📌 أهم 3 نقاط تستفيدها من الدرس:</div>
          {lesson.takeaways.map((tk, idx) => (
            <p key={idx} className="text-xs sm:text-sm text-[#E4E4E7] leading-relaxed">• {tk}</p>
          ))}
        </div>
      )}

      {/* Optional Lesson Exercise */}
      {lesson.exercise && (
        <div className="p-5 rounded-2xl bg-[#14141C] border border-[#3B82F6]/35 space-y-1.5">
          <div className="text-xs font-extrabold text-[#60A5FA] font-heading">📝 تمرين تطبيقي:</div>
          <p className="text-xs sm:text-sm text-[#E4E4E7] leading-relaxed">{lesson.exercise}</p>
        </div>
      )}

      {/* P0.3 Completion + Exam Action */}
      <div className="p-5 sm:p-6 rounded-3xl bg-[#14141A] border border-[#272734] space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h4 className="font-extrabold text-base text-white font-heading">إتمام الدرس</h4>
            <p className="text-xs text-[#A1A1AA] mt-0.5">
              يصبح الدرس «خلص ✓» عند الضغط على «خلّصت الدرس» واجتياز امتحانه بنسبة {Math.round(passScore * 100)}% فأكثر.
            </p>
          </div>
          <button
            onClick={() => onToggleComplete(lesson.id)}
            className={`w-full sm:w-auto px-6 py-3 rounded-2xl font-black text-xs sm:text-sm flex items-center justify-center gap-2 transition-all cursor-pointer font-heading shrink-0 ${
              isCompleted
                ? 'bg-[#10B981] text-black shadow-lg shadow-[#10B981]/20'
                : 'bg-[#F59E0B] text-black hover:brightness-110'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>{isCompleted ? 'خلّصت الدرس ✓' : 'خلّصت الدرس'}</span>
          </button>
        </div>

        {linkedExam && (
          <div className="pt-3 border-t border-[#22222C] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs">
              <Award className="w-4 h-4 text-[#F59E0B] shrink-0" />
              <span className="text-[#E4E4E7] font-bold">{linkedExam.title}</span>
              {bestQuizScore !== undefined && (
                <span className={`font-latin font-black ${quizPassed ? 'text-[#10B981]' : 'text-[#F59E0B]'}`}>
                  ({bestQuizScore}%)
                </span>
              )}
            </div>
            <button
              onClick={() => onOpenExam(linkedExam)}
              className="px-4 py-2 rounded-xl bg-[#1F1F2A] border border-[#F59E0B]/40 hover:bg-[#F59E0B] hover:text-black text-[#F59E0B] text-xs font-extrabold transition-all cursor-pointer shrink-0"
            >
              {bestQuizScore !== undefined ? 'إعادة الامتحان' : 'حل الامتحان الآن'}
            </button>
          </div>
        )}

        {isCompleted && !quizPassed && (
          <div className="p-3 rounded-xl bg-[#F59E0B]/10 border border-[#F59E0B]/30 text-xs text-[#F59E0B] flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>جميل! متبقي فقط اجتياز الامتحان أعلاه بنسبة {Math.round(passScore * 100)}% ليتحول الدرس إلى «خلص ✓».</span>
          </div>
        )}
      </div>

      {/* P3.3 Source & Updated At Footer */}
      {lesson.source && (
        <div className="p-3.5 rounded-2xl bg-[#0F0F13] border border-[#22222A] text-xs text-[#A1A1AA] flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <span>المصدر:</span>
            <a
              href={lesson.source.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#F59E0B] hover:underline font-bold inline-flex items-center gap-1"
            >
              <span>{lesson.source.name}</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
          <span>آخر مراجعة: <b className="font-latin text-[#E4E4E7]">{lesson.updated_at}</b></span>
        </div>
      )}

      {/* P0.2 Global Ordered Prev / Next Navigation */}
      <div className="pt-4 border-t border-[#242430] flex items-center justify-between gap-3">
        {onPrevLesson ? (
          <button
            onClick={onPrevLesson}
            className="flex-1 p-4 rounded-2xl bg-[#14141A] border border-[#262632] hover:border-[#3A3A4A] text-right flex items-center gap-2.5 transition-all cursor-pointer"
          >
            <ChevronRight className="w-5 h-5 text-[#F59E0B] shrink-0" />
            <div className="min-w-0">
              <span className="text-[10px] text-[#A1A1AA] block">السابق</span>
              <span className="text-xs font-bold text-white truncate block">{onPrevLesson.title}</span>
            </div>
          </button>
        ) : <div className="flex-1" />}

        {onNextLesson ? (
          <button
            onClick={onNextLesson}
            className="flex-1 p-4 rounded-2xl bg-[#14141A] border border-[#262632] hover:border-[#F59E0B]/60 text-left flex items-center justify-end gap-2.5 transition-all cursor-pointer"
          >
            <div className="min-w-0">
              <span className="text-[10px] text-[#A1A1AA] block">التالي</span>
              <span className="text-xs font-bold text-white truncate block">{onNextLesson.title}</span>
            </div>
            <ChevronLeft className="w-5 h-5 text-[#F59E0B] shrink-0" />
          </button>
        ) : <div className="flex-1" />}
      </div>
    </div>
  );
}
