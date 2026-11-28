import React, { useState, useEffect, useMemo } from 'react';
import { Search, X, BookOpen, BookA, ArrowLeft, ChevronRight } from 'lucide-react';
import { foundationsCourse } from '../data/foundationsCourse';
import { metaAdsCourse } from '../data/metaAdsCourse';
import { advancedTrackingCourse } from '../data/advancedTrackingCourse';
import { glossaryData } from '../data/glossaryData';

export default function SearchModal({ isOpen, onClose, onSelectLesson, onSelectGlossary }) {
  const [query, setQuery] = useState('');

  // Handle escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  // Index all lessons
  const allLessons = useMemo(() => {
    const list = [];
    [foundationsCourse, metaAdsCourse, advancedTrackingCourse].forEach((course) => {
      course.stages.forEach((stage) => {
        stage.lessons.forEach((lesson) => {
          list.push({
            type: 'lesson',
            courseId: course.id,
            courseTitle: course.title,
            stageNumber: stage.number,
            stageTitle: stage.title,
            lessonId: lesson.id,
            title: lesson.title,
            summary: lesson.summary,
            content: lesson.content,
            duration: lesson.duration,
          });
        });
      });
    });
    return list;
  }, []);

  // Filter results
  const results = useMemo(() => {
    if (!query.trim()) return [];
    const q = query.toLowerCase().trim();

    const matchedLessons = allLessons.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.content.toLowerCase().includes(q) ||
        item.stageTitle.toLowerCase().includes(q)
    );

    const matchedGlossary = glossaryData.filter(
      (item) =>
        item.term.toLowerCase().includes(q) ||
        item.ar.toLowerCase().includes(q) ||
        item.definition.toLowerCase().includes(q)
    );

    return {
      lessons: matchedLessons.slice(0, 15),
      glossary: matchedGlossary.slice(0, 10),
    };
  }, [query, allLessons]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 px-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div 
        className="w-full max-w-2xl bg-[#131316] border border-[#27272A] rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[80vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input Bar */}
        <div className="p-4 border-b border-[#24242A] flex items-center gap-3">
          <Search className="w-5 h-5 text-[#F59E0B] shrink-0" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="ابحث عن مصطلح، قانون، درس، استراتيجية (مثل: GA4, MER, GTM, CAPI, مزاد)..."
            className="w-full bg-transparent text-white placeholder-[#71717A] text-sm focus:outline-none"
            autoFocus
          />
          {query && (
            <button 
              onClick={() => setQuery('')}
              className="p-1 rounded-full hover:bg-[#24242A] text-[#71717A]"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <button 
            onClick={onClose}
            className="text-xs bg-[#1F1F24] text-[#A1A1AA] hover:text-white px-2.5 py-1 rounded-lg border border-[#2E2E36]"
          >
            إغلاق
          </button>
        </div>

        {/* Results Body */}
        <div className="p-3 overflow-y-auto flex-1 space-y-4">
          {!query.trim() ? (
            <div className="py-12 text-center text-[#71717A]">
              <Search className="w-8 h-8 mx-auto mb-3 opacity-30 text-[#F59E0B]" />
              <p className="text-sm">اكتب كلمة للبحث الفوري في كورس التأسيس وكورس ميتا وماستر كلاس GA4 والقاموس</p>
              <div className="flex flex-wrap justify-center gap-2 mt-4 max-w-md mx-auto">
                {['GA4', 'DataLayer', 'MER', 'GTM', 'CAPI', 'Advantage+', '3:2:2', 'ROAS', 'UTM'].map((tag) => (
                  <button
                    key={tag}
                    onClick={() => setQuery(tag)}
                    className="text-xs px-2.5 py-1 rounded-full bg-[#18181B] border border-[#24242A] text-[#A1A1AA] hover:border-[#F59E0B] hover:text-[#F59E0B] transition-all"
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>
          ) : results.lessons.length === 0 && results.glossary.length === 0 ? (
            <div className="py-12 text-center text-[#71717A]">
              <p className="text-sm">لم يتم العثور على نتائج تطابق «{query}»</p>
            </div>
          ) : (
            <>
              {/* Glossary Matches */}
              {results.glossary.length > 0 && (
                <div>
                  <h4 className="text-xs font-bold text-[#F59E0B] uppercase tracking-wider px-2 mb-2 flex items-center gap-1.5">
                    <BookA className="w-3.5 h-3.5" />
                    مصطلحات القاموس ({results.glossary.length})
                  </h4>
                  <div className="space-y-1.5">
                    {results.glossary.map((term, i) => (
                      <div
                        key={i}
                        onClick={() => {
                          onSelectGlossary(term);
                          onClose();
                        }}
                        className="p-3 rounded-xl bg-[#18181C] border border-[#24242A] hover:border-[#F59E0B]/50 cursor-pointer transition-all flex items-start justify-between gap-3 group"
                      >
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-latin font-bold text-white text-sm group-hover:text-[#F59E0B] transition-colors">
                              {term.term}
                            </span>
                            <span className="text-xs text-[#A1A1AA]">({term.ar})</span>
                            <span className="text-[10px] px-1.5 py-0.5 rounded bg-[#27272A] text-[#A1A1AA]">
                              {term.category}
                            </span>
                          </div>
                          <p className="text-xs text-[#71717A] mt-1 line-clamp-1">
                            {term.definition}
                          </p>
                        </div>
                        <ArrowLeft className="w-4 h-4 text-[#71717A] group-hover:text-[#F59E0B] shrink-0 mt-1 transition-colors" />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Lesson Matches */}
              {results.lessons.length > 0 && (
                <div>
                  <h4 className="text-xs font-bold text-[#F59E0B] uppercase tracking-wider px-2 mb-2 flex items-center gap-1.5">
                    <BookOpen className="w-3.5 h-3.5" />
                    الدروس المطابقة ({results.lessons.length})
                  </h4>
                  <div className="space-y-1.5">
                    {results.lessons.map((lesson) => (
                      <div
                        key={lesson.lessonId}
                        onClick={() => {
                          onSelectLesson(lesson.courseId, lesson.lessonId);
                          onClose();
                        }}
                        className="p-3 rounded-xl bg-[#18181C] border border-[#24242A] hover:border-[#F59E0B]/50 cursor-pointer transition-all flex items-start justify-between gap-3 group"
                      >
                        <div>
                          <div className="flex items-center gap-2 text-[11px] text-[#F59E0B]">
                            <span>{lesson.courseTitle}</span>
                            <span>•</span>
                            <span className="text-[#71717A]">المرحلة {lesson.stageNumber}</span>
                          </div>
                          <h5 className="font-bold text-sm text-white group-hover:text-[#F59E0B] transition-colors mt-0.5">
                            {lesson.title}
                          </h5>
                          <p className="text-xs text-[#A1A1AA] mt-1 line-clamp-1">
                            {lesson.summary}
                          </p>
                        </div>
                        <span className="text-[11px] text-[#71717A] shrink-0 font-latin">
                          {lesson.duration}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
