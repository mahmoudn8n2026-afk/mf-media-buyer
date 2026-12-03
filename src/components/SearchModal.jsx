import React, { useState, useEffect, useMemo } from 'react';
import { Search, X, BookOpen, BookA, ArrowLeft, Calculator, Award, NotebookPen } from 'lucide-react';
import { FLAT_LESSONS, GLOSSARY, FORMULAS, QUIZZES } from '../utils/catalog';
import { matchesArabicSearch } from '../utils/arabicSearch';

export default function SearchModal({
  isOpen,
  onClose,
  state,
  onSelectLesson,
  onSelectGlossary,
  onOpenFormulaSheet,
  onOpenExam,
  onOpenCampaignLog,
}) {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const results = useMemo(() => {
    if (!query.trim()) return { lessons: [], glossary: [], formulas: [], quizzes: [], logs: [] };

    const lessons = FLAT_LESSONS.filter((l) =>
      matchesArabicSearch(`${l.title} ${l.summary} ${l.content} ${l.stageTitle}`, query)
    ).slice(0, 12);

    const glossary = GLOSSARY.filter((g) =>
      matchesArabicSearch(`${g.term} ${g.ar} ${g.definition}`, query)
    ).slice(0, 8);

    const formulas = FORMULAS.filter((f) =>
      matchesArabicSearch(`${f.name} ${f.arName} ${f.formula} ${f.example}`, query)
    ).slice(0, 6);

    const quizzes = Object.values(QUIZZES)
      .filter((qz) =>
        matchesArabicSearch(
          `${qz.title} ${(qz.questions || []).map((q) => q.question).join(' ')}`,
          query
        )
      )
      .slice(0, 5);

    const logs = [
      ...(state?.campaigns || []).map((c) => ({ ...c, kind: 'حملة' })),
      ...(state?.notes || []).map((n) => ({ id: n.id, name: n.text, date: n.date, kind: 'ملاحظة' })),
    ]
      .filter((item) => matchesArabicSearch(`${item.name} ${item.decision || ''} ${item.notes || ''}`, query))
      .slice(0, 6);

    return { lessons, glossary, formulas, quizzes, logs };
  }, [query, state]);

  if (!isOpen) return null;

  const hasAny =
    results.lessons.length ||
    results.glossary.length ||
    results.formulas.length ||
    results.quizzes.length ||
    results.logs.length;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-12 sm:pt-16 px-4 bg-black/85 backdrop-blur-sm anim-enter" onClick={onClose}>
      <div
        className="w-full max-w-2xl bg-[#131318] border border-[#2A2A35] rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[82vh]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-4 border-b border-[#242430] flex items-center gap-3">
          <Search className="w-5 h-5 text-[#F59E0B] shrink-0" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="ابحث بالعربي أو الإنجليزي (مثال: اعلان، مقياس، ضريبة، سلة، CAPI)..."
            className="w-full bg-transparent text-white placeholder-[#71717A] focus:outline-none"
            autoFocus
          />
          {query && (
            <button onClick={() => setQuery('')} className="p-1 rounded-full hover:bg-[#242430] text-[#A1A1AA] cursor-pointer">
              <X className="w-4 h-4" />
            </button>
          )}
          <button onClick={onClose} className="text-xs bg-[#1E1E26] text-[#A1A1AA] hover:text-white px-2.5 py-1 rounded-lg border border-[#2E2E38] cursor-pointer">
            إغلاق
          </button>
        </div>

        <div className="p-3 overflow-y-auto flex-1 space-y-4">
          {!query.trim() ? (
            <div className="py-10 text-center text-[#A1A1AA] space-y-3">
              <p className="text-xs sm:text-sm">بحث موحّد في الدروس، الأسئلة، المعادلات، القاموس، وسجل الحملات والملاحظات</p>
              <div className="flex flex-wrap justify-center gap-2">
                {['اعلان', 'مقياس', 'ضريبة 15%', 'سلة', 'CAPI', 'MER', 'هوك'].map((tag) => (
                  <button
                    key={tag}
                    onClick={() => setQuery(tag)}
                    className="text-xs px-3 py-1 rounded-full bg-[#181820] border border-[#262632] text-[#D4D4D8] hover:border-[#F59E0B] hover:text-[#F59E0B] cursor-pointer"
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>
          ) : !hasAny ? (
            <div className="py-10 text-center text-xs sm:text-sm text-[#71717A]">
              لم يتم العثور على نتائج تطابق «{query}»
            </div>
          ) : (
            <>
              {results.lessons.length > 0 && (
                <div>
                  <h4 className="text-xs font-bold text-[#F59E0B] px-2 mb-2 flex items-center gap-1.5">
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>الدروس ({results.lessons.length})</span>
                  </h4>
                  <div className="space-y-1.5">
                    {results.lessons.map((l) => (
                      <button
                        key={l.id}
                        onClick={() => { onSelectLesson(l.courseId, l.id); onClose(); }}
                        className="w-full text-right p-3 rounded-xl bg-[#181820] border border-[#242430] hover:border-[#F59E0B] flex items-center justify-between gap-2 cursor-pointer"
                      >
                        <div className="min-w-0">
                          <span className="text-[11px] text-[#F59E0B] block">{l.courseTitle}</span>
                          <span className="text-xs sm:text-sm font-bold text-white block truncate">{l.title}</span>
                        </div>
                        <ArrowLeft className="w-4 h-4 text-[#A1A1AA] shrink-0" />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {results.formulas.length > 0 && (
                <div>
                  <h4 className="text-xs font-bold text-[#10B981] px-2 mb-2 flex items-center gap-1.5">
                    <Calculator className="w-3.5 h-3.5" />
                    <span>المعادلات ({results.formulas.length})</span>
                  </h4>
                  <div className="space-y-1.5">
                    {results.formulas.map((f) => (
                      <button
                        key={f.id}
                        onClick={() => { onOpenFormulaSheet(); onClose(); }}
                        className="w-full text-right p-3 rounded-xl bg-[#181820] border border-[#242430] hover:border-[#10B981] flex items-center justify-between gap-2 cursor-pointer"
                      >
                        <div>
                          <span className="text-xs font-bold text-white block">{f.name} — {f.arName}</span>
                          <span className="text-[11px] font-latin text-[#10B981]">{f.formula}</span>
                        </div>
                        <ArrowLeft className="w-4 h-4 text-[#A1A1AA] shrink-0" />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {results.quizzes.length > 0 && (
                <div>
                  <h4 className="text-xs font-bold text-[#3B82F6] px-2 mb-2 flex items-center gap-1.5">
                    <Award className="w-3.5 h-3.5" />
                    <span>الامتحانات والأسئلة ({results.quizzes.length})</span>
                  </h4>
                  <div className="space-y-1.5">
                    {results.quizzes.map((qz) => (
                      <button
                        key={qz.id}
                        onClick={() => { onOpenExam(qz); onClose(); }}
                        className="w-full text-right p-3 rounded-xl bg-[#181820] border border-[#242430] hover:border-[#3B82F6] flex items-center justify-between gap-2 cursor-pointer"
                      >
                        <span className="text-xs font-bold text-white">{qz.title}</span>
                        <ArrowLeft className="w-4 h-4 text-[#A1A1AA] shrink-0" />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {results.glossary.length > 0 && (
                <div>
                  <h4 className="text-xs font-bold text-[#EC4899] px-2 mb-2 flex items-center gap-1.5">
                    <BookA className="w-3.5 h-3.5" />
                    <span>القاموس ({results.glossary.length})</span>
                  </h4>
                  <div className="space-y-1.5">
                    {results.glossary.map((g, idx) => (
                      <button
                        key={idx}
                        onClick={() => { onSelectGlossary(g); onClose(); }}
                        className="w-full text-right p-3 rounded-xl bg-[#181820] border border-[#242430] hover:border-[#EC4899] flex items-center justify-between gap-2 cursor-pointer"
                      >
                        <div className="min-w-0">
                          <span className="text-xs font-bold text-white font-latin">{g.term}</span>
                          <span className="text-xs text-[#A1A1AA] mr-2">({g.ar})</span>
                        </div>
                        <ArrowLeft className="w-4 h-4 text-[#A1A1AA] shrink-0" />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {results.logs.length > 0 && (
                <div>
                  <h4 className="text-xs font-bold text-[#8B5CF6] px-2 mb-2 flex items-center gap-1.5">
                    <NotebookPen className="w-3.5 h-3.5" />
                    <span>سجل الحملات والملاحظات ({results.logs.length})</span>
                  </h4>
                  <div className="space-y-1.5">
                    {results.logs.map((lg) => (
                      <button
                        key={lg.id}
                        onClick={() => { onOpenCampaignLog(); onClose(); }}
                        className="w-full text-right p-3 rounded-xl bg-[#181820] border border-[#242430] hover:border-[#8B5CF6] flex items-center justify-between gap-2 cursor-pointer"
                      >
                        <span className="text-xs font-bold text-white truncate">[{lg.kind}] {lg.name}</span>
                        <ArrowLeft className="w-4 h-4 text-[#A1A1AA] shrink-0" />
                      </button>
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
