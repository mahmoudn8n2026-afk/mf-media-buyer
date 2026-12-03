import React, { useState } from 'react';
import { Calculator, Link2, Copy, Check } from 'lucide-react';
import { FORMULAS } from '../utils/catalog';
import {
  calcBreakEven, calcMer, calcCvr, calcCtr, calcCpm, calcCpc, calcAov, calcHookRate, calcHoldRate, calcLtvCac
} from '../utils/calculators';

export default function FormulaSheetView({ onSelectLesson }) {
  // 1. Break-even + 15% VAT + COD state (SAR)
  const [price, setPrice] = useState(230);
  const [cogs, setCogs] = useState(80);
  const [shipping, setShipping] = useState(25);
  const [packaging, setPackaging] = useState(15);
  const [includeVat, setIncludeVat] = useState(true);
  const [vatPercent, setVatPercent] = useState(15);
  const [codReturnPercent, setCodReturnPercent] = useState(15);

  // 2. MER
  const [merRev, setMerRev] = useState(150000);
  const [merSpend, setMerSpend] = useState(30000);

  // 3. CVR
  const [cvrPurchases, setCvrPurchases] = useState(30);
  const [cvrVisits, setCvrVisits] = useState(1000);

  // 4. CTR
  const [ctrClicks, setCtrClicks] = useState(400);
  const [ctrImpr, setCtrImpr] = useState(20000);

  // 5. CPM
  const [cpmSpend, setCpmSpend] = useState(600);
  const [cpmImpr, setCpmImpr] = useState(30000);

  // 6. CPC
  const [cpcSpend, setCpcSpend] = useState(600);
  const [cpcClicks, setCpcClicks] = useState(400);

  // 7. AOV
  const [aovRev, setAovRev] = useState(45000);
  const [aovOrders, setAovOrders] = useState(150);

  // 8. Hook Rate
  const [hook3s, setHook3s] = useState(15000);
  const [hookImpr, setHookImpr] = useState(50000);

  // 9. Hold Rate
  const [holdThru, setHoldThru] = useState(4500);
  const [hold3s, setHold3s] = useState(15000);

  // 10. LTV / CAC
  const [ltvAov, setLtvAov] = useState(200);
  const [ltvRepeat, setLtvRepeat] = useState(3);
  const [ltvMargin, setLtvMargin] = useState(40);
  const [ltvCac, setLtvCac] = useState(60);

  // UTM Builder
  const [utmUrl, setUtmUrl] = useState('https://mystore.sa/product');
  const [utmSrc, setUtmSrc] = useState('snapchat');
  const [utmMed, setUtmMed] = useState('paid_social');
  const [utmCamp, setUtmCamp] = useState('saudi_national_day');
  const [utmCont, setUtmCont] = useState('ugc_hook01');
  const [copied, setCopied] = useState(false);

  const be = calcBreakEven({ price, cogs, shipping, packaging, vatPercent, codReturnPercent, includeVat });
  const merVal = calcMer({ totalRevenue: merRev, totalAdSpend: merSpend });
  const cvrVal = calcCvr({ purchases: cvrPurchases, visits: cvrVisits });
  const ctrVal = calcCtr({ clicks: ctrClicks, impressions: ctrImpr });
  const cpmVal = calcCpm({ spend: cpmSpend, impressions: cpmImpr });
  const cpcVal = calcCpc({ spend: cpcSpend, clicks: cpcClicks });
  const aovVal = calcAov({ revenue: aovRev, orders: aovOrders });
  const hookVal = calcHookRate({ threeSecPlays: hook3s, impressions: hookImpr });
  const holdVal = calcHoldRate({ thruPlays: holdThru, threeSecPlays: hold3s });
  const ltvVal = calcLtvCac({ aov: ltvAov, repeatOrders: ltvRepeat, grossMarginPercent: ltvMargin, cac: ltvCac });

  const finalUtm = `${utmUrl}?utm_source=${encodeURIComponent(utmSrc)}&utm_medium=${encodeURIComponent(utmMed)}&utm_campaign=${encodeURIComponent(utmCamp)}&utm_content=${encodeURIComponent(utmCont)}`;

  const renderInput = (label, val, setter) => (
    <div>
      <label className="text-[11px] text-[#A1A1AA] block mb-1">{label}</label>
      <input
        type="number"
        value={val}
        onChange={(e) => setter(Number(e.target.value))}
        className="w-full bg-[#101014] border border-[#282834] rounded-xl px-3 py-2 text-white font-latin"
      />
    </div>
  );

  return (
    <div className="space-y-6 anim-enter">
      <div className="p-6 rounded-3xl bg-gradient-to-br from-[#181822] to-[#111115] border border-[#2C2C38] space-y-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F59E0B]/15 border border-[#F59E0B]/35 text-xs font-bold text-[#F59E0B]">
          <Calculator className="w-4 h-4" />
          <span>شيت المعادلات والحاسبات الشامل (SAR)</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-black text-white font-heading">كل معادلات الميديا باير في صفحة واحدة</h1>
        <p className="text-xs sm:text-sm text-[#D4D4D8]">
          جميع المعادلات الـ10 بالريال السعودي، مع خيار ضريبة القيمة المضافة 15% ونسبة رجيع الدفع عند الاستلام (COD)، وآلة حاسبة فورية لكل معادلة.
        </p>
      </div>

      {/* 1. Break-Even ROAS & CPA (Featured Card) */}
      <div className="p-5 sm:p-6 rounded-3xl bg-[#131318] border border-[#F59E0B]/40 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-lg font-black text-white font-heading">1. حاسبة Break-Even ROAS & CPA (شاملة ضريبة 15% وCOD)</h2>
            <p className="text-xs text-[#A1A1AA] mt-0.5">{FORMULAS[0]?.example}</p>
          </div>
          <label className="flex items-center gap-2 text-xs font-bold text-[#F59E0B] cursor-pointer">
            <input
              type="checkbox"
              checked={includeVat}
              onChange={(e) => setIncludeVat(e.target.checked)}
              className="accent-[#F59E0B] w-4 h-4"
            />
            <span>السعر شامل ضريبة 15%</span>
          </label>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {renderInput('سعر البيع (ريال)', price, setPrice)}
          {renderInput('تكلفة المنتج (COGS)', cogs, setCogs)}
          {renderInput('الشحن (ريال)', shipping, setShipping)}
          {renderInput('التغليف والرسوم', packaging, setPackaging)}
          {renderInput('الضريبة (%)', vatPercent, setVatPercent)}
          {renderInput('نسبة رجيع COD (%)', codReturnPercent, setCodReturnPercent)}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
          <div className="p-3.5 rounded-2xl bg-[#0D0D11] border border-[#242430] text-center">
            <span className="text-[11px] text-[#A1A1AA] block">صافي السعر بعد الضريبة</span>
            <b className="text-lg font-latin font-black text-white">{be.netPrice} SAR</b>
          </div>
          <div className="p-3.5 rounded-2xl bg-[#0D0D11] border border-[#242430] text-center">
            <span className="text-[11px] text-[#A1A1AA] block">هامش الربح (Margin)</span>
            <b className="text-lg font-latin font-black text-[#10B981]">{be.marginPercent}%</b>
          </div>
          <div className="p-3.5 rounded-2xl bg-[#0D0D11] border border-[#242430] text-center">
            <span className="text-[11px] text-[#A1A1AA] block">أقصى CPA في المنصة</span>
            <b className="text-lg font-latin font-black text-[#F59E0B]">{be.maxCpaPlatform} SAR</b>
          </div>
          <div className="p-3.5 rounded-2xl bg-[#0D0D11] border border-[#242430] text-center">
            <span className="text-[11px] text-[#A1A1AA] block">Break-Even ROAS</span>
            <b className="text-lg font-latin font-black text-[#F59E0B]">{be.breakEvenRoas}X</b>
          </div>
        </div>
      </div>

      {/* Grid for formulas 2..10 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* 2. MER */}
        <div className="p-5 rounded-3xl bg-[#131318] border border-[#262632] space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-black text-white font-heading">2. MER (Blended ROAS)</h3>
            <span className="text-lg font-latin font-black text-[#10B981]">{merVal}X</span>
          </div>
          <p className="text-[11px] font-latin text-[#A1A1AA]">{FORMULAS[1]?.formula}</p>
          <div className="grid grid-cols-2 gap-2.5">
            {renderInput('إيرادات المتجر الكلية (ريال)', merRev, setMerRev)}
            {renderInput('مجموع صرف المنصات (ريال)', merSpend, setMerSpend)}
          </div>
        </div>

        {/* 3. CVR */}
        <div className="p-5 rounded-3xl bg-[#131318] border border-[#262632] space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-black text-white font-heading">3. CVR (معدل التحويل)</h3>
            <span className="text-lg font-latin font-black text-[#3B82F6]">{cvrVal}%</span>
          </div>
          <p className="text-[11px] font-latin text-[#A1A1AA]">{FORMULAS[2]?.formula}</p>
          <div className="grid grid-cols-2 gap-2.5">
            {renderInput('عدد المبيعات', cvrPurchases, setCvrPurchases)}
            {renderInput('عدد الزيارات', cvrVisits, setCvrVisits)}
          </div>
        </div>

        {/* 4. CTR */}
        <div className="p-5 rounded-3xl bg-[#131318] border border-[#262632] space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-black text-white font-heading">4. CTR (نسبة النقر للظهور)</h3>
            <span className="text-lg font-latin font-black text-[#F59E0B]">{ctrVal}%</span>
          </div>
          <p className="text-[11px] font-latin text-[#A1A1AA]">{FORMULAS[3]?.formula}</p>
          <div className="grid grid-cols-2 gap-2.5">
            {renderInput('النقرات (Clicks)', ctrClicks, setCtrClicks)}
            {renderInput('الظهور (Impressions)', ctrImpr, setCtrImpr)}
          </div>
        </div>

        {/* 5. CPM */}
        <div className="p-5 rounded-3xl bg-[#131318] border border-[#262632] space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-black text-white font-heading">5. CPM (تكلفة الألف ظهور)</h3>
            <span className="text-lg font-latin font-black text-white">{cpmVal} SAR</span>
          </div>
          <p className="text-[11px] font-latin text-[#A1A1AA]">{FORMULAS[4]?.formula}</p>
          <div className="grid grid-cols-2 gap-2.5">
            {renderInput('المصروف (ريال)', cpmSpend, setCpmSpend)}
            {renderInput('الظهور (Impressions)', cpmImpr, setCpmImpr)}
          </div>
        </div>

        {/* 6. CPC */}
        <div className="p-5 rounded-3xl bg-[#131318] border border-[#262632] space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-black text-white font-heading">6. CPC (تكلفة النقرة)</h3>
            <span className="text-lg font-latin font-black text-white">{cpcVal} SAR</span>
          </div>
          <p className="text-[11px] font-latin text-[#A1A1AA]">{FORMULAS[5]?.formula}</p>
          <div className="grid grid-cols-2 gap-2.5">
            {renderInput('المصروف (ريال)', cpcSpend, setCpcSpend)}
            {renderInput('النقرات', cpcClicks, setCpcClicks)}
          </div>
        </div>

        {/* 7. AOV */}
        <div className="p-5 rounded-3xl bg-[#131318] border border-[#262632] space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-black text-white font-heading">7. AOV (متوسط قيمة الطلب)</h3>
            <span className="text-lg font-latin font-black text-[#10B981]">{aovVal} SAR</span>
          </div>
          <p className="text-[11px] font-latin text-[#A1A1AA]">{FORMULAS[6]?.formula}</p>
          <div className="grid grid-cols-2 gap-2.5">
            {renderInput('إجمالي المبيعات (ريال)', aovRev, setAovRev)}
            {renderInput('عدد الطلبات', aovOrders, setAovOrders)}
          </div>
        </div>

        {/* 8. Hook Rate */}
        <div className="p-5 rounded-3xl bg-[#131318] border border-[#262632] space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-black text-white font-heading">8. Hook Rate (أول 3 ثوانٍ)</h3>
            <span className="text-lg font-latin font-black text-[#F59E0B]">{hookVal}%</span>
          </div>
          <p className="text-[11px] font-latin text-[#A1A1AA]">{FORMULAS[7]?.formula}</p>
          <div className="grid grid-cols-2 gap-2.5">
            {renderInput('مشاهدات 3 ثوانٍ', hook3s, setHook3s)}
            {renderInput('الظهور (Impressions)', hookImpr, setHookImpr)}
          </div>
        </div>

        {/* 9. Hold Rate */}
        <div className="p-5 rounded-3xl bg-[#131318] border border-[#262632] space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-black text-white font-heading">9. Hold Rate (الاحتفاظ بالمشاهد)</h3>
            <span className="text-lg font-latin font-black text-[#3B82F6]">{holdVal}%</span>
          </div>
          <p className="text-[11px] font-latin text-[#A1A1AA]">{FORMULAS[8]?.formula}</p>
          <div className="grid grid-cols-2 gap-2.5">
            {renderInput('مشاهدات ThruPlay', holdThru, setHoldThru)}
            {renderInput('مشاهدات 3 ثوانٍ', hold3s, setHold3s)}
          </div>
        </div>
      </div>

      {/* 10. LTV / CAC Ratio */}
      <div className="p-5 rounded-3xl bg-[#131318] border border-[#262632] space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-sm font-black text-white font-heading">10. نسبة LTV / CAC (قيمة العميل الدائمة مقابل الاستحواذ)</h3>
          <span className="text-lg font-latin font-black text-[#10B981]">
            LTV: {ltvVal.ltv} SAR · Ratio: {ltvVal.ratio}:1
          </span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {renderInput('متوسط الطلب (ريال)', ltvAov, setLtvAov)}
          {renderInput('مرات الشراء', ltvRepeat, setLtvRepeat)}
          {renderInput('هامش الربح (%)', ltvMargin, setLtvMargin)}
          {renderInput('تكلفة الاستحواذ CAC', ltvCac, setLtvCac)}
        </div>
      </div>

      {/* Quick UTM Builder */}
      <div className="p-5 rounded-3xl bg-[#131318] border border-[#262632] space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-black text-white flex items-center gap-2 font-heading">
            <Link2 className="w-4 h-4 text-[#F59E0B]" />
            <span>منشئ روابط التتبع (UTM Builder لـGA4)</span>
          </h3>
          <button
            onClick={() => {
              navigator.clipboard.writeText(finalUtm);
              setCopied(true);
              setTimeout(() => setCopied(false), 1800);
            }}
            className="px-3 py-1.5 rounded-xl bg-[#F59E0B] text-black text-xs font-black flex items-center gap-1.5 cursor-pointer"
          >
            {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'تم النسخ' : 'نسخ الرابط'}</span>
          </button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-5 gap-2.5">
          <input type="text" value={utmUrl} onChange={(e) => setUtmUrl(e.target.value)} placeholder="URL" className="sm:col-span-2 bg-[#101014] border border-[#282834] rounded-xl px-3 py-2 text-white font-latin" />
          <input type="text" value={utmSrc} onChange={(e) => setUtmSrc(e.target.value)} placeholder="utm_source" className="bg-[#101014] border border-[#282834] rounded-xl px-3 py-2 text-white font-latin" />
          <input type="text" value={utmMed} onChange={(e) => setUtmMed(e.target.value)} placeholder="utm_medium" className="bg-[#101014] border border-[#282834] rounded-xl px-3 py-2 text-white font-latin" />
          <input type="text" value={utmCamp} onChange={(e) => setUtmCamp(e.target.value)} placeholder="utm_campaign" className="bg-[#101014] border border-[#282834] rounded-xl px-3 py-2 text-white font-latin" />
        </div>
        <div className="p-3 rounded-xl bg-[#0B0B0E] border border-[#22222C] text-xs font-mono text-[#10B981] break-all" dir="ltr">
          {finalUtm}
        </div>
      </div>
    </div>
  );
}
