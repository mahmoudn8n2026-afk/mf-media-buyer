import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import BottomNav from './components/BottomNav';
import HomeOverview from './components/HomeOverview';
import CourseCurriculum from './components/CourseCurriculum';
import LessonViewer from './components/LessonViewer';
import AdsSimulator from './components/AdsSimulator';
import Calculators from './components/Calculators';
import GlossaryView from './components/GlossaryView';
import SearchModal from './components/SearchModal';
import BookmarksModal from './components/BookmarksModal';
import QuizModal from './components/QuizModal';
import RoadmapAndWeekPlan from './components/RoadmapAndWeekPlan';
import PlatformsHub from './components/PlatformsHub';
import VisualDiagramsStudio from './components/VisualDiagramsStudio';
import ExpertMindsets from './components/ExpertMindsets';

import { foundationsCourse } from './data/foundationsCourse';
import { metaAdsCourse } from './data/metaAdsCourse';
import { advancedTrackingCourse } from './data/advancedTrackingCourse';

export default function App() {
  const [activeTab, setActiveTab] = useState('home'); 
  // 'home', 'roadmap', 'platforms', 'diagrams', 'mindset', 'courses', 'simulator', 'tools', 'glossary'
  
  const [currentCourseId, setCurrentCourseId] = useState('foundations');
  const [currentLessonId, setCurrentLessonId] = useState(null);

  // Modals
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isSavedOpen, setIsSavedOpen] = useState(false);
  const [activeExam, setActiveExam] = useState(null);
  const [selectedGlossaryTerm, setSelectedGlossaryTerm] = useState(null);

  // Local Storage State
  const [completedLessons, setCompletedLessons] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('mf_completed_lessons') || '[]');
    } catch {
      return [];
    }
  });

  const [bookmarkedLessons, setBookmarkedLessons] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('mf_bookmarked_lessons') || '[]');
    } catch {
      return [];
    }
  });

  const [passedExams, setPassedExams] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('mf_passed_exams') || '[]');
    } catch {
      return [];
    }
  });

  // Sync with Local Storage
  useEffect(() => {
    localStorage.setItem('mf_completed_lessons', JSON.stringify(completedLessons));
  }, [completedLessons]);

  useEffect(() => {
    localStorage.setItem('mf_bookmarked_lessons', JSON.stringify(bookmarkedLessons));
  }, [bookmarkedLessons]);

  useEffect(() => {
    localStorage.setItem('mf_passed_exams', JSON.stringify(passedExams));
  }, [passedExams]);

  // Toggle handlers
  const handleToggleComplete = (lessonId) => {
    setCompletedLessons((prev) =>
      prev.includes(lessonId) ? prev.filter((id) => id !== lessonId) : [...prev, lessonId]
    );
  };

  const handleToggleBookmark = (lessonId) => {
    setBookmarkedLessons((prev) =>
      prev.includes(lessonId) ? prev.filter((id) => id !== lessonId) : [...prev, lessonId]
    );
  };

  const handlePassExam = (examId) => {
    setPassedExams((prev) => (prev.includes(examId) ? prev : [...prev, examId]));
  };

  // Lesson select handler
  const handleSelectLesson = (courseId, lessonId) => {
    setCurrentCourseId(courseId);
    setCurrentLessonId(lessonId);
    setActiveTab('courses');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentCourse =
    currentCourseId === 'foundations'
      ? foundationsCourse
      : currentCourseId === 'meta-ads'
      ? metaAdsCourse
      : advancedTrackingCourse;

  // Flattened lessons list in current course for next/prev navigation
  const allCurrentLessons = [];
  currentCourse.stages.forEach((s) => {
    s.lessons.forEach((l) => {
      allCurrentLessons.push({ stage: s, lesson: l });
    });
  });

  const currentLessonIdx = allCurrentLessons.findIndex(
    (item) => item.lesson.id === currentLessonId
  );
  const currentItem = currentLessonIdx >= 0 ? allCurrentLessons[currentLessonIdx] : null;

  const handlePrevLesson =
    currentLessonIdx > 0
      ? () => {
          setCurrentLessonId(allCurrentLessons[currentLessonIdx - 1].lesson.id);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      : null;

  const handleNextLesson =
    currentLessonIdx < allCurrentLessons.length - 1
      ? () => {
          setCurrentLessonId(allCurrentLessons[currentLessonIdx + 1].lesson.id);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      : null;

  const totalProgressPercent = Math.round((completedLessons.length / 88) * 100);

  return (
    <div className="min-h-screen bg-[#09090B] text-[#F4F4F5] flex flex-col font-sans selection:bg-[#F59E0B] selection:text-black">
      {/* Top Header Navbar */}
      <Navbar
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenSaved={() => setIsSavedOpen(true)}
        progressPercent={totalProgressPercent}
        activeTab={activeTab}
        setActiveTab={(tab) => {
          setActiveTab(tab);
          setCurrentLessonId(null);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />

      {/* Main Container */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 py-6 md:py-8 mb-20 md:mb-12">
        {/* VIEW 1: LESSON READER (When a lesson is active) */}
        {currentLessonId && currentItem ? (
          <div key={currentLessonId} className="anim-enter">
            <LessonViewer
              course={currentCourse}
              stage={currentItem.stage}
              lesson={currentItem.lesson}
              isCompleted={completedLessons.includes(currentItem.lesson.id)}
              isBookmarked={bookmarkedLessons.includes(currentItem.lesson.id)}
              onToggleComplete={handleToggleComplete}
              onToggleBookmark={handleToggleBookmark}
              onPrevLesson={handlePrevLesson}
              onNextLesson={handleNextLesson}
              onOpenExam={(exam) => setActiveExam(exam)}
              onBackToCourse={() => setCurrentLessonId(null)}
            />
          </div>
        ) : (
          <div key={activeTab} className="anim-enter">
            {/* VIEW 2: HOME OVERVIEW */}
            {activeTab === 'home' && (
              <HomeOverview
                completedLessonIds={completedLessons}
                passedExamIds={passedExams}
                onOpenCourse={(id) => {
                  setCurrentCourseId(id);
                  setActiveTab('courses');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                onOpenRoadmap={() => {
                  setActiveTab('roadmap');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                onOpenPlatforms={() => {
                  setActiveTab('platforms');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                onOpenDiagrams={() => {
                  setActiveTab('diagrams');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                onOpenMindset={() => {
                  setActiveTab('mindset');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                onOpenSimulator={() => {
                  setActiveTab('simulator');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                onOpenTools={() => {
                  setActiveTab('tools');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                onOpenGlossary={() => {
                  setActiveTab('glossary');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                onContinueLastLesson={() => {
                  const lastId = completedLessons[completedLessons.length - 1] || 'f-1-1';
                  handleSelectLesson('foundations', lastId);
                }}
              />
            )}

            {/* VIEW 3: ROADMAP & WEEK PLAN */}
            {activeTab === 'roadmap' && (
              <RoadmapAndWeekPlan
                onSelectLesson={handleSelectLesson}
                completedLessonIds={completedLessons}
              />
            )}

            {/* VIEW 4: 5 PLATFORMS ATLAS (Facebook, IG, TikTok, Snap, Google) */}
            {activeTab === 'platforms' && <PlatformsHub />}

            {/* VIEW 5: VISUAL DIAGRAMS STUDIO */}
            {activeTab === 'diagrams' && <VisualDiagramsStudio />}

            {/* VIEW 6: EXPERT MINDSETS & PLAYBOOKS */}
            {activeTab === 'mindset' && <ExpertMindsets />}

            {/* VIEW 7: COURSES CURRICULUM */}
            {activeTab === 'courses' && (
              <div className="space-y-6">
                {/* Course Switcher Tabs (3 Courses) */}
                <div className="flex bg-[#141418] p-1.5 rounded-2xl border border-[#26262E] max-w-2xl mx-auto overflow-x-auto shadow-inner">
                  <button
                    onClick={() => setCurrentCourseId('foundations')}
                    className={`flex-1 min-w-[150px] py-2.5 px-3 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                      currentCourseId === 'foundations'
                        ? 'bg-gradient-to-r from-[#F59E0B] to-[#D97706] text-black shadow-lg shadow-[#F59E0B]/20'
                        : 'text-[#A1A1AA] hover:text-white'
                    }`}
                  >
                    📘 كورس التأسيس (Foundations)
                  </button>
                  <button
                    onClick={() => setCurrentCourseId('meta-ads')}
                    className={`flex-1 min-w-[150px] py-2.5 px-3 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                      currentCourseId === 'meta-ads'
                        ? 'bg-gradient-to-r from-[#F59E0B] to-[#D97706] text-black shadow-lg shadow-[#F59E0B]/20'
                        : 'text-[#A1A1AA] hover:text-white'
                    }`}
                  >
                    🎯 إعلانات Meta من الصفر
                  </button>
                  <button
                    onClick={() => setCurrentCourseId('ga4-tracking')}
                    className={`flex-1 min-w-[160px] py-2.5 px-3 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                      currentCourseId === 'ga4-tracking'
                        ? 'bg-gradient-to-r from-[#10B981] to-[#059669] text-black shadow-lg shadow-[#10B981]/20'
                        : 'text-[#A1A1AA] hover:text-white'
                    }`}
                  >
                    📊 ماستر كلاس GA4 والتتبع
                  </button>
                </div>

                <CourseCurriculum
                  course={currentCourse}
                  completedLessonIds={completedLessons}
                  bookmarkedLessonIds={bookmarkedLessons}
                  passedExamIds={passedExams}
                  onSelectLesson={handleSelectLesson}
                  onOpenExam={(exam) => setActiveExam(exam)}
                />
              </div>
            )}

            {/* VIEW 8: ADS MANAGER SIMULATOR */}
            {activeTab === 'simulator' && <AdsSimulator />}

            {/* VIEW 9: CALCULATORS & TOOLS */}
            {activeTab === 'tools' && <Calculators />}

            {/* VIEW 10: GLOSSARY */}
            {activeTab === 'glossary' && (
              <GlossaryView preselectedTerm={selectedGlossaryTerm} />
            )}
          </div>
        )}
      </main>

      {/* Mobile Bottom Navigation Bar */}
      <BottomNav
        activeTab={activeTab}
        setActiveTab={(tab) => {
          setActiveTab(tab);
          setCurrentLessonId(null);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />

      {/* Global Search Modal */}
      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onSelectLesson={handleSelectLesson}
        onSelectGlossary={(term) => {
          setSelectedGlossaryTerm(term);
          setActiveTab('glossary');
        }}
      />

      {/* Bookmarks Modal */}
      <BookmarksModal
        isOpen={isSavedOpen}
        onClose={() => setIsSavedOpen(false)}
        bookmarkedIds={bookmarkedLessons}
        onSelectLesson={handleSelectLesson}
        onRemoveBookmark={handleToggleBookmark}
      />

      {/* Quiz / Exam Modal */}
      <QuizModal
        exam={activeExam}
        isOpen={Boolean(activeExam)}
        onClose={() => setActiveExam(null)}
        onPassExam={handlePassExam}
      />
    </div>
  );
}
