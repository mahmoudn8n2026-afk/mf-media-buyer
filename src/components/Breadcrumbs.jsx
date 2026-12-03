import React from 'react';
import { Home, ChevronLeft, ArrowRight } from 'lucide-react';

export default function Breadcrumbs({ items = [], onNavigateHome, onBack }) {
  return (
    <div className="flex items-center justify-between gap-2 pb-4 mb-5 border-b border-[#242430] text-xs">
      <div className="flex items-center flex-wrap gap-1.5 min-w-0">
        <button
          onClick={onNavigateHome}
          className="flex items-center gap-1 text-[#F59E0B] hover:text-[#D97706] font-bold shrink-0 cursor-pointer"
        >
          <Home className="w-3.5 h-3.5" />
          <span>الرئيسية</span>
        </button>

        {items.map((item, idx) => (
          <React.Fragment key={idx}>
            <ChevronLeft className="w-3.5 h-3.5 text-[#52525B] shrink-0" />
            {item.onClick ? (
              <button
                onClick={item.onClick}
                className="text-[#D4D4D8] hover:text-white font-semibold truncate max-w-[160px] sm:max-w-xs cursor-pointer"
              >
                {item.label}
              </button>
            ) : (
              <span className="text-[#A1A1AA] font-medium truncate max-w-[180px] sm:max-w-sm">
                {item.label}
              </span>
            )}
          </React.Fragment>
        ))}
      </div>

      {onBack && (
        <button
          onClick={onBack}
          className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#181820] border border-[#282834] hover:border-[#F59E0B] text-[#E4E4E7] hover:text-[#F59E0B] font-bold shrink-0 transition-all cursor-pointer"
        >
          <ArrowRight className="w-3.5 h-3.5" />
          <span>رجوع</span>
        </button>
      )}
    </div>
  );
}
