import React from 'react';
import { Home, Map, Globe, Layers, BookOpen } from 'lucide-react';

export default function BottomNav({ activeTab, setActiveTab }) {
  const tabs = [
    { id: 'home', label: 'الرئيسية', icon: Home },
    { id: 'roadmap', label: 'خطة الأسبوع', icon: Map },
    { id: 'platforms', label: 'المنصات', icon: Globe },
    { id: 'diagrams', label: 'الديجرامات', icon: Layers },
    { id: 'courses', label: 'الكورسات', icon: BookOpen },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 bg-[#0B0B0B]/95 backdrop-blur-lg border-t border-[#24242A] md:hidden pb-safe">
      <div className="grid grid-cols-5 h-16">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex flex-col items-center justify-center gap-1 transition-all ${
                isActive
                  ? 'text-[#F59E0B]'
                  : 'text-[#71717A] hover:text-[#A1A1AA]'
              }`}
            >
              <div className={`p-1 rounded-xl transition-all ${isActive ? 'bg-[#F59E0B]/10' : ''}`}>
                <Icon className={`w-5 h-5 ${isActive ? 'scale-110' : ''}`} />
              </div>
              <span className={`text-[10px] font-medium ${isActive ? 'font-bold' : ''}`}>
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
