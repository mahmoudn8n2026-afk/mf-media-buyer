import React, { useState, useMemo } from 'react';
import { BookA, Search, Filter, Sparkles, Hash } from 'lucide-react';
import { glossaryData } from '../data/glossaryData';

export default function GlossaryView({ preselectedTerm }) {
  const [search, setSearch] = useState(preselectedTerm ? preselectedTerm.term : '');
  const [selectedCategory, setSelectedCategory] = useState('ALL');

  const categories = ['ALL', 'Metrics', 'Meta Ads', 'Tracking', 'Finance', 'Strategy', 'Creative', 'E-commerce'];

  const filteredTerms = useMemo(() => {
    return glossaryData.filter((item) => {
      const matchesSearch =
        item.term.toLowerCase().includes(search.toLowerCase()) ||
        item.ar.toLowerCase().includes(search.toLowerCase()) ||
        item.definition.toLowerCase().includes(search.toLowerCase());

      const matchesCategory =
        selectedCategory === 'ALL' || item.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [search, selectedCategory]);

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Glossary Header */}
      <div className="bg-gradient-to-r from-[#18181D] to-[#121215] border border-[#27272A] rounded-2xl p-5">
        <div className="max-w-xl">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#F59E0B]/10 border border-[#F59E0B]/30 text-xs font-bold text-[#F59E0B] mb-2">
            <BookA className="w-3.5 h-3.5" />
            قاموس مصطلحات الميديا باينج والسوق
          </div>
          <h2 className="text-xl font-extrabold text-white">
            كل اختصار ومصطلح إنجليزي بشرحه العملي
          </h2>
          <p className="text-xs text-[#A1A1AA] mt-1 leading-relaxed">
            مرجع سريع وسهل للبحث عن اختصارات لوحات الإعلانات (ROAS, CPA, CPM, CAPI, CBO) ومصطلحات البيزنس اليومية.
          </p>
        </div>

        {/* Search Input */}
        <div className="mt-4 relative max-w-lg">
          <Search className="w-4 h-4 text-[#F59E0B] absolute right-3.5 top-3" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="ابحث بالإنجليزية أو العربية (مثل: CPM أو تكلفة الظهور)..."
            className="w-full bg-[#0B0B0B] border border-[#27272A] rounded-xl pr-10 pl-4 py-2.5 text-xs sm:text-sm text-white placeholder-[#71717A] focus:outline-none focus:border-[#F59E0B]"
          />
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap gap-1.5 mt-3">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1 rounded-full text-xs font-bold transition-all ${
                selectedCategory === cat
                  ? 'bg-[#F59E0B] text-black shadow'
                  : 'bg-[#18181C] text-[#71717A] hover:text-[#A1A1AA] border border-[#24242A]'
              }`}
            >
              {cat === 'ALL' ? 'جميع المصطلحات' : cat}
            </button>
          ))}
        </div>
      </div>

      {/* Terms Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredTerms.map((term, i) => (
          <div
            key={i}
            className="p-4 rounded-2xl bg-[#141417] border border-[#24242A] hover:border-[#F59E0B]/50 transition-all flex flex-col justify-between"
          >
            <div>
              <div className="flex items-start justify-between gap-2 mb-2">
                <div>
                  <h3 className="font-latin font-extrabold text-base text-white">
                    {term.term}
                  </h3>
                  <span className="text-xs text-[#F59E0B] font-bold block mt-0.5">
                    {term.ar}
                  </span>
                </div>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#1F1F26] border border-[#2E2E38] text-[#A1A1AA] font-mono">
                  {term.category}
                </span>
              </div>
              <p className="text-xs text-[#A1A1AA] leading-relaxed mt-2">
                {term.definition}
              </p>
            </div>

            {term.formula && (
              <div className="mt-3 pt-2.5 border-t border-[#1F1F24] flex items-center gap-2 text-[11px] text-[#71717A] font-latin font-medium">
                <Hash className="w-3.5 h-3.5 text-[#F59E0B] shrink-0" />
                <span className="truncate">{term.formula}</span>
              </div>
            )}
          </div>
        ))}
      </div>

      {filteredTerms.length === 0 && (
        <div className="py-12 text-center text-[#71717A]">
          <p className="text-sm">لم يتم العثور على مصطلحات تطابق بحثك</p>
        </div>
      )}
    </div>
  );
}
