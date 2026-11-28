import React, { useState, useEffect } from 'react';
import { 
  Calendar, CheckCircle2, Circle, Clock, Sparkles, 
  ArrowLeft, BookOpen, Target, Brain, Award, ChevronDown, ChevronUp, AlertCircle, Compass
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
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Hero Header */}
      <div className="p-6 sm:p-10 rounded-3xl bg-gradient-to-br from-[#181820] via-[#121217] to-[#0A0A0D] border border-[#2D2D38] relative overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 w-80 h-80 bg-[#F59E0B]/10 rounded-full blur-3xl -z-10 pointer-events-none" />

        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F59E0B]/15 border border-[#F59E0B]/35 text-xs font-bold text-[#F59E0B] mb-3.5 font-heading">
          <Compass className="w-4 h-4" />
          <span>المسار المنظم للمبتدئ وخطة الأسبوع</span>
        </div>

        <h1 className="text-2xl sm:text-4xl font-black text-white font-heading">
          خريطة الطريق الذهبية: <span className="text-[#F59E0B]">من الصفر إلى عقلية المحترف</span>
        </h1>
        <p className="text-sm text-[#D4D4D8] mt-2.5 max-w-3xl leading-relaxed">
          دليلك المنظم خطوة بخطوة حتى لا تتشتت بين الدروس. اختر إما خطة الأسبوع المكثفة (يوم بيوم مع تمارين عملية ومايند سيت كبار المسوقين) أو تصفح المستويات السبعة المتسلسلة من البداية للاحتراف.
        </p>

        {/* Sub-tab switcher */}
        <div className="flex bg-[#0D0D11] p-1.5 rounded-2xl border border-[#242430] mt-7 max-w-md shadow-inner gap-1">
          <button
            onClick={() => setActiveSubTab('week')}
            className={`flex-1 py-3 px-3.5 rounded-xl text-xs sm:text-sm font-extrabold flex items-center justify-center gap-2 transition-all font-heading ${
              activeSubTab === 'week'
                ? 'bg-gradient-to-r from-[#F59E0B] to-[#D97706] text-black shadow-lg shadow-[#F59E0B]/20'
                : 'text-[#A1A1AA] hover:text-white hover:bg-[#181822]'
            }`}
          >
            <Calendar className="w-4 h-4" />
            <span>خطة الأسبوع (7 أيام)</span>
          </button>
          <button
            onClick={() => setActiveSubTab('levels')}
            className={`flex-1 py-3 px-3.5 rounded-xl text-xs sm:text-sm font-extrabold flex items-center justify-center gap-2 transition-all font-heading ${
              activeSubTab === 'levels'
                ? 'bg-gradient-to-r from-[#10B981] to-[#059669] text-black shadow-lg shadow-[#10B981]/20'
                : 'text-[#A1A1AA] hover:text-white hover:bg-[#181822]'
            }`}
          >
            <Target className="w-4 h-4" />
            <span>المستويات (7 مراحل)</span>
          </button>
        </div>
      </div>

      {/* Dynamic Animated Content Container */}
      <div key={activeSubTab} className="anim-enter space-y-6">
        {/* SUB-TAB 1: 7-DAY INTENSIVE PLAN */}
        {activeSubTab === 'week' && (
          <div className="space-y-5">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-white flex items-center gap-2 font-heading">
                  <Sparkles className="w-5 h-5 text-[#F59E0B]" />
                  <span>برنامج الـ 7 أيام لمايند سيت الميديا باير المحترف</span>
                </h2>
                <p className="text-xs sm:text-sm text-[#A1A1AA] mt-1">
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
                        ? 'bg-[#131318] border-[#F59E0B]/50 shadow-2xl shadow-[#F59E0B]/10'
                        : 'bg-[#111115] border-[#242430] hover:border-[#383848]'
                    }`}
                  >
                    {/* Card Header Accordion */}
                    <div
                      onClick={() => setExpandedDay(isOpen ? null : d.day)}
                      className="p-5 sm:p-6 flex items-start justify-between gap-4 cursor-pointer"
                    >
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-[#F59E0B]/15 border border-[#F59E0B]/35 flex items-center justify-center font-black text-base text-[#F59E0B] font-latin shrink-0 mt-0.5 shadow-sm">
                          D{d.day}
                        </div>
                        <div>
                          <div className="flex flex-wrap items-center gap-2 mb-1.5">
                            <span className="text-xs font-bold text-[#F59E0B] bg-[#F59E0B]/15 px-2.5 py-0.5 rounded-md border border-[#F59E0B]/30 font-heading">
                              {d.badge}
                            </span>
                            <span className="text-xs text-[#A1A1AA] flex items-center gap-1 font-latin">
                              <Clock className="w-3.5 h-3.5 text-[#F59E0B]" />
                              {d.duration}
                            </span>
                          </div>
                          <h3 className="text-lg sm:text-xl font-black text-white font-heading">
                            {d.title}
                          </h3>
                          <p className="text-xs sm:text-sm text-[#D4D4D8] mt-1.5 leading-relaxed">
                            {d.subtitle}
                          </p>
                        </div>
                      </div>

                      <button className="text-[#71717A] hover:text-white p-2 rounded-xl bg-[#181822] shrink-0">
                        {isOpen ? <ChevronUp className="w-5 h-5 text-[#F59E0B]" /> : <ChevronDown className="w-5 h-5" />}
                      </button>
                    </div>

                    {/* Expanded Content */}
                    {isOpen && (
                      <div className="px-5 sm:px-6 pb-7 pt-2 border-t border-[#202028] space-y-6 anim-enter">
                        {/* Mindset Quote Callout */}
                        <div className="p-5 rounded-2xl bg-[#181820] border-r-4 border-[#F59E0B] border border-[#282834]">
                          <p className="text-xs text-[#F59E0B] font-bold mb-1.5 font-heading">💡 قاعدة المايند سيت لليوم:</p>
                          <p className="text-sm sm:text-base text-[#F4F4F5] italic leading-relaxed">
                            "{d.quote}"
                          </p>
                        </div>

                        {/* Objective */}
                        <div>
                          <h4 className="text-xs font-bold text-[#F59E0B] uppercase tracking-wider mb-1.5 font-heading">
                            🎯 الهدف المحوري لهذا اليوم:
                          </h4>
                          <p className="text-xs sm:text-sm text-[#E4E4E7] leading-relaxed">
                            {d.objective}
                          </p>
                        </div>

                        {/* Recommended Lessons */}
                        <div>
                          <h4 className="text-xs font-bold text-[#10B981] uppercase tracking-wider mb-2.5 flex items-center gap-1.5 font-heading">
                            <BookOpen className="w-4 h-4" />
                            <span>الدروس المقترحة للدراسة من الأكاديمية:</span>
                          </h4>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                            {d.lessons.map((les, idx) => {
                              const isDone = completedLessonIds.includes(les.lessonId);
                              return (
                                <div
                                  key={idx}
                                  onClick={() => onSelectLesson(les.courseId, les.lessonId)}
                                  className="p-3.5 rounded-2xl bg-[#181820] border border-[#272734] hover:border-[#F59E0B] cursor-pointer transition-all flex items-center justify-between group"
                                >
                                  <div className="flex items-center gap-2.5">
                                    {isDone ? (
                                      <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0" />
                                    ) : (
                                      <Circle className="w-4 h-4 text-[#71717A] shrink-0" />
                                    )}
                                    <span className="text-xs sm:text-sm font-bold text-white group-hover:text-[#F59E0B] transition-colors line-clamp-1 font-heading">
                                      {les.title}
                                    </span>
                                  </div>
                                  <ArrowLeft className="w-4 h-4 text-[#71717A] group-hover:text-[#F59E0B] group-hover:-translate-x-1 transition-all shrink-0" />
                                </div>
                              );
                            })}
                          </div>
                        </div>

                        {/* Daily Action Checklist */}
                        <div>
                          <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-2.5 flex items-center gap-1.5 font-heading">
                            <CheckCircle2 className="w-4 h-4 text-[#F59E0B]" />
                            <span>قائمة مهام وتطبيقات اليوم (Action Checklist):</span>
                          </h4>
                          <div className="space-y-2">
                            {d.checklist.map((item, idx) => {
                              const isChecked = Boolean(checkedChecklist[`${d.day}-${idx}`]);
                              return (
                                <div
                                  key={idx}
                                  onClick={() => toggleCheck(d.day, idx)}
                                  className={`p-3.5 rounded-2xl border cursor-pointer transition-all flex items-start gap-3 ${
                                    isChecked
                                      ? 'bg-[#10B981]/5 border-[#10B981]/30 text-[#A1A1AA]'
                                      : 'bg-[#181820] border-[#262632] hover:border-[#383848] text-white'
                                  }`}
                                >
                                  <div className="mt-0.5 shrink-0">
                                    {isChecked ? (
                                      <CheckCircle2 className="w-4 h-4 text-[#10B981]" />
                                    ) : (
                                      <Circle className="w-4 h-4 text-[#71717A]" />
                                    )}
                                  </div>
                                  <span className={`text-xs sm:text-sm leading-relaxed ${isChecked ? 'line-through text-[#71717A]' : ''}`}>
                                    {item}
                                  </span>
                                </div>
                              );
                            })}
                          </div>
                        </div>

                        {/* Pro Mindset Wisdom */}
                        <div className="p-4 rounded-2xl bg-[#F59E0B]/10 border border-[#F59E0B]/25 text-xs sm:text-sm text-[#F59E0B] leading-relaxed">
                          <span className="font-extrabold font-heading">🌟 نصيحة الخبراء: </span>
                          {d.proMindset}
                        </div>

                        {/* Practical Exercise Box */}
                        <div className="p-5 rounded-2xl bg-[#0F0F13] border border-[#262632] space-y-2.5">
                          <div className="flex items-center gap-2 text-xs font-bold text-[#3B82F6] font-heading">
                            <Award className="w-4 h-4" />
                            <span>تمرين عملي لليوم (Real-world Scenario):</span>
                          </div>
                          <p className="text-xs sm:text-sm text-[#E4E4E7] leading-relaxed">
                            {d.exercise.task}
                          </p>
                          <div className="pt-2.5 border-t border-[#1F1F28] text-xs sm:text-sm text-[#10B981] leading-relaxed font-medium">
                            <span className="font-extrabold font-heading">الحل النموذجي: </span>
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
                <h2 className="text-xl sm:text-2xl font-extrabold text-white flex items-center gap-2 font-heading">
                  <Target className="w-5 h-5 text-[#10B981]" />
                  <span>مستويات خريطة الطريق المتسلسلة (Beginner to Pro)</span>
                </h2>
                <p className="text-xs sm:text-sm text-[#A1A1AA] mt-1">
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
                        ? 'bg-[#131318] border-[#383848] shadow-2xl'
                        : 'bg-[#111115] border-[#242430] hover:border-[#383848]'
                    }`}
                  >
                    <div
                      onClick={() => setExpandedLevel(isOpen ? null : lvl.level)}
                      className="p-5 sm:p-6 flex items-start justify-between gap-4 cursor-pointer"
                    >
                      <div className="flex items-start gap-4">
                        <div 
                          className="w-12 h-12 rounded-2xl flex items-center justify-center font-black text-base text-black font-latin shrink-0 mt-0.5 shadow-sm"
                          style={{ backgroundColor: lvl.color }}
                        >
                          L{lvl.level}
                        </div>
                        <div>
                          <h3 className="text-lg sm:text-xl font-black text-white font-heading">
                            {lvl.title}
                          </h3>
                          <p className="text-xs sm:text-sm text-[#D4D4D8] mt-1 leading-relaxed">
                            {lvl.desc}
                          </p>
                        </div>
                      </div>

                      <button className="text-[#71717A] hover:text-white p-2 rounded-xl bg-[#181822] shrink-0">
                        {isOpen ? <ChevronUp className="w-5 h-5 text-white" /> : <ChevronDown className="w-5 h-5" />}
                      </button>
                    </div>

                    {isOpen && (
                      <div className="px-5 sm:px-6 pb-7 pt-2 border-t border-[#202028] space-y-3.5 anim-enter">
                        <div className="text-xs font-bold text-[#F59E0B] font-heading uppercase tracking-wider mb-2">
                          الدروس المرتبطة بهذا المستوى في الأكاديمية:
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {lvl.lessons.map((les, idx) => {
                            const isDone = completedLessonIds.includes(les.lessonId);
                            return (
                              <div
                                key={idx}
                                onClick={() => onSelectLesson(les.courseId, les.lessonId)}
                                className="p-4 rounded-2xl bg-[#181820] border border-[#272734] hover:border-[#F59E0B] cursor-pointer transition-all flex items-center justify-between group"
                              >
                                <div className="flex items-center gap-3">
                                  {isDone ? (
                                    <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0" />
                                  ) : (
                                    <Circle className="w-4 h-4 text-[#71717A] shrink-0" />
                                  )}
                                  <div>
                                    <span className="text-xs sm:text-sm font-bold text-white group-hover:text-[#F59E0B] transition-colors block font-heading">
                                      {les.title}
                                    </span>
                                    <span className="text-[11px] text-[#A1A1AA]">
                                      {les.courseId === 'foundations' ? 'كورس التأسيس' : les.courseId === 'meta-ads' ? 'كورس ميتا' : 'ماستركلاس GA4'}
                                    </span>
                                  </div>
                                </div>
                                <ArrowLeft className="w-4 h-4 text-[#71717A] group-hover:text-[#F59E0B] group-hover:-translate-x-1.5 transition-all shrink-0" />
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
    </div>
  );
}
