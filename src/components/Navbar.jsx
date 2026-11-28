import React from 'react';
import { Search, Bookmark, Sparkles, BookOpen, Map, Layers, Brain, Cpu, Calculator, Globe } from 'lucide-react';

export default function Navbar({ onOpenSearch, onOpenSaved, progressPercent, activeTab, setActiveTab }) {
  const navLinks = [
    { id: 'home', label: 'الرئيسية' },
    { id: 'roadmap', label: '🗺️ خطة الأسبوع والمسار' },
    { id: 'platforms', label: '🌐 المنصات الخمس' },
    { id: 'diagrams', label: '📊 الديجرامات' },
    { id: 'mindset', label: '🧠 عقلية الخبراء' },
    { id: 'courses', label: '📘 الكورسات' },
    { id: 'tools', label: '🧮 الأدوات' },
    { id: 'glossary', label: '📖 القاموس' },
  ];

  return (
    <header className="sticky top-0 z-30 bg-[#0B0B0B]/95 backdrop-blur-md border-b border-[#24242A]">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between gap-3">
        {/* Brand Logo */}
        <div 
          onClick={() => setActiveTab('home')}
          className="flex items-center gap-2.5 cursor-pointer group shrink-0"
        >
          <div className="w-9 h-9 rounded-xl bg-[#18181B] border border-[#27272A] flex items-center justify-center text-[#F59E0B] font-extrabold shadow-sm group-hover:border-[#F59E0B] transition-all">
            <svg viewBox="0 0 200 200" className="w-5 h-5 text-[#F4F4F5]">
              <path d="M 100 24 L 178 176 L 138 176 L 100 96 L 62 176 L 22 176 Z" fill="currentColor" />
              <polygon points="100,126 75,176 125,176" fill="#F59E0B" />
            </svg>
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-latin text-base font-extrabold tracking-tight text-white group-hover:text-[#F59E0B] transition-colors">
                M.F.
              </span>
              <span className="font-latin text-[10px] font-bold text-[#F59E0B] uppercase tracking-wider bg-[#F59E0B]/10 px-1.5 py-0.5 rounded border border-[#F59E0B]/30">
                Media-buyer
              </span>
            </div>
            <p className="text-[10px] text-[#71717A] leading-none mt-0.5 hidden sm:block">
              أكاديمية التسويق والأداء
            </p>
          </div>
        </div>

        {/* Desktop Quick Nav Links */}
        <nav className="hidden lg:flex items-center gap-1 overflow-x-auto py-1">
          {navLinks.map((link) => {
            const isActive = activeTab === link.id;
            return (
              <button
                key={link.id}
                onClick={() => setActiveTab(link.id)}
                className={`px-2.5 py-1.5 rounded-lg text-xs font-bold transition-all whitespace-nowrap ${
                  isActive
                    ? 'bg-[#F59E0B]/15 text-[#F59E0B] border border-[#F59E0B]/30'
                    : 'text-[#A1A1AA] hover:text-white hover:bg-[#18181B]'
                }`}
              >
                {link.label}
              </button>
            );
          })}
        </nav>

        {/* Global Action Buttons */}
        <div className="flex items-center gap-2 shrink-0">
          {/* Quick Search */}
          <button
            onClick={onOpenSearch}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#18181B] border border-[#27272A] hover:border-[#F59E0B] text-xs font-medium text-[#A1A1AA] hover:text-white transition-all shadow-inner"
            title="بحث في كل الدروس والمصطلحات"
          >
            <Search className="w-3.5 h-3.5 text-[#F59E0B]" />
            <span className="hidden sm:inline">بحث...</span>
            <kbd className="hidden md:inline-block text-[10px] bg-[#27272A] text-[#A1A1AA] px-1.5 py-0.5 rounded font-mono">
              Ctrl+K
            </kbd>
          </button>

          {/* Bookmarks */}
          <button
            onClick={onOpenSaved}
            className="p-2 rounded-full bg-[#18181B] border border-[#27272A] hover:border-[#F59E0B] text-[#A1A1AA] hover:text-[#F59E0B] transition-all"
            title="الدروس المحفوظة"
          >
            <Bookmark className="w-4 h-4" />
          </button>

          {/* Progress Ring / Badge */}
          <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#141416] border border-[#24242A]">
            <div className="w-5 h-5 rounded-full border-2 border-[#27272A] border-t-[#F59E0B] flex items-center justify-center text-[9px] font-bold text-[#F59E0B]">
              {progressPercent}%
            </div>
            <span className="text-[11px] text-[#A1A1AA]">إنجازك</span>
          </div>
        </div>
      </div>
    </header>
  );
}
