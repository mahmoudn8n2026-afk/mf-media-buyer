import React from 'react';
import { 
  BookOpen, Cpu, Calculator, BookA, Sparkles, Award, 
  ArrowLeft, CheckCircle2, TrendingUp, Layers, PlayCircle, 
  ShieldCheck, BarChart3, Map, Globe, Brain, Calendar, Zap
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
    <div className="space-y-8 animate-in fade-in duration-200">
      {/* Brand Hero Header */}
      <div className="relative p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-[#16161A] via-[#121215] to-[#0D0D0F] border border-[#27272A] overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-[#F59E0B]/10 rounded-full blur-3xl -z-10 pointer-events-none" />

        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F59E0B]/10 border border-[#F59E0B]/30 text-xs font-bold text-[#F59E0B] mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            منصة M.F. الاحترافية لإدارة الحملات والمايند سيت
          </div>
          <h1 className="text-2xl sm:text-4xl font-black text-white leading-tight">
            أهلاً بك في أكاديمية <span className="text-[#F59E0B]">M.F. Media-buyer</span>
          </h1>
          <p className="text-xs sm:text-sm text-[#A1A1AA] mt-2.5 leading-relaxed">
            المرجع المتكامل للميديا باير: مسار تعلم منظم خطوة بخطوة، خطة مكثفة خلال أسبوع، أطلس شامل للمنصات الخمس (Facebook, IG, TikTok, Snap, Google)، ديجرامات تفاعلية، وعقليات كبار الخبراء مثل دارا ديني وأليكس هورموزي.
          </p>

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center gap-3 mt-5">
            <button
              onClick={onOpenRoadmap}
              className="px-4 py-2.5 rounded-xl bg-[#F59E0B] text-black text-xs font-bold flex items-center gap-2 hover:bg-[#D97706] transition-all shadow-lg shadow-[#F59E0B]/20"
            >
              <Calendar className="w-4 h-4" />
              ابدأ خطة الأسبوع المكثفة (7 أيام)
            </button>
            <button
              onClick={onOpenDiagrams}
              className="px-4 py-2.5 rounded-xl bg-[#1A1A20] text-white hover:text-[#F59E0B] border border-[#2A2A32] hover:border-[#F59E0B] text-xs font-bold flex items-center gap-2 transition-all"
            >
              <Layers className="w-4 h-4 text-[#F59E0B]" />
              استعراض الديجرامات التوضيحية
            </button>
          </div>

          {/* Quick Metrics */}
          <div className="grid grid-cols-3 gap-3 mt-6">
            <div className="p-3 rounded-2xl bg-[#0B0B0B]/70 border border-[#24242A] text-center">
              <span className="text-xl sm:text-2xl font-black text-[#F59E0B] font-latin">
                {completedCount}/{totalLessons}
              </span>
              <span className="text-[11px] text-[#71717A] block mt-0.5">درساً مكتملاً</span>
            </div>
            <div className="p-3 rounded-2xl bg-[#0B0B0B]/70 border border-[#24242A] text-center">
              <span className="text-xl sm:text-2xl font-black text-[#10B981] font-latin">
                {passedExamIds.length}
              </span>
              <span className="text-[11px] text-[#71717A] block mt-0.5">امتحانات مجتازة</span>
            </div>
            <div className="p-3 rounded-2xl bg-[#0B0B0B]/70 border border-[#24242A] text-center">
              <span className="text-xl sm:text-2xl font-black text-white font-latin">
                {progressPercent}%
              </span>
              <span className="text-[11px] text-[#71717A] block mt-0.5">إنجاز المسار الكلي</span>
            </div>
          </div>
        </div>
      </div>

      {/* 4 Super Pillars Section */}
      <div>
        <h2 className="text-lg sm:text-xl font-extrabold text-white mb-1">
          أركان الميديا باير المحترف (The Core Pillars)
        </h2>
        <p className="text-xs text-[#71717A] mb-4">
          أقسام جديدة تم إعدادها لتمنحك المعرفة والمايند سيت الكامل دون الحاجة للبحث في أي مكان آخر
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Pillar 1: Roadmap & Week Plan */}
          <div
            onClick={onOpenRoadmap}
            className="p-5 rounded-3xl bg-[#131316] border border-[#27272A] hover:border-[#F59E0B] transition-all cursor-pointer group flex flex-col justify-between"
          >
            <div>
              <div className="w-10 h-10 rounded-2xl bg-[#F59E0B]/10 border border-[#F59E0B]/30 flex items-center justify-center text-[#F59E0B] mb-3 group-hover:scale-105 transition-transform">
                <Map className="w-5 h-5" />
              </div>
              <h3 className="text-base font-extrabold text-white group-hover:text-[#F59E0B] transition-colors">
                خطة الأسبوع والمسار
              </h3>
              <p className="text-xs text-[#A1A1AA] mt-1.5 leading-relaxed">
                خطة مكثفة مقسمة لـ 7 أيام مع مهام يومية وتمارين عملية وخريطة طريق مرتبة خطوة بخطوة للمبتدئ.
              </p>
            </div>
            <div className="pt-3 mt-3 border-t border-[#1F1F24] flex items-center justify-between text-xs font-bold text-[#F59E0B]">
              <span>فتح خطة الأسبوع</span>
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            </div>
          </div>

          {/* Pillar 2: 5 Platforms Hub */}
          <div
            onClick={onOpenPlatforms}
            className="p-5 rounded-3xl bg-[#131316] border border-[#27272A] hover:border-[#3B82F6] transition-all cursor-pointer group flex flex-col justify-between"
          >
            <div>
              <div className="w-10 h-10 rounded-2xl bg-[#3B82F6]/10 border border-[#3B82F6]/30 flex items-center justify-center text-[#3B82F6] mb-3 group-hover:scale-105 transition-transform">
                <Globe className="w-5 h-5" />
              </div>
              <h3 className="text-base font-extrabold text-white group-hover:text-[#3B82F6] transition-colors">
                أطلس المنصات الخمس
              </h3>
              <p className="text-xs text-[#A1A1AA] mt-1.5 leading-relaxed">
                تبويب منفصل لكل منصة (فيسبوك، إنستغرام، تيك توك، سناب شات، جوجل) يضم كل المصطلحات وتحديثات 2026.
              </p>
            </div>
            <div className="pt-3 mt-3 border-t border-[#1F1F24] flex items-center justify-between text-xs font-bold text-[#3B82F6]">
              <span>تصفح المنصات</span>
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            </div>
          </div>

          {/* Pillar 3: Visual Diagrams */}
          <div
            onClick={onOpenDiagrams}
            className="p-5 rounded-3xl bg-[#131316] border border-[#27272A] hover:border-[#10B981] transition-all cursor-pointer group flex flex-col justify-between"
          >
            <div>
              <div className="w-10 h-10 rounded-2xl bg-[#10B981]/10 border border-[#10B981]/30 flex items-center justify-center text-[#10B981] mb-3 group-hover:scale-105 transition-transform">
                <Layers className="w-5 h-5" />
              </div>
              <h3 className="text-base font-extrabold text-white group-hover:text-[#10B981] transition-colors">
                معرض الديجرامات
              </h3>
              <p className="text-xs text-[#A1A1AA] mt-1.5 leading-relaxed">
                7 مخططات بصرية توضح الفانل، وهيكلة الحسابات المبسطة، وتدفق التتبع، وشجرة تشخيص الإعلانات.
              </p>
            </div>
            <div className="pt-3 mt-3 border-t border-[#1F1F24] flex items-center justify-between text-xs font-bold text-[#10B981]">
              <span>فتح المخططات</span>
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            </div>
          </div>

          {/* Pillar 4: Master Mindsets */}
          <div
            onClick={onOpenMindset}
            className="p-5 rounded-3xl bg-[#131316] border border-[#27272A] hover:border-[#EC4899] transition-all cursor-pointer group flex flex-col justify-between"
          >
            <div>
              <div className="w-10 h-10 rounded-2xl bg-[#EC4899]/10 border border-[#EC4899]/30 flex items-center justify-center text-[#EC4899] mb-3 group-hover:scale-105 transition-transform">
                <Brain className="w-5 h-5" />
              </div>
              <h3 className="text-base font-extrabold text-white group-hover:text-[#EC4899] transition-colors">
                عقليات كبار الخبراء
              </h3>
              <p className="text-xs text-[#A1A1AA] mt-1.5 leading-relaxed">
                عقلية دارا ديني، عروض أليكس هورموزي، وهيكلة شارلي تي، وبروتوكول التعامل مع الأيام السيئة والعملاء.
              </p>
            </div>
            <div className="pt-3 mt-3 border-t border-[#1F1F24] flex items-center justify-between text-xs font-bold text-[#EC4899]">
              <span>فتح المايند سيت</span>
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            </div>
          </div>
        </div>
      </div>

      {/* The Three Main Courses Section */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-lg sm:text-xl font-extrabold text-white">
              المسارات والكورسات المتاحة في الأكاديمية
            </h2>
            <p className="text-xs text-[#71717A] mt-0.5">
              3 مسارات متكاملة لنقلك من الصفر للاحتراف التقني والمالي والميداني
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* Course 1: Foundations */}
          <div 
            onClick={() => onOpenCourse('foundations')}
            className="p-5 rounded-3xl bg-[#131316] border border-[#27272A] hover:border-[#F59E0B] transition-all cursor-pointer group flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-[#F59E0B]/10 text-[#F59E0B] border border-[#F59E0B]/30">
                  المسار التأسيسي 📘
                </span>
                <span className="text-xs text-[#71717A] font-latin">39 درساً</span>
              </div>
              <h3 className="text-base sm:text-lg font-extrabold text-white group-hover:text-[#F59E0B] transition-colors">
                {foundationsCourse.title}
              </h3>
              <p className="text-xs text-[#A1A1AA] mt-2 leading-relaxed line-clamp-3">
                {foundationsCourse.description}
              </p>
              
              <div className="flex flex-wrap gap-1.5 mt-4 text-[10px] text-[#71717A]">
                <span className="bg-[#1A1A20] px-2 py-0.5 rounded">قمع المبيعات</span>
                <span className="bg-[#1A1A20] px-2 py-0.5 rounded">لغة الأرقام ROAS</span>
                <span className="bg-[#1A1A20] px-2 py-0.5 rounded">الـ Scaling</span>
              </div>
            </div>

            <div className="pt-4 mt-4 border-t border-[#1F1F24] flex items-center justify-between text-xs font-bold text-[#F59E0B]">
              <span>فتح كورس التأسيس</span>
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            </div>
          </div>

          {/* Course 2: Meta Ads */}
          <div 
            onClick={() => onOpenCourse('meta-ads')}
            className="p-5 rounded-3xl bg-[#131316] border border-[#27272A] hover:border-[#F59E0B] transition-all cursor-pointer group flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-[#3B82F6]/10 text-[#3B82F6] border border-[#3B82F6]/30">
                  المسار التطبيقي 🎯
                </span>
                <span className="text-xs text-[#71717A] font-latin">34 درساً ومحاكي</span>
              </div>
              <h3 className="text-base sm:text-lg font-extrabold text-white group-hover:text-[#F59E0B] transition-colors">
                {metaAdsCourse.title}
              </h3>
              <p className="text-xs text-[#A1A1AA] mt-2 leading-relaxed line-clamp-3">
                {metaAdsCourse.description}
              </p>

              <div className="flex flex-wrap gap-1.5 mt-4 text-[10px] text-[#71717A]">
                <span className="bg-[#1A1A20] px-2 py-0.5 rounded">Ads Manager</span>
                <span className="bg-[#1A1A20] px-2 py-0.5 rounded">CBO vs ABO</span>
                <span className="bg-[#1A1A20] px-2 py-0.5 rounded">Advantage+</span>
              </div>
            </div>

            <div className="pt-4 mt-4 border-t border-[#1F1F24] flex items-center justify-between text-xs font-bold text-[#F59E0B]">
              <span>فتح كورس ميتا والمحاكي</span>
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            </div>
          </div>

          {/* Course 3: GA4 & Advanced Tracking */}
          <div 
            onClick={() => onOpenCourse('ga4-tracking')}
            className="p-5 rounded-3xl bg-[#131316] border border-[#27272A] hover:border-[#10B981] transition-all cursor-pointer group flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-[#10B981]/10 text-[#10B981] border border-[#10B981]/30">
                  المسار التقني والتحليلي 📊
                </span>
                <span className="text-xs text-[#71717A] font-latin">15 درساً متخصصاً</span>
              </div>
              <h3 className="text-base sm:text-lg font-extrabold text-white group-hover:text-[#10B981] transition-colors">
                {advancedTrackingCourse.title}
              </h3>
              <p className="text-xs text-[#A1A1AA] mt-2 leading-relaxed line-clamp-3">
                {advancedTrackingCourse.description}
              </p>

              <div className="flex flex-wrap gap-1.5 mt-4 text-[10px] text-[#71717A]">
                <span className="bg-[#1A1A20] px-2 py-0.5 rounded">Google Analytics 4</span>
                <span className="bg-[#1A1A20] px-2 py-0.5 rounded">DataLayer & GTM</span>
                <span className="bg-[#1A1A20] px-2 py-0.5 rounded">MER & Blended ROAS</span>
              </div>
            </div>

            <div className="pt-4 mt-4 border-t border-[#1F1F24] flex items-center justify-between text-xs font-bold text-[#10B981]">
              <span>فتح ماستر كلاس GA4 والتتبع</span>
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Tool Suite Shortcuts */}
      <div>
        <h2 className="text-lg sm:text-xl font-extrabold text-white mb-3">
          أدوات وحاسبات الميديا باير السريعة (Tool Suite)
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div
            onClick={onOpenSimulator}
            className="p-4 rounded-2xl bg-[#141418] border border-[#24242A] hover:border-[#F59E0B] cursor-pointer transition-all group"
          >
            <div className="w-10 h-10 rounded-xl bg-[#F59E0B]/10 border border-[#F59E0B]/30 flex items-center justify-center text-[#F59E0B] mb-2 group-hover:scale-105 transition-transform">
              <Cpu className="w-5 h-5" />
            </div>
            <h4 className="font-bold text-sm text-white group-hover:text-[#F59E0B] transition-colors">
              محاكي ميتا
            </h4>
            <p className="text-[11px] text-[#71717A] mt-0.5">شاشات وزراير Ads Manager</p>
          </div>

          <div
            onClick={onOpenTools}
            className="p-4 rounded-2xl bg-[#141418] border border-[#24242A] hover:border-[#10B981] cursor-pointer transition-all group"
          >
            <div className="w-10 h-10 rounded-xl bg-[#10B981]/10 border border-[#10B981]/30 flex items-center justify-center text-[#10B981] mb-2 group-hover:scale-105 transition-transform">
              <Calculator className="w-5 h-5" />
            </div>
            <h4 className="font-bold text-sm text-white group-hover:text-[#10B981] transition-colors">
              حاسبة MER والتعادل
            </h4>
            <p className="text-[11px] text-[#71717A] mt-0.5">Break-Even وBlended ROAS</p>
          </div>

          <div
            onClick={onOpenTools}
            className="p-4 rounded-2xl bg-[#141418] border border-[#24242A] hover:border-[#3B82F6] cursor-pointer transition-all group"
          >
            <div className="w-10 h-10 rounded-xl bg-[#3B82F6]/10 border border-[#3B82F6]/30 flex items-center justify-center text-[#3B82F6] mb-2 group-hover:scale-105 transition-transform">
              <TrendingUp className="w-5 h-5" />
            </div>
            <h4 className="font-bold text-sm text-white group-hover:text-[#3B82F6] transition-colors">
              منشئ UTM وHook Rate
            </h4>
            <p className="text-[11px] text-[#71717A] mt-0.5">روابط التتبع وتشخيص الفيديو</p>
          </div>

          <div
            onClick={onOpenGlossary}
            className="p-4 rounded-2xl bg-[#141418] border border-[#24242A] hover:border-[#EC4899] cursor-pointer transition-all group"
          >
            <div className="w-10 h-10 rounded-xl bg-[#EC4899]/10 border border-[#EC4899]/30 flex items-center justify-center text-[#EC4899] mb-2 group-hover:scale-105 transition-transform">
              <BookA className="w-5 h-5" />
            </div>
            <h4 className="font-bold text-sm text-white group-hover:text-[#EC4899] transition-colors">
              القاموس الشامل (+100)
            </h4>
            <p className="text-[11px] text-[#71717A] mt-0.5">كل مصطلحات GA4 وميتا والماليات</p>
          </div>
        </div>
      </div>
    </div>
  );
}
