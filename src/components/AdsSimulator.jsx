import React, { useState } from 'react';
import { 
  Layers, Settings, Users, Eye, CheckCircle2, AlertCircle, 
  HelpCircle, Sparkles, Smartphone, Play, RefreshCw, DollarSign, Target, MessageSquare
} from 'lucide-react';

export default function AdsSimulator() {
  const [level, setLevel] = useState('campaign'); // 'campaign', 'adset', 'ad'

  // Campaign State
  const [campaignName, setCampaignName] = useState('حملة مبيعات الأحذية - الصيف 2026');
  const [objective, setObjective] = useState('OUTCOME_SALES');
  const [isCBO, setIsCBO] = useState(true);
  const [dailyBudget, setDailyBudget] = useState(1000);
  const [bidStrategy, setBidStrategy] = useState('HIGHEST_VOLUME');

  // Ad Set State
  const [adsetName, setAdsetName] = useState('جمهور مهتم بالتسوق والموضة - السعودية');
  const [conversionLocation, setConversionLocation] = useState('WEBSITE'); // 'WEBSITE', 'MESSAGING', 'LEAD_FORMS'
  const [performanceGoal, setPerformanceGoal] = useState('MAXIMIZE_CONVERSIONS');
  const [attribution, setAttribution] = useState('7_DAY_CLICK_1_DAY_VIEW');
  const [minAge, setMinAge] = useState(22);
  const [maxAge, setMaxAge] = useState(45);
  const [gender, setGender] = useState('ALL');
  const [interests, setInterests] = useState(['Online shopping', 'Footwear', 'Fashion']);
  const [placements, setPlacements] = useState('ADVANTAGE_PLUS'); // 'ADVANTAGE_PLUS', 'MANUAL'

  // Ad Creative State
  const [adName, setAdName] = useState('فيديو العرض الصيفي V1 - خصم 30%');
  const [primaryText, setPrimaryText] = useState('تبحث عن حذاء جلد طبيعي مريح للعمل ومناسب للمشي الطويل؟ عرض الموسم وصل: خصم 30% + شحن سريع مجاني داخل المملكة مع خيار الدفع عبر تمارا وتابي!');
  const [headline, setHeadline] = useState('حذاء الراحة الفاخر - ضمان استبدال سنتين');
  const [callToAction, setCallToAction] = useState('SHOP_NOW');
  const [previewPlatform, setPreviewPlatform] = useState('INSTAGRAM_FEED'); // 'INSTAGRAM_FEED', 'FACEBOOK_FEED', 'REELS'

  const objectivesList = [
    { id: 'OUTCOME_SALES', name: 'المبيعات (Sales)', desc: 'تحقيق مشتريات على الموقع أو الكتالوج' },
    { id: 'OUTCOME_LEADS', name: 'العملاء المحتملون (Leads)', desc: 'استمارات فورية ومكالمات هاتفية' },
    { id: 'OUTCOME_ENGAGEMENT', name: 'التفاعل (Engagement)', desc: 'رسائل واتساب وماسنجر وتفاعل' },
    { id: 'OUTCOME_TRAFFIC', name: 'الزيارات (Traffic)', desc: 'زيارات الرابط بأرخص تكلفة' },
  ];

  const ctaOptions = [
    { id: 'SHOP_NOW', label: 'اطلب الآن (Shop Now)' },
    { id: 'WHATSAPP', label: 'إرسال رسالة واتساب (Send WhatsApp)' },
    { id: 'LEARN_MORE', label: 'تعرف على المزيد (Learn More)' },
    { id: 'GET_OFFER', label: 'الحصول على العرض (Get Offer)' },
  ];

  return (
    <div className="space-y-6">
      {/* Simulator Intro Banner */}
      <div className="bg-gradient-to-r from-[#18181C] to-[#131316] border border-[#27272A] rounded-2xl p-5 relative overflow-hidden">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#F59E0B]/10 border border-[#F59E0B]/30 text-xs font-bold text-[#F59E0B] mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            محاكي مدير الإعلانات العملي (Meta Ads Sandbox)
          </div>
          <h2 className="text-xl font-extrabold text-white">
            جرب إطلاق حملة كاملة خطوة بخطوة بنفسك
          </h2>
          <p className="text-sm text-[#A1A1AA] mt-1.5 leading-relaxed">
            محاكي تفاعلي يحاكي شاشة Meta Ads Manager الرسمية بكل المستويات الثلاثة. عدّل الميزانيات، والاستهداف، والنصوص وشاهد المعاينة اللحظية للإعلان كما يراها العميل.
          </p>
        </div>
      </div>

      {/* 3-Level Tabs Switcher */}
      <div className="flex items-center bg-[#141416] p-1.5 rounded-2xl border border-[#24242A] gap-2 overflow-x-auto">
        <button
          onClick={() => setLevel('campaign')}
          className={`flex-1 min-w-[120px] py-2.5 px-3 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-all ${
            level === 'campaign'
              ? 'bg-[#F59E0B] text-black shadow-lg shadow-[#F59E0B]/20'
              : 'text-[#A1A1AA] hover:text-white hover:bg-[#1C1C22]'
          }`}
        >
          <Layers className="w-4 h-4" />
          1. الحملة (Campaign)
        </button>
        <button
          onClick={() => setLevel('adset')}
          className={`flex-1 min-w-[120px] py-2.5 px-3 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-all ${
            level === 'adset'
              ? 'bg-[#F59E0B] text-black shadow-lg shadow-[#F59E0B]/20'
              : 'text-[#A1A1AA] hover:text-white hover:bg-[#1C1C22]'
          }`}
        >
          <Users className="w-4 h-4" />
          2. المجموعة (Ad Set)
        </button>
        <button
          onClick={() => setLevel('ad')}
          className={`flex-1 min-w-[120px] py-2.5 px-3 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-all ${
            level === 'ad'
              ? 'bg-[#F59E0B] text-black shadow-lg shadow-[#F59E0B]/20'
              : 'text-[#A1A1AA] hover:text-white hover:bg-[#1C1C22]'
          }`}
        >
          <Eye className="w-4 h-4" />
          3. الإعلان (Ad Creative)
        </button>
      </div>

      {/* Simulator Workspace Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Form Controls */}
        <div className="lg:col-span-7 bg-[#141417] border border-[#24242A] rounded-2xl p-5 space-y-6">
          
          {/* LEVEL 1: CAMPAIGN SETTINGS */}
          {level === 'campaign' && (
            <div className="space-y-5 animate-in fade-in duration-200">
              <div>
                <label className="block text-xs font-bold text-[#A1A1AA] uppercase tracking-wider mb-2">
                  اسم الحملة (Campaign Name)
                </label>
                <input
                  type="text"
                  value={campaignName}
                  onChange={(e) => setCampaignName(e.target.value)}
                  className="w-full bg-[#1B1B20] border border-[#2B2B33] rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#F59E0B]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#A1A1AA] uppercase tracking-wider mb-2">
                  الهدف الإعلاني (Campaign Objective)
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {objectivesList.map((obj) => (
                    <div
                      key={obj.id}
                      onClick={() => setObjective(obj.id)}
                      className={`p-3 rounded-xl border cursor-pointer transition-all ${
                        objective === obj.id
                          ? 'border-[#F59E0B] bg-[#F59E0B]/10 text-white'
                          : 'border-[#24242A] bg-[#18181C] text-[#A1A1AA] hover:border-[#383842]'
                      }`}
                    >
                      <div className="font-bold text-sm text-white flex items-center justify-between">
                        {obj.name}
                        {objective === obj.id && <CheckCircle2 className="w-4 h-4 text-[#F59E0B]" />}
                      </div>
                      <p className="text-[11px] text-[#71717A] mt-1">{obj.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Advantage Campaign Budget Toggle */}
              <div className="p-4 rounded-xl bg-[#1B1B20] border border-[#27272A] space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-bold text-sm text-white flex items-center gap-2">
                      ميزانية الحملة الذكية (Advantage Campaign Budget - CBO)
                    </h4>
                    <p className="text-xs text-[#71717A] mt-0.5">
                      توزيع الميزانية التلقائي على المجموعات الإعلانية الأفضل
                    </p>
                  </div>
                  <button
                    onClick={() => setIsCBO(!isCBO)}
                    className={`w-12 h-6 rounded-full transition-colors relative p-0.5 ${
                      isCBO ? 'bg-[#F59E0B]' : 'bg-[#2E2E36]'
                    }`}
                  >
                    <div className={`w-5 h-5 rounded-full bg-white transition-transform ${isCBO ? 'translate-x-[-24px]' : 'translate-x-0'}`} />
                  </button>
                </div>

                {isCBO && (
                  <div className="pt-3 border-t border-[#26262E] flex items-center gap-3">
                    <label className="text-xs font-bold text-[#A1A1AA] shrink-0">
                      الميزانية اليومية (ريال SAR):
                    </label>
                    <input
                      type="number"
                      value={dailyBudget}
                      onChange={(e) => setDailyBudget(Number(e.target.value))}
                      className="w-36 bg-[#141418] border border-[#2E2E36] rounded-lg px-3 py-1.5 text-sm text-[#F59E0B] font-bold focus:outline-none"
                    />
                  </div>
                )}
              </div>

              <div className="pt-2 flex justify-end">
                <button
                  onClick={() => setLevel('adset')}
                  className="px-5 py-2.5 rounded-xl bg-[#F59E0B] hover:bg-[#D97706] text-black font-extrabold text-sm transition-all"
                >
                  التالي: إعداد المجموعة الإعلانية ⬅
                </button>
              </div>
            </div>
          )}

          {/* LEVEL 2: AD SET SETTINGS */}
          {level === 'adset' && (
            <div className="space-y-5 animate-in fade-in duration-200">
              <div>
                <label className="block text-xs font-bold text-[#A1A1AA] uppercase tracking-wider mb-2">
                  اسم المجموعة الإعلانية (Ad Set Name)
                </label>
                <input
                  type="text"
                  value={adsetName}
                  onChange={(e) => setAdsetName(e.target.value)}
                  className="w-full bg-[#1B1B20] border border-[#2B2B33] rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#F59E0B]"
                />
              </div>

              {/* Conversion Location */}
              <div>
                <label className="block text-xs font-bold text-[#A1A1AA] uppercase tracking-wider mb-2">
                  مكان التحويل (Conversion Location)
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: 'WEBSITE', label: 'الموقع الإلكتروني' },
                    { id: 'MESSAGING', label: 'تطبيقات المراسلة (WhatsApp)' },
                    { id: 'LEAD_FORMS', label: 'استمارات فورية (Forms)' },
                  ].map((loc) => (
                    <button
                      key={loc.id}
                      onClick={() => setConversionLocation(loc.id)}
                      className={`p-2.5 rounded-xl text-xs font-bold border transition-all ${
                        conversionLocation === loc.id
                          ? 'border-[#F59E0B] bg-[#F59E0B]/10 text-white'
                          : 'border-[#24242A] bg-[#18181C] text-[#A1A1AA]'
                      }`}
                    >
                      {loc.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Audience Targeting */}
              <div className="p-4 rounded-xl bg-[#1B1B20] border border-[#27272A] space-y-4">
                <h4 className="font-bold text-sm text-white flex items-center gap-2">
                  <Target className="w-4 h-4 text-[#F59E0B]" />
                  الجمهور والاستهداف (Audience Controls)
                </h4>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs text-[#71717A] block mb-1">السن من:</label>
                    <select
                      value={minAge}
                      onChange={(e) => setMinAge(Number(e.target.value))}
                      className="w-full bg-[#141418] border border-[#2E2E36] rounded-lg px-2.5 py-1.5 text-xs text-white"
                    >
                      {[18, 20, 22, 25, 30].map((a) => (
                        <option key={a} value={a}>{a} سنة</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="text-xs text-[#71717A] block mb-1">إلى:</label>
                    <select
                      value={maxAge}
                      onChange={(e) => setMaxAge(Number(e.target.value))}
                      className="w-full bg-[#141418] border border-[#2E2E36] rounded-lg px-2.5 py-1.5 text-xs text-white"
                    >
                      {[35, 40, 45, 50, 65].map((a) => (
                        <option key={a} value={a}>{a} سنة</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="text-xs text-[#71717A] block mb-1">النوع (Gender):</label>
                  <div className="flex gap-2">
                    {['ALL', 'MEN', 'WOMEN'].map((g) => (
                      <button
                        key={g}
                        onClick={() => setGender(g)}
                        className={`flex-1 py-1.5 text-xs font-bold rounded-lg border transition-all ${
                          gender === g
                            ? 'bg-[#F59E0B] text-black border-[#F59E0B]'
                            : 'bg-[#141418] border-[#2E2E36] text-[#A1A1AA]'
                        }`}
                      >
                        {g === 'ALL' ? 'الكل' : g === 'MEN' ? 'رجال فقط' : 'نساء فقط'}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Placements */}
                <div>
                  <label className="text-xs text-[#71717A] block mb-1">المواضع (Placements):</label>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setPlacements('ADVANTAGE_PLUS')}
                      className={`flex-1 p-2 text-xs font-bold rounded-lg border text-center transition-all ${
                        placements === 'ADVANTAGE_PLUS'
                          ? 'border-[#F59E0B] bg-[#F59E0B]/10 text-white'
                          : 'border-[#24242A] bg-[#141418] text-[#71717A]'
                      }`}
                    >
                      Advantage+ Placements (موصى به)
                    </button>
                    <button
                      onClick={() => setPlacements('MANUAL')}
                      className={`flex-1 p-2 text-xs font-bold rounded-lg border text-center transition-all ${
                        placements === 'MANUAL'
                          ? 'border-[#F59E0B] bg-[#F59E0B]/10 text-white'
                          : 'border-[#24242A] bg-[#141418] text-[#71717A]'
                      }`}
                    >
                      تحديد يدوي (Manual)
                    </button>
                  </div>
                </div>
              </div>

              <div className="pt-2 flex justify-between">
                <button
                  onClick={() => setLevel('campaign')}
                  className="px-4 py-2 rounded-xl bg-[#1E1E24] text-[#A1A1AA] hover:text-white text-xs font-bold"
                >
                  ➡️ رجوع للحملة
                </button>
                <button
                  onClick={() => setLevel('ad')}
                  className="px-5 py-2.5 rounded-xl bg-[#F59E0B] hover:bg-[#D97706] text-black font-extrabold text-sm transition-all"
                >
                  التالي: تصميم الإعلان (Creative) ⬅
                </button>
              </div>
            </div>
          )}

          {/* LEVEL 3: AD CREATIVE */}
          {level === 'ad' && (
            <div className="space-y-5 animate-in fade-in duration-200">
              <div>
                <label className="block text-xs font-bold text-[#A1A1AA] uppercase tracking-wider mb-2">
                  اسم الإعلان (Ad Name)
                </label>
                <input
                  type="text"
                  value={adName}
                  onChange={(e) => setAdName(e.target.value)}
                  className="w-full bg-[#1B1B20] border border-[#2B2B33] rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#F59E0B]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#A1A1AA] uppercase tracking-wider mb-2">
                  النص الإعلاني الأساسي (Primary Text / Copy)
                </label>
                <textarea
                  rows={4}
                  value={primaryText}
                  onChange={(e) => setPrimaryText(e.target.value)}
                  placeholder="اكتب الخطاف (Hook) والقصة والعرض هنا..."
                  className="w-full bg-[#1B1B20] border border-[#2B2B33] rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#F59E0B] leading-relaxed"
                />
                <span className="text-[11px] text-[#71717A] mt-1 block">
                  💡 نصيحة: أول سطرين هما الأكثر أهمية قبل ظهور زر «عرض المزيد».
                </span>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#A1A1AA] uppercase tracking-wider mb-2">
                  العنوان الرئيسي (Headline)
                </label>
                <input
                  type="text"
                  value={headline}
                  onChange={(e) => setHeadline(e.target.value)}
                  className="w-full bg-[#1B1B20] border border-[#2B2B33] rounded-xl px-3.5 py-2 text-sm text-white focus:outline-none focus:border-[#F59E0B]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#A1A1AA] uppercase tracking-wider mb-2">
                  زر اتخاذ الإجراء (Call to Action Button)
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {ctaOptions.map((cta) => (
                    <button
                      key={cta.id}
                      onClick={() => setCallToAction(cta.id)}
                      className={`p-2 rounded-xl text-xs font-bold border transition-all ${
                        callToAction === cta.id
                          ? 'border-[#F59E0B] bg-[#F59E0B]/10 text-white'
                          : 'border-[#24242A] bg-[#18181C] text-[#A1A1AA]'
                      }`}
                    >
                      {cta.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-2 flex justify-between">
                <button
                  onClick={() => setLevel('adset')}
                  className="px-4 py-2 rounded-xl bg-[#1E1E24] text-[#A1A1AA] hover:text-white text-xs font-bold"
                >
                  ➡️ رجوع للمجموعة
                </button>
                <div className="inline-flex items-center gap-1.5 text-xs text-[#10B981] font-bold">
                  <CheckCircle2 className="w-4 h-4" />
                  الإعداد جاهز للنشر التجريبي
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Right Column: Live Mobile Ad Preview */}
        <div className="lg:col-span-5 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold text-[#A1A1AA] uppercase tracking-wider flex items-center gap-2">
              <Smartphone className="w-4 h-4 text-[#F59E0B]" />
              معاينة الإعلان الحية (Live Ad Preview)
            </h3>
            <div className="flex gap-1 text-[11px] bg-[#18181C] p-1 rounded-lg border border-[#26262E]">
              <button 
                onClick={() => setPreviewPlatform('INSTAGRAM_FEED')}
                className={`px-2 py-0.5 rounded ${previewPlatform === 'INSTAGRAM_FEED' ? 'bg-[#F59E0B] text-black font-bold' : 'text-[#71717A]'}`}
              >
                Instagram
              </button>
              <button 
                onClick={() => setPreviewPlatform('FACEBOOK_FEED')}
                className={`px-2 py-0.5 rounded ${previewPlatform === 'FACEBOOK_FEED' ? 'bg-[#F59E0B] text-black font-bold' : 'text-[#71717A]'}`}
              >
                Facebook
              </button>
            </div>
          </div>

          {/* Smartphone Frame */}
          <div className="max-w-[340px] mx-auto bg-black rounded-[36px] p-3 shadow-2xl border-4 border-[#27272A] relative">
            {/* Notch */}
            <div className="w-32 h-4 bg-[#18181C] rounded-full mx-auto mb-2" />

            {/* Ad Container inside phone */}
            <div className="bg-[#121214] rounded-2xl overflow-hidden border border-[#24242A] text-right">
              {/* Account Header */}
              <div className="p-3 flex items-center justify-between border-b border-[#1E1E24]">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#F59E0B] to-[#D97706] flex items-center justify-center text-black font-extrabold text-xs">
                    MF
                  </div>
                  <div>
                    <div className="flex items-center gap-1">
                      <span className="font-bold text-xs text-white">M.F. Store</span>
                      <span className="text-[10px] text-[#10B981]">✓</span>
                    </div>
                    <span className="text-[10px] text-[#71717A] block leading-none">ممول • Sponsored</span>
                  </div>
                </div>
                <span className="text-white text-xs">•••</span>
              </div>

              {/* Primary Text */}
              <div className="px-3 py-2 text-xs text-white leading-relaxed line-clamp-3">
                {primaryText}
              </div>

              {/* Visual Banner Placeholder */}
              <div className="relative aspect-square bg-gradient-to-br from-[#1C1C22] to-[#121216] flex flex-col items-center justify-center p-6 text-center border-y border-[#24242A]">
                <div className="w-16 h-16 rounded-2xl bg-[#F59E0B]/10 border border-[#F59E0B]/30 flex items-center justify-center mb-3 text-[#F59E0B]">
                  <Sparkles className="w-8 h-8 animate-pulse" />
                </div>
                <h4 className="font-extrabold text-white text-sm mb-1">{headline}</h4>
                <p className="text-xs text-[#F59E0B] font-bold">خصم صيفي خاص وحصري</p>
                <div className="absolute bottom-2 left-2 bg-black/60 px-2 py-0.5 rounded text-[10px] text-white/70">
                  1:1 Feed Creative
                </div>
              </div>

              {/* Bottom Call to Action Bar */}
              <div className="p-3 bg-[#18181C] flex items-center justify-between gap-2">
                <div className="overflow-hidden">
                  <span className="text-[10px] text-[#71717A] uppercase tracking-wider block font-latin">
                    mf-store.com
                  </span>
                  <p className="text-xs font-bold text-white truncate max-w-[150px]">
                    {headline}
                  </p>
                </div>
                <button className="px-3.5 py-1.5 rounded-lg bg-[#F59E0B] text-black font-extrabold text-xs shrink-0 shadow">
                  {callToAction === 'SHOP_NOW' ? 'اطلب الآن' : callToAction === 'WHATSAPP' ? 'مراسلة' : 'عرض المزيد'}
                </button>
              </div>
            </div>

            {/* Home indicator bar */}
            <div className="w-24 h-1 bg-[#3F3F46] rounded-full mx-auto mt-3" />
          </div>

          {/* Quick Metrics Forecast */}
          <div className="p-4 rounded-xl bg-[#141416] border border-[#24242A] text-xs space-y-2">
            <h5 className="font-bold text-[#A1A1AA] uppercase tracking-wider">
              التوقعات التقديرية (Daily Estimate):
            </h5>
            <div className="flex justify-between text-[#F4F4F5]">
              <span>الوصول المتوقع (Daily Reach):</span>
              <b className="font-latin text-[#F59E0B]">
                {Math.round(dailyBudget * 9.5).toLocaleString()} - {Math.round(dailyBudget * 14.2).toLocaleString()}
              </b>
            </div>
            <div className="flex justify-between text-[#F4F4F5]">
              <span>النقرات المقدرة (Link Clicks):</span>
              <b className="font-latin text-white">
                {Math.round(dailyBudget * 0.45)} - {Math.round(dailyBudget * 0.85)}
              </b>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
