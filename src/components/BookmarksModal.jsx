import React from 'react';
import { Bookmark, X, Trash2, ArrowLeft } from 'lucide-react';
import { LESSON_BY_ID } from '../utils/catalog';

export default function BookmarksModal({ isOpen, onClose, bookmarkedIds, onSelectLesson, onRemoveBookmark }) {
  if (!isOpen) return null;

  const savedLessons = (bookmarkedIds || [])
    .map((id) => LESSON_BY_ID[id])
    .filter(Boolean);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm anim-enter" onClick={onClose}>
      <div
        className="w-full max-w-lg bg-[#131318] border border-[#2A2A35] rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[80vh]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-4 border-b border-[#242430] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Bookmark className="w-4 h-4 text-[#F59E0B]" />
            <h3 className="font-extrabold text-sm text-white">الدروس المحفوظة ({savedLessons.length})</h3>
          </div>
          <button onClick={onClose} aria-label="إغلاق" className="p-1.5 rounded-lg text-[#A1A1AA] hover:text-white bg-[#1D1D24] cursor-pointer">
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-3 overflow-y-auto flex-1 space-y-2">
          {savedLessons.length === 0 ? (
            <div className="py-12 text-center text-[#71717A] text-xs sm:text-sm">
              لا توجد دروس محفوظة في المفضلة بعد.
            </div>
          ) : (
            savedLessons.map((lesson) => (
              <div
                key={lesson.id}
                onClick={() => { onSelectLesson(lesson.courseId, lesson.id); onClose(); }}
                className="p-3.5 rounded-xl bg-[#181820] border border-[#242430] hover:border-[#F59E0B]/60 cursor-pointer flex items-center justify-between gap-3 group"
              >
                <div className="min-w-0">
                  <span className="text-[11px] text-[#F59E0B] block">{lesson.courseTitle} • مرحلة {lesson.stageNumber}</span>
                  <h4 className="font-bold text-sm text-white group-hover:text-[#F59E0B] truncate">{lesson.title}</h4>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    onClick={(e) => { e.stopPropagation(); onRemoveBookmark(lesson.id); }}
                    aria-label="إزالة"
                    className="p-1.5 rounded-lg text-[#71717A] hover:text-[#EF4444]"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                  <ArrowLeft className="w-4 h-4 text-[#71717A] group-hover:text-[#F59E0B]" />
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
