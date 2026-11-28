import React, { useState } from 'react';
import { 
  Brain, Sparkles, Award, CheckCircle2, Quote, 
  ChevronDown, ChevronUp, ShieldAlert, HeartHandshake, Zap
} from 'lucide-react';
import { expertMindsetsData } from '../data/expertMindsetsData';

export default function ExpertMindsets() {
  const [selectedExpertId, setSelectedExpertId] = useState('dara-denney');

  const current = expertMindsetsData.find((e) => e.id === selectedExpertId) || expertMindsetsData[0];

  return (
    <div className="space-y-8 animate-in fade-in duration-200">
      {/* Hero Header */}
      <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-[#16161A] via-[#121215] to-[#0D0D0F] border border-[#27272A] relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-[#F59E0B]/10 rounded-full blur-3xl -z-10 pointer-events-none" />

        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F59E0B]/10 border border-[#F59E0B]/30 text-xs font-bold text-[#F59E0B] mb-3">
          <Brain className="w-3.5 h-3.5" />
          موسوعة عقليات كبار خبراء الميديا باير العالمية
        </div>

        <h1 className="text-2xl sm:text-3xl font-black text-white">
          مايند سيت العباقرة: <span className="text-[#F59E0B]">دارا ديني، هورموزي، وشارلي تي</span>
        </h1>
        <p className="text-xs sm:text-sm text-[#A1A1AA] mt-2 max-w-3xl leading-relaxed">
          المرجع الشامل للمايند سيت: كل المبادئ، القواعد النفسية، بروتوكول الأيام السيئة، ونماذج العمل الإبداعي التي جعلت هؤلاء الرواد يديرون ميزانيات بمئات ملايين الدولارات بنجاح.
        </p>

        {/* Experts Switcher Tabs */}
        <div className="flex bg-[#0B0B0B]/80 p-1.5 rounded-2xl border border-[#24242A] mt-6 overflow-x-auto gap-1">
          {expertMindsetsData.map((e) => {
            const isActive = selectedExpertId === e.id;
            return (
              <button
                key={e.id}
                onClick={() => setSelectedExpertId(e.id)}
                className={`flex-1 min-w-[130px] sm:min-w-0 py-2.5 px-3 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-all ${
                  isActive
                    ? 'bg-[#F59E0B] text-black shadow-lg shadow-[#F59E0B]/20'
                    : 'text-[#A1A1AA] hover:text-white hover:bg-[#18181B]'
                }`}
              >
                <span className="font-mono text-xs">{e.avatarTag}</span>
                <span>{e.name.split('(')[0]}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Expert Deep Dive Card */}
      <div className="p-6 sm:p-8 rounded-3xl bg-[#131316] border border-[#27272A] space-y-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-bold text-[#10B981] bg-[#10B981]/10 px-2.5 py-0.5 rounded-md border border-[#10B981]/30">
              {current.role}
            </span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-white mt-2">
            {current.name}
          </h2>
          <p className="text-xs sm:text-sm text-[#F59E0B] font-bold mt-1">
            {current.tagline}
          </p>
        </div>

        {/* Philosophy Quote */}
        <div className="p-5 rounded-2xl bg-[#18181D] border-r-4 border-[#F59E0B] border border-[#26262B] space-y-2">
          <div className="flex items-center gap-2 text-xs font-bold text-[#F59E0B]">
            <Quote className="w-4 h-4" />
            الفلسفة الجوهرية (Core Philosophy):
          </div>
          <p className="text-xs sm:text-sm text-[#F4F4F5] leading-relaxed italic">
            "{current.philosophy}"
          </p>
        </div>

        {/* Principles / Actionable Frameworks */}
        <div className="space-y-4">
          <h3 className="text-base sm:text-lg font-extrabold text-white flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#F59E0B]" />
            الأطر العملية والقواعد الذهبية:
          </h3>

          <div className="space-y-3">
            {current.corePrinciples.map((cp, idx) => (
              <div 
                key={idx}
                className="p-5 rounded-2xl bg-[#16161B] border border-[#24242A] space-y-3"
              >
                <h4 className="font-bold text-sm text-[#F59E0B] flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#10B981]" />
                  {cp.title}
                </h4>
                <div className="space-y-2 pr-2">
                  {cp.points.map((pt, pIdx) => (
                    <p key={pIdx} className="text-xs sm:text-sm text-[#D4D4D8] leading-relaxed">
                      {pt}
                    </p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
