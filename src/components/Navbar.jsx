import React from 'react';
import { Search, Bookmark, Sliders, HelpCircle } from 'lucide-react';

export default function Navbar({
  onOpenSearch,
  onOpenSaved,
  onOpenSettings,
  onOpenStartHere,
  progressPercent,
  activeTab,
  setActiveTab,
}) {
  const navLinks = [
    { id: 'home', label: 'الرئيسية' },
    { id: 'today', label: 'اليوم' },
    { id: 'map', label: 'الخريطة' },
    { id: 'courses', label: 'الكورسات' },
    { id: 'diagnostics', label: 'التشخيص' },
    { id: 'formulas', label: 'المعادلات' },
    { id: 'checklists', label: 'التشيك ليست' },
    { id: 'log', label: 'سجل الحملات' },
    { id: 'platforms', label: 'المنصات' },
    { id: 'glossary', label: 'القاموس' },
  ];

  return (
    <header className="sticky top-0 z-30 bg-[#09090B]/95 backdrop-blur-md border-b border-[#242430]">
      <div className="max-w-6xl mx-auto px-3 sm:px-4 h-16 flex items-center justify-between gap-2">
        {/* Brand Logo */}
        <button
          onClick={() => setActiveTab('home')}
          className="flex items-center gap-2 cursor-pointer group shrink-0 text-right"
        >
          <div className="w-9 h-9 rounded-xl bg-[#181820] border border-[#2A2A35] flex items-center justify-center text-[#F59E0B] font-extrabold group-hover:border-[#F59E0B] transition-all">
            <svg viewBox="0 0 200 200" className="w-5 h-5 text-[#F4F4F5]">
              <path d="M 100 24 L 178 176 L 138 176 L 100 96 L 62 176 L 22 176 Z" fill="currentColor" />
              <polygon points="100,126 75,176 125,176" fill="#F59E0B" />
            </svg>
          </div>
          <div>
            <div className="flex items-center gap-1">
              <span className="font-latin text-sm sm:text-base font-extrabold tracking-tight text-white group-hover:text-[#F59E0B] transition-colors">
                M.F.
              </span>
              <span className="font-latin text-[10px] font-bold text-[#F59E0B] uppercase tracking-wider bg-[#F59E0B]/10 px-1.5 py-0.5 rounded border border-[#F59E0B]/30">
                Saudi
              </span>
            </div>
            <p className="text-[10px] text-[#71717A] leading-none mt-0.5 hidden sm:block">
              خريطة الميديا باير
            </p>
          </div>
        </button>

        {/* Desktop Nav Links */}
        <nav className="hidden lg:flex items-center gap-1 overflow-x-auto py-1">
          {navLinks.map((link) => {
            const isActive = activeTab === link.id;
            return (
              <button
                key={link.id}
                onClick={() => setActiveTab(link.id)}
                className={`px-2.5 py-1.5 rounded-lg text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                  isActive
                    ? 'bg-[#F59E0B]/15 text-[#F59E0B] border border-[#F59E0B]/30'
                    : 'text-[#A1A1AA] hover:text-white hover:bg-[#181820]'
                }`}
              >
                {link.label}
              </button>
            );
          })}
        </nav>

        {/* Action Buttons */}
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            onClick={onOpenSearch}
            aria-label="بحث"
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-[#181820] border border-[#272734] hover:border-[#F59E0B] text-xs font-medium text-[#A1A1AA] hover:text-white transition-all"
            title="بحث شامل بالعربي (Ctrl+K)"
          >
            <Search className="w-3.5 h-3.5 text-[#F59E0B]" />
            <span className="hidden sm:inline">بحث</span>
          </button>

          <button
            onClick={onOpenStartHere}
            aria-label="ابدأ من هنا"
            className="w-8 h-8 rounded-full bg-[#181820] border border-[#272734] hover:border-[#F59E0B] text-[#F59E0B] font-black text-xs flex items-center justify-center transition-all"
            title="ابدأ من هنا (؟)"
          >
            ؟
          </button>

          <button
            onClick={onOpenSaved}
            aria-label="المحفوظات"
            className="p-2 rounded-full bg-[#181820] border border-[#272734] hover:border-[#F59E0B] text-[#A1A1AA] hover:text-[#F59E0B] transition-all"
            title="الدروس المحفوظة"
          >
            <Bookmark className="w-3.5 h-3.5" />
          </button>

          <button
            onClick={onOpenSettings}
            aria-label="الإعدادات"
            className="p-2 rounded-full bg-[#181820] border border-[#272734] hover:border-[#F59E0B] text-[#A1A1AA] hover:text-white transition-all"
            title="الإعدادات والنسخ الاحتياطي"
          >
            <Sliders className="w-3.5 h-3.5" />
          </button>

          <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#141418] border border-[#242430]">
            <span className="text-[11px] font-latin font-bold text-[#F59E0B]">{progressPercent}%</span>
          </div>
        </div>
      </div>
    </header>
  );
}
