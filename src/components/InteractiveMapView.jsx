import React, { useState } from 'react';
import { Map, ChevronDown, ChevronUp, ArrowLeft, Calculator, BookOpen, CheckCircle2, Clock, AlertCircle, Circle } from 'lucide-react';
import { MAP_TREE, LESSON_BY_ID } from '../utils/catalog';
import { getRiyadhToday } from '../utils/dateRiyadh';
import { getLessonStatus } from '../utils/quizEngine';

export default function InteractiveMapView({ state, onSelectLesson, onOpenFormulaSheet }) {
  const [openBranches, setOpenBranches] = useState({ 'b-1': true, 'b-2': true, 'b-10': true });
  const today = getRiyadhToday();
  const passScore = state.passScore || 0.7;

  const toggleBranch = (id) => {
    setOpenBranches((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const getNodeAppearance = (node) => {
    const les = node.lessonId ? LESSON_BY_ID[node.lessonId] : null;
    if (!les) return { status: 'not_started', dot: '#71717A', border: '#272734', bg: '#16161D', label: 'لسه' };
    const status = getLessonStatus({
      lesson: les,
      startedLessons: state.startedLessons,
      completedLessons: state.completedLessons,
      examScores: state.examScores,
      spacedQueue: state.spacedQueue,
      todayRiyadh: today,
      passScore,
    });
    if (status === 'done') return { status, dot: '#10B981', border: '#10B98155', bg: '#10B98110', label: 'منتهي ✓' };
    if (status === 'needs_review') return { status, dot: '#F59E0B', border: '#F59E0B55', bg: '#F59E0B10', label: 'ضعيف / مراجعة' };
    if (status === 'in_progress') return { status, dot: '#3B82F6', border: '#3B82F655', bg: '#3B82F610', label: 'شغّال' };
    return { status, dot: '#71717A', border: '#262632', bg: '#16161D', label: 'لسه' };
  };

  return (
    <div className="space-y-6 anim-enter">
      {/* Header & Color Legend */}
      <div className="p-6 rounded-3xl bg-gradient-to-br from-[#181822] to-[#111115] border border-[#2C2C38] space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#10B981]/15 border border-[#10B981]/35 text-xs font-bold text-[#10B981]">
          <Map className="w-4 h-4" />
          <span>شجرة الميديا باينج التفاعلية</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-black text-white font-heading">{MAP_TREE.rootTitle}</h1>
        <p className="text-xs sm:text-sm text-[#D4D4D8]">
          فروع مرتبة من العرض والعميل حتى السوق السعودي؛ اضغط على أي فرع ثم اختر العقدة لفتح الدرس أو المعادلة مباشرة.
        </p>
        <div className="flex flex-wrap gap-3 text-xs pt-2 border-t border-[#242430]">
          <span className="flex items-center gap-1.5 text-[#10B981] font-bold"><span className="w-2.5 h-2.5 rounded-full bg-[#10B981]" /> منتهي</span>
          <span className="flex items-center gap-1.5 text-[#F59E0B] font-bold"><span className="w-2.5 h-2.5 rounded-full bg-[#F59E0B]" /> ضعيف / يحتاج مراجعة</span>
          <span className="flex items-center gap-1.5 text-[#3B82F6] font-bold"><span className="w-2.5 h-2.5 rounded-full bg-[#3B82F6]" /> قيد الدراسة</span>
          <span className="flex items-center gap-1.5 text-[#A1A1AA] font-bold"><span className="w-2.5 h-2.5 rounded-full bg-[#71717A]" /> لم يبدأ بعد</span>
        </div>
      </div>

      {/* Collapsible Mobile-Friendly Tree (P4.1) */}
      <div className="space-y-3">
        {MAP_TREE.branches.map((branch) => {
          const isOpen = Boolean(openBranches[branch.id]);
          const nodeStats = branch.nodes.map((n) => getNodeAppearance(n));
          const doneInBranch = nodeStats.filter((s) => s.status === 'done').length;

          return (
            <div key={branch.id} className="rounded-2xl bg-[#131318] border border-[#262632] overflow-hidden">
              <button
                onClick={() => toggleBranch(branch.id)}
                className="w-full p-4 sm:p-5 flex items-center justify-between gap-3 text-right hover:bg-[#181820] transition-colors cursor-pointer"
              >
                <div>
                  <h2 className="text-base sm:text-lg font-black text-white font-heading">{branch.title}</h2>
                  <p className="text-xs text-[#A1A1AA] mt-0.5">{branch.description}</p>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <span className="text-xs font-latin font-bold text-[#F59E0B]">
                    {doneInBranch}/{branch.nodes.length}
                  </span>
                  {isOpen ? <ChevronUp className="w-5 h-5 text-[#F59E0B]" /> : <ChevronDown className="w-5 h-5 text-[#71717A]" />}
                </div>
              </button>

              {isOpen && (
                <div className="p-4 pt-2 border-t border-[#202028] grid grid-cols-1 sm:grid-cols-2 gap-2.5 bg-[#0F0F13]">
                  {branch.nodes.map((node, idx) => {
                    const app = nodeStats[idx];
                    return (
                      <button
                        key={node.id}
                        onClick={() => {
                          if (node.type === 'formula' && node.formulaId && !node.lessonId) {
                            onOpenFormulaSheet();
                          } else {
                            onSelectLesson(node.courseId, node.lessonId);
                          }
                        }}
                        style={{ borderColor: app.border, backgroundColor: app.bg }}
                        className="p-3.5 rounded-xl border text-right flex items-center justify-between gap-3 transition-all hover:brightness-110 cursor-pointer"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: app.dot }} />
                          <div className="min-w-0">
                            <span className="text-xs sm:text-sm font-bold text-white block truncate">{node.title}</span>
                            <span className="text-[10px]" style={{ color: app.dot }}>{app.label}</span>
                          </div>
                        </div>
                        {node.type === 'formula' ? (
                          <Calculator className="w-4 h-4 text-[#F59E0B] shrink-0" />
                        ) : (
                          <ArrowLeft className="w-4 h-4 text-[#A1A1AA] shrink-0" />
                        )}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
