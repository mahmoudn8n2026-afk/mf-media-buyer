import coursesData from '../data/courses.json';
import quizzesData from '../data/quizzes.json';
import studyPlanData from '../data/studyplan.json';
import diagnosticsData from '../data/diagnostics.json';
import formulasData from '../data/formulas.json';
import checklistsData from '../data/checklists.json';
import glossaryData from '../data/glossary.json';
import mapTreeData from '../data/mapTree.json';

export const COURSES = coursesData;
export const QUIZZES = quizzesData;
export const STUDY_PLAN = studyPlanData;
export const DIAGNOSTICS = diagnosticsData;
export const FORMULAS = formulasData;
export const CHECKLISTS = checklistsData;
export const GLOSSARY = glossaryData;
export const MAP_TREE = mapTreeData;

export const FLAT_LESSONS = [];
export const LESSON_BY_ID = {};
export const COURSE_BY_ID = {};

let globalIdx = 0;
for (const course of COURSES) {
  COURSE_BY_ID[course.id] = course;
  for (const stage of course.stages) {
    for (const lesson of stage.lessons) {
      globalIdx += 1;
      const entry = {
        ...lesson,
        globalIndex: globalIdx,
        courseId: course.id,
        courseTitle: course.title,
        stageId: stage.id,
        stageNumber: stage.number,
        stageTitle: stage.title,
        stageExamId: stage.examId,
      };
      FLAT_LESSONS.push(entry);
      LESSON_BY_ID[lesson.id] = entry;
    }
  }
}

export const TOTAL_LESSONS_COUNT = FLAT_LESSONS.length;
export const TOTAL_ESTIMATED_MINUTES = FLAT_LESSONS.reduce(
  (sum, l) => sum + (Number(l.durationMinutes) || 15),
  0
);
export const TOTAL_QUESTIONS_COUNT = Object.values(QUIZZES).reduce(
  (sum, q) => sum + ((q.questions && q.questions.length) || 0),
  0
);

export function getPrevNextLesson(lessonId) {
  const idx = FLAT_LESSONS.findIndex((l) => l.id === lessonId);
  if (idx < 0) return { prev: null, next: null };
  return {
    prev: idx > 0 ? FLAT_LESSONS[idx - 1] : null,
    next: idx < FLAT_LESSONS.length - 1 ? FLAT_LESSONS[idx + 1] : null,
  };
}
