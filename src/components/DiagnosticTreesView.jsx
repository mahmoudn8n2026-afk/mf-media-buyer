import React, { useState } from 'react';
import { GitBranch, RotateCcw, BookOpen, CheckCircle2, BookmarkPlus } from 'lucide-react';
import { DIAGNOSTICS } from '../utils/catalog';

export default function DiagnosticTreesView({ onSelectLesson, onSaveDiagnosis }) {
  const [selectedTreeId, setSelectedTreeId] = useState(DIAGNOSTICS[0].id);
  const [currentNodeId, setCurrentNodeId] = useState(DIAGNOSTICS[0].startNode);
  const [resultNode, setResultNode] = useState(null);
  const [savedNotice, setSavedNotice] = useState(false);

  const tree = DIAGNOSTICS.find((t) => t.id === selectedTreeId) || DIAGNOSTICS[0];
  const node = tree.nodes[currentNodeId];

  const selectTree = (id) => {
    const t = DIAGNOSTICS.find((x) => x.id === id) || DIAGNOSTICS[0];
    setSelectedTreeId(id);
    setCurrentNodeId(t.startNode);
    setResultNode(null);
    setSavedNotice(false);
  };

  const handleAnswer = (choice) => {
    const branch = node[choice];
    if (branch.next) {
      setCurrentNodeId(branch.next);
    } else {
      setResultNode(branch);
      onSaveDiagnosis({
        treeId: tree.id,
        treeTitle: tree.title,
        recommendation: branch.recommendation,
        action: branch.action,
        lessonId: branch.lessonId,
      });
      setSavedNotice(true);
    }
  };

  return (
    <div className="space-y-6 anim-enter">
      <div className="p-6 rounded-3xl bg-gradient-to-br from-[#181822] to-[#111115] border border-[#2C2C38] space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EF4444]/15 border border-[#EF4444]/35 text-xs font-bold text-[#EF4444]">
          <GitBranch className="w-4 h-4" />
          <span>تشخيص مشاكل الحملات (Yes/No Trees)</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-black text-white font-heading">ست أشجار تشخيص تفاعلية</h1>
        <p className="text-xs sm:text-sm text-[#D4D4D8]">
          اختر المشكلة التي تواجهك، وأجب بنعم أو لا لتحصل على التشخيص والحل ورابط الدرس المناسب مع حفظ النتيجة تلقائياً في سجل الحملات.
        </p>

        {/* 6 Tree Selector Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 pt-2">
          {DIAGNOSTICS.map((t) => {
            const isActive = t.id === selectedTreeId;
            return (
              <button
                key={t.id}
                onClick={() => selectTree(t.id)}
                className={`p-3.5 rounded-2xl text-right border transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#F59E0B] text-black border-[#F59E0B] font-black shadow-lg'
                    : 'bg-[#14141A] text-white border-[#262632] hover:border-[#F59E0B]/50'
                }`}
              >
                <span className={`text-[10px] font-latin block ${isActive ? 'text-black/80' : 'text-[#F59E0B]'}`}>
                  شجرة #{t.number}
                </span>
                <span className="text-xs sm:text-sm font-bold block mt-0.5">{t.title}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Interactive Wizard Canvas */}
      <div className="p-6 sm:p-8 rounded-3xl bg-[#131318] border border-[#272732] space-y-5 shadow-xl">
        <div className="flex items-center justify-between border-b border-[#22222C] pb-4">
          <div>
            <h2 className="text-lg sm:text-xl font-black text-white font-heading">{tree.title}</h2>
            <p className="text-xs text-[#A1A1AA] mt-0.5">{tree.subtitle}</p>
          </div>
          <button
            onClick={() => selectTree(tree.id)}
            className="px-3 py-1.5 rounded-xl bg-[#181822] border border-[#2A2A36] text-xs font-bold text-[#A1A1AA] hover:text-white flex items-center gap-1.5 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>إعادة</span>
          </button>
        </div>

        {!resultNode && node ? (
          <div className="space-y-5 py-2 anim-enter">
            <div className="p-5 rounded-2xl bg-[#181820] border border-[#2A2A36] text-base sm:text-lg font-extrabold text-white leading-relaxed">
              {node.question}
            </div>
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => handleAnswer('yes')}
                className="py-4 rounded-2xl bg-[#10B981]/15 hover:bg-[#10B981] text-[#10B981] hover:text-black border border-[#10B981]/40 font-black text-sm sm:text-base transition-all cursor-pointer"
              >
                نعم (Yes)
              </button>
              <button
                onClick={() => handleAnswer('no')}
                className="py-4 rounded-2xl bg-[#EF4444]/15 hover:bg-[#EF4444] text-[#EF4444] hover:text-white border border-[#EF4444]/40 font-black text-sm sm:text-base transition-all cursor-pointer"
              >
                لا (No)
              </button>
            </div>
          </div>
        ) : resultNode ? (
          <div className="space-y-4 anim-enter">
            <div className="p-5 rounded-2xl bg-[#10B981]/10 border border-[#10B981]/35 space-y-2">
              <div className="text-xs font-extrabold text-[#10B981] flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4" />
                <span>التشخيص والتوصية النهائية:</span>
              </div>
              <p className="text-sm sm:text-base text-white font-bold leading-relaxed">
                {resultNode.recommendation}
              </p>
              <div className="pt-2 border-t border-[#10B981]/25 text-xs sm:text-sm text-[#F59E0B] font-bold">
                ⚡ الخطوة التالية: {resultNode.action}
              </div>
            </div>

            {savedNotice && (
              <div className="text-xs text-[#10B981] flex items-center gap-1.5">
                <BookmarkPlus className="w-4 h-4" />
                <span>تم حفظ آخر نتيجة تشخيص في سجل الحملات تلقائياً ✓</span>
              </div>
            )}

            <button
              onClick={() => onSelectLesson(resultNode.courseId, resultNode.lessonId)}
              className="w-full py-3.5 px-5 rounded-2xl bg-[#F59E0B] text-black font-black text-sm flex items-center justify-center gap-2 hover:brightness-110 cursor-pointer"
            >
              <BookOpen className="w-4 h-4" />
              <span>افتح الدرس المرتبط لحل المشكلة</span>
            </button>
          </div>
        ) : null}
      </div>
    </div>
  );
}
