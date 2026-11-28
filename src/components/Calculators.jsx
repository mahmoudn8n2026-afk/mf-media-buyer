import React, { useState, useMemo } from 'react';
import { Calculator, Link2, Copy, Check, DollarSign, TrendingUp, Sparkles, AlertCircle, PlaySquare, PieChart } from 'lucide-react';

export default function Calculators() {
  const [activeCalc, setActiveCalc] = useState('breakeven'); // 'breakeven', 'profit', 'mer', 'video', 'utm'

  // Break-even State
  const [sellingPrice, setSellingPrice] = useState(650);
  const [cogs, setCogs] = useState(250); // Cost of goods
  const [shipping, setShipping] = useState(50);
  const [packaging, setPackaging] = useState(20);

  // Profit State
  const [adSpend, setAdSpend] = useState(15000);
  const [achievedRoas, setAchievedRoas] = useState(3.5);
  const [productCostPercent, setProductCostPercent] = useState(45);

  // MER State
  const [totalStoreRevenue, setTotalStoreRevenue] = useState(450000);
  const [metaSpend, setMetaSpend] = useState(60000);
  const [googleSpend, setGoogleSpend] = useState(25000);
  const [tiktokSpend, setTiktokSpend] = useState(15000);
  const [totalOrders, setTotalOrders] = useState(600);

  // Video Metrics State
  const [videoImpressions, setVideoImpressions] = useState(85000);
  const [threeSecPlays, setThreeSecPlays] = useState(28000);
  const [thruPlays, setThruPlays] = useState(8400);

  // UTM Generator State
  const [baseUrl, setBaseUrl] = useState('https://mystore.com/product');
  const [utmSource, setUtmSource] = useState('facebook');
  const [utmMedium, setUtmMedium] = useState('cpc');
  const [utmCampaign, setUtmCampaign] = useState('summer_sale_2026');
  const [utmContent, setUtmContent] = useState('video1_ugc_hook2');
  const [copied, setCopied] = useState(false);

  // Break-even Calculations
  const breakEvenResult = useMemo(() => {
    const totalCostPerUnit = Number(cogs) + Number(shipping) + Number(packaging);
    const profitBeforeAds = Number(sellingPrice) - totalCostPerUnit;
    const marginPercent = profitBeforeAds > 0 ? (profitBeforeAds / Number(sellingPrice)) * 100 : 0;
    const breakEvenRoas = profitBeforeAds > 0 ? Number(sellingPrice) / profitBeforeAds : 0;
    const targetRoas20 = Number(sellingPrice) / Math.max(1, profitBeforeAds - (Number(sellingPrice) * 0.2));

    return {
      totalCostPerUnit,
      profitBeforeAds,
      marginPercent: marginPercent.toFixed(1),
      breakEvenRoas: breakEvenRoas.toFixed(2),
      maxCpa: profitBeforeAds > 0 ? profitBeforeAds.toFixed(1) : 0,
      targetRoas20: targetRoas20.toFixed(2),
    };
  }, [sellingPrice, cogs, shipping, packaging]);

  // Profit Calculations
  const profitResult = useMemo(() => {
    const totalSales = Number(adSpend) * Number(achievedRoas);
    const totalCogs = totalSales * (Number(productCostPercent) / 100);
    const netProfit = totalSales - totalCogs - Number(adSpend);
    const netMarginPercent = totalSales > 0 ? (netProfit / totalSales) * 100 : 0;

    return {
      totalSales: Math.round(totalSales),
      totalCogs: Math.round(totalCogs),
      netProfit: Math.round(netProfit),
      netMarginPercent: netMarginPercent.toFixed(1),
    };
  }, [adSpend, achievedRoas, productCostPercent]);

  // MER Calculations
  const merResult = useMemo(() => {
    const totalSpend = Number(metaSpend) + Number(googleSpend) + Number(tiktokSpend);
    const mer = totalSpend > 0 ? Number(totalStoreRevenue) / totalSpend : 0;
    const blendedCpa = Number(totalOrders) > 0 ? totalSpend / Number(totalOrders) : 0;
    const aov = Number(totalOrders) > 0 ? Number(totalStoreRevenue) / Number(totalOrders) : 0;

    return {
      totalSpend,
      mer: mer.toFixed(2),
      blendedCpa: Math.round(blendedCpa),
      aov: Math.round(aov),
      verdict: mer >= 4.0 ? 'أداء تسويقي ممتاز ومربح جداً' : mer >= 2.8 ? 'أداء مستقر وقابل للتحسين' : 'خطر: الميزانيات تأكل هوامش الربح',
    };
  }, [totalStoreRevenue, metaSpend, googleSpend, tiktokSpend, totalOrders]);

  // Video Metrics Calculations
  const videoResult = useMemo(() => {
    const hookRate = Number(videoImpressions) > 0 ? (Number(threeSecPlays) / Number(videoImpressions)) * 100 : 0;
    const holdRate = Number(threeSecPlays) > 0 ? (Number(thruPlays) / Number(threeSecPlays)) * 100 : 0;

    let hookVerdict = 'ضعيف: أول ثانيتين لا توقف التصفح، غيّر الخطاف فوراً';
    if (hookRate >= 30) hookVerdict = 'ممتاز: الخطاف يجذب الانتباه بنجاح مذهل (30%+)';
    else if (hookRate >= 20) hookVerdict = 'متوسط: يحتاج تحسين في أول ثانيتين (20%-30%)';

    let holdVerdict = 'ضعيف: القصة بعد أول 3 ثوانٍ مملة ويحدث تسرب';
    if (holdRate >= 30) holdVerdict = 'ممتاز: المشاهدون يكملون الفيديو حتى العرض النهائي';
    else if (holdRate >= 20) holdVerdict = 'مقبول: ركّز على تقصير وتكثيف المحتوى في المنتصف';

    return {
      hookRate: hookRate.toFixed(1),
      holdRate: holdRate.toFixed(1),
      hookVerdict,
      holdVerdict,
    };
  }, [videoImpressions, threeSecPlays, thruPlays]);

  // Generated UTM URL
  const generatedUtm = useMemo(() => {
    if (!baseUrl) return '';
    try {
      const url = new URL(baseUrl);
      if (utmSource) url.searchParams.set('utm_source', utmSource);
      if (utmMedium) url.searchParams.set('utm_medium', utmMedium);
      if (utmCampaign) url.searchParams.set('utm_campaign', utmCampaign);
      if (utmContent) url.searchParams.set('utm_content', utmContent);
      return url.toString();
    } catch {
      return `${baseUrl}?utm_source=${utmSource}&utm_medium=${utmMedium}&utm_campaign=${utmCampaign}&utm_content=${utmContent}`;
    }
  }, [baseUrl, utmSource, utmMedium, utmCampaign, utmContent]);

  const handleCopy = () => {
    navigator.clipboard.writeText(generatedUtm);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Navigation Switcher Tabs */}
      <div className="flex bg-[#141417] p-1.5 rounded-2xl border border-[#24242A] gap-1.5 overflow-x-auto">
        {[
          { id: 'breakeven', label: 'التعادل (Break-Even)', icon: TrendingUp },
          { id: 'mer', label: 'مقياس MER الشامل', icon: PieChart },
          { id: 'video', label: 'Hook & Hold للفيديو', icon: PlaySquare },
          { id: 'profit', label: 'الأرباح والـ ROI', icon: DollarSign },
          { id: 'utm', label: 'منشئ روابط UTM', icon: Link2 },
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeCalc === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveCalc(tab.id)}
              className={`flex-1 min-w-[120px] py-2.5 px-2.5 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-1.5 transition-all ${
                isActive
                  ? 'bg-[#F59E0B] text-black shadow-lg shadow-[#F59E0B]/20'
                  : 'text-[#A1A1AA] hover:text-white hover:bg-[#1C1C22]'
              }`}
            >
              <Icon className="w-3.5 h-3.5 shrink-0" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* CALCULATOR 1: BREAK-EVEN ROAS */}
      {activeCalc === 'breakeven' && (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 animate-in fade-in duration-200">
          <div className="md:col-span-7 bg-[#141417] border border-[#24242A] rounded-2xl p-5 space-y-4">
            <h3 className="font-extrabold text-base text-white flex items-center gap-2">
              <Calculator className="w-4 h-4 text-[#F59E0B]" />
              بيانات المنتج والتكاليف
            </h3>

            <div>
              <label className="text-xs text-[#A1A1AA] block mb-1">سعر بيع المنتج للعميل (جنيه):</label>
              <input
                type="number"
                value={sellingPrice}
                onChange={(e) => setSellingPrice(Number(e.target.value))}
                className="w-full bg-[#1B1B20] border border-[#27272A] rounded-xl px-3.5 py-2.5 text-sm text-[#F59E0B] font-bold focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="text-xs text-[#71717A] block mb-1">تكلفة الشراء/التصنيع:</label>
                <input
                  type="number"
                  value={cogs}
                  onChange={(e) => setCogs(Number(e.target.value))}
                  className="w-full bg-[#1B1B20] border border-[#27272A] rounded-xl px-3 py-2 text-xs text-white"
                />
              </div>
              <div>
                <label className="text-xs text-[#71717A] block mb-1">مصاريف الشحن والمرتجعات:</label>
                <input
                  type="number"
                  value={shipping}
                  onChange={(e) => setShipping(Number(e.target.value))}
                  className="w-full bg-[#1B1B20] border border-[#27272A] rounded-xl px-3 py-2 text-xs text-white"
                />
              </div>
              <div>
                <label className="text-xs text-[#71717A] block mb-1">التغليف والطباعة:</label>
                <input
                  type="number"
                  value={packaging}
                  onChange={(e) => setPackaging(Number(e.target.value))}
                  className="w-full bg-[#1B1B20] border border-[#27272A] rounded-xl px-3 py-2 text-xs text-white"
                />
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-[#18181D] border border-[#26262E] text-xs text-[#A1A1AA] leading-relaxed">
              💡 <b>ملاحظة الميديا باير:</b> لا تبدأ أي حملة إعلانية قبل معرفة رقم Break-Even ROAS الخاص بالمنتج، لأن هذا الرقم هو خط الدفاع الذي يمنعك من الصرف بخسارة.
            </div>
          </div>

          <div className="md:col-span-5 bg-gradient-to-br from-[#18181D] to-[#121215] border border-[#27272A] rounded-2xl p-5 space-y-4">
            <h4 className="text-xs font-bold text-[#F59E0B] uppercase tracking-wider">
              نتائج نقطة التعادل والربحية:
            </h4>

            <div className="p-4 rounded-xl bg-[#0B0B0B] border border-[#2E2E36] text-center">
              <span className="text-xs text-[#71717A] block">عائد نقطة التعادل (Break-Even ROAS)</span>
              <span className="text-3xl font-extrabold text-[#F59E0B] font-latin block mt-1">
                {breakEvenResult.breakEvenRoas}X
              </span>
              <span className="text-[11px] text-[#A1A1AA] mt-1 block">
                أقل عائد مسموح لتفادي الخسارة
              </span>
            </div>

            <div className="space-y-2 text-xs">
              <div className="flex justify-between p-2.5 rounded-lg bg-[#1B1B20]">
                <span className="text-[#A1A1AA]">أقصى تكلفة للشراء مسموح بها (Max CPA):</span>
                <b className="text-white font-latin">{breakEvenResult.maxCpa} ج.م</b>
              </div>
              <div className="flex justify-between p-2.5 rounded-lg bg-[#1B1B20]">
                <span className="text-[#A1A1AA]">هامش الربح الإجمالي (Margin):</span>
                <b className="text-[#10B981] font-latin">{breakEvenResult.marginPercent}%</b>
              </div>
              <div className="flex justify-between p-2.5 rounded-lg bg-[#1B1B20]">
                <span className="text-[#A1A1AA]">الـ ROAS المطلوب لصافي ربح 20%:</span>
                <b className="text-[#F59E0B] font-latin">{breakEvenResult.targetRoas20}X</b>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* CALCULATOR 2: MER & BLENDED ROAS */}
      {activeCalc === 'mer' && (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 animate-in fade-in duration-200">
          <div className="md:col-span-7 bg-[#141417] border border-[#24242A] rounded-2xl p-5 space-y-4">
            <div>
              <h3 className="font-extrabold text-base text-white flex items-center gap-2">
                <PieChart className="w-4 h-4 text-[#F59E0B]" />
                مقياس كفاءة التسويق الشامل (MER - Marketing Efficiency Ratio)
              </h3>
              <p className="text-xs text-[#71717A] mt-1">
                المقياس الحقيقي الذي لا يكذب: إجمالي إيرادات المتجر مقسوماً على مجموع ميزانيات كل المنصات.
              </p>
            </div>

            <div>
              <label className="text-xs text-[#A1A1AA] block mb-1">إجمالي مبيعات المتجر الكلية (شوبيفاي / البنك):</label>
              <input
                type="number"
                value={totalStoreRevenue}
                onChange={(e) => setTotalStoreRevenue(Number(e.target.value))}
                className="w-full bg-[#1B1B20] border border-[#27272A] rounded-xl px-3.5 py-2.5 text-sm text-[#F59E0B] font-bold focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="text-xs text-[#71717A] block mb-1">صرف إعلانات Meta:</label>
                <input
                  type="number"
                  value={metaSpend}
                  onChange={(e) => setMetaSpend(Number(e.target.value))}
                  className="w-full bg-[#1B1B20] border border-[#27272A] rounded-xl px-3 py-2 text-xs text-white"
                />
              </div>
              <div>
                <label className="text-xs text-[#71717A] block mb-1">صرف إعلانات Google:</label>
                <input
                  type="number"
                  value={googleSpend}
                  onChange={(e) => setGoogleSpend(Number(e.target.value))}
                  className="w-full bg-[#1B1B20] border border-[#27272A] rounded-xl px-3 py-2 text-xs text-white"
                />
              </div>
              <div>
                <label className="text-xs text-[#71717A] block mb-1">صرف TikTok / أخرى:</label>
                <input
                  type="number"
                  value={tiktokSpend}
                  onChange={(e) => setTiktokSpend(Number(e.target.value))}
                  className="w-full bg-[#1B1B20] border border-[#27272A] rounded-xl px-3 py-2 text-xs text-white"
                />
              </div>
            </div>

            <div>
              <label className="text-xs text-[#71717A] block mb-1">إجمالي عدد الأوردرات المسلمة:</label>
              <input
                type="number"
                value={totalOrders}
                onChange={(e) => setTotalOrders(Number(e.target.value))}
                className="w-full bg-[#1B1B20] border border-[#27272A] rounded-xl px-3 py-2 text-xs text-white"
              />
            </div>
          </div>

          <div className="md:col-span-5 bg-gradient-to-br from-[#18181D] to-[#121215] border border-[#27272A] rounded-2xl p-5 space-y-4">
            <h4 className="text-xs font-bold text-[#F59E0B] uppercase tracking-wider">
              نتائج كفاءة التسويق الحقيقية:
            </h4>

            <div className="p-4 rounded-xl bg-[#0B0B0B] border border-[#2E2E36] text-center">
              <span className="text-xs text-[#71717A] block">مقياس MER الكلي (Blended ROAS)</span>
              <span className="text-3xl font-extrabold text-[#F59E0B] font-latin block mt-1">
                {merResult.mer}X
              </span>
              <span className="text-[11px] text-[#10B981] font-bold mt-1 block">
                {merResult.verdict}
              </span>
            </div>

            <div className="space-y-2 text-xs">
              <div className="flex justify-between p-2.5 rounded-lg bg-[#1B1B20]">
                <span className="text-[#A1A1AA]">إجمالي الصرف الإعلاني الشامل:</span>
                <b className="text-white font-latin">{merResult.totalSpend.toLocaleString()} ج.م</b>
              </div>
              <div className="flex justify-between p-2.5 rounded-lg bg-[#1B1B20]">
                <span className="text-[#A1A1AA]">تكلفة الاستحواذ المدمجة (Blended CPA):</span>
                <b className="text-[#F59E0B] font-latin">{merResult.blendedCpa} ج.م / طلب</b>
              </div>
              <div className="flex justify-between p-2.5 rounded-lg bg-[#1B1B20]">
                <span className="text-[#A1A1AA]">متوسط سلة المشتريات (AOV):</span>
                <b className="text-[#10B981] font-latin">{merResult.aov} ج.م</b>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* CALCULATOR 3: VIDEO HOOK & HOLD RATE */}
      {activeCalc === 'video' && (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 animate-in fade-in duration-200">
          <div className="md:col-span-7 bg-[#141417] border border-[#24242A] rounded-2xl p-5 space-y-4">
            <div>
              <h3 className="font-extrabold text-base text-white flex items-center gap-2">
                <PlaySquare className="w-4 h-4 text-[#F59E0B]" />
                حاسبة أداء الفيديو الإعلاني (Hook & Hold Rate)
              </h3>
              <p className="text-xs text-[#71717A] mt-1">
                اكتشف بدقة هل المشكلة في أول 3 ثوانٍ من الفيديو (The Hook) أم في القصة بعد ذلك (The Retention).
              </p>
            </div>

            <div>
              <label className="text-xs text-[#A1A1AA] block mb-1">إجمالي مرات الظهور للفيديو (Impressions):</label>
              <input
                type="number"
                value={videoImpressions}
                onChange={(e) => setVideoImpressions(Number(e.target.value))}
                className="w-full bg-[#1B1B20] border border-[#27272A] rounded-xl px-3.5 py-2.5 text-sm text-white font-bold focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs text-[#71717A] block mb-1">مشاهدات أول 3 ثوانٍ (3-Sec Plays):</label>
                <input
                  type="number"
                  value={threeSecPlays}
                  onChange={(e) => setThreeSecPlays(Number(e.target.value))}
                  className="w-full bg-[#1B1B20] border border-[#27272A] rounded-xl px-3 py-2 text-xs text-white"
                />
              </div>
              <div>
                <label className="text-xs text-[#71717A] block mb-1">المشاهدات المكتملة (ThruPlays):</label>
                <input
                  type="number"
                  value={thruPlays}
                  onChange={(e) => setThruPlays(Number(e.target.value))}
                  className="w-full bg-[#1B1B20] border border-[#27272A] rounded-xl px-3 py-2 text-xs text-white"
                />
              </div>
            </div>
          </div>

          <div className="md:col-span-5 bg-gradient-to-br from-[#18181D] to-[#121215] border border-[#27272A] rounded-2xl p-5 space-y-4">
            <h4 className="text-xs font-bold text-[#F59E0B] uppercase tracking-wider">
              تشخيص جودة الإعلان:
            </h4>

            <div className="p-4 rounded-xl bg-[#0B0B0B] border border-[#2E2E36] space-y-3">
              <div>
                <div className="flex justify-between items-center text-xs">
                  <span className="text-[#A1A1AA]">معدل إيقاف التمرير (Hook Rate):</span>
                  <b className="font-latin text-xl text-[#F59E0B]">{videoResult.hookRate}%</b>
                </div>
                <p className="text-[11px] text-[#71717A] mt-1">{videoResult.hookVerdict}</p>
              </div>

              <div className="pt-2 border-t border-[#1F1F24]">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-[#A1A1AA]">معدل إكمال المشاهدة (Hold Rate):</span>
                  <b className="font-latin text-xl text-[#10B981]">{videoResult.holdRate}%</b>
                </div>
                <p className="text-[11px] text-[#71717A] mt-1">{videoResult.holdVerdict}</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* CALCULATOR 4: PROFIT & ROI */}
      {activeCalc === 'profit' && (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 animate-in fade-in duration-200">
          <div className="md:col-span-7 bg-[#141417] border border-[#24242A] rounded-2xl p-5 space-y-4">
            <h3 className="font-extrabold text-base text-white flex items-center gap-2">
              <DollarSign className="w-4 h-4 text-[#F59E0B]" />
              مدخلات الحملة الإعلانية
            </h3>

            <div>
              <label className="text-xs text-[#A1A1AA] block mb-1">الميزانية المصروفة على الإعلانات (جنيه):</label>
              <input
                type="number"
                value={adSpend}
                onChange={(e) => setAdSpend(Number(e.target.value))}
                className="w-full bg-[#1B1B20] border border-[#27272A] rounded-xl px-3.5 py-2.5 text-sm text-white font-bold focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs text-[#71717A] block mb-1">الـ ROAS المحقق في لوحة ميتا:</label>
                <input
                  type="number"
                  step="0.1"
                  value={achievedRoas}
                  onChange={(e) => setAchievedRoas(Number(e.target.value))}
                  className="w-full bg-[#1B1B20] border border-[#27272A] rounded-xl px-3 py-2 text-sm text-[#F59E0B] font-bold"
                />
              </div>
              <div>
                <label className="text-xs text-[#71717A] block mb-1">نسبة تكلفة البضاعة والشحن (%):</label>
                <input
                  type="number"
                  value={productCostPercent}
                  onChange={(e) => setProductCostPercent(Number(e.target.value))}
                  className="w-full bg-[#1B1B20] border border-[#27272A] rounded-xl px-3 py-2 text-sm text-white"
                />
              </div>
            </div>
          </div>

          <div className="md:col-span-5 bg-gradient-to-br from-[#18181D] to-[#121215] border border-[#27272A] rounded-2xl p-5 space-y-4">
            <h4 className="text-xs font-bold text-[#F59E0B] uppercase tracking-wider">
              صافي الأرباح في جيبك (Net Pocket Profit):
            </h4>

            <div className="p-4 rounded-xl bg-[#0B0B0B] border border-[#2E2E36] text-center">
              <span className="text-xs text-[#71717A] block">صافي الربح الحقيقي بعد كل التكاليف</span>
              <span className={`text-3xl font-extrabold font-latin block mt-1 ${profitResult.netProfit >= 0 ? 'text-[#10B981]' : 'text-[#EF4444]'}`}>
                {profitResult.netProfit.toLocaleString()} ج.م
              </span>
              <span className="text-[11px] text-[#A1A1AA] mt-1 block">
                نسبة صافي الربح من المبيعات: {profitResult.netMarginPercent}%
              </span>
            </div>

            <div className="space-y-2 text-xs">
              <div className="flex justify-between p-2.5 rounded-lg bg-[#1B1B20]">
                <span className="text-[#A1A1AA]">إجمالي المبيعات المحققة (Revenue):</span>
                <b className="text-white font-latin">{profitResult.totalSales.toLocaleString()} ج.م</b>
              </div>
              <div className="flex justify-between p-2.5 rounded-lg bg-[#1B1B20]">
                <span className="text-[#A1A1AA]">تكلفة تصنيع البضاعة وشحنها:</span>
                <b className="text-[#EF4444] font-latin">{profitResult.totalCogs.toLocaleString()} ج.م</b>
              </div>
              <div className="flex justify-between p-2.5 rounded-lg bg-[#1B1B20]">
                <span className="text-[#A1A1AA]">مصاريف الإعلانات المخصومة:</span>
                <b className="text-[#EF4444] font-latin">{adSpend.toLocaleString()} ج.م</b>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* CALCULATOR 5: UTM BUILDER */}
      {activeCalc === 'utm' && (
        <div className="bg-[#141417] border border-[#24242A] rounded-2xl p-5 space-y-5 animate-in fade-in duration-200">
          <div>
            <h3 className="font-extrabold text-base text-white flex items-center gap-2">
              <Link2 className="w-4 h-4 text-[#F59E0B]" />
              منشئ روابط التتبع للحملات (UTM Campaign URL Builder)
            </h3>
            <p className="text-xs text-[#71717A] mt-1">
              اصنع روابط تتبع احترافية لقراءة نتائج حملاتك بدقة داخل Google Analytics 4 وأدوات الـ CRM.
            </p>
          </div>

          <div>
            <label className="text-xs text-[#A1A1AA] block mb-1 font-bold">رابط صفحة الهبوط أو المتجر (Website URL):</label>
            <input
              type="url"
              value={baseUrl}
              onChange={(e) => setBaseUrl(e.target.value)}
              className="w-full bg-[#1B1B20] border border-[#27272A] rounded-xl px-3.5 py-2.5 text-xs text-white font-latin focus:outline-none focus:border-[#F59E0B]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <div>
              <label className="text-xs text-[#71717A] block mb-1">المنصة (utm_source):</label>
              <input
                type="text"
                value={utmSource}
                onChange={(e) => setUtmSource(e.target.value)}
                className="w-full bg-[#1B1B20] border border-[#27272A] rounded-lg px-3 py-1.5 text-xs text-white font-latin"
                placeholder="facebook / tiktok"
              />
            </div>
            <div>
              <label className="text-xs text-[#71717A] block mb-1">الوسيط (utm_medium):</label>
              <input
                type="text"
                value={utmMedium}
                onChange={(e) => setUtmMedium(e.target.value)}
                className="w-full bg-[#1B1B20] border border-[#27272A] rounded-lg px-3 py-1.5 text-xs text-white font-latin"
                placeholder="cpc / reels / story"
              />
            </div>
            <div>
              <label className="text-xs text-[#71717A] block mb-1">اسم الحملة (utm_campaign):</label>
              <input
                type="text"
                value={utmCampaign}
                onChange={(e) => setUtmCampaign(e.target.value)}
                className="w-full bg-[#1B1B20] border border-[#27272A] rounded-lg px-3 py-1.5 text-xs text-white font-latin"
                placeholder="summer_sale"
              />
            </div>
            <div>
              <label className="text-xs text-[#71717A] block mb-1">اسم الإعلان (utm_content):</label>
              <input
                type="text"
                value={utmContent}
                onChange={(e) => setUtmContent(e.target.value)}
                className="w-full bg-[#1B1B20] border border-[#27272A] rounded-lg px-3 py-1.5 text-xs text-white font-latin"
                placeholder="video1_ugc"
              />
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[#0B0B0B] border border-[#27272A] space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[#F59E0B]">الرابط الجاهز للاستخدام في الإعلان:</span>
              <button
                onClick={handleCopy}
                className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#F59E0B] text-black text-xs font-extrabold hover:bg-[#D97706] transition-all"
              >
                {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                {copied ? 'تم النسخ بنجاح ✓' : 'انسخ الرابط'}
              </button>
            </div>
            <div className="p-2.5 rounded-lg bg-[#141418] border border-[#1E1E24] font-latin text-xs text-[#A1A1AA] break-all select-all">
              {generatedUtm}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
