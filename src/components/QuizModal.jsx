import React, { useState, useEffect, useMemo } from 'react';
import { X, CheckCircle2, AlertCircle, Award, RotateCcw, ArrowLeft, ArrowRight } from 'lucide-react';
import confetti from 'canvas-confetti';
import { prepareExam, gradeQuestion } from '../utils/quizEngine';

export default function QuizModal({
  exam,
  isOpen,
  onClose,
  passScore = 0.7,
  onCompleteQuiz,
  onQuestionAnswered,
}) {
  const [seed, setSeed] = useState(0);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [showResults, setShowResults] = useState(false);

  // Shuffle questions & options on every open or restart (P1.1)
  const preparedExam = useMemo(() => {
    if (!exam) return null;
    return prepareExam(exam);
  }, [exam, seed, isOpen]);

  useEffect(() => {
    if (isOpen) {
      setSelectedAnswers({});
      setCurrentIdx(0);
      setShowResults(false);
    }
  }, [isOpen, exam?.id]);

  if (!isOpen || !preparedExam || !preparedExam.questions?.length) return null;

  const currentQ = preparedExam.questions[currentIdx];
  const totalQuestions = preparedExam.questions.length;

  const handleSelectOption = (q, optId) => {
    if (selectedAnswers[q.id] !== undefined) return;
    const nextAnswers = { ...selectedAnswers, [q.id]: optId };
    setSelectedAnswers(nextAnswers);

    const isCorrect = gradeQuestion(q, optId);
    if (onQuestionAnswered) {
      onQuestionAnswered(q, preparedExam.id, isCorrect);
    }

    if (Object.keys(nextAnswers).length === totalQuestions) {
      let correctCount = 0;
      preparedExam.questions.forEach((item) => {
        if (gradeQuestion(item, nextAnswers[item.id])) correctCount++;
      });
      const pct = Math.round((correctCount / totalQuestions) * 100);
      if (pct >= passScore * 100) {
        try {
          confetti({ particleCount: 90, spread: 70, origin: { y: 0.6 } });
        } catch {}
      }
      if (onCompleteQuiz) onCompleteQuiz(preparedExam.id, pct);
    }
  };

  const handleRestart = () => {
    setSelectedAnswers({});
    setCurrentIdx(0);
    setShowResults(false);
    setSeed((s) => s + 1);
  };

  let correctCount = 0;
  preparedExam.questions.forEach((q) => {
    if (gradeQuestion(q, selectedAnswers[q.id])) correctCount++;
  });
  const scorePercent = Math.round((correctCount / totalQuestions) * 100);
  const passed = scorePercent >= passScore * 100;
  const selectedOptId = selectedAnswers[currentQ.id];
  const isAnswered = selectedOptId !== undefined;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md anim-enter">
      <div
        className="w-full max-w-2xl bg-[#141418] border border-[#2A2A35] rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-4 border-b border-[#242430] flex items-center justify-between">
          <div className="flex items-center gap-2 min-w-0">
            <span className="p-1.5 rounded-lg bg-[#F59E0B]/15 text-[#F59E0B] shrink-0">
              <Award className="w-4 h-4" />
            </span>
            <h3 className="font-extrabold text-sm text-white truncate font-heading">
              {preparedExam.title}
            </h3>
          </div>
          <button onClick={onClose} aria-label="إغلاق" className="p-1.5 rounded-lg text-[#A1A1AA] hover:text-white bg-[#1D1D24] cursor-pointer">
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 overflow-y-auto flex-1 space-y-5">
          {!showResults ? (
            <>
              <div className="flex items-center justify-between text-xs text-[#A1A1AA]">
                <span>السؤال {currentIdx + 1} من {totalQuestions}</span>
                <span className="font-latin font-bold text-[#F59E0B]">
                  {Math.round(((currentIdx + 1) / totalQuestions) * 100)}%
                </span>
              </div>
              <div className="w-full h-1.5 bg-[#1F1F26] rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#F59E0B] transition-all duration-300"
                  style={{ width: `${((currentIdx + 1) / totalQuestions) * 100}%` }}
                />
              </div>

              <h4 className="font-extrabold text-base text-white leading-relaxed pt-1">
                {currentQ.question}
              </h4>

              {/* Shuffled Options (P1.1) */}
              <div className="space-y-2.5">
                {currentQ.options.map((opt, idx) => {
                  const isSelected = selectedOptId === opt.id;
                  const isCorrectOpt = opt.id === currentQ.correct_id;

                  let btnStyle = 'border-[#272732] bg-[#1A1A22] hover:border-[#F59E0B]/50 text-white';
                  if (isAnswered) {
                    if (isCorrectOpt) {
                      btnStyle = 'border-[#10B981] bg-[#10B981]/15 text-[#10B981] font-bold';
                    } else if (isSelected) {
                      btnStyle = 'border-[#EF4444] bg-[#EF4444]/15 text-[#EF4444]';
                    } else {
                      btnStyle = 'border-[#24242E] bg-[#141418] text-[#A1A1AA]';
                    }
                  }

                  const optExp = currentQ.option_explanations?.[opt.id];

                  return (
                    <div key={opt.id} className="space-y-1">
                      <button
                        disabled={isAnswered}
                        onClick={() => handleSelectOption(currentQ, opt.id)}
                        className={`w-full text-right p-3.5 rounded-xl border text-xs sm:text-sm transition-all flex items-start justify-between gap-3 cursor-pointer ${btnStyle}`}
                      >
                        <div className="flex items-start gap-2.5">
                          <span className="w-5 h-5 rounded-md bg-black/40 flex items-center justify-center text-xs font-latin shrink-0 mt-0.5">
                            {String.fromCharCode(65 + idx)}
                          </span>
                          <span className="leading-relaxed">{opt.text}</span>
                        </div>
                        {isAnswered && isCorrectOpt && <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />}
                        {isAnswered && isSelected && !isCorrectOpt && <AlertCircle className="w-4 h-4 text-[#EF4444] shrink-0 mt-0.5" />}
                      </button>

                      {/* P1.2 Show why each option is right or wrong */}
                      {isAnswered && optExp && (
                        <div className={`text-[11px] px-3 py-1.5 rounded-lg ${isCorrectOpt ? 'text-[#10B981] bg-[#10B981]/5' : 'text-[#A1A1AA] bg-[#101014]'}`}>
                          <span className="font-bold">{String.fromCharCode(65 + idx)}: </span>
                          {optExp}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {isAnswered && (
                <div className="p-4 rounded-xl bg-[#181820] border border-[#F59E0B]/30 text-xs text-[#D4D4D8] leading-relaxed">
                  <span className="font-bold text-[#F59E0B] block mb-1">💡 الخلاصة:</span>
                  {currentQ.explanation}
                </div>
              )}
            </>
          ) : (
            <div className="py-6 text-center space-y-4">
              <div className={`w-20 h-20 rounded-full mx-auto flex items-center justify-center border-4 ${
                passed ? 'border-[#10B981] bg-[#10B981]/10 text-[#10B981]' : 'border-[#F59E0B] bg-[#F59E0B]/10 text-[#F59E0B]'
              }`}>
                <span className="font-latin text-2xl font-extrabold">{scorePercent}%</span>
              </div>
              <div>
                <h4 className="text-xl font-extrabold text-white font-heading">
                  {passed ? 'مبروك! اجتزت الامتحان بنجاح 🎉' : 'يحتاج مراجعة (أقل من النسبة المطلوبة)'}
                </h4>
                <p className="text-xs text-[#A1A1AA] mt-1">
                  أجبت بشكل صحيح على {correctCount} من أصل {totalQuestions} أسئلة. الأسئلة الخاطئة أُضيفت تلقائياً لطابور المراجعة المتباعدة (1 ثم 3 ثم 7 أيام).
                </p>
              </div>
              <div className="pt-4 flex justify-center gap-3">
                <button
                  onClick={handleRestart}
                  className="px-4 py-2.5 rounded-xl bg-[#1E1E26] hover:bg-[#282834] text-xs font-bold text-white flex items-center gap-2 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>إعادة بترتيب عشوائي جديد</span>
                </button>
                <button
                  onClick={onClose}
                  className="px-5 py-2.5 rounded-xl bg-[#F59E0B] text-xs font-black text-black cursor-pointer"
                >
                  متابعة المذاكرة
                </button>
              </div>
            </div>
          )}
        </div>

        {!showResults && (
          <div className="p-3.5 border-t border-[#242430] bg-[#101014] flex items-center justify-between">
            <button
              disabled={currentIdx === 0}
              onClick={() => setCurrentIdx(currentIdx - 1)}
              className="px-3 py-1.5 rounded-lg bg-[#181820] border border-[#272732] text-xs text-[#A1A1AA] disabled:opacity-30 flex items-center gap-1.5 cursor-pointer"
            >
              <ArrowRight className="w-3.5 h-3.5" />
              <span>السابق</span>
            </button>

            {currentIdx < totalQuestions - 1 ? (
              <button
                disabled={!isAnswered}
                onClick={() => setCurrentIdx(currentIdx + 1)}
                className="px-4 py-1.5 rounded-lg bg-[#F59E0B] text-black text-xs font-extrabold disabled:opacity-30 flex items-center gap-1.5 cursor-pointer"
              >
                <span>التالي</span>
                <ArrowLeft className="w-3.5 h-3.5" />
              </button>
            ) : (
              <button
                disabled={Object.keys(selectedAnswers).length < totalQuestions}
                onClick={() => setShowResults(true)}
                className="px-4 py-1.5 rounded-lg bg-[#10B981] text-black text-xs font-black disabled:opacity-30 cursor-pointer"
              >
                عرض النتيجة النهائية
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
