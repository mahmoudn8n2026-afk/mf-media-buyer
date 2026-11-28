import React, { useState } from 'react';
import { 
  BarChart3, Layers, Sparkles, ArrowDown, ArrowLeft, 
  GitBranch, CheckCircle2, AlertTriangle, ShieldCheck, HelpCircle, Eye
} from 'lucide-react';
import { visualDiagramsData } from '../data/visualDiagramsData';

export default function VisualDiagramsStudio() {
  const [selectedDiagramId, setSelectedDiagramId] = useState('funnel-architecture');

  const currentDiagram = visualDiagramsData.find((d) => d.id === selectedDiagramId) || visualDiagramsData[0];

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Hero Header */}
      <div className="p-6 sm:p-10 rounded-3xl bg-gradient-to-br from-[#181820] via-[#121217] to-[#0A0A0D] border border-[#2D2D38] relative overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 w-80 h-80 bg-[#10B981]/10 rounded-full blur-3xl -z-10 pointer-events-none" />

        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#10B981]/15 border border-[#10B981]/35 text-xs font-bold text-[#34D399] mb-3.5 font-heading">
          <Layers className="w-4 h-4" />
          <span>معرض المخططات والديجرامات التفاعلية</span>
        </div>

        <h1 className="text-2xl sm:text-4xl font-black text-white font-heading">
          أطلس الديجرامات البصرية: <span className="text-[#F59E0B]">افهم الصورة الكبيرة بعينك</span>
        </h1>
        <p className="text-sm text-[#D4D4D8] mt-2.5 max-w-3xl leading-relaxed">
          7 مخططات مرئية مصممة خصيصاً للميديا باير لتوضيح تدفق الفانل، وهيكلة الحسابات المبسطة، ودورة حياة الكرييتف لدارا ديني، ومسار بيانات CAPI، وشجرة تشخيص المشاكل بالأرقام.
        </p>

        {/* Diagram Switcher Pills */}
        <div className="flex bg-[#0D0D11] p-1.5 rounded-2xl border border-[#242430] mt-7 overflow-x-auto gap-1.5 shadow-inner">
          {visualDiagramsData.map((d) => {
            const isActive = selectedDiagramId === d.id;
            return (
              <button
                key={d.id}
                onClick={() => setSelectedDiagramId(d.id)}
                className={`flex-1 min-w-[155px] py-2.5 px-3.5 rounded-xl text-xs sm:text-sm font-extrabold transition-all text-center whitespace-nowrap font-heading ${
                  isActive
                    ? 'bg-gradient-to-r from-[#F59E0B] to-[#D97706] text-black shadow-lg shadow-[#F59E0B]/20 scale-100'
                    : 'text-[#A1A1AA] hover:text-white hover:bg-[#181822]'
                }`}
              >
                {d.title.split('(')[0]}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Diagram Canvas Container with Smooth Transition */}
      <div key={selectedDiagramId} className="anim-enter p-6 sm:p-8 rounded-3xl bg-[#131318] border border-[#272732] space-y-6 shadow-xl">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-[#F59E0B] mb-1.5 font-heading">
            <span className="px-2.5 py-0.5 rounded-md bg-[#F59E0B]/15 border border-[#F59E0B]/35">
              {currentDiagram.category}
            </span>
          </div>
          <h2 className="text-xl sm:text-3xl font-black text-white font-heading">
            {currentDiagram.title}
          </h2>
          <p className="text-xs sm:text-sm text-[#D4D4D8] mt-1.5 leading-relaxed">
            {currentDiagram.desc}
          </p>
        </div>

        {/* DIAGRAM TYPE 1: FUNNEL */}
        {currentDiagram.diagramType === 'funnel' && (
          <div className="space-y-4 max-w-4xl mx-auto pt-2">
            {currentDiagram.stages.map((stage, idx) => (
              <div
                key={idx}
                className="p-6 rounded-3xl border border-[#262632] relative overflow-hidden transition-all hover:border-[#3A3A48] shadow-md"
                style={{
                  backgroundColor: '#16161D',
                  marginRight: `${idx * 16}px`,
                  marginLeft: `${idx * 16}px`
                }}
              >
                <div 
                  className="absolute top-0 right-0 bottom-0 w-2.5"
                  style={{ backgroundColor: stage.color }}
                />
                
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <h3 className="text-base sm:text-lg font-black text-white flex items-center gap-2.5 font-heading">
                    <span 
                      className="w-3 h-3 rounded-full inline-block"
                      style={{ backgroundColor: stage.color }}
                    />
                    {stage.name}
                  </h3>
                  <span 
                    className="text-xs font-black px-3 py-1 rounded-full text-black font-heading"
                    style={{ backgroundColor: stage.color }}
                  >
                    {stage.badge}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs sm:text-sm mt-3.5">
                  <div className="p-3.5 rounded-2xl bg-[#0E0E12] border border-[#22222C]">
                    <span className="text-[#F59E0B] block mb-1 font-bold font-heading">🎯 طبيعة الجمهور المستهدف:</span>
                    <span className="text-white leading-relaxed">{stage.target}</span>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-[#0E0E12] border border-[#22222C]">
                    <span className="text-[#10B981] block mb-1 font-bold font-heading">🎬 أنواع المحتوى الأنسب:</span>
                    <span className="text-white leading-relaxed">{stage.contentTypes}</span>
                  </div>
                </div>

                <div className="mt-3.5 p-3.5 rounded-2xl bg-[#1C1C26] border border-[#282836] text-xs sm:text-sm">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[#F59E0B] font-extrabold font-heading">المقاييس الحرجة: {stage.keyMetrics}</span>
                  </div>
                  <p className="text-[#D4D4D8] mt-2 italic leading-relaxed">
                    💡 مايند سيت: {stage.mindsetTip}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* DIAGRAM TYPE 2: SIMPLIFIED ACCOUNT TREE */}
        {currentDiagram.diagramType === 'account_tree' && (
          <div className="space-y-4 pt-2">
            {currentDiagram.sections.map((sec, idx) => (
              <div 
                key={idx}
                className="p-6 rounded-3xl bg-[#16161D] border border-[#272734] space-y-3.5 shadow-md"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-lg sm:text-xl font-black text-white flex items-center gap-2.5 font-heading">
                    <GitBranch className="w-5 h-5 text-[#F59E0B]" />
                    {sec.title}
                  </h3>
                  <span 
                    className="text-xs font-black px-3 py-1 rounded-xl text-black font-latin"
                    style={{ backgroundColor: sec.color }}
                  >
                    {sec.type}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-[#D4D4D8]">
                  {sec.description}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-3 border-t border-[#22222C]">
                  {sec.contents.map((item, i) => (
                    <div key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#E4E4E7]">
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
          <div className="grid grid-cols-1 md:grid-cols-5 gap-3.5 pt-2">
            {currentDiagram.steps.map((st, idx) => (
              <div 
                key={idx}
                className="p-5 rounded-2xl bg-[#16161D] border border-[#272734] flex flex-col justify-between space-y-3.5 interactive-card"
              >
                <div>
                  <div 
                    className="w-9 h-9 rounded-xl flex items-center justify-center font-black text-sm text-black mb-3 font-latin shadow-sm"
                    style={{ backgroundColor: st.color }}
                  >
                    0{st.step}
                  </div>
                  <h4 className="font-extrabold text-sm sm:text-base text-white font-heading">
                    {st.title}
                  </h4>
                  <p className="text-xs text-[#D4D4D8] mt-2 leading-relaxed">
                    {st.action}
                  </p>
                </div>
                <div className="pt-2.5 border-t border-[#242430] text-xs text-[#F59E0B]">
                  <span className="font-bold font-heading">المخرج: </span>
                  {st.output}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* DIAGRAM TYPE 4: TRACKING PIPELINE */}
        {currentDiagram.diagramType === 'pipeline' && (
          <div className="space-y-3.5 pt-2">
            {currentDiagram.nodes.map((node, idx) => (
              <div 
                key={idx}
                className="p-5 rounded-2xl bg-[#16161D] border border-[#272734] flex flex-col sm:flex-row sm:items-center justify-between gap-3.5 interactive-card"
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
                    <p className="text-xs sm:text-sm text-[#D4D4D8] mt-1 leading-relaxed">
                      {node.desc}
                    </p>
                  </div>
                </div>
                <div className="text-xs font-mono text-[#F59E0B] bg-[#0E0E12] px-3.5 py-2 rounded-xl border border-[#242430] shrink-0 self-start sm:self-center">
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
                className="p-6 rounded-2xl bg-[#16161D] border border-[#272734] space-y-3.5 shadow-md"
              >
                <div className="flex items-center gap-2.5 text-sm sm:text-base font-black text-white font-heading">
                  <HelpCircle className="w-5 h-5 text-[#F59E0B] shrink-0" />
                  <span>{st.condition}</span>
                </div>
                <div 
                  className="p-3.5 rounded-xl border text-xs sm:text-sm font-bold font-heading"
                  style={{ 
                    backgroundColor: `${st.color}15`, 
                    borderColor: `${st.color}45`,
                    color: st.color 
                  }}
                >
                  {st.ifYes}
                </div>
                <div className="text-xs sm:text-sm text-[#E4E4E7] leading-relaxed pr-2">
                  <span className="font-extrabold text-white font-heading">العلاج الفوري: </span>
                  {st.action}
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
                  className="p-6 rounded-2xl bg-[#16161D] border border-[#272734] space-y-3.5 interactive-card"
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
                  <div className="pt-2.5 border-t border-[#242430] text-xs text-[#F59E0B]">
                    <span className="font-bold font-heading">الوظيفة: </span>
                    {c.role}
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
                  className="p-6 rounded-2xl bg-[#16161D] border border-[#272734] space-y-3 interactive-card"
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
                    {el.action}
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
