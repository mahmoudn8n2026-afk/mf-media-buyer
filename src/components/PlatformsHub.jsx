import React, { useState } from 'react';
import { 
  Sparkles, Search, Layers, Zap, Info, ShieldCheck, 
  ExternalLink, CheckCircle, ChevronDown, ChevronUp, Cpu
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
    <div className="space-y-8 animate-in fade-in duration-200">
      {/* Hero Header */}
      <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-[#16161A] via-[#121215] to-[#0D0D0F] border border-[#27272A] relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-[#F59E0B]/10 rounded-full blur-3xl -z-10 pointer-events-none" />
        
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F59E0B]/10 border border-[#F59E0B]/30 text-xs font-bold text-[#F59E0B] mb-3">
          <Layers className="w-3.5 h-3.5" />
          أطلس المنصات الإعلانية ومصطلحات 2026
        </div>
        
        <h1 className="text-2xl sm:text-3xl font-black text-white">
          دليل المنصات الخمس الكبرى: <span className="text-[#F59E0B]">مصطلحات، أسرار، وتحديثات</span>
        </h1>
        <p className="text-xs sm:text-sm text-[#A1A1AA] mt-2 max-w-3xl leading-relaxed">
          تبويب منفصل لكل منصة إعلانية (فيسبوك، إنستغرام، تيك توك، سناب شات، جوجل) يضم جميع المصطلحات والاختصارات الفنية الخاصة بها، وفلسفة الخوارزمية، وآخر تحديثات عام 2026 لتفهم الفروق الجوهرية بينها.
        </p>

        {/* 5 Platforms Switcher Tabs */}
        <div className="flex bg-[#0B0B0B]/80 p-1.5 rounded-2xl border border-[#24242A] mt-6 overflow-x-auto gap-1">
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
                className={`flex-1 min-w-[130px] sm:min-w-0 py-3 px-3 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-all ${
                  isActive
                    ? 'text-black shadow-lg'
                    : 'text-[#A1A1AA] hover:text-white hover:bg-[#18181B]'
                }`}
                style={{
                  backgroundColor: isActive ? p.badgeColor : 'transparent',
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

      {/* Active Platform Banner & Overview */}
      <div className="p-6 rounded-3xl bg-[#131316] border border-[#27272A] space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2.5">
              <span 
                className="w-3.5 h-3.5 rounded-full inline-block"
                style={{ backgroundColor: current.badgeColor }}
              />
              <h2 className="text-xl sm:text-2xl font-black text-white">
                {current.name}
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[#F59E0B] font-bold mt-1">
              {current.tagline}
            </p>
          </div>

          <span className="text-xs px-3 py-1 rounded-full bg-[#1A1A20] border border-[#2A2A32] text-[#A1A1AA] font-latin">
            {current.terms.length} مصطلحاً متخصصاً
          </span>
        </div>

        <p className="text-xs sm:text-sm text-[#D4D4D8] leading-relaxed">
          {current.summary}
        </p>

        {/* Core Mindset Callout */}
        <div className="p-4 rounded-2xl bg-[#18181D] border-r-4 border-[#F59E0B] border border-[#26262B]">
          <div className="flex items-center gap-2 text-xs font-bold text-[#F59E0B] mb-1">
            <Zap className="w-4 h-4" />
            فلسفة ومايند سيت المنصة (The Platform Mindset):
          </div>
          <p className="text-xs sm:text-sm text-[#F4F4F5] leading-relaxed">
            {current.coreMindset}
          </p>
        </div>
      </div>

      {/* 2026 Latest Updates Grid */}
      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-[#F59E0B]" />
          <h3 className="text-lg font-extrabold text-white">
            أحدث ميزات وتحديثات 2026 في {current.name.split(' ')[0]}
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {current.latestUpdates2026.map((update, idx) => (
            <div 
              key={idx}
              className="p-4 rounded-2xl bg-[#141417] border border-[#24242A] hover:border-[#F59E0B]/50 transition-all"
            >
              <div className="flex items-center gap-2 text-xs font-bold text-[#F59E0B] mb-1.5">
                <CheckCircle className="w-4 h-4 text-[#10B981]" />
                {update.title}
              </div>
              <p className="text-xs text-[#A1A1AA] leading-relaxed">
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
            <h3 className="text-lg font-extrabold text-white flex items-center gap-2">
              <Cpu className="w-5 h-5 text-[#10B981]" />
              قاموس مصطلحات واختصارات {current.name.split(' ')[0]}
            </h3>
            <p className="text-xs text-[#71717A]">
              كل ما تحتاجه من رموز واختصارات وأدوات المنصة مع شروحاتها العملية
            </p>
          </div>

          {/* Search within platform terms */}
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-[#71717A] absolute right-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="ابحث في مصطلحات المنصة..."
              className="w-full pl-3 pr-10 py-2 rounded-xl bg-[#141416] border border-[#24242A] focus:border-[#F59E0B] text-xs text-white placeholder-[#71717A] outline-none"
            />
          </div>
        </div>

        {/* Terms Accordion / Cards */}
        <div className="grid grid-cols-1 gap-3">
          {filteredTerms.length > 0 ? (
            filteredTerms.map((t, idx) => {
              const isExpanded = expandedTerm === idx;
              return (
                <div
                  key={idx}
                  className="p-4 rounded-2xl bg-[#131316] border border-[#24242A] hover:border-[#383842] transition-all"
                >
                  <div 
                    onClick={() => setExpandedTerm(isExpanded ? null : idx)}
                    className="flex items-start justify-between gap-3 cursor-pointer"
                  >
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-latin text-sm font-extrabold text-white">
                          {t.term}
                        </span>
                        {t.abbr && (
                          <span 
                            className="font-latin text-[11px] font-bold px-2 py-0.5 rounded-md border text-black"
                            style={{ 
                              backgroundColor: current.badgeColor,
                              color: current.id === 'snapchat' || current.id === 'tiktok' ? '#000000' : '#FFFFFF'
                            }}
                          >
                            {t.abbr}
                          </span>
                        )}
                        <span className="text-xs text-[#A1A1AA] font-medium">
                          ({t.trans})
                        </span>
                      </div>
                    </div>

                    <button className="text-[#71717A] hover:text-white p-1">
                      {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </button>
                  </div>

                  <p className="text-xs sm:text-sm text-[#D4D4D8] mt-2.5 leading-relaxed">
                    {t.def}
                  </p>
                </div>
              );
            })
          ) : (
            <div className="p-8 text-center text-xs text-[#71717A] rounded-2xl bg-[#141416] border border-[#24242A]">
              لم يتم العثور على مصطلح يطابق بحثك في هذا التبويب.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
