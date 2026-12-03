import React, { useState, useMemo } from 'react';
import { BookA, Search, Hash } from 'lucide-react';
import { GLOSSARY } from '../utils/catalog';
import { matchesArabicSearch } from '../utils/arabicSearch';

export default function GlossaryView({ preselectedTerm }) {
  const [search, setSearch] = useState(preselectedTerm ? preselectedTerm.term : '');
  const [selectedCategory, setSelectedCategory] = useState('ALL');

  const categories = ['ALL', 'Metrics', 'Meta Ads', 'Tracking', 'Finance', 'Strategy', 'Creative', 'E-commerce'];

  const filteredTerms = useMemo(() => {
    return GLOSSARY.filter((item) => {
      const matchesSearch = matchesArabicSearch(`${item.term} ${item.ar} ${item.definition}`, search);
      const matchesCategory = selectedCategory === 'ALL' || item.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [search, selectedCategory]);

  return (
    <div className="space-y-6 anim-enter">
      <div className="bg-gradient-to-r from-[#181820] to-[#121216] border border-[#272732] rounded-3xl p-5 sm:p-6">
        <div className="max-w-xl">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#F59E0B]/15 border border-[#F59E0B]/30 text-xs font-bold text-[#F59E0B] mb-2">
            <BookA className="w-3.5 h-3.5" />
            <span>قاموس مصطلحات الميديا باير ({GLOSSARY.length} مصطلح)</span>
          </div>
          <h2 className="text-xl font-black text-white font-heading">
            كل اختصار ومصطلح إنجليزي بشرحه في السوق السعودي
          </h2>
          <p className="text-xs text-[#A1A1AA] mt-1 leading-relaxed">
            يدعم البحث العربي الذكي بدون همزات أو تشكيل (CTR, ROAS, CAPI, MER, COD, VAT 15%).
          </p>
        </div>

        <div className="mt-4 relative max-w-lg">
          <Search className="w-4 h-4 text-[#F59E0B] absolute right-3.5 top-3.5" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="ابحث بالعربي أو الإنجليزي..."
            className="w-full bg-[#0B0B0E] border border-[#272734] rounded-xl pr-10 pl-4 py-2.5 text-white placeholder-[#71717A] focus:outline-none focus:border-[#F59E0B]"
          />
        </div>

        <div className="flex flex-wrap gap-1.5 mt-3">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1 rounded-full text-xs font-bold transition-all cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-[#F59E0B] text-black'
                  : 'bg-[#181820] text-[#A1A1AA] hover:text-white border border-[#242430]'
              }`}
            >
              {cat === 'ALL' ? 'الكل' : cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredTerms.map((term, i) => (
          <div key={i} className="p-4 rounded-2xl bg-[#131318] border border-[#242430] hover:border-[#F59E0B]/50 transition-all flex flex-col justify-between">
            <div>
              <div className="flex items-start justify-between gap-2 mb-2">
                <div>
                  <h3 className="font-latin font-extrabold text-base text-white">{term.term}</h3>
                  <span className="text-xs text-[#F59E0B] font-bold block mt-0.5">{term.ar}</span>
                </div>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#1F1F28] border border-[#2E2E3A] text-[#A1A1AA] font-mono">
                  {term.category}
                </span>
              </div>
              <p className="text-xs text-[#D4D4D8] leading-relaxed mt-2">{term.definition}</p>
            </div>
            {term.formula && (
              <div className="mt-3 pt-2.5 border-t border-[#1F1F26] flex items-center gap-2 text-[11px] text-[#A1A1AA] font-latin">
                <Hash className="w-3.5 h-3.5 text-[#F59E0B] shrink-0" />
                <span className="truncate">{term.formula}</span>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
