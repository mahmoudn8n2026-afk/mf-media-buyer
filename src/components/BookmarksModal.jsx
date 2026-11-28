import React from 'react';
import { Bookmark, X, BookOpen, Trash2, ArrowLeft } from 'lucide-react';
import { foundationsCourse } from '../data/foundationsCourse';
import { metaAdsCourse } from '../data/metaAdsCourse';
import { advancedTrackingCourse } from '../data/advancedTrackingCourse';

export default function BookmarksModal({ isOpen, onClose, bookmarkedIds, onSelectLesson, onRemoveBookmark }) {
  if (!isOpen) return null;

  // Find all bookmarked lessons
  const bookmarkedLessons = [];
  [foundationsCourse, metaAdsCourse, advancedTrackingCourse].forEach((course) => {
    course.stages.forEach((stage) => {
      stage.lessons.forEach((lesson) => {
        if (bookmarkedIds.includes(lesson.id)) {
          bookmarkedLessons.push({
            courseId: course.id,
            courseTitle: course.title,
            stageNumber: stage.number,
            stageTitle: stage.title,
            lesson,
          });
        }
      });
    });
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div 
        className="w-full max-w-lg bg-[#141417] border border-[#27272A] rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[80vh]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-4 border-b border-[#24242A] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-[#F59E0B]/10 text-[#F59E0B]">
              <Bookmark className="w-4 h-4" />
            </span>
            <h3 className="font-extrabold text-sm text-white">
              الدروس المحفوظة في المفضلة ({bookmarkedLessons.length})
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#71717A] hover:text-white"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-4 overflow-y-auto flex-1 space-y-2">
          {bookmarkedLessons.length === 0 ? (
            <div className="py-12 text-center text-[#71717A]">
              <Bookmark className="w-8 h-8 mx-auto mb-2 opacity-30 text-[#F59E0B]" />
              <p className="text-sm">لم تحفظ أي دروس بعد في المفضلة</p>
              <p className="text-xs text-[#52525B] mt-1">اضغط على أيقونة الإشارة المرجعية أثناء قراءة أي درس للرجوع إليه هنا في أي وقت.</p>
            </div>
          ) : (
            bookmarkedLessons.map(({ courseId, courseTitle, stageNumber, lesson }) => (
              <div
                key={lesson.id}
                className="p-3.5 rounded-2xl bg-[#18181D] border border-[#26262E] hover:border-[#F59E0B]/50 transition-all flex items-center justify-between gap-3 group"
              >
                <div 
                  onClick={() => {
                    onSelectLesson(courseId, lesson.id);
                    onClose();
                  }}
                  className="flex-1 cursor-pointer"
                >
                  <span className="text-[10px] text-[#F59E0B] font-bold block">
                    {courseTitle} • المرحلة {stageNumber}
                  </span>
                  <h4 className="font-bold text-sm text-white group-hover:text-[#F59E0B] transition-colors mt-0.5">
                    {lesson.title}
                  </h4>
                  <span className="text-xs text-[#71717A] font-latin block mt-1">
                    {lesson.duration}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => onRemoveBookmark(lesson.id)}
                    className="p-2 text-[#71717A] hover:text-[#EF4444] transition-colors"
                    title="إزالة من المفضلة"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => {
                      onSelectLesson(courseId, lesson.id);
                      onClose();
                    }}
                    className="p-2 rounded-lg bg-[#22222A] text-white hover:bg-[#F59E0B] hover:text-black transition-colors"
                  >
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
