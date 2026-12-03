import React from 'react';
import { CalendarDays, Map, Calculator, NotebookPen } from 'lucide-react';

export default function BottomNav({ activeTab, setActiveTab }) {
  // Exact 4 mobile bottom tabs specified in P0.5(8): اليوم / الخريطة / المعادلات / الملاحظات
  const tabs = [
    { id: 'today', label: 'اليوم', icon: CalendarDays },
    { id: 'map', label: 'الخريطة', icon: Map },
    { id: 'formulas', label: 'المعادلات', icon: Calculator },
    { id: 'log', label: 'الملاحظات', icon: NotebookPen },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 bg-[#09090B]/95 backdrop-blur-lg border-t border-[#242430] lg:hidden pb-safe">
      <div className="grid grid-cols-4 h-16">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex flex-col items-center justify-center gap-1 transition-all ${
                isActive ? 'text-[#F59E0B]' : 'text-[#A1A1AA] hover:text-white'
              }`}
            >
              <div className={`p-1 rounded-xl transition-all ${isActive ? 'bg-[#F59E0B]/15' : ''}`}>
                <Icon className="w-5 h-5" />
              </div>
              <span className={`text-[11px] ${isActive ? 'font-extrabold' : 'font-medium'}`}>
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
