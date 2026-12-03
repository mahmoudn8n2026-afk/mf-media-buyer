import React from 'react';
import { CheckSquare, CheckCircle2, Circle, RotateCcw } from 'lucide-react';
import { CHECKLISTS } from '../utils/catalog';
import { getRiyadhToday, getRiyadhWeekKey } from '../utils/dateRiyadh';

export default function ChecklistsView({ state, onToggleChecklistItem, onResetChecklist }) {
  const today = getRiyadhToday();
  const weekKey = getRiyadhWeekKey(today);
  const cs = state.checklistStates || {};

  const getItemsMap = (cl) => {
    const entry = cs[cl.id];
    if (!entry) return {};
    if (cl.resetCycle === 'daily') {
      return entry.date === today ? entry.items || {} : {};
    }
    if (cl.resetCycle === 'weekly') {
      return entry.weekKey === weekKey ? entry.items || {} : {};
    }
    return entry || {};
  };

  return (
    <div className="space-y-6 anim-enter">
      <div className="p-6 rounded-3xl bg-gradient-to-br from-[#181822] to-[#111115] border border-[#2C2C38] space-y-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#3B82F6]/15 border border-[#3B82F6]/35 text-xs font-bold text-[#60A5FA]">
          <CheckSquare className="w-4 h-4" />
          <span>نظام الانضباط التشغيلي اليومي والأسبوعي</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-black text-white font-heading">قوائم الفحص (Checklists)</h1>
        <p className="text-xs sm:text-sm text-[#D4D4D8]">
          التشيك ليست اليومية تتصفّر تلقائياً مع بداية كل يوم جديد بتوقيت الرياض، والأسبوعية تتصفّر في بداية كل أسبوع.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {CHECKLISTS.map((cl) => {
          const itemsMap = getItemsMap(cl);
          const checkedCount = cl.items.filter((it) => Boolean(itemsMap[it.id])).length;
          return (
            <div key={cl.id} className="p-5 sm:p-6 rounded-3xl bg-[#131318] border border-[#262632] space-y-4">
              <div className="flex items-start justify-between gap-2 border-b border-[#20202A] pb-3">
                <div>
                  <h2 className="text-base sm:text-lg font-black text-white font-heading">{cl.title}</h2>
                  <p className="text-xs text-[#A1A1AA] mt-0.5">{cl.description}</p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <span className="text-xs font-latin font-bold text-[#F59E0B]">
                    {checkedCount}/{cl.items.length}
                  </span>
                  <button
                    onClick={() => onResetChecklist(cl.id, cl.resetCycle)}
                    title="تصفير القائمة"
                    className="p-1.5 rounded-lg bg-[#181822] text-[#A1A1AA] hover:text-white cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="space-y-2">
                {cl.items.map((item) => {
                  const checked = Boolean(itemsMap[item.id]);
                  return (
                    <button
                      key={item.id}
                      onClick={() => onToggleChecklistItem(cl.id, item.id, cl.resetCycle)}
                      className={`w-full p-3 rounded-2xl border text-right flex items-start gap-2.5 transition-all cursor-pointer ${
                        checked
                          ? 'bg-[#10B981]/10 border-[#10B981]/30 text-[#A1A1AA]'
                          : 'bg-[#181820] border-[#262632] hover:border-[#3E3E4E] text-white'
                      }`}
                    >
                      {checked ? (
                        <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
                      ) : (
                        <Circle className="w-4 h-4 text-[#71717A] shrink-0 mt-0.5" />
                      )}
                      <span className={`text-xs sm:text-sm leading-relaxed ${checked ? 'line-through' : ''}`}>
                        {item.text}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
