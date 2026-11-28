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
    <div className="space-y-8 animate-in fade-in duration-200">
      {/* Hero Header */}
      <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-[#16161A] via-[#121215] to-[#0D0D0F] border border-[#27272A] relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-[#F59E0B]/10 rounded-full blur-3xl -z-10 pointer-events-none" />

        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F59E0B]/10 border border-[#F59E0B]/30 text-xs font-bold text-[#F59E0B] mb-3">
          <Layers className="w-3.5 h-3.5" />
          معرض المخططات والديجرامات التفاعلية
        </div>

        <h1 className="text-2xl sm:text-3xl font-black text-white">
          أطلس الديجرامات البصرية: <span className="text-[#F59E0B]">افهم الصورة الكبيرة بعينك</span>
        </h1>
        <p className="text-xs sm:text-sm text-[#A1A1AA] mt-2 max-w-3xl leading-relaxed">
          7 مخططات مرئية مصممة خصيصاً للميديا باير لتوضيح تدفق الفانل، وهيكلة الحسابات المبسطة، ودورة حياة الكرييتف لدارا ديني، ومسار بيانات CAPI، وشجرة تشخيص المشاكل بالأرقام.
        </p>

        {/* Diagram Switcher Pills */}
        <div className="flex bg-[#0B0B0B]/80 p-1.5 rounded-2xl border border-[#24242A] mt-6 overflow-x-auto gap-1">
          {visualDiagramsData.map((d) => {
            const isActive = selectedDiagramId === d.id;
            return (
              <button
                key={d.id}
                onClick={() => setSelectedDiagramId(d.id)}
                className={`flex-1 min-w-[150px] py-2.5 px-3 rounded-xl text-xs font-bold transition-all text-center whitespace-nowrap ${
                  isActive
                    ? 'bg-[#F59E0B] text-black shadow-lg shadow-[#F59E0B]/20'
                    : 'text-[#A1A1AA] hover:text-white hover:bg-[#18181B]'
                }`}
              >
                {d.title.split('(')[0]}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Diagram Canvas */}
      <div className="p-6 sm:p-8 rounded-3xl bg-[#131316] border border-[#27272A] space-y-6">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-[#F59E0B] mb-1">
            <span className="px-2 py-0.5 rounded bg-[#F59E0B]/10 border border-[#F59E0B]/30">
              {currentDiagram.category}
            </span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-white">
            {currentDiagram.title}
          </h2>
          <p className="text-xs sm:text-sm text-[#A1A1AA] mt-1 leading-relaxed">
            {currentDiagram.desc}
          </p>
        </div>

        {/* DIAGRAM TYPE 1: FUNNEL */}
        {currentDiagram.diagramType === 'funnel' && (
          <div className="space-y-4 max-w-4xl mx-auto">
            {currentDiagram.stages.map((stage, idx) => (
              <div
                key={idx}
                className="p-5 rounded-3xl border border-[#26262D] relative overflow-hidden transition-all hover:border-[#383844]"
                style={{
                  backgroundColor: '#16161B',
                  marginRight: `${idx * 16}px`,
                  marginLeft: `${idx * 16}px`
                }}
              >
                <div 
                  className="absolute top-0 right-0 bottom-0 w-2"
                  style={{ backgroundColor: stage.color }}
                />
                
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <h3 className="text-base font-extrabold text-white flex items-center gap-2">
                    <span 
                      className="w-2.5 h-2.5 rounded-full inline-block"
                      style={{ backgroundColor: stage.color }}
                    />
                    {stage.name}
                  </h3>
                  <span 
                    className="text-[11px] font-bold px-2 py-0.5 rounded-full text-black"
                    style={{ backgroundColor: stage.color }}
                  >
                    {stage.badge}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs mt-3">
                  <div className="p-3 rounded-xl bg-[#0F0F12] border border-[#222228]">
                    <span className="text-[#A1A1AA] block mb-1 font-bold">🎯 طبيعة الجمهور المستهدف:</span>
                    <span className="text-white">{stage.target}</span>
                  </div>
                  <div className="p-3 rounded-xl bg-[#0F0F12] border border-[#222228]">
                    <span className="text-[#A1A1AA] block mb-1 font-bold">🎬 أنواع المحتوى الأنسب:</span>
                    <span className="text-white">{stage.contentTypes}</span>
                  </div>
                </div>

                <div className="mt-3 p-3 rounded-xl bg-[#1C1C22] border border-[#272730] text-xs">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[#F59E0B] font-bold">المقاييس الحرجة: {stage.keyMetrics}</span>
                  </div>
                  <p className="text-[#A1A1AA] mt-1.5 italic">
                    💡 مايند سيت: {stage.mindsetTip}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* DIAGRAM TYPE 2: SIMPLIFIED ACCOUNT TREE */}
        {currentDiagram.diagramType === 'account_tree' && (
          <div className="space-y-4">
            {currentDiagram.sections.map((sec, idx) => (
              <div 
                key={idx}
                className="p-5 rounded-3xl bg-[#16161B] border border-[#272730] space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-base sm:text-lg font-black text-white flex items-center gap-2">
                    <GitBranch className="w-5 h-5 text-[#F59E0B]" />
                    {sec.title}
                  </h3>
                  <span 
                    className="text-xs font-bold px-2.5 py-1 rounded-lg text-black font-latin"
                    style={{ backgroundColor: sec.color }}
                  >
                    {sec.type}
                  </span>
                </div>
                <p className="text-xs text-[#A1A1AA]">
                  {sec.description}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2 border-t border-[#22222A]">
                  {sec.contents.map((item, i) => (
                    <div key={i} className="flex items-start gap-2 text-xs text-[#D4D4D8]">
                      <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* DIAGRAM TYPE 3: DARA DENNEY FLYWHEEL */}
        {currentDiagram.diagramType === 'flywheel' && (
          <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
            {currentDiagram.steps.map((st, idx) => (
              <div 
                key={idx}
                className="p-4 rounded-2xl bg-[#16161B] border border-[#272730] flex flex-col justify-between space-y-3"
              >
                <div>
                  <div 
                    className="w-8 h-8 rounded-xl flex items-center justify-center font-black text-xs text-black mb-3 font-latin"
                    style={{ backgroundColor: st.color }}
                  >
                    0{st.step}
                  </div>
                  <h4 className="font-extrabold text-sm text-white">
                    {st.title}
                  </h4>
                  <p className="text-xs text-[#A1A1AA] mt-2 leading-relaxed">
                    {st.action}
                  </p>
                </div>
                <div className="pt-2 border-t border-[#22222A] text-[11px] text-[#F59E0B]">
                  <span className="font-bold">المخرج: </span>
                  {st.output}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* DIAGRAM TYPE 4: TRACKING PIPELINE */}
        {currentDiagram.diagramType === 'pipeline' && (
          <div className="space-y-3">
            {currentDiagram.nodes.map((node, idx) => (
              <div 
                key={idx}
                className="p-4 rounded-2xl bg-[#16161B] border border-[#272730] flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="flex items-start gap-3">
                  <div 
                    className="w-7 h-7 rounded-xl flex items-center justify-center font-bold text-xs text-black shrink-0 font-latin mt-0.5"
                    style={{ backgroundColor: node.color }}
                  >
                    {idx + 1}
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-white">
                      {node.node}
                    </h4>
                    <p className="text-xs text-[#A1A1AA] mt-1 leading-relaxed">
                      {node.desc}
                    </p>
                  </div>
                </div>
                <div className="text-[11px] font-mono text-[#F59E0B] bg-[#0E0E12] px-3 py-1.5 rounded-lg border border-[#24242C] shrink-0 self-start sm:self-center">
                  {node.tech}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* DIAGRAM TYPE 5: AD DIAGNOSTICS DECISION TREE */}
        {currentDiagram.diagramType === 'decision_tree' && (
          <div className="space-y-4">
            {currentDiagram.steps.map((st, idx) => (
              <div 
                key={idx}
                className="p-5 rounded-2xl bg-[#16161B] border border-[#272730] space-y-3"
              >
                <div className="flex items-center gap-2 text-sm font-black text-white">
                  <HelpCircle className="w-5 h-5 text-[#F59E0B]" />
                  <span>{st.condition}</span>
                </div>
                <div 
                  className="p-3 rounded-xl border text-xs font-bold"
                  style={{ 
                    backgroundColor: `${st.color}15`, 
                    borderColor: `${st.color}40`,
                    color: st.color 
                  }}
                >
                  {st.ifYes}
                </div>
                <div className="text-xs text-[#D4D4D8] leading-relaxed pr-2">
                  <span className="font-bold text-white">العلاج الفوري: </span>
                  {st.action}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* DIAGRAM TYPE 6: DYNAMIC CREATIVE 3:2:2 RECIPE */}
        {currentDiagram.diagramType === 'grid_recipe' && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {currentDiagram.components.map((c, idx) => (
                <div 
                  key={idx}
                  className="p-5 rounded-2xl bg-[#16161B] border border-[#272730] space-y-3"
                >
                  <div 
                    className="text-xs font-bold px-2.5 py-1 rounded-md text-black inline-block font-latin"
                    style={{ backgroundColor: c.color }}
                  >
                    المكون {idx + 1}
                  </div>
                  <h4 className="font-black text-sm text-white">
                    {c.label}
                  </h4>
                  <p className="text-xs text-[#A1A1AA] leading-relaxed">
                    {c.desc}
                  </p>
                  <div className="pt-2 border-t border-[#22222A] text-[11px] text-[#F59E0B]">
                    <span className="font-bold">الوظيفة: </span>
                    {c.role}
                  </div>
                </div>
              ))}
            </div>
            <div className="p-4 rounded-2xl bg-[#10B981]/10 border border-[#10B981]/30 text-xs text-[#10B981] leading-relaxed">
              💡 {currentDiagram.mathNote}
            </div>
          </div>
        )}

        {/* DIAGRAM TYPE 7: VALUE EQUATION BREAKDOWN */}
        {currentDiagram.diagramType === 'formula_breakdown' && (
          <div className="space-y-5">
            <div className="p-4 rounded-2xl bg-[#0F0F12] border border-[#272730] text-center">
              <span className="text-xs text-[#71717A] block mb-1">المعادلة الرياضية لعرض القيمة:</span>
              <span className="text-xs sm:text-sm font-bold text-[#F59E0B] font-latin">
                {currentDiagram.formula}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {currentDiagram.elements.map((el, idx) => (
                <div 
                  key={idx}
                  className="p-5 rounded-2xl bg-[#16161B] border border-[#272730] space-y-2.5"
                >
                  <div className="flex items-center justify-between">
                    <h4 className="font-black text-sm text-white">
                      {el.part}
                    </h4>
                    <span 
                      className="text-[10px] font-bold px-2 py-0.5 rounded text-black font-latin"
                      style={{ backgroundColor: el.color }}
                    >
                      {el.position}
                    </span>
                  </div>
                  <p className="text-xs text-[#A1A1AA] leading-relaxed">
                    {el.desc}
                  </p>
                  <div className="pt-2 border-t border-[#22222A] text-xs text-[#F59E0B]">
                    <span className="font-bold">كيف تطبقه: </span>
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
