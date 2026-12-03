import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import BottomNav from './components/BottomNav';
import Breadcrumbs from './components/Breadcrumbs';
import StartHereModal from './components/StartHereModal';
import SettingsModal from './components/SettingsModal';
import DashboardHome from './components/DashboardHome';
import TodayStudyView from './components/TodayStudyView';
import InteractiveMapView from './components/InteractiveMapView';
import DiagnosticTreesView from './components/DiagnosticTreesView';
import FormulaSheetView from './components/FormulaSheetView';
import ChecklistsView from './components/ChecklistsView';
import CampaignLogView from './components/CampaignLogView';
import CourseCurriculum from './components/CourseCurriculum';
import LessonViewer from './components/LessonViewer';
import AdsSimulator from './components/AdsSimulator';
import PlatformsHub from './components/PlatformsHub';
import VisualDiagramsStudio from './components/VisualDiagramsStudio';
import ExpertMindsets from './components/ExpertMindsets';
import GlossaryView from './components/GlossaryView';
import SearchModal from './components/SearchModal';
import BookmarksModal from './components/BookmarksModal';
import QuizModal from './components/QuizModal';

import {
  COURSES,
  COURSE_BY_ID,
  LESSON_BY_ID,
  QUIZZES,
  TOTAL_LESSONS_COUNT,
  getPrevNextLesson,
} from './utils/catalog';
import { getRiyadhToday, getRiyadhWeekKey } from './utils/dateRiyadh';
import {
  getDefaultState,
  loadAppState,
  saveAppState,
} from './utils/storage';
import {
  getLessonStatus,
  updateSpacedRepetition,
  getDueReviewItems,
} from './utils/quizEngine';

const TAB_LABELS = {
  home: 'الرئيسية',
  today: 'اليوم',
  map: 'الخريطة',
  courses: 'الكورسات',
  diagnostics: 'أشجار التشخيص',
  formulas: 'شيت المعادلات',
  checklists: 'التشيك ليست',
  log: 'سجل الحملات والملاحظات',
  platforms: 'المنصات الخمس',
  diagrams: 'الديجرامات',
  mindset: 'عقلية الخبراء',
  simulator: 'محاكي Meta',
  glossary: 'القاموس',
};

export default function App() {
  const [state, setState] = useState(getDefaultState);
  const [isLoaded, setIsLoaded] = useState(false);

  const [activeTab, setActiveTab] = useState('home');
  const [currentCourseId, setCurrentCourseId] = useState('instinct');
  const [currentLessonId, setCurrentLessonId] = useState(null);
  const [restoreScrollY, setRestoreScrollY] = useState(0);

  // Modals
  const [showStartHere, setShowStartHere] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isSavedOpen, setIsSavedOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [activeExam, setActiveExam] = useState(null);
  const [selectedGlossaryTerm, setSelectedGlossaryTerm] = useState(null);

  // Load persisted state from IndexedDB on mount
  useEffect(() => {
    loadAppState().then((loaded) => {
      setState(loaded);
      setIsLoaded(true);
      if (!loaded.onboardingDone) {
        setShowStartHere(true);
      }
    });
  }, []);

  // Save state changes to IndexedDB + apply global font size
  useEffect(() => {
    if (isLoaded) {
      saveAppState(state);
    }
    document.documentElement.setAttribute('data-font-size', state.fontSize || 'medium');
  }, [state, isLoaded]);

  // Global Ctrl+K shortcut for search
  useEffect(() => {
    const onKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsSearchOpen(true);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const updateState = (updater) => {
    setState((prev) => {
      const next = typeof updater === 'function' ? updater(prev) : { ...prev, ...updater };
      return next;
    });
  };

  const today = getRiyadhToday();

  const markStudyDay = (prevState) => {
    const set = new Set(prevState.studyDates || []);
    set.add(today);
    return Array.from(set);
  };

  const handleSelectLesson = (courseId, lessonId, initialY = 0) => {
    const lessonObj = LESSON_BY_ID[lessonId];
    const resolvedCourseId = lessonObj?.courseId || courseId || 'instinct';
    setCurrentCourseId(resolvedCourseId);
    setCurrentLessonId(lessonId);
    setRestoreScrollY(initialY);
    setActiveTab('courses');

    if (lessonObj) {
      updateState((prev) => {
        const started = prev.startedLessons.includes(lessonId)
          ? prev.startedLessons
          : [...prev.startedLessons, lessonId];
        const filteredActivity = (prev.recentActivity || []).filter((a) => a.id !== lessonId);
        const nextActivity = [
          { type: 'lesson', id: lessonId, lessonId, courseId: resolvedCourseId, title: lessonObj.title, timestamp: Date.now() },
          ...filteredActivity,
        ].slice(0, 10);

        return {
          ...prev,
          startedLessons: started,
          recentActivity: nextActivity,
          lastPosition: { type: 'lesson', courseId: resolvedCourseId, lessonId, scrollY: initialY, timestamp: Date.now() },
          studyDates: markStudyDay(prev),
        };
      });
    }
  };

  const handleSaveScroll = (courseId, lessonId, scrollY) => {
    updateState((prev) => ({
      ...prev,
      lastPosition: { type: 'lesson', courseId, lessonId, scrollY, timestamp: Date.now() },
    }));
  };

  const handleToggleComplete = (lessonId) => {
    updateState((prev) => {
      const exists = prev.completedLessons.includes(lessonId);
      const completed = exists
        ? prev.completedLessons.filter((id) => id !== lessonId)
        : [...prev.completedLessons, lessonId];
      return {
        ...prev,
        completedLessons: completed,
        studyDates: markStudyDay(prev),
      };
    });
  };

  const handleToggleBookmark = (lessonId) => {
    updateState((prev) => ({
      ...prev,
      bookmarkedLessons: prev.bookmarkedLessons.includes(lessonId)
        ? prev.bookmarkedLessons.filter((id) => id !== lessonId)
        : [...prev.bookmarkedLessons, lessonId],
    }));
  };

  const handleQuestionAnswered = (question, examId, isCorrect) => {
    updateState((prev) => ({
      ...prev,
      spacedQueue: updateSpacedRepetition(prev.spacedQueue, question, examId, isCorrect, today),
      studyDates: markStudyDay(prev),
    }));
  };

  const handleCompleteQuiz = (examId, pct) => {
    const passThreshold = (state.passScore || 0.7) * 100;
    updateState((prev) => {
      const prevBest = prev.examScores?.[examId] || 0;
      const nextScores = { ...prev.examScores, [examId]: Math.max(prevBest, pct) };
      const passedExams =
        pct >= passThreshold && !prev.passedExams.includes(examId)
          ? [...prev.passedExams, examId]
          : prev.passedExams;
      return {
        ...prev,
        examScores: nextScores,
        passedExams,
        studyDates: markStudyDay(prev),
      };
    });
  };

  const handleStartSpacedReview = () => {
    const due = getDueReviewItems(state.spacedQueue, today);
    if (!due.length) return;
    // Build dynamic review exam from due question IDs across all quizzes
    const allQuestionsById = {};
    Object.values(QUIZZES).forEach((qz) => {
      (qz.questions || []).forEach((q) => {
        allQuestionsById[q.id] = { ...q, sourceExamId: qz.id };
      });
    });
    const questions = due
      .map((item) => allQuestionsById[item.questionId])
      .filter(Boolean);
    if (!questions.length) return;
    setActiveExam({
      id: `spaced-review-${today}`,
      title: `مراجعة التكرار المتباعد اليوم (${questions.length} أسئلة)`,
      topic: 'مراجعة الأخطاء',
      questions,
    });
  };

  // Compute global done progress dynamically (P0.3 & P1.4)
  let doneLessonsCount = 0;
  COURSES.forEach((c) => {
    c.stages.forEach((s) => {
      s.lessons.forEach((l) => {
        const st = getLessonStatus({
          lesson: l,
          startedLessons: state.startedLessons,
          completedLessons: state.completedLessons,
          examScores: state.examScores,
          spacedQueue: state.spacedQueue,
          todayRiyadh: today,
          passScore: state.passScore || 0.7,
        });
        if (st === 'done') doneLessonsCount++;
      });
    });
  });
  const totalProgressPercent = TOTAL_LESSONS_COUNT > 0
    ? Math.round((doneLessonsCount / TOTAL_LESSONS_COUNT) * 100)
    : 0;

  const currentCourse = COURSE_BY_ID[currentCourseId] || COURSES[0];
  const currentLessonObj = currentLessonId ? LESSON_BY_ID[currentLessonId] : null;
  const currentStageObj = currentLessonObj
    ? currentCourse?.stages.find((s) => s.id === currentLessonObj.stageId)
    : null;
  const { prev: prevLesson, next: nextLesson } = currentLessonId
    ? getPrevNextLesson(currentLessonId)
    : { prev: null, next: null };

  const navigateTab = (tab) => {
    setActiveTab(tab);
    setCurrentLessonId(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#09090B] text-[#F4F4F5] flex flex-col font-sans selection:bg-[#F59E0B] selection:text-black">
      <Navbar
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenSaved={() => setIsSavedOpen(true)}
        onOpenSettings={() => setIsSettingsOpen(true)}
        onOpenStartHere={() => setShowStartHere(true)}
        progressPercent={totalProgressPercent}
        activeTab={activeTab}
        setActiveTab={navigateTab}
      />

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 py-5 md:py-7 mb-20 md:mb-10">
        {/* Global Breadcrumbs on every inner view (P0.7) */}
        {(activeTab !== 'home' || currentLessonObj) && (
          <Breadcrumbs
            onNavigateHome={() => navigateTab('home')}
            onBack={() => {
              if (currentLessonObj) setCurrentLessonId(null);
              else navigateTab('home');
            }}
            items={
              currentLessonObj
                ? [
                    { label: currentCourse.title, onClick: () => setCurrentLessonId(null) },
                    { label: `مرحلة ${currentStageObj?.number || 1}` },
                    { label: currentLessonObj.title },
                  ]
                : [{ label: TAB_LABELS[activeTab] || activeTab }]
            }
          />
        )}

        {currentLessonObj && currentStageObj ? (
          <LessonViewer
            key={currentLessonObj.id}
            course={currentCourse}
            stage={currentStageObj}
            lesson={currentLessonObj}
            status={getLessonStatus({
              lesson: currentLessonObj,
              startedLessons: state.startedLessons,
              completedLessons: state.completedLessons,
              examScores: state.examScores,
              spacedQueue: state.spacedQueue,
              todayRiyadh: today,
              passScore: state.passScore || 0.7,
            })}
            isCompleted={state.completedLessons.includes(currentLessonObj.id)}
            isBookmarked={state.bookmarkedLessons.includes(currentLessonObj.id)}
            passScore={state.passScore || 0.7}
            examScores={state.examScores}
            initialScrollY={restoreScrollY}
            onSaveScroll={handleSaveScroll}
            onToggleComplete={handleToggleComplete}
            onToggleBookmark={handleToggleBookmark}
            onPrevLesson={
              prevLesson
                ? () => handleSelectLesson(prevLesson.courseId, prevLesson.id, 0)
                : null
            }
            onNextLesson={
              nextLesson
                ? () => handleSelectLesson(nextLesson.courseId, nextLesson.id, 0)
                : null
            }
            onOpenExam={(exam) => setActiveExam(exam)}
            onBackToCourse={() => setCurrentLessonId(null)}
          />
        ) : (
          <div key={activeTab}>
            {activeTab === 'home' && (
              <DashboardHome
                state={state}
                onResumeLastPosition={() => {
                  const lp = state.lastPosition;
                  if (lp && lp.lessonId && LESSON_BY_ID[lp.lessonId]) {
                    handleSelectLesson(lp.courseId, lp.lessonId, lp.scrollY || 0);
                  } else {
                    navigateTab('today');
                  }
                }}
                onOpenToday={() => navigateTab('today')}
                onSelectLesson={(cId, lId) => handleSelectLesson(cId, lId, 0)}
                onStartSpacedReview={handleStartSpacedReview}
                onNavigateTab={navigateTab}
              />
            )}

            {activeTab === 'today' && (
              <TodayStudyView
                state={state}
                onToggleLecture={(lecId) =>
                  updateState((prev) => ({
                    ...prev,
                    checkedLectures: {
                      ...prev.checkedLectures,
                      [lecId]: !prev.checkedLectures?.[lecId],
                    },
                    studyDates: markStudyDay(prev),
                  }))
                }
                onSelectLesson={(cId, lId) => handleSelectLesson(cId, lId, 0)}
                onOpenExam={(exam) => exam && setActiveExam(exam)}
                onCompleteDay={(dayNum) =>
                  updateState((prev) => ({
                    ...prev,
                    completedDays: prev.completedDays.includes(dayNum)
                      ? prev.completedDays
                      : [...prev.completedDays, dayNum],
                    studyDates: markStudyDay(prev),
                  }))
                }
                onRedistributeBuffer={({ bufferDayNum, assignedToBuffer, reassignedAwayIds, newStartDate }) =>
                  updateState((prev) => ({
                    ...prev,
                    startDate: newStartDate || prev.startDate,
                    bufferAssignments: {
                      ...prev.bufferAssignments,
                      [bufferDayNum]: assignedToBuffer,
                    },
                    reassignedAwayIds: Array.from(
                      new Set([...(prev.reassignedAwayIds || []), ...reassignedAwayIds])
                    ),
                  }))
                }
                onShiftSchedule={(newStartDate) =>
                  updateState((prev) => ({ ...prev, startDate: newStartDate }))
                }
                onAddFutureLecture={(lec) =>
                  updateState((prev) => ({
                    ...prev,
                    userFutureLectures: [...(prev.userFutureLectures || []), lec],
                  }))
                }
                onOpenCampaignLog={() => navigateTab('log')}
              />
            )}

            {activeTab === 'map' && (
              <InteractiveMapView
                state={state}
                onSelectLesson={(cId, lId) => handleSelectLesson(cId, lId, 0)}
                onOpenFormulaSheet={() => navigateTab('formulas')}
              />
            )}

            {activeTab === 'diagnostics' && (
              <DiagnosticTreesView
                onSelectLesson={(cId, lId) => handleSelectLesson(cId, lId, 0)}
                onSaveDiagnosis={(diag) =>
                  updateState((prev) => ({
                    ...prev,
                    campaigns: [
                      {
                        id: `diag-log-${Date.now()}`,
                        date: today,
                        name: `تشخيص: ${diag.treeTitle}`,
                        platform: 'Diagnostic',
                        isDiagnosis: true,
                        decision: diag.action,
                        notes: diag.recommendation,
                      },
                      ...(prev.campaigns || []),
                    ],
                  }))
                }
              />
            )}

            {activeTab === 'formulas' && (
              <FormulaSheetView
                onSelectLesson={(cId, lId) => handleSelectLesson(cId, lId, 0)}
              />
            )}

            {activeTab === 'checklists' && (
              <ChecklistsView
                state={state}
                onToggleChecklistItem={(clId, itemId, resetCycle) =>
                  updateState((prev) => {
                    const weekKey = getRiyadhWeekKey(today);
                    const cs = { ...(prev.checklistStates || {}) };
                    if (resetCycle === 'daily') {
                      const prevItems = cs[clId]?.date === today ? cs[clId].items || {} : {};
                      cs[clId] = { date: today, items: { ...prevItems, [itemId]: !prevItems[itemId] } };
                    } else if (resetCycle === 'weekly') {
                      const prevItems = cs[clId]?.weekKey === weekKey ? cs[clId].items || {} : {};
                      cs[clId] = { weekKey, items: { ...prevItems, [itemId]: !prevItems[itemId] } };
                    } else {
                      const prevItems = cs[clId] || {};
                      cs[clId] = { ...prevItems, [itemId]: !prevItems[itemId] };
                    }
                    return { ...prev, checklistStates: cs };
                  })
                }
                onResetChecklist={(clId, resetCycle) =>
                  updateState((prev) => {
                    const weekKey = getRiyadhWeekKey(today);
                    const cs = { ...(prev.checklistStates || {}) };
                    if (resetCycle === 'daily') cs[clId] = { date: today, items: {} };
                    else if (resetCycle === 'weekly') cs[clId] = { weekKey, items: {} };
                    else cs[clId] = {};
                    return { ...prev, checklistStates: cs };
                  })
                }
              />
            )}

            {activeTab === 'log' && (
              <CampaignLogView
                state={state}
                onAddCampaign={(entry) =>
                  updateState((prev) => ({ ...prev, campaigns: [entry, ...(prev.campaigns || [])] }))
                }
                onUpdateCampaign={(entry) =>
                  updateState((prev) => ({
                    ...prev,
                    campaigns: (prev.campaigns || []).map((c) => (c.id === entry.id ? entry : c)),
                  }))
                }
                onDeleteCampaign={(id) =>
                  updateState((prev) => ({
                    ...prev,
                    campaigns: (prev.campaigns || []).filter((c) => c.id !== id),
                  }))
                }
                onAddNote={(n) =>
                  updateState((prev) => ({ ...prev, notes: [n, ...(prev.notes || [])] }))
                }
                onDeleteNote={(id) =>
                  updateState((prev) => ({
                    ...prev,
                    notes: (prev.notes || []).filter((n) => n.id !== id),
                  }))
                }
              />
            )}

            {activeTab === 'courses' && (
              <div className="space-y-6">
                <div className="flex bg-[#141418] p-1.5 rounded-2xl border border-[#26262E] overflow-x-auto gap-1.5">
                  {COURSES.map((c) => (
                    <button
                      key={c.id}
                      onClick={() => setCurrentCourseId(c.id)}
                      className={`flex-1 min-w-[140px] py-2.5 px-3 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                        currentCourseId === c.id
                          ? 'bg-[#F59E0B] text-black shadow-lg'
                          : 'text-[#A1A1AA] hover:text-white'
                      }`}
                    >
                      {c.title}
                    </button>
                  ))}
                </div>

                <CourseCurriculum
                  course={currentCourse}
                  state={state}
                  onSelectLesson={(cId, lId) => handleSelectLesson(cId, lId, 0)}
                  onOpenExam={(exam) => setActiveExam(exam)}
                />
              </div>
            )}

            {activeTab === 'platforms' && <PlatformsHub />}
            {activeTab === 'diagrams' && <VisualDiagramsStudio />}
            {activeTab === 'mindset' && <ExpertMindsets />}
            {activeTab === 'simulator' && <AdsSimulator />}
            {activeTab === 'glossary' && <GlossaryView preselectedTerm={selectedGlossaryTerm} />}
          </div>
        )}
      </main>

      <BottomNav activeTab={activeTab} setActiveTab={navigateTab} />

      <StartHereModal
        isOpen={showStartHere}
        startDate={state.startDate}
        allowClose={state.onboardingDone}
        onClose={() => setShowStartHere(false)}
        onStartDay1={(chosenDate) => {
          updateState({ onboardingDone: true, startDate: chosenDate });
          setShowStartHere(false);
          navigateTab('today');
        }}
      />

      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        state={state}
        onUpdateSettings={(partial) => updateState(partial)}
        onImportState={(newState) => setState(newState)}
      />

      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        state={state}
        onSelectLesson={(cId, lId) => handleSelectLesson(cId, lId, 0)}
        onSelectGlossary={(term) => {
          setSelectedGlossaryTerm(term);
          navigateTab('glossary');
        }}
        onOpenFormulaSheet={() => navigateTab('formulas')}
        onOpenExam={(qz) => setActiveExam(qz)}
        onOpenCampaignLog={() => navigateTab('log')}
      />

      <BookmarksModal
        isOpen={isSavedOpen}
        onClose={() => setIsSavedOpen(false)}
        bookmarkedIds={state.bookmarkedLessons}
        onSelectLesson={(cId, lId) => handleSelectLesson(cId, lId, 0)}
        onRemoveBookmark={handleToggleBookmark}
      />

      <QuizModal
        exam={activeExam}
        isOpen={Boolean(activeExam)}
        onClose={() => setActiveExam(null)}
        passScore={state.passScore || 0.7}
        onQuestionAnswered={handleQuestionAnswered}
        onCompleteQuiz={handleCompleteQuiz}
      />
    </div>
  );
}
