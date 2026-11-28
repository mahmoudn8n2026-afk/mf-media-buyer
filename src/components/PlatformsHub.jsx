import React, { useState } from 'react';
import { 
  Sparkles, Search, Layers, Zap, Info, ShieldCheck, 
  ExternalLink, CheckCircle, ChevronDown, ChevronUp, Cpu, Globe
} from 'lucide-react';
import { platformsData } from '../data/platformsData';

export default function PlatformsHub() {
  const [activePlatform, setActivePlatform] = useState('facebook');
  const [searchTerm, setSearchTerm] = useState('');
  const [expandedTerm, setExpandedTerm] = useState(null);

  const platformKeys = ['facebook', 'instagram', 'tiktok', 'snapchat', 'google'];
  const current = platformsData[activePlatform];

  const filteredTerms = current.terms.filter((t) => {
    const q = searchTerm.toLowerCase();
    return (
      t.term.toLowerCase().includes(q) ||
      t.abbr.toLowerCase().includes(q) ||
      t.trans.toLowerCase().includes(q) ||
      t.def.toLowerCase().includes(q)
    );
  });

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Hero Header */}
      <div className="p-5 sm:p-8 rounded-3xl bg-gradient-to-br from-[#181820] via-[#121217] to-[#0A0A0D] border border-[#2D2D38] relative overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 w-80 h-80 bg-[#3B82F6]/10 rounded-full blur-3xl -z-10 pointer-events-none" />
        
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#3B82F6]/15 border border-[#3B82F6]/35 text-xs font-bold text-[#60A5FA] mb-3.5 font-heading">
          <Globe className="w-4 h-4" />
          <span>أطلس المنصات الإعلانية ومصطلحات السوق 2026</span>
        </div>
        
        <h1 className="text-2xl sm:text-4xl font-black text-white font-heading">
          دليل المنصات الخمس الكبرى: <span className="text-[#F59E0B]">مصطلحات وأسرار الميديا باير</span>
        </h1>
        <p className="text-xs sm:text-sm text-[#D4D4D8] mt-2.5 max-w-3xl leading-relaxed">
          تبويب منفصل لكل منصة إعلانية (فيسبوك، إنستغرام، تيك توك، سناب شات، جوجل) يضم جميع المصطلحات والاختصارات الدارجة في الوكالات، وفلسفة الخوارزمية، وآخر تحديثات 2026.
        </p>

        {/* 5 Platforms Switcher Grid (Zero Overlap in RTL) */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2 mt-6">
          {platformKeys.map((key) => {
            const p = platformsData[key];
            const isActive = activePlatform === key;
            return (
              <button
                key={key}
                onClick={() => {
                  setActivePlatform(key);
                  setSearchTerm('');
                  setExpandedTerm(null);
                }}
                className={`w-full py-3 px-3 rounded-2xl text-xs sm:text-sm font-black flex items-center justify-center gap-2 transition-all font-heading cursor-pointer border ${
                  isActive
                    ? 'shadow-xl scale-[1.02] border-white/20'
                    : 'text-[#D4D4D8] bg-[#14141A] border-[#252532] hover:text-white hover:bg-[#1A1A22]'
                }`}
                style={{
                  backgroundColor: isActive ? p.badgeColor : undefined,
                  color: isActive && (key === 'snapchat' || key === 'tiktok') ? '#000000' : isActive ? '#FFFFFF' : undefined
                }}
              >
                <span>{p.name.split(' ')[0]}</span>
                {key === 'snapchat' && <span>👻</span>}
                {key === 'tiktok' && <span>🎵</span>}
                {key === 'facebook' && <span>📘</span>}
                {key === 'instagram' && <span>📸</span>}
                {key === 'google' && <span>🔍</span>}
              </button>
            );
          })}
        </div>
      </div>

      {/* Dynamic Animated Content Container */}
      <div key={activePlatform} className="anim-enter space-y-7">
        {/* Active Platform Banner & Overview */}
        <div className="p-5 sm:p-8 rounded-3xl bg-[#131318] border border-[#272732] space-y-5 shadow-lg">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <div className="flex items-center gap-3">
                <span 
                  className="w-4 h-4 rounded-full inline-block shadow-sm animate-pulse"
                  style={{ backgroundColor: current.badgeColor }}
                />
                <h2 className="text-2xl sm:text-3xl font-black text-white font-heading">
                  {current.name}
                </h2>
              </div>
              <p className="text-xs sm:text-sm text-[#F59E0B] font-bold mt-1.5 font-heading">
                {current.tagline}
              </p>
            </div>

            <span className="self-start sm:self-auto text-xs px-3.5 py-1.5 rounded-full bg-[#1A1A22] border border-[#2C2C38] text-white font-latin font-bold">
              {current.terms.length} مصطلحاً متخصصاً
            </span>
          </div>

          <p className="text-xs sm:text-sm text-[#E4E4E7] leading-relaxed">
            {current.summary}
          </p>

          {/* Core Mindset Callout */}
          <div className="p-5 rounded-2xl bg-[#181820] border-r-4 border-[#F59E0B] border border-[#282834]">
            <div className="flex items-center gap-2 text-xs font-bold text-[#F59E0B] mb-1.5 uppercase font-heading">
              <Zap className="w-4 h-4" />
              <span>فلسفة ومايند سيت المنصة (The Platform Mindset):</span>
            </div>
            <p className="text-xs sm:text-sm text-[#F4F4F5] leading-relaxed font-medium">
              "{current.coreMindset}"
            </p>
          </div>
        </div>

        {/* 2026 Latest Updates Grid */}
        <div className="space-y-4">
          <div className="flex items-center gap-2.5">
            <Sparkles className="w-5 h-5 text-[#F59E0B]" />
            <h3 className="text-lg sm:text-xl font-extrabold text-white font-heading">
              أحدث ميزات وتحديثات 2026 في {current.name.split(' ')[0]}
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {current.latestUpdates2026.map((update, idx) => (
              <div 
                key={idx}
                className="p-5 rounded-2xl bg-[#14141A] border border-[#262632] interactive-card"
              >
                <div className="flex items-center gap-2 text-sm font-black text-[#F59E0B] mb-2 font-heading">
                  <CheckCircle className="w-4 h-4 text-[#10B981] shrink-0" />
                  <span>{update.title}</span>
                </div>
                <p className="text-xs sm:text-sm text-[#D4D4D8] leading-relaxed">
                  {update.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Platform Terms & Acronyms Section */}
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h3 className="text-lg sm:text-xl font-extrabold text-white flex items-center gap-2 font-heading">
                <Cpu className="w-5 h-5 text-[#10B981]" />
                <span>قاموس ومصطلحات {current.name.split(' ')[0]} الدارجة في السوق</span>
              </h3>
              <p className="text-xs text-[#A1A1AA] mt-0.5">
                كل ما تحتاجه من رموز واختصارات وأدوات المنصة مع شروحاتها العملية
              </p>
            </div>

            {/* Search within platform terms */}
            <div className="relative w-full sm:w-80">
              <Search className="w-4 h-4 text-[#71717A] absolute right-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="ابحث في مصطلحات المنصة..."
                className="w-full pl-3 pr-10 py-2.5 rounded-xl bg-[#14141A] border border-[#262632] focus:border-[#F59E0B] text-xs sm:text-sm text-white placeholder-[#71717A] outline-none transition-all"
              />
            </div>
          </div>

          {/* Terms Cards */}
          <div className="grid grid-cols-1 gap-3.5">
            {filteredTerms.length > 0 ? (
              filteredTerms.map((t, idx) => {
                const isExpanded = expandedTerm === idx;
                return (
                  <div
                    key={idx}
                    className="p-5 rounded-2xl bg-[#131318] border border-[#262630] interactive-card transition-all"
                  >
                    <div 
                      onClick={() => setExpandedTerm(isExpanded ? null : idx)}
                      className="flex items-start justify-between gap-3 cursor-pointer"
                    >
                      <div className="space-y-1.5 flex-1">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span className="font-latin text-sm sm:text-base font-extrabold text-white">
                            {t.term}
                          </span>
                          {t.abbr && (
                            <span 
                              className="font-latin text-xs font-black px-2.5 py-0.5 rounded-md text-black"
                              style={{ 
                                backgroundColor: current.badgeColor,
                                color: current.id === 'snapchat' || current.id === 'tiktok' ? '#000000' : '#FFFFFF'
                              }}
                            >
                              {t.abbr}
                            </span>
                          )}
                          <span className="text-xs sm:text-sm text-[#F59E0B] font-bold font-heading">
                            ({t.trans})
                          </span>
                        </div>
                      </div>

                      <button className="text-[#71717A] hover:text-white p-1.5 rounded-lg bg-[#181820] shrink-0">
                        {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                      </button>
                    </div>

                    <p className="text-xs sm:text-sm text-[#D4D4D8] mt-3 leading-relaxed border-t border-[#1E1E26] pt-3">
                      {t.def}
                    </p>
                  </div>
                );
              })
            ) : (
              <div className="p-8 text-center text-xs sm:text-sm text-[#71717A] rounded-2xl bg-[#141418] border border-[#262630]">
                لم يتم العثور على مصطلح يطابق بحثك في هذا التبويب.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
