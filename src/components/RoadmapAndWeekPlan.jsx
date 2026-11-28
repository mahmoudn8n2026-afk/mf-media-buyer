import React, { useState, useEffect } from 'react';
import { 
  Calendar, CheckCircle2, Circle, Clock, Sparkles, 
  ArrowLeft, BookOpen, Target, Brain, Award, ChevronDown, ChevronUp, AlertCircle
} from 'lucide-react';
import { weekPlanData, beginnerRoadmapLevels } from '../data/roadmapPlanData';

export default function RoadmapAndWeekPlan({ onSelectLesson, completedLessonIds }) {
  const [activeSubTab, setActiveSubTab] = useState('week'); // 'week' or 'levels'
  const [expandedDay, setExpandedDay] = useState(1);
  const [expandedLevel, setExpandedLevel] = useState(1);
  const [checkedChecklist, setCheckedChecklist] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('mf_week_checklist') || '{}');
    } catch {
      return {};
    }
  });

  useEffect(() => {
    localStorage.setItem('mf_week_checklist', JSON.stringify(checkedChecklist));
  }, [checkedChecklist]);

  const toggleCheck = (dayNum, itemIdx) => {
    const key = `${dayNum}-${itemIdx}`;
    setCheckedChecklist((prev) => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-200">
      {/* Hero Header */}
      <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-[#16161A] via-[#121215] to-[#0D0D0F] border border-[#27272A] relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-[#F59E0B]/10 rounded-full blur-3xl -z-10 pointer-events-none" />

        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F59E0B]/10 border border-[#F59E0B]/30 text-xs font-bold text-[#F59E0B] mb-3">
          <Brain className="w-3.5 h-3.5" />
          المسار المنظم للمبتدئ وخطة الأسبوع
        </div>

        <h1 className="text-2xl sm:text-3xl font-black text-white">
          خريطة الطريق الذهبية: <span className="text-[#F59E0B]">من الصفر إلى عقلية المحترف</span>
        </h1>
        <p className="text-xs sm:text-sm text-[#A1A1AA] mt-2 max-w-3xl leading-relaxed">
          دليلك المنظم خطوة بخطوة حتى لا تتشتت بين الدروس. اختر إما خطة الأسبوع المكثفة (يوم بيوم مع تمارين عملية ومايند سيت كبار المسوقين) أو تصفح المستويات السبعة المتسلسلة من البداية للاحتراف.
        </p>

        {/* Sub-tab switcher */}
        <div className="flex bg-[#0B0B0B]/80 p-1.5 rounded-2xl border border-[#24242A] mt-6 max-w-md">
          <button
            onClick={() => setActiveSubTab('week')}
            className={`flex-1 py-2.5 px-3 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-all ${
              activeSubTab === 'week'
                ? 'bg-[#F59E0B] text-black shadow-lg shadow-[#F59E0B]/20'
                : 'text-[#A1A1AA] hover:text-white'
            }`}
          >
            <Calendar className="w-4 h-4" />
            خطة الأسبوع (7 أيام)
          </button>
          <button
            onClick={() => setActiveSubTab('levels')}
            className={`flex-1 py-2.5 px-3 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-all ${
              activeSubTab === 'levels'
                ? 'bg-[#10B981] text-black shadow-lg shadow-[#10B981]/20'
                : 'text-[#A1A1AA] hover:text-white'
            }`}
          >
            <Target className="w-4 h-4" />
            مستويات خريطة الطريق (7 مستويات)
          </button>
        </div>
      </div>

      {/* SUB-TAB 1: 7-DAY INTENSIVE PLAN */}
      {activeSubTab === 'week' && (
        <div className="space-y-5">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg sm:text-xl font-extrabold text-white flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-[#F59E0B]" />
                برنامج الـ 7 أيام لمايند سيت الميديا باير المحترف
              </h2>
              <p className="text-xs text-[#71717A] mt-0.5">
                مقسمة يومياً مع التمارين الذهنية والعملية لتتخرج بعقلية أكبر مسوقي العالم
              </p>
            </div>
          </div>

          <div className="space-y-4">
            {weekPlanData.map((d) => {
              const isOpen = expandedDay === d.day;
              return (
                <div
                  key={d.day}
                  className={`rounded-3xl border transition-all overflow-hidden ${
                    isOpen
                      ? 'bg-[#131316] border-[#F59E0B]/50 shadow-xl shadow-[#F59E0B]/5'
                      : 'bg-[#111114] border-[#222226] hover:border-[#33333A]'
                  }`}
                >
                  {/* Card Header Accordion */}
                  <div
                    onClick={() => setExpandedDay(isOpen ? null : d.day)}
                    className="p-5 flex items-start justify-between gap-4 cursor-pointer"
                  >
                    <div className="flex items-start gap-3.5">
                      <div className="w-10 h-10 rounded-2xl bg-[#F59E0B]/10 border border-[#F59E0B]/30 flex items-center justify-center font-black text-sm text-[#F59E0B] font-latin shrink-0 mt-0.5">
                        D{d.day}
                      </div>
                      <div>
                        <div className="flex flex-wrap items-center gap-2 mb-1">
                          <span className="text-[11px] font-bold text-[#F59E0B] bg-[#F59E0B]/10 px-2 py-0.5 rounded border border-[#F59E0B]/20">
                            {d.badge}
                          </span>
                          <span className="text-[11px] text-[#71717A] flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {d.duration}
                          </span>
                        </div>
                        <h3 className="text-base sm:text-lg font-black text-white">
                          {d.title}
                        </h3>
                        <p className="text-xs text-[#A1A1AA] mt-1 line-clamp-1 sm:line-clamp-none">
                          {d.subtitle}
                        </p>
                      </div>
                    </div>

                    <button className="text-[#71717A] hover:text-white p-1 shrink-0">
                      {isOpen ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                    </button>
                  </div>

                  {/* Expanded Content */}
                  {isOpen && (
                    <div className="px-5 pb-6 pt-2 border-t border-[#1F1F24] space-y-6">
                      {/* Mindset Quote Callout */}
                      <div className="p-4 rounded-2xl bg-[#18181D] border-r-4 border-[#F59E0B] border border-[#26262B]">
                        <p className="text-xs text-[#71717A] font-bold mb-1">💡 قاعدة المايند سيت لليوم:</p>
                        <p className="text-xs sm:text-sm text-[#F4F4F5] italic leading-relaxed">
                          "{d.quote}"
                        </p>
                      </div>

                      {/* Objective */}
                      <div>
                        <h4 className="text-xs font-bold text-[#F59E0B] uppercase tracking-wider mb-1.5">
                          🎯 الهدف المحوري لهذا اليوم:
                        </h4>
                        <p className="text-xs sm:text-sm text-[#D4D4D8] leading-relaxed">
                          {d.objective}
                        </p>
                      </div>

                      {/* Recommended Lessons */}
                      <div>
                        <h4 className="text-xs font-bold text-[#10B981] uppercase tracking-wider mb-2 flex items-center gap-1.5">
                          <BookOpen className="w-4 h-4" />
                          الدروس المقترحة للدراسة من الأكاديمية:
                        </h4>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {d.lessons.map((les, idx) => {
                            const isDone = completedLessonIds.includes(les.lessonId);
                            return (
                              <div
                                key={idx}
                                onClick={() => onSelectLesson(les.courseId, les.lessonId)}
                                className="p-3 rounded-xl bg-[#18181D] border border-[#27272E] hover:border-[#F59E0B] cursor-pointer transition-all flex items-center justify-between group"
                              >
                                <div className="flex items-center gap-2">
                                  {isDone ? (
                                    <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0" />
                                  ) : (
                                    <Circle className="w-4 h-4 text-[#71717A] shrink-0" />
                                  )}
                                  <span className="text-xs font-bold text-white group-hover:text-[#F59E0B] transition-colors line-clamp-1">
                                    {les.title}
                                  </span>
                                </div>
                                <ArrowLeft className="w-3.5 h-3.5 text-[#71717A] group-hover:text-[#F59E0B] group-hover:-translate-x-1 transition-all shrink-0" />
                              </div>
                            );
                          })}
                        </div>
                      </div>

                      {/* Daily Action Checklist */}
                      <div>
                        <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-2 flex items-center gap-1.5">
                          <CheckCircle2 className="w-4 h-4 text-[#F59E0B]" />
                          قائمة مهام وتطبيقات اليوم (Action Checklist):
                        </h4>
                        <div className="space-y-2">
                          {d.checklist.map((item, idx) => {
                            const isChecked = Boolean(checkedChecklist[`${d.day}-${idx}`]);
                            return (
                              <div
                                key={idx}
                                onClick={() => toggleCheck(d.day, idx)}
                                className={`p-3 rounded-xl border cursor-pointer transition-all flex items-start gap-2.5 ${
                                  isChecked
                                    ? 'bg-[#10B981]/5 border-[#10B981]/30 text-[#A1A1AA]'
                                    : 'bg-[#18181D] border-[#25252C] hover:border-[#383842] text-white'
                                }`}
                              >
                                <div className="mt-0.5 shrink-0">
                                  {isChecked ? (
                                    <CheckCircle2 className="w-4 h-4 text-[#10B981]" />
                                  ) : (
                                    <Circle className="w-4 h-4 text-[#71717A]" />
                                  )}
                                </div>
                                <span className={`text-xs leading-relaxed ${isChecked ? 'line-through text-[#71717A]' : ''}`}>
                                  {item}
                                </span>
                              </div>
                            );
                          })}
                        </div>
                      </div>

                      {/* Pro Mindset Wisdom */}
                      <div className="p-3.5 rounded-2xl bg-[#F59E0B]/5 border border-[#F59E0B]/20 text-xs text-[#F59E0B] leading-relaxed">
                        <span className="font-bold">🌟 نصيحة الخبراء: </span>
                        {d.proMindset}
                      </div>

                      {/* Practical Exercise Box */}
                      <div className="p-4 rounded-2xl bg-[#0D0D10] border border-[#24242A] space-y-2">
                        <div className="flex items-center gap-2 text-xs font-bold text-[#3B82F6]">
                          <Award className="w-4 h-4" />
                          تمرين عملي لليوم (Real-world Scenario):
                        </div>
                        <p className="text-xs text-[#D4D4D8] leading-relaxed">
                          {d.exercise.task}
                        </p>
                        <div className="pt-2 border-t border-[#1A1A20] text-xs text-[#10B981] leading-relaxed">
                          <span className="font-bold">الحل النموذجي: </span>
                          {d.exercise.solution}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* SUB-TAB 2: 7 PROGRESSIVE ROADMAP LEVELS */}
      {activeSubTab === 'levels' && (
        <div className="space-y-5">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg sm:text-xl font-extrabold text-white flex items-center gap-2">
                <Target className="w-5 h-5 text-[#10B981]" />
                مستويات خريطة الطريق المتسلسلة (Beginner to Pro)
              </h2>
              <p className="text-xs text-[#71717A] mt-0.5">
                تدرج منطقي من مستوى لآخر يربطك مباشرة بالدروس المحددة لكل مرحلة
              </p>
            </div>
          </div>

          <div className="space-y-4">
            {beginnerRoadmapLevels.map((lvl) => {
              const isOpen = expandedLevel === lvl.level;
              return (
                <div
                  key={lvl.level}
                  className={`rounded-3xl border transition-all overflow-hidden ${
                    isOpen
                      ? 'bg-[#131316] border-[#383842] shadow-xl'
                      : 'bg-[#111114] border-[#222226] hover:border-[#33333A]'
                  }`}
                >
                  <div
                    onClick={() => setExpandedLevel(isOpen ? null : lvl.level)}
                    className="p-5 flex items-start justify-between gap-4 cursor-pointer"
                  >
                    <div className="flex items-start gap-3.5">
                      <div 
                        className="w-10 h-10 rounded-2xl flex items-center justify-center font-black text-sm text-black font-latin shrink-0 mt-0.5"
                        style={{ backgroundColor: lvl.color }}
                      >
                        L{lvl.level}
                      </div>
                      <div>
                        <h3 className="text-base sm:text-lg font-black text-white">
                          {lvl.title}
                        </h3>
                        <p className="text-xs text-[#A1A1AA] mt-1">
                          {lvl.desc}
                        </p>
                      </div>
                    </div>

                    <button className="text-[#71717A] hover:text-white p-1 shrink-0">
                      {isOpen ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                    </button>
                  </div>

                  {isOpen && (
                    <div className="px-5 pb-6 pt-2 border-t border-[#1F1F24] space-y-3">
                      <div className="text-xs font-bold text-[#A1A1AA] mb-2">
                        الدروس المرتبطة بهذا المستوى في الأكاديمية:
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {lvl.lessons.map((les, idx) => {
                          const isDone = completedLessonIds.includes(les.lessonId);
                          return (
                            <div
                              key={idx}
                              onClick={() => onSelectLesson(les.courseId, les.lessonId)}
                              className="p-3.5 rounded-2xl bg-[#18181D] border border-[#27272E] hover:border-[#F59E0B] cursor-pointer transition-all flex items-center justify-between group"
                            >
                              <div className="flex items-center gap-2.5">
                                {isDone ? (
                                  <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0" />
                                ) : (
                                  <Circle className="w-4 h-4 text-[#71717A] shrink-0" />
                                )}
                                <div>
                                  <span className="text-xs font-bold text-white group-hover:text-[#F59E0B] transition-colors block">
                                    {les.title}
                                  </span>
                                  <span className="text-[10px] text-[#71717A]">
                                    {les.courseId === 'foundations' ? 'كورس التأسيس' : les.courseId === 'meta-ads' ? 'كورس ميتا' : 'ماستركلاس GA4'}
                                  </span>
                                </div>
                              </div>
                              <ArrowLeft className="w-4 h-4 text-[#71717A] group-hover:text-[#F59E0B] group-hover:-translate-x-1 transition-all shrink-0" />
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
