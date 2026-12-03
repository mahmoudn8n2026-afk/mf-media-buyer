import React, { useState } from 'react';
import { Calendar, Play, CheckCircle2, X, Sparkles, BookOpen, Award, Compass } from 'lucide-react';
import { getRiyadhToday } from '../utils/dateRiyadh';

export default function StartHereModal({ isOpen, startDate, onStartDay1, onClose, allowClose }) {
  const [selectedDate, setSelectedDate] = useState(startDate || getRiyadhToday());

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md anim-enter">
      <div
        className="w-full max-w-lg bg-[#131318] border border-[#2D2D38] rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[92vh]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-5 sm:p-6 border-b border-[#242430] flex items-center justify-between bg-gradient-to-r from-[#181820] to-[#131318]">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#F59E0B]/15 border border-[#F59E0B]/35 flex items-center justify-center text-[#F59E0B]">
              <Compass className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-black text-white font-heading">ابدأ من هنا</h2>
              <span className="text-[11px] text-[#A1A1AA]">دليلك السريع لاستخدام التطبيق</span>
            </div>
          </div>
          {allowClose && (
            <button
              onClick={onClose}
              aria-label="إغلاق"
              className="p-2 rounded-xl bg-[#1A1A22] text-[#A1A1AA] hover:text-white transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <div className="p-5 sm:p-6 overflow-y-auto space-y-5">
          {/* Core 1-sentence statement (P0.1) */}
          <div className="p-4 rounded-2xl bg-[#F59E0B]/10 border border-[#F59E0B]/35 text-sm sm:text-base font-bold text-[#F4F4F5] leading-relaxed">
            «التطبيق ده خريطتك جنب كورس محمد قطب، وكل يوم فيه حاجة محددة»
          </div>

          {/* 3 Steps */}
          <div className="space-y-3">
            <h3 className="text-xs font-extrabold text-[#A1A1AA] uppercase tracking-wider font-heading">
              كيف تمشي كل يوم في 3 خطوات:
            </h3>
            <div className="space-y-2.5">
              <div className="p-3.5 rounded-2xl bg-[#181820] border border-[#262632] flex items-center gap-3">
                <span className="w-7 h-7 rounded-xl bg-[#F59E0B] text-black font-black text-xs flex items-center justify-center shrink-0 font-latin">
                  1
                </span>
                <div className="text-xs sm:text-sm text-white font-bold">
                  شاهد حلقات اليوم من الكورس (تُفتح في Udemy وتؤشّر عليها يدوياً)
                </div>
              </div>
              <div className="p-3.5 rounded-2xl bg-[#181820] border border-[#262632] flex items-center gap-3">
                <span className="w-7 h-7 rounded-xl bg-[#3B82F6] text-white font-black text-xs flex items-center justify-center shrink-0 font-latin">
                  2
                </span>
                <div className="text-xs sm:text-sm text-white font-bold">
                  ذاكر درس التطبيق بالريال السعودي وضريبة 15% والسوق المحلي
                </div>
              </div>
              <div className="p-3.5 rounded-2xl bg-[#181820] border border-[#262632] flex items-center gap-3">
                <span className="w-7 h-7 rounded-xl bg-[#10B981] text-black font-black text-xs flex items-center justify-center shrink-0 font-latin">
                  3
                </span>
                <div className="text-xs sm:text-sm text-white font-bold">
                  حل الامتحان والتمرين العملي وسجّل ملاحظاتك، ثم راجع «استفدت إيه النهاردة»
                </div>
              </div>
            </div>
          </div>

          {/* Start Date Picker */}
          <div className="p-4 rounded-2xl bg-[#0F0F13] border border-[#242430] space-y-2">
            <label className="text-xs font-bold text-[#F59E0B] flex items-center gap-2 font-heading">
              <Calendar className="w-4 h-4" />
              <span>تاريخ البداية (بتوقيت الرياض):</span>
            </label>
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="w-full bg-[#181820] border border-[#2D2D3A] rounded-xl px-3.5 py-2.5 text-white font-latin focus:outline-none focus:border-[#F59E0B]"
            />
          </div>

          {/* Big CTA */}
          <button
            onClick={() => onStartDay1(selectedDate)}
            className="w-full py-3.5 px-5 rounded-2xl bg-gradient-to-r from-[#F59E0B] to-[#D97706] text-black font-black text-sm sm:text-base flex items-center justify-center gap-2.5 hover:brightness-110 active:scale-[0.99] transition-all shadow-xl shadow-[#F59E0B]/25 font-heading cursor-pointer"
          >
            <Play className="w-5 h-5 fill-current" />
            <span>ابدأ اليوم 1</span>
          </button>
        </div>
      </div>
    </div>
  );
}
