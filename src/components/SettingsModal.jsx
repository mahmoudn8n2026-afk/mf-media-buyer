import React, { useRef, useState } from 'react';
import { X, Download, Upload, Sliders, CheckCircle2, AlertTriangle, Type, Calendar, Gauge, Target } from 'lucide-react';
import { exportStateToJson, validateAndImportState } from '../utils/storage';

export default function SettingsModal({ isOpen, onClose, state, onUpdateSettings, onImportState }) {
  const fileInputRef = useRef(null);
  const [importError, setImportError] = useState('');
  const [importSuccess, setImportSuccess] = useState('');
  const [pendingJson, setPendingJson] = useState(null);

  if (!isOpen) return null;

  const handleExport = () => {
    const json = exportStateToJson(state);
    const blob = new Blob([json], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `mf-media-buyer-backup-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleFileChange = (e) => {
    setImportError('');
    setImportSuccess('');
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (ev) => {
      const text = String(ev.target?.result || '');
      const check = validateAndImportState(text, state, 'replace');
      if (!check.ok) {
        setImportError(check.error);
        setPendingJson(null);
      } else {
        setPendingJson(text);
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const applyImport = (mode) => {
    if (!pendingJson) return;
    const res = validateAndImportState(pendingJson, state, mode);
    if (!res.ok) {
      setImportError(res.error);
      return;
    }
    onImportState(res.state);
    setPendingJson(null);
    setImportSuccess(mode === 'replace' ? 'تم استبدال البيانات واستعادتها بنجاح!' : 'تم دمج البيانات مع تقدمك الحالي بنجاح!');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md anim-enter" onClick={onClose}>
      <div
        className="w-full max-w-lg bg-[#131318] border border-[#2D2D38] rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-4 sm:p-5 border-b border-[#242430] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Sliders className="w-5 h-5 text-[#F59E0B]" />
            <h2 className="text-base sm:text-lg font-black text-white font-heading">إعدادات التطبيق والنسخ الاحتياطي</h2>
          </div>
          <button onClick={onClose} aria-label="إغلاق" className="p-2 rounded-xl bg-[#1A1A22] text-[#A1A1AA] hover:text-white">
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 overflow-y-auto space-y-6">
          {/* Active Study Plan Selection (P0.6) */}
          <div className="space-y-2">
            <label className="text-xs font-extrabold text-[#F59E0B] flex items-center gap-1.5 font-heading">
              <Calendar className="w-4 h-4" />
              <span>نظام الخطة الدراسية (التأشير محفوظ بكل الحالات):</span>
            </label>
            <div className="grid grid-cols-2 gap-2.5">
              {[
                { id: 'd10', label: '10 أيام (افتراضي)' },
                { id: 'd14', label: 'أبطأ: 14 يوم (اختياري)' },
              ].map((p) => (
                <button
                  key={p.id}
                  onClick={() => onUpdateSettings({ activePlanId: p.id })}
                  className={`py-2.5 px-3 rounded-xl border text-xs font-bold transition-all ${
                    state.activePlanId === p.id
                      ? 'bg-[#F59E0B] text-black border-[#F59E0B]'
                      : 'bg-[#181820] text-[#D4D4D8] border-[#282834] hover:border-[#3E3E4E]'
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          {/* Daily Study Hours (Display only P0.6) & Playback Speed */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-xs font-bold text-[#A1A1AA] flex items-center gap-1.5">
                <Gauge className="w-3.5 h-3.5 text-[#F59E0B]" />
                <span>ساعات المذاكرة يومياً (للعرض):</span>
              </label>
              <div className="grid grid-cols-3 gap-1.5">
                {[2, 2.5, 3].map((h) => (
                  <button
                    key={h}
                    onClick={() => onUpdateSettings({ hoursPerDay: h })}
                    className={`py-2 rounded-xl border text-xs font-latin font-bold ${
                      state.hoursPerDay === h
                        ? 'bg-[#F59E0B]/20 text-[#F59E0B] border-[#F59E0B]'
                        : 'bg-[#181820] text-[#A1A1AA] border-[#262632]'
                    }`}
                  >
                    {h} س
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-[#A1A1AA] flex items-center gap-1.5">
                <Gauge className="w-3.5 h-3.5 text-[#10B981]" />
                <span>سرعة مشاهدة الكورس:</span>
              </label>
              <div className="grid grid-cols-3 gap-1.5">
                {[1, 1.25, 1.5].map((sp) => (
                  <button
                    key={sp}
                    onClick={() => onUpdateSettings({ playbackSpeed: sp })}
                    className={`py-2 rounded-xl border text-xs font-latin font-bold ${
                      state.playbackSpeed === sp
                        ? 'bg-[#10B981]/20 text-[#10B981] border-[#10B981]'
                        : 'bg-[#181820] text-[#A1A1AA] border-[#262632]'
                    }`}
                  >
                    {sp}x
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Font Size Control (P2.2) */}
          <div className="space-y-2">
            <label className="text-xs font-extrabold text-[#F59E0B] flex items-center gap-1.5 font-heading">
              <Type className="w-4 h-4" />
              <span>حجم الخط العام في التطبيق:</span>
            </label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: 'small', label: 'صغير' },
                { id: 'medium', label: 'متوسط (افتراضي)' },
                { id: 'large', label: 'كبير' },
              ].map((fs) => (
                <button
                  key={fs.id}
                  onClick={() => onUpdateSettings({ fontSize: fs.id })}
                  className={`py-2 px-3 rounded-xl border text-xs font-bold transition-all ${
                    state.fontSize === fs.id
                      ? 'bg-[#3B82F6]/20 text-[#60A5FA] border-[#3B82F6]'
                      : 'bg-[#181820] text-[#D4D4D8] border-[#262632]'
                  }`}
                >
                  {fs.label}
                </button>
              ))}
            </div>
          </div>

          {/* Pass Score Setting (P0.3) */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-[#A1A1AA] flex items-center gap-1.5">
              <Target className="w-3.5 h-3.5 text-[#F59E0B]" />
              <span>نسبة النجاح المطلوبة لإتمام الدرس:</span>
            </label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { val: 0.6, label: '60%' },
                { val: 0.7, label: '70% (افتراضي)' },
                { val: 0.8, label: '80%' },
              ].map((ps) => (
                <button
                  key={ps.val}
                  onClick={() => onUpdateSettings({ passScore: ps.val })}
                  className={`py-2 rounded-xl border text-xs font-latin font-bold ${
                    (state.passScore || 0.7) === ps.val
                      ? 'bg-[#F59E0B]/20 text-[#F59E0B] border-[#F59E0B]'
                      : 'bg-[#181820] text-[#A1A1AA] border-[#262632]'
                  }`}
                >
                  {ps.label}
                </button>
              ))}
            </div>
          </div>

          {/* Backup & Restore (P5.2) */}
          <div className="pt-4 border-t border-[#242430] space-y-3">
            <h3 className="text-xs font-extrabold text-white font-heading">
              النسخ الاحتياطي وتصدير/استيراد التقدم (JSON):
            </h3>
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={handleExport}
                className="py-3 px-4 rounded-xl bg-[#181820] border border-[#2D2D3A] hover:border-[#10B981] text-white text-xs font-bold flex items-center justify-center gap-2 transition-all"
              >
                <Download className="w-4 h-4 text-[#10B981]" />
                <span>تصدير التقدم</span>
              </button>
              <button
                onClick={() => fileInputRef.current?.click()}
                className="py-3 px-4 rounded-xl bg-[#181820] border border-[#2D2D3A] hover:border-[#F59E0B] text-white text-xs font-bold flex items-center justify-center gap-2 transition-all"
              >
                <Upload className="w-4 h-4 text-[#F59E0B]" />
                <span>استيراد التقدم</span>
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept=".json,application/json"
                onChange={handleFileChange}
                className="hidden"
              />
            </div>

            {pendingJson && (
              <div className="p-4 rounded-2xl bg-[#1C1A10] border border-[#F59E0B]/40 space-y-3">
                <p className="text-xs font-bold text-[#F59E0B]">
                  ملف النسخة الاحتياطية جاهز. هل تريد استبدال بياناتك الحالية أم دمجها؟
                </p>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => applyImport('replace')}
                    className="py-2 rounded-xl bg-[#F59E0B] text-black text-xs font-black"
                  >
                    استبدال الكل
                  </button>
                  <button
                    onClick={() => applyImport('merge')}
                    className="py-2 rounded-xl bg-[#10B981] text-black text-xs font-black"
                  >
                    دمج مع الحالي
                  </button>
                </div>
              </div>
            )}

            {importError && (
              <div className="p-3 rounded-xl bg-[#EF4444]/15 border border-[#EF4444]/40 text-xs text-[#EF4444] flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 shrink-0" />
                <span>{importError}</span>
              </div>
            )}

            {importSuccess && (
              <div className="p-3 rounded-xl bg-[#10B981]/15 border border-[#10B981]/40 text-xs text-[#10B981] flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>{importSuccess}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
