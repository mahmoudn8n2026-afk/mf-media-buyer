import React, { useState } from 'react';
import { NotebookPen, Plus, Trash2, Edit3, Check, X, GitBranch } from 'lucide-react';
import { getRiyadhToday } from '../utils/dateRiyadh';

export default function CampaignLogView({ state, onAddCampaign, onUpdateCampaign, onDeleteCampaign, onAddNote, onDeleteNote }) {
  const [name, setName] = useState('');
  const [platform, setPlatform] = useState('Meta');
  const [budget, setBudget] = useState(300);
  const [spend, setSpend] = useState(300);
  const [purchases, setPurchases] = useState(6);
  const [revenue, setRevenue] = useState(1200);
  const [decision, setDecision] = useState('');
  const [noteText, setNoteText] = useState('');
  const [editingId, setEditingId] = useState(null);

  // Separate quick study note input
  const [generalNote, setGeneralNote] = useState('');

  const handleSaveCampaign = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    const sp = Number(spend) || 0;
    const rev = Number(revenue) || 0;
    const pur = Number(purchases) || 0;
    const entry = {
      id: editingId || `cmp-${Date.now()}`,
      date: getRiyadhToday(),
      name: name.trim(),
      platform,
      budget: Number(budget) || 0,
      spend: sp,
      purchases: pur,
      revenue: rev,
      roas: sp > 0 ? Number((rev / sp).toFixed(2)) : 0,
      cpa: pur > 0 ? Number((sp / pur).toFixed(2)) : 0,
      decision: decision.trim() || 'مراقبة الأداء لـ72 ساعة',
      notes: noteText.trim(),
    };
    if (editingId) {
      onUpdateCampaign(entry);
      setEditingId(null);
    } else {
      onAddCampaign(entry);
    }
    setName('');
    setDecision('');
    setNoteText('');
  };

  const startEdit = (c) => {
    setEditingId(c.id);
    setName(c.name);
    setPlatform(c.platform);
    setBudget(c.budget);
    setSpend(c.spend);
    setPurchases(c.purchases);
    setRevenue(c.revenue);
    setDecision(c.decision || '');
    setNoteText(c.notes || '');
  };

  const handleAddGeneralNote = (e) => {
    e.preventDefault();
    if (!generalNote.trim()) return;
    onAddNote({
      id: `note-${Date.now()}`,
      date: getRiyadhToday(),
      text: generalNote.trim(),
    });
    setGeneralNote('');
  };

  return (
    <div className="space-y-6 anim-enter">
      <div className="p-6 rounded-3xl bg-gradient-to-br from-[#181822] to-[#111115] border border-[#2C2C38] space-y-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#8B5CF6]/15 border border-[#8B5CF6]/35 text-xs font-bold text-[#A78BFA]">
          <NotebookPen className="w-4 h-4" />
          <span>سجل الحملات والملاحظات الشخصية (SAR)</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-black text-white font-heading">سجل الحملات والقرارات</h1>
        <p className="text-xs sm:text-sm text-[#D4D4D8]">
          وثّق كل حملة بالريال السعودي وقراراتك ونتائج أشجار التشخيص وملاحظاتك اليومية؛ كل ما تسجله يدخل في البحث الشامل والتصدير.
        </p>
      </div>

      {/* Add / Edit Campaign Form */}
      <form onSubmit={handleSaveCampaign} className="p-5 sm:p-6 rounded-3xl bg-[#131318] border border-[#262632] space-y-4">
        <h2 className="text-base font-black text-white font-heading">
          {editingId ? 'تعديل بيانات الحملة' : 'تسجيل حملة أو تمرين جديد'}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="sm:col-span-2">
            <label className="text-[11px] text-[#A1A1AA] block mb-1">اسم الحملة:</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="مثال: لمسة - سيروم شعر - الرياض Broad"
              className="w-full bg-[#181820] border border-[#2A2A36] rounded-xl px-3.5 py-2 text-white"
            />
          </div>
          <div>
            <label className="text-[11px] text-[#A1A1AA] block mb-1">المنصة:</label>
            <select
              value={platform}
              onChange={(e) => setPlatform(e.target.value)}
              className="w-full bg-[#181820] border border-[#2A2A36] rounded-xl px-3 py-2 text-white"
            >
              <option value="Meta">Meta (Facebook / IG)</option>
              <option value="Snapchat">Snapchat</option>
              <option value="TikTok">TikTok</option>
              <option value="Google">Google Ads</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div>
            <label className="text-[11px] text-[#A1A1AA] block mb-1">الميزانية (SAR):</label>
            <input type="number" value={budget} onChange={(e) => setBudget(e.target.value)} className="w-full bg-[#181820] border border-[#2A2A36] rounded-xl px-3 py-2 text-white font-latin" />
          </div>
          <div>
            <label className="text-[11px] text-[#A1A1AA] block mb-1">المصروف الفعلي (SAR):</label>
            <input type="number" value={spend} onChange={(e) => setSpend(e.target.value)} className="w-full bg-[#181820] border border-[#2A2A36] rounded-xl px-3 py-2 text-white font-latin" />
          </div>
          <div>
            <label className="text-[11px] text-[#A1A1AA] block mb-1">عدد المبيعات:</label>
            <input type="number" value={purchases} onChange={(e) => setPurchases(e.target.value)} className="w-full bg-[#181820] border border-[#2A2A36] rounded-xl px-3 py-2 text-white font-latin" />
          </div>
          <div>
            <label className="text-[11px] text-[#A1A1AA] block mb-1">الإيرادات (SAR):</label>
            <input type="number" value={revenue} onChange={(e) => setRevenue(e.target.value)} className="w-full bg-[#181820] border border-[#2A2A36] rounded-xl px-3 py-2 text-white font-latin" />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="text-[11px] text-[#A1A1AA] block mb-1">القرار المتخذ:</label>
            <input
              type="text"
              value={decision}
              onChange={(e) => setDecision(e.target.value)}
              placeholder="مثال: زيادة الميزانية 15% أو تغيير الهوك"
              className="w-full bg-[#181820] border border-[#2A2A36] rounded-xl px-3.5 py-2 text-white"
            />
          </div>
          <div>
            <label className="text-[11px] text-[#A1A1AA] block mb-1">ملاحظات:</label>
            <input
              type="text"
              value={noteText}
              onChange={(e) => setNoteText(e.target.value)}
              placeholder="أي ملاحظات حول الـHook Rate أو الكرياتيف..."
              className="w-full bg-[#181820] border border-[#2A2A36] rounded-xl px-3.5 py-2 text-white"
            />
          </div>
        </div>

        <div className="flex gap-2">
          <button type="submit" className="px-5 py-2.5 rounded-xl bg-[#F59E0B] text-black text-xs font-black flex items-center gap-1.5 cursor-pointer">
            {editingId ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
            <span>{editingId ? 'حفظ التعديل' : 'إضافة للسجل'}</span>
          </button>
          {editingId && (
            <button
              type="button"
              onClick={() => {
                setEditingId(null);
                setName('');
                setDecision('');
                setNoteText('');
              }}
              className="px-4 py-2.5 rounded-xl bg-[#181822] text-[#A1A1AA] text-xs font-bold cursor-pointer"
            >
              إلغاء
            </button>
          )}
        </div>
      </form>

      {/* Logged Campaigns List */}
      <div className="space-y-3">
        <h2 className="text-base font-black text-white font-heading">
          الحملات والتشخيصات المسجلة ({(state.campaigns || []).length})
        </h2>
        {(state.campaigns || []).length === 0 ? (
          <div className="p-6 rounded-2xl bg-[#131318] border border-[#242430] text-center text-xs text-[#71717A]">
            لا توجد حملات مسجلة حتى الآن — ابدأ بتسجيل حملة أو تجربة شجرة تشخيص!
          </div>
        ) : (
          (state.campaigns || []).map((c) => (
            <div key={c.id} className="p-4 sm:p-5 rounded-2xl bg-[#131318] border border-[#262632] space-y-2.5">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] px-2 py-0.5 rounded bg-[#F59E0B]/15 text-[#F59E0B] font-bold font-latin">
                      {c.platform}
                    </span>
                    <span className="text-[11px] text-[#71717A] font-latin">{c.date}</span>
                  </div>
                  <h3 className="text-sm sm:text-base font-black text-white mt-1">{c.name}</h3>
                </div>
                <div className="flex items-center gap-1.5">
                  {!c.isDiagnosis && (
                    <button onClick={() => startEdit(c)} aria-label="تعديل" className="p-2 rounded-lg bg-[#181822] text-[#A1A1AA] hover:text-[#F59E0B] cursor-pointer">
                      <Edit3 className="w-3.5 h-3.5" />
                    </button>
                  )}
                  <button onClick={() => onDeleteCampaign(c.id)} aria-label="حذف" className="p-2 rounded-lg bg-[#181822] text-[#A1A1AA] hover:text-[#EF4444] cursor-pointer">
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {!c.isDiagnosis && (
                <div className="flex flex-wrap gap-3 text-xs text-[#D4D4D8] bg-[#0F0F13] p-3 rounded-xl border border-[#20202A]">
                  <span>المصروف: <b className="text-white font-latin">{c.spend} SAR</b></span>
                  <span>المبيعات: <b className="text-white font-latin">{c.purchases}</b></span>
                  <span>الإيراد: <b className="text-[#10B981] font-latin">{c.revenue} SAR</b></span>
                  <span>ROAS: <b className="text-[#F59E0B] font-latin">{c.roas}X</b></span>
                  <span>CPA: <b className="text-white font-latin">{c.cpa} SAR</b></span>
                </div>
              )}

              {c.decision && (
                <div className="text-xs text-[#10B981] font-bold">
                  القرار: {c.decision}
                </div>
              )}
              {c.notes && (
                <div className="text-xs text-[#A1A1AA]">{c.notes}</div>
              )}
            </div>
          ))
        )}
      </div>

      {/* Quick Study Notes */}
      <form onSubmit={handleAddGeneralNote} className="p-5 rounded-3xl bg-[#131318] border border-[#262632] space-y-3">
        <h3 className="text-sm font-black text-white font-heading">ملاحظات المذاكرة السريعة</h3>
        <div className="flex gap-2">
          <input
            type="text"
            value={generalNote}
            onChange={(e) => setGeneralNote(e.target.value)}
            placeholder="اكتب ملاحظة أو فكرة إعلان لاحقة..."
            className="flex-1 bg-[#181820] border border-[#2A2A36] rounded-xl px-3.5 py-2 text-white"
          />
          <button type="submit" className="px-4 py-2 rounded-xl bg-[#10B981] text-black text-xs font-black cursor-pointer">
            حفظ
          </button>
        </div>
        {(state.notes || []).length > 0 && (
          <div className="space-y-2 pt-2">
            {(state.notes || []).map((n) => (
              <div key={n.id} className="p-3 rounded-xl bg-[#181820] border border-[#242430] flex items-center justify-between gap-2 text-xs text-[#E4E4E7]">
                <div>
                  <span className="text-[10px] text-[#71717A] font-latin ml-2">{n.date}</span>
                  <span>{n.text}</span>
                </div>
                <button type="button" onClick={() => onDeleteNote(n.id)} className="text-[#71717A] hover:text-[#EF4444] cursor-pointer">
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        )}
      </form>
    </div>
  );
}
