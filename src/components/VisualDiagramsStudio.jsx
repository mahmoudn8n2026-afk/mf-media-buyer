import React, { useState } from 'react';
import { 
  BarChart3, Layers, Sparkles, ArrowDown, ArrowLeft, 
  GitBranch, CheckCircle2, AlertTriangle, ShieldCheck, HelpCircle, Eye,
  Workflow, Zap
} from 'lucide-react';
import { visualDiagramsData } from '../data/visualDiagramsData';

export default function VisualDiagramsStudio() {
  const [selectedDiagramId, setSelectedDiagramId] = useState('funnel-architecture');

  const currentDiagram = visualDiagramsData.find((d) => d.id === selectedDiagramId) || visualDiagramsData[0];

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Hero Header */}
      <div className="p-5 sm:p-8 rounded-3xl bg-gradient-to-br from-[#181820] via-[#121217] to-[#0A0A0D] border border-[#2D2D38] relative overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 w-80 h-80 bg-[#10B981]/10 rounded-full blur-3xl -z-10 pointer-events-none" />

        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#10B981]/15 border border-[#10B981]/35 text-xs font-bold text-[#34D399] mb-3.5 font-heading">
          <Workflow className="w-4 h-4" />
          <span>أطلس المخططات والديجرامات التفاعلية</span>
        </div>

        <h1 className="text-2xl sm:text-4xl font-black text-white font-heading">
          أطلس الديجرامات البصرية: <span className="text-[#F59E0B]">لغة وأسرار الميديا باير</span>
        </h1>
        <p className="text-xs sm:text-sm text-[#D4D4D8] mt-2.5 max-w-3xl leading-relaxed">
          7 مخططات مرئية مصممة بلغة السوق اليومية: تدفق الفانل، وهيكلة حسابات ميتا (CBO و ASC)، ولوب الكرييتف لدارا ديني، ومسار التتبع السيرفري CAPI، وشجرة ترياج تشخيص الإعلانات بنفس مصطلحات الوكالات والمحترفين.
        </p>

        {/* Bulletproof 2-Column Responsive Grid Selector (Zero Overlap in RTL) */}
        <div className="mt-6 pt-5 border-t border-[#262634]">
          <div className="text-xs font-bold text-[#F59E0B] uppercase tracking-wider mb-3 flex items-center gap-1.5 font-heading">
            <Sparkles className="w-3.5 h-3.5" />
            <span>اختر المخطط المرئي (اضغط للفتح):</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2.5">
            {visualDiagramsData.map((d, index) => {
              const isActive = selectedDiagramId === d.id;
              return (
                <button
                  key={d.id}
                  onClick={() => setSelectedDiagramId(d.id)}
                  className={`w-full p-3.5 rounded-2xl text-right transition-all flex items-start gap-3 font-heading cursor-pointer border ${
                    isActive
                      ? 'bg-gradient-to-r from-[#F59E0B] to-[#D97706] text-black border-[#F59E0B] shadow-xl shadow-[#F59E0B]/25 scale-[1.01]'
                      : 'bg-[#14141A] text-[#D4D4D8] border-[#252532] hover:text-white hover:border-[#F59E0B]/50 hover:bg-[#1A1A22]'
                  }`}
                >
                  <span className={`w-6 h-6 rounded-lg flex items-center justify-center text-xs font-black font-latin shrink-0 mt-0.5 ${
                    isActive ? 'bg-black text-[#F59E0B]' : 'bg-[#22222E] text-[#F59E0B]'
                  }`}>
                    0{index + 1}
                  </span>
                  <div className="min-w-0 flex-1">
                    <span className="text-xs sm:text-sm font-extrabold block leading-snug">
                      {d.shortTitle || d.title.split('(')[0]}
                    </span>
                    <span className={`text-[10px] block mt-0.5 ${isActive ? 'text-black/80 font-bold' : 'text-[#71717A]'}`}>
                      {d.category}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Diagram Canvas Container with Smooth Transition */}
      <div key={selectedDiagramId} className="anim-enter p-5 sm:p-8 rounded-3xl bg-[#131318] border border-[#272732] space-y-6 shadow-xl">
        {/* Diagram Header Banner */}
        <div className="border-b border-[#22222C] pb-5">
          <div className="inline-block px-3 py-1 rounded-lg bg-[#F59E0B]/15 border border-[#F59E0B]/35 text-xs font-bold text-[#F59E0B] mb-2 font-heading">
            {currentDiagram.category}
          </div>
          <h2 className="text-xl sm:text-3xl font-black text-white font-heading leading-tight">
            {currentDiagram.title}
          </h2>
          <p className="text-xs sm:text-sm text-[#D4D4D8] mt-2 leading-relaxed max-w-3xl">
            {currentDiagram.desc}
          </p>
        </div>

        {/* DIAGRAM TYPE 1: FUNNEL (Full Width Cards with Clear Downward Connectors) */}
        {currentDiagram.diagramType === 'funnel' && (
          <div className="space-y-5 max-w-4xl mx-auto pt-2">
            {currentDiagram.stages.map((stage, idx) => (
              <React.Fragment key={idx}>
                <div className="p-5 sm:p-6 rounded-3xl border border-[#262632] bg-[#16161D] relative overflow-hidden transition-all hover:border-[#3E3E50] shadow-md">
                  <div 
                    className="absolute top-0 right-0 bottom-0 w-2.5"
                    style={{ backgroundColor: stage.color }}
                  />
                  
                  {/* Clean Non-overlapping Card Header */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 mb-4">
                    <div className="flex items-center gap-2.5">
                      <span 
                        className="w-3.5 h-3.5 rounded-full inline-block shrink-0 shadow-sm"
                        style={{ backgroundColor: stage.color }}
                      />
                      <h3 className="text-lg sm:text-xl font-black text-white font-heading">
                        {stage.name}
                      </h3>
                    </div>
                    <span 
                      className="self-start sm:self-auto text-xs font-black px-3.5 py-1 rounded-full text-black font-heading shrink-0"
                      style={{ backgroundColor: stage.color }}
                    >
                      {stage.badge}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 text-xs sm:text-sm">
                    <div className="p-4 rounded-2xl bg-[#0E0E12] border border-[#22222C]">
                      <span className="text-[#F59E0B] block mb-1.5 font-bold font-heading">🎯 الجمهور والوضع في الفانل:</span>
                      <span className="text-[#E4E4E7] leading-relaxed block">{stage.target}</span>
                    </div>
                    <div className="p-4 rounded-2xl bg-[#0E0E12] border border-[#22222C]">
                      <span className="text-[#10B981] block mb-1.5 font-bold font-heading">🎬 أنواع الكرييتف والمحتوى الأنسب:</span>
                      <span className="text-[#E4E4E7] leading-relaxed block">{stage.contentTypes}</span>
                    </div>
                  </div>

                  <div className="mt-3.5 p-4 rounded-2xl bg-[#1C1C26] border border-[#282836] text-xs sm:text-sm space-y-2">
                    <div className="text-[#F59E0B] font-extrabold font-heading">
                      📊 المقاييس الحرجة في الأدس مانجر: {stage.keyMetrics}
                    </div>
                    <p className="text-[#D4D4D8] italic leading-relaxed pt-2 border-t border-[#262634]">
                      💡 مايند سيت الميديا باير: {stage.mindsetTip}
                    </p>
                  </div>
                </div>

                {/* Downward Connector Arrow */}
                {idx < currentDiagram.stages.length - 1 && (
                  <div className="flex items-center justify-center py-0.5">
                    <div className="w-9 h-9 rounded-full bg-[#1F1F2A] border border-[#2F2F3E] flex items-center justify-center text-[#F59E0B] shadow-sm">
                      <ArrowDown className="w-4 h-4 animate-bounce" />
                    </div>
                  </div>
                )}
              </React.Fragment>
            ))}
          </div>
        )}

        {/* DIAGRAM TYPE 2: SIMPLIFIED ACCOUNT TREE */}
        {currentDiagram.diagramType === 'account_tree' && (
          <div className="space-y-5 pt-2">
            {currentDiagram.sections.map((sec, idx) => (
              <div 
                key={idx}
                className="p-5 sm:p-6 rounded-3xl bg-[#16161D] border border-[#272734] space-y-4 shadow-md"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                  <h3 className="text-lg sm:text-xl font-black text-white flex items-center gap-2.5 font-heading">
                    <GitBranch className="w-5 h-5 text-[#F59E0B] shrink-0" />
                    <span>{sec.title}</span>
                  </h3>
                  <span 
                    className="self-start sm:self-auto text-xs font-black px-3.5 py-1.5 rounded-xl text-black font-latin shrink-0"
                    style={{ backgroundColor: sec.color }}
                  >
                    {sec.type}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-[#D4D4D8] leading-relaxed">
                  {sec.description}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3 border-t border-[#22222C]">
                  {sec.contents.map((item, i) => (
                    <div key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#E4E4E7] bg-[#0E0E12] p-3.5 rounded-xl border border-[#20202A]">
                      <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
                      <span className="leading-relaxed">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* DIAGRAM TYPE 3: DARA DENNEY FLYWHEEL */}
        {currentDiagram.diagramType === 'flywheel' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5 pt-2">
            {currentDiagram.steps.map((st, idx) => (
              <div 
                key={idx}
                className="p-5 rounded-2xl bg-[#16161D] border border-[#272734] flex flex-col justify-between space-y-4 interactive-card"
              >
                <div>
                  <div 
                    className="w-9 h-9 rounded-xl flex items-center justify-center font-black text-sm text-black mb-3 font-latin shadow-sm"
                    style={{ backgroundColor: st.color }}
                  >
                    0{st.step}
                  </div>
                  <h4 className="font-extrabold text-sm sm:text-base text-white font-heading leading-snug">
                    {st.title}
                  </h4>
                  <p className="text-xs text-[#D4D4D8] mt-2.5 leading-relaxed">
                    {st.action}
                  </p>
                </div>
                <div className="pt-3 border-t border-[#242430] text-xs text-[#F59E0B] bg-[#0E0E12] p-3 rounded-xl border border-[#20202A]">
                  <span className="font-bold font-heading block mb-1 text-white">المخرج المستفاد:</span>
                  <span className="leading-relaxed block">{st.output}</span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* DIAGRAM TYPE 4: TRACKING PIPELINE */}
        {currentDiagram.diagramType === 'pipeline' && (
          <div className="space-y-4 pt-2">
            {currentDiagram.nodes.map((node, idx) => (
              <div 
                key={idx}
                className="p-5 sm:p-6 rounded-2xl bg-[#16161D] border border-[#272734] flex flex-col lg:flex-row lg:items-center justify-between gap-4 interactive-card"
              >
                <div className="flex items-start gap-3.5">
                  <div 
                    className="w-8 h-8 rounded-xl flex items-center justify-center font-bold text-xs text-black shrink-0 font-latin mt-0.5 shadow-sm"
                    style={{ backgroundColor: node.color }}
                  >
                    {idx + 1}
                  </div>
                  <div>
                    <h4 className="font-extrabold text-sm sm:text-base text-white font-heading">
                      {node.node}
                    </h4>
                    <p className="text-xs sm:text-sm text-[#D4D4D8] mt-1.5 leading-relaxed">
                      {node.desc}
                    </p>
                  </div>
                </div>
                <div className="text-xs font-mono text-[#F59E0B] bg-[#0E0E12] px-3.5 py-2.5 rounded-xl border border-[#242430] shrink-0 self-start lg:self-center break-all">
                  {node.tech}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* DIAGRAM TYPE 5: AD DIAGNOSTICS DECISION TREE */}
        {currentDiagram.diagramType === 'decision_tree' && (
          <div className="space-y-4 pt-2">
            {currentDiagram.steps.map((st, idx) => (
              <div 
                key={idx}
                className="p-5 sm:p-6 rounded-2xl bg-[#16161D] border border-[#272734] space-y-3.5 shadow-md"
              >
                <div className="flex items-start gap-2.5 text-sm sm:text-base font-black text-white font-heading">
                  <HelpCircle className="w-5 h-5 text-[#F59E0B] shrink-0 mt-0.5" />
                  <span>{st.condition}</span>
                </div>
                <div 
                  className="p-3.5 rounded-xl border text-xs sm:text-sm font-bold font-heading inline-block"
                  style={{ 
                    backgroundColor: `${st.color}15`, 
                    borderColor: `${st.color}45`,
                    color: st.color 
                  }}
                >
                  {st.ifYes}
                </div>
                <div className="text-xs sm:text-sm text-[#E4E4E7] leading-relaxed bg-[#0E0E12] p-4 rounded-xl border border-[#22222C]">
                  <span className="font-extrabold text-[#F59E0B] font-heading block mb-1.5">القرار والعلاج الفوري: </span>
                  <span className="leading-relaxed block">{st.action}</span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* DIAGRAM TYPE 6: DYNAMIC CREATIVE 3:2:2 RECIPE */}
        {currentDiagram.diagramType === 'grid_recipe' && (
          <div className="space-y-4 pt-2">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {currentDiagram.components.map((c, idx) => (
                <div 
                  key={idx}
                  className="p-5 sm:p-6 rounded-2xl bg-[#16161D] border border-[#272734] space-y-3.5 interactive-card"
                >
                  <div 
                    className="text-xs font-black px-3 py-1 rounded-md text-black inline-block font-latin"
                    style={{ backgroundColor: c.color }}
                  >
                    المكون {idx + 1}
                  </div>
                  <h4 className="font-black text-base text-white font-heading">
                    {c.label}
                  </h4>
                  <p className="text-xs sm:text-sm text-[#D4D4D8] leading-relaxed">
                    {c.desc}
                  </p>
                  <div className="pt-3 border-t border-[#242430] text-xs text-[#F59E0B]">
                    <span className="font-bold font-heading block mb-0.5">الوظيفة: </span>
                    <span>{c.role}</span>
                  </div>
                </div>
              ))}
            </div>
            <div className="p-5 rounded-2xl bg-[#10B981]/10 border border-[#10B981]/35 text-xs sm:text-sm text-[#34D399] leading-relaxed">
              💡 {currentDiagram.mathNote}
            </div>
          </div>
        )}

        {/* DIAGRAM TYPE 7: VALUE EQUATION BREAKDOWN */}
        {currentDiagram.diagramType === 'formula_breakdown' && (
          <div className="space-y-5 pt-2">
            <div className="p-5 rounded-2xl bg-[#0E0E12] border border-[#272734] text-center shadow-inner">
              <span className="text-xs text-[#A1A1AA] block mb-1.5 font-heading">المعادلة الرياضية لعرض القيمة:</span>
              <span className="text-xs sm:text-sm font-bold text-[#F59E0B] font-latin leading-relaxed">
                {currentDiagram.formula}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {currentDiagram.elements.map((el, idx) => (
                <div 
                  key={idx}
                  className="p-5 sm:p-6 rounded-2xl bg-[#16161D] border border-[#272734] space-y-3 interactive-card"
                >
                  <div className="flex items-center justify-between">
                    <h4 className="font-black text-base text-white font-heading">
                      {el.part}
                    </h4>
                    <span 
                      className="text-[11px] font-black px-2.5 py-0.5 rounded text-black font-latin"
                      style={{ backgroundColor: el.color }}
                    >
                      {el.position}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#D4D4D8] leading-relaxed">
                    {el.desc}
                  </p>
                  <div className="pt-2.5 border-t border-[#242430] text-xs sm:text-sm text-[#F59E0B]">
                    <span className="font-bold font-heading">كيف تطبقه: </span>
                    <span>{el.action}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
