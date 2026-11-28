import React from 'react';
import { 
  BookOpen, Cpu, Calculator, BookA, Sparkles, Award, 
  ArrowLeft, CheckCircle2, TrendingUp, Layers, PlayCircle, 
  ShieldCheck, BarChart3, Map, Globe, Brain, Calendar, Zap, Flame, Rocket
} from 'lucide-react';
import { foundationsCourse } from '../data/foundationsCourse';
import { metaAdsCourse } from '../data/metaAdsCourse';
import { advancedTrackingCourse } from '../data/advancedTrackingCourse';

export default function HomeOverview({
  completedLessonIds,
  passedExamIds,
  onOpenCourse,
  onOpenRoadmap,
  onOpenPlatforms,
  onOpenDiagrams,
  onOpenMindset,
  onOpenSimulator,
  onOpenTools,
  onOpenGlossary,
  onContinueLastLesson
}) {
  const totalLessons = 88; // 39 + 34 + 15
  const completedCount = completedLessonIds.length;
  const progressPercent = Math.round((completedCount / totalLessons) * 100);

  return (
    <div className="space-y-10 animate-in fade-in duration-300">
      {/* Brand Hero Header with creative glowing mesh */}
      <div className="relative p-6 sm:p-10 rounded-3xl bg-gradient-to-br from-[#181820] via-[#121217] to-[#0A0A0D] border border-[#2D2D38] overflow-hidden shadow-2xl">
        {/* Ambient Glow Orbs */}
        <div className="absolute -top-16 -right-16 w-96 h-96 bg-[#F59E0B]/15 rounded-full blur-3xl -z-10 pointer-events-none" />
        <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-[#3B82F6]/10 rounded-full blur-3xl -z-10 pointer-events-none" />

        <div className="max-w-3xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-[#F59E0B]/15 to-[#EA580C]/15 border border-[#F59E0B]/40 text-xs font-bold text-[#F59E0B] mb-4 shadow-sm">
            <Flame className="w-4 h-4 text-[#F59E0B] animate-pulse" />
            <span>المرجع الشامل للميديا باير المحترف والمايند سيت</span>
          </div>

          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black text-white leading-tight font-heading">
            أكاديمية <span className="bg-gradient-to-r from-[#F59E0B] via-[#FBBF24] to-[#F59E0B] bg-clip-text text-transparent">M.F. Media-buyer</span>
          </h1>
          
          <p className="text-sm sm:text-base text-[#D4D4D8] mt-3.5 leading-relaxed font-normal">
            منظومتك المتكاملة لتعلّم التسويق بالأداء: خريطة طريق متسلسلة للمبتدئ، خطة الـ 7 أيام المكثفة، أطلس شامل للمنصات الخمس (Facebook, IG, TikTok, Snap, Google)، مخططات بصرية تفاعلية، وعقليات كبار الخبراء مثل دارا ديني وأليكس هورموزي.
          </p>

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center gap-3.5 mt-7">
            <button
              onClick={onOpenRoadmap}
              className="px-5 py-3 rounded-2xl bg-gradient-to-r from-[#F59E0B] to-[#D97706] text-black text-xs sm:text-sm font-extrabold flex items-center gap-2.5 hover:brightness-110 active:scale-95 transition-all shadow-xl shadow-[#F59E0B]/25"
            >
              <Calendar className="w-4 h-4" />
              <span>ابدأ خطة الأسبوع المكثفة (7 أيام)</span>
            </button>
            <button
              onClick={onOpenDiagrams}
              className="px-5 py-3 rounded-2xl bg-[#181820] text-white hover:text-[#F59E0B] border border-[#2E2E3A] hover:border-[#F59E0B] text-xs sm:text-sm font-bold flex items-center gap-2.5 transition-all hover:bg-[#20202A]"
            >
              <Layers className="w-4 h-4 text-[#F59E0B]" />
              <span>استعراض الديجرامات التوضيحية</span>
            </button>
            {completedCount > 0 && (
              <button
                onClick={onContinueLastLesson}
                className="px-4 py-3 rounded-2xl bg-[#10B981]/15 text-[#10B981] border border-[#10B981]/30 hover:bg-[#10B981]/25 text-xs sm:text-sm font-bold flex items-center gap-2 transition-all"
              >
                <Rocket className="w-4 h-4" />
                <span>متابعة آخر درس</span>
              </button>
            )}
          </div>

          {/* Progress Bar & Quick Metrics */}
          <div className="mt-8 pt-6 border-t border-[#262632]">
            <div className="flex items-center justify-between text-xs font-bold text-[#A1A1AA] mb-2">
              <span className="text-white">إجمالي تقدمك في الأكاديمية</span>
              <span className="text-[#F59E0B] font-latin text-sm font-extrabold">{progressPercent}%</span>
            </div>
            {/* Visual Progress Bar */}
            <div className="w-full h-2.5 bg-[#141418] rounded-full overflow-hidden border border-[#272732] p-0.5">
              <div 
                className="h-full rounded-full bg-gradient-to-r from-[#F59E0B] to-[#10B981] transition-all duration-500 shadow-sm"
                style={{ width: `${Math.max(4, progressPercent)}%` }}
              />
            </div>

            <div className="grid grid-cols-3 gap-3 mt-4">
              <div className="p-3.5 rounded-2xl bg-[#111116] border border-[#242430] text-center">
                <span className="text-xl sm:text-2xl font-black text-[#F59E0B] font-latin block">
                  {completedCount}/{totalLessons}
                </span>
                <span className="text-[11px] text-[#A1A1AA] block mt-0.5 font-medium">درساً مكتملاً</span>
              </div>
              <div className="p-3.5 rounded-2xl bg-[#111116] border border-[#242430] text-center">
                <span className="text-xl sm:text-2xl font-black text-[#10B981] font-latin block">
                  {passedExamIds.length}
                </span>
                <span className="text-[11px] text-[#A1A1AA] block mt-0.5 font-medium">امتحانات مجتازة</span>
              </div>
              <div className="p-3.5 rounded-2xl bg-[#111116] border border-[#242430] text-center">
                <span className="text-xl sm:text-2xl font-black text-white font-latin block">
                  3
                </span>
                <span className="text-[11px] text-[#A1A1AA] block mt-0.5 font-medium">مسارات احترافية</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 4 Super Pillars Section */}
      <div>
        <div className="mb-4">
          <h2 className="text-xl sm:text-2xl font-extrabold text-white font-heading">
            أركان الميديا باير المحترف (Core Pillars)
          </h2>
          <p className="text-xs sm:text-sm text-[#A1A1AA] mt-1">
            أقسام منظمة تجعلك تمتلك المايند سيت والمعرفة الكاملة للمنصات والمخططات
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Pillar 1: Roadmap & Week Plan */}
          <div
            onClick={onOpenRoadmap}
            className="p-5 rounded-3xl bg-[#131318] border border-[#262630] interactive-card cursor-pointer group flex flex-col justify-between"
          >
            <div>
              <div className="w-11 h-11 rounded-2xl bg-[#F59E0B]/10 border border-[#F59E0B]/30 flex items-center justify-center text-[#F59E0B] mb-3.5 group-hover:scale-110 transition-transform">
                <Map className="w-5 h-5" />
              </div>
              <span className="text-[11px] font-bold text-[#F59E0B] uppercase tracking-wider block mb-1">
                دليل المبتدئ 🗓️
              </span>
              <h3 className="text-lg font-black text-white group-hover:text-[#F59E0B] transition-colors font-heading">
                خطة الأسبوع والمسار
              </h3>
              <p className="text-xs text-[#A1A1AA] mt-2 leading-relaxed">
                خطة مكثفة مقسمة لـ 7 أيام مع مهام يومية وتمارين عملية وخريطة طريق مرتبة خطوة بخطوة للمبتدئ.
              </p>
            </div>
            <div className="pt-4 mt-4 border-t border-[#1F1F28] flex items-center justify-between text-xs font-bold text-[#F59E0B]">
              <span>فتح خطة الأسبوع</span>
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1.5 transition-transform" />
            </div>
          </div>

          {/* Pillar 2: 5 Platforms Hub */}
          <div
            onClick={onOpenPlatforms}
            className="p-5 rounded-3xl bg-[#131318] border border-[#262630] interactive-card cursor-pointer group flex flex-col justify-between"
          >
            <div>
              <div className="w-11 h-11 rounded-2xl bg-[#3B82F6]/10 border border-[#3B82F6]/30 flex items-center justify-center text-[#3B82F6] mb-3.5 group-hover:scale-110 transition-transform">
                <Globe className="w-5 h-5" />
              </div>
              <span className="text-[11px] font-bold text-[#3B82F6] uppercase tracking-wider block mb-1">
                قاموس المنصات 🌐
              </span>
              <h3 className="text-lg font-black text-white group-hover:text-[#3B82F6] transition-colors font-heading">
                أطلس المنصات الخمس
              </h3>
              <p className="text-xs text-[#A1A1AA] mt-2 leading-relaxed">
                تبويب منفصل لكل منصة (فيسبوك، إنستغرام، تيك توك، سناب شات، جوجل) يضم كل المصطلحات وتحديثات 2026.
              </p>
            </div>
            <div className="pt-4 mt-4 border-t border-[#1F1F28] flex items-center justify-between text-xs font-bold text-[#3B82F6]">
              <span>تصفح المنصات</span>
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1.5 transition-transform" />
            </div>
          </div>

          {/* Pillar 3: Visual Diagrams */}
          <div
            onClick={onOpenDiagrams}
            className="p-5 rounded-3xl bg-[#131318] border border-[#262630] interactive-card cursor-pointer group flex flex-col justify-between"
          >
            <div>
              <div className="w-11 h-11 rounded-2xl bg-[#10B981]/10 border border-[#10B981]/30 flex items-center justify-center text-[#10B981] mb-3.5 group-hover:scale-110 transition-transform">
                <Layers className="w-5 h-5" />
              </div>
              <span className="text-[11px] font-bold text-[#10B981] uppercase tracking-wider block mb-1">
                رؤية بصرية 📊
              </span>
              <h3 className="text-lg font-black text-white group-hover:text-[#10B981] transition-colors font-heading">
                معرض الديجرامات
              </h3>
              <p className="text-xs text-[#A1A1AA] mt-2 leading-relaxed">
                7 مخططات بصرية تفاعلية توضح الفانل، وهيكلة الحسابات المبسطة، وتدفق التتبع، وشجرة تشخيص الإعلانات.
              </p>
            </div>
            <div className="pt-4 mt-4 border-t border-[#1F1F28] flex items-center justify-between text-xs font-bold text-[#10B981]">
              <span>فتح المخططات</span>
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1.5 transition-transform" />
            </div>
          </div>

          {/* Pillar 4: Master Mindsets */}
          <div
            onClick={onOpenMindset}
            className="p-5 rounded-3xl bg-[#131318] border border-[#262630] interactive-card cursor-pointer group flex flex-col justify-between"
          >
            <div>
              <div className="w-11 h-11 rounded-2xl bg-[#EC4899]/10 border border-[#EC4899]/30 flex items-center justify-center text-[#EC4899] mb-3.5 group-hover:scale-110 transition-transform">
                <Brain className="w-5 h-5" />
              </div>
              <span className="text-[11px] font-bold text-[#EC4899] uppercase tracking-wider block mb-1">
                عقلية الرواد 🧠
              </span>
              <h3 className="text-lg font-black text-white group-hover:text-[#EC4899] transition-colors font-heading">
                عقليات كبار الخبراء
              </h3>
              <p className="text-xs text-[#A1A1AA] mt-2 leading-relaxed">
                عقلية دارا ديني، عروض أليكس هورموزي، وهيكلة شارلي تي، وبروتوكول التعامل مع الأيام السيئة والعملاء.
              </p>
            </div>
            <div className="pt-4 mt-4 border-t border-[#1F1F28] flex items-center justify-between text-xs font-bold text-[#EC4899]">
              <span>فتح المايند سيت</span>
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1.5 transition-transform" />
            </div>
          </div>
        </div>
      </div>

      {/* The Three Main Courses Section */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-white font-heading">
              المسارات والكورسات المتاحة في الأكاديمية
            </h2>
            <p className="text-xs sm:text-sm text-[#A1A1AA] mt-1">
              3 مسارات متكاملة لنقلك من الصفر للاحتراف التقني والمالي والميداني
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* Course 1: Foundations */}
          <div 
            onClick={() => onOpenCourse('foundations')}
            className="p-6 rounded-3xl bg-[#131318] border border-[#262630] interactive-card cursor-pointer group flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-3.5">
                <span className="text-xs font-bold px-3 py-1 rounded-full bg-[#F59E0B]/15 text-[#F59E0B] border border-[#F59E0B]/30 font-heading">
                  المسار التأسيسي 📘
                </span>
                <span className="text-xs text-[#71717A] font-latin font-bold">39 درساً</span>
              </div>
              <h3 className="text-lg font-black text-white group-hover:text-[#F59E0B] transition-colors font-heading">
                {foundationsCourse.title}
              </h3>
              <p className="text-xs text-[#D4D4D8] mt-2.5 leading-relaxed line-clamp-3">
                {foundationsCourse.description}
              </p>
              
              <div className="flex flex-wrap gap-1.5 mt-4 text-[11px] text-[#A1A1AA]">
                <span className="bg-[#1C1C24] px-2.5 py-1 rounded-lg">قمع المبيعات</span>
                <span className="bg-[#1C1C24] px-2.5 py-1 rounded-lg">لغة الأرقام ROAS</span>
                <span className="bg-[#1C1C24] px-2.5 py-1 rounded-lg">الـ Scaling</span>
              </div>
            </div>

            <div className="pt-4 mt-5 border-t border-[#1F1F28] flex items-center justify-between text-xs font-bold text-[#F59E0B]">
              <span>فتح كورس التأسيس</span>
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1.5 transition-transform" />
            </div>
          </div>

          {/* Course 2: Meta Ads */}
          <div 
            onClick={() => onOpenCourse('meta-ads')}
            className="p-6 rounded-3xl bg-[#131318] border border-[#262630] interactive-card cursor-pointer group flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-3.5">
                <span className="text-xs font-bold px-3 py-1 rounded-full bg-[#3B82F6]/15 text-[#3B82F6] border border-[#3B82F6]/30 font-heading">
                  المسار التطبيقي 🎯
                </span>
                <span className="text-xs text-[#71717A] font-latin font-bold">34 درساً ومحاكي</span>
              </div>
              <h3 className="text-lg font-black text-white group-hover:text-[#3B82F6] transition-colors font-heading">
                {metaAdsCourse.title}
              </h3>
              <p className="text-xs text-[#D4D4D8] mt-2.5 leading-relaxed line-clamp-3">
                {metaAdsCourse.description}
              </p>

              <div className="flex flex-wrap gap-1.5 mt-4 text-[11px] text-[#A1A1AA]">
                <span className="bg-[#1C1C24] px-2.5 py-1 rounded-lg">Ads Manager</span>
                <span className="bg-[#1C1C24] px-2.5 py-1 rounded-lg">CBO vs ABO</span>
                <span className="bg-[#1C1C24] px-2.5 py-1 rounded-lg">Advantage+</span>
              </div>
            </div>

            <div className="pt-4 mt-5 border-t border-[#1F1F28] flex items-center justify-between text-xs font-bold text-[#3B82F6]">
              <span>فتح كورس ميتا والمحاكي</span>
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1.5 transition-transform" />
            </div>
          </div>

          {/* Course 3: GA4 & Advanced Tracking */}
          <div 
            onClick={() => onOpenCourse('ga4-tracking')}
            className="p-6 rounded-3xl bg-[#131318] border border-[#262630] interactive-card cursor-pointer group flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-3.5">
                <span className="text-xs font-bold px-3 py-1 rounded-full bg-[#10B981]/15 text-[#10B981] border border-[#10B981]/30 font-heading">
                  المسار التقني والتحليلي 📊
                </span>
                <span className="text-xs text-[#71717A] font-latin font-bold">15 درساً متخصصاً</span>
              </div>
              <h3 className="text-lg font-black text-white group-hover:text-[#10B981] transition-colors font-heading">
                {advancedTrackingCourse.title}
              </h3>
              <p className="text-xs text-[#D4D4D8] mt-2.5 leading-relaxed line-clamp-3">
                {advancedTrackingCourse.description}
              </p>

              <div className="flex flex-wrap gap-1.5 mt-4 text-[11px] text-[#A1A1AA]">
                <span className="bg-[#1C1C24] px-2.5 py-1 rounded-lg">Google Analytics 4</span>
                <span className="bg-[#1C1C24] px-2.5 py-1 rounded-lg">DataLayer & GTM</span>
                <span className="bg-[#1C1C24] px-2.5 py-1 rounded-lg">MER & Blended ROAS</span>
              </div>
            </div>

            <div className="pt-4 mt-5 border-t border-[#1F1F28] flex items-center justify-between text-xs font-bold text-[#10B981]">
              <span>فتح ماستر كلاس GA4 والتتبع</span>
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1.5 transition-transform" />
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Tool Suite Shortcuts */}
      <div>
        <h2 className="text-xl sm:text-2xl font-extrabold text-white mb-2 font-heading">
          أدوات وحاسبات الميديا باير السريعة (Tool Suite)
        </h2>
        <p className="text-xs sm:text-sm text-[#A1A1AA] mb-4">
          أدوات حسابية ذكية تساعدك في اتخاذ قرارات تسعير وإيقاف الحملات بدقة الأرقام
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
          <div
            onClick={onOpenSimulator}
            className="p-4 sm:p-5 rounded-2xl bg-[#131318] border border-[#262630] interactive-card cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-xl bg-[#F59E0B]/10 border border-[#F59E0B]/30 flex items-center justify-center text-[#F59E0B] mb-2.5 group-hover:scale-110 transition-transform">
              <Cpu className="w-5 h-5" />
            </div>
            <h4 className="font-bold text-sm text-white group-hover:text-[#F59E0B] transition-colors font-heading">
              محاكي ميتا
            </h4>
            <p className="text-[11px] text-[#A1A1AA] mt-0.5">شاشات وزراير Ads Manager</p>
          </div>

          <div
            onClick={onOpenTools}
            className="p-4 sm:p-5 rounded-2xl bg-[#131318] border border-[#262630] interactive-card cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-xl bg-[#10B981]/10 border border-[#10B981]/30 flex items-center justify-center text-[#10B981] mb-2.5 group-hover:scale-110 transition-transform">
              <Calculator className="w-5 h-5" />
            </div>
            <h4 className="font-bold text-sm text-white group-hover:text-[#10B981] transition-colors font-heading">
              حاسبة MER والتعادل
            </h4>
            <p className="text-[11px] text-[#A1A1AA] mt-0.5">Break-Even وBlended ROAS</p>
          </div>

          <div
            onClick={onOpenTools}
            className="p-4 sm:p-5 rounded-2xl bg-[#131318] border border-[#262630] interactive-card cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-xl bg-[#3B82F6]/10 border border-[#3B82F6]/30 flex items-center justify-center text-[#3B82F6] mb-2.5 group-hover:scale-110 transition-transform">
              <TrendingUp className="w-5 h-5" />
            </div>
            <h4 className="font-bold text-sm text-white group-hover:text-[#3B82F6] transition-colors font-heading">
              منشئ UTM وHook Rate
            </h4>
            <p className="text-[11px] text-[#A1A1AA] mt-0.5">روابط التتبع وتشخيص الفيديو</p>
          </div>

          <div
            onClick={onOpenGlossary}
            className="p-4 sm:p-5 rounded-2xl bg-[#131318] border border-[#262630] interactive-card cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-xl bg-[#EC4899]/10 border border-[#EC4899]/30 flex items-center justify-center text-[#EC4899] mb-2.5 group-hover:scale-110 transition-transform">
              <BookA className="w-5 h-5" />
            </div>
            <h4 className="font-bold text-sm text-white group-hover:text-[#EC4899] transition-colors font-heading">
              القاموس الشامل (+100)
            </h4>
            <p className="text-[11px] text-[#A1A1AA] mt-0.5">كل مصطلحات GA4 وميتا والماليات</p>
          </div>
        </div>
      </div>
    </div>
  );
}
