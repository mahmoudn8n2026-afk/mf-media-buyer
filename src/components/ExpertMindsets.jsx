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
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Hero Header */}
      <div className="p-6 sm:p-10 rounded-3xl bg-gradient-to-br from-[#181820] via-[#121217] to-[#0A0A0D] border border-[#2D2D38] relative overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 w-80 h-80 bg-[#EC4899]/10 rounded-full blur-3xl -z-10 pointer-events-none" />

        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EC4899]/15 border border-[#EC4899]/35 text-xs font-bold text-[#F472B6] mb-3.5 font-heading">
          <Brain className="w-4 h-4" />
          <span>موسوعة عقليات كبار خبراء الميديا باير العالمية</span>
        </div>

        <h1 className="text-2xl sm:text-4xl font-black text-white font-heading">
          مايند سيت العباقرة: <span className="text-[#F59E0B]">دارا ديني، هورموزي، وشارلي تي</span>
        </h1>
        <p className="text-sm text-[#D4D4D8] mt-2.5 max-w-3xl leading-relaxed">
          المرجع الشامل للمايند سيت: كل المبادئ، القواعد النفسية، بروتوكول الأيام السيئة، ونماذج العمل الإبداعي التي جعلت هؤلاء الرواد يديرون ميزانيات بمئات ملايين الدولارات بنجاح.
        </p>

        {/* Experts Switcher Tabs */}
        <div className="flex bg-[#0D0D11] p-1.5 rounded-2xl border border-[#242430] mt-7 overflow-x-auto gap-1.5 shadow-inner">
          {expertMindsetsData.map((e) => {
            const isActive = selectedExpertId === e.id;
            return (
              <button
                key={e.id}
                onClick={() => setSelectedExpertId(e.id)}
                className={`flex-1 min-w-[130px] sm:min-w-0 py-3 px-3.5 rounded-xl text-xs sm:text-sm font-extrabold flex items-center justify-center gap-2 transition-all font-heading ${
                  isActive
                    ? 'bg-gradient-to-r from-[#F59E0B] to-[#D97706] text-black shadow-lg shadow-[#F59E0B]/20 scale-100'
                    : 'text-[#A1A1AA] hover:text-white hover:bg-[#181822]'
                }`}
              >
                <span className="font-mono text-xs">{e.avatarTag}</span>
                <span>{e.name.split('(')[0]}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Expert Deep Dive Card with Animated Transition */}
      <div key={selectedExpertId} className="anim-enter p-6 sm:p-8 rounded-3xl bg-[#131318] border border-[#272732] space-y-6 shadow-xl">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="text-xs font-bold text-[#10B981] bg-[#10B981]/15 px-3 py-1 rounded-lg border border-[#10B981]/35 font-heading">
              {current.role}
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-white mt-2 font-heading">
            {current.name}
          </h2>
          <p className="text-sm text-[#F59E0B] font-bold mt-1 font-heading">
            {current.tagline}
          </p>
        </div>

        {/* Philosophy Quote */}
        <div className="p-6 rounded-2xl bg-[#181820] border-r-4 border-[#F59E0B] border border-[#282836] space-y-2 shadow-sm">
          <div className="flex items-center gap-2 text-xs font-bold text-[#F59E0B] font-heading">
            <Quote className="w-4 h-4" />
            <span>الفلسفة الجوهرية (Core Philosophy):</span>
          </div>
          <p className="text-sm sm:text-base text-[#F4F4F5] leading-relaxed italic">
            "{current.philosophy}"
          </p>
        </div>

        {/* Principles / Actionable Frameworks */}
        <div className="space-y-4 pt-2">
          <h3 className="text-lg sm:text-xl font-extrabold text-white flex items-center gap-2.5 font-heading">
            <Sparkles className="w-5 h-5 text-[#F59E0B]" />
            <span>الأطر العملية والقواعد الذهبية:</span>
          </h3>

          <div className="space-y-3.5">
            {current.corePrinciples.map((cp, idx) => (
              <div 
                key={idx}
                className="p-6 rounded-2xl bg-[#16161D] border border-[#272734] space-y-3 interactive-card"
              >
                <h4 className="font-black text-base text-[#F59E0B] flex items-center gap-2.5 font-heading">
                  <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0" />
                  <span>{cp.title}</span>
                </h4>
                <div className="space-y-2.5 pr-2">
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
