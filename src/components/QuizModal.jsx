import React, { useState } from 'react';
import { X, CheckCircle2, AlertCircle, Award, RotateCcw, ArrowLeft, ArrowRight, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function QuizModal({ exam, isOpen, onClose, onPassExam }) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [showResults, setShowResults] = useState(false);

  if (!isOpen || !exam) return null;

  const currentQ = exam.questions[currentIdx];
  const totalQuestions = exam.questions.length;

  const handleSelectOption = (qId, optionIdx) => {
    if (selectedAnswers[qId] !== undefined) return; // prevent changing after answered
    const nextAnswers = { ...selectedAnswers, [qId]: optionIdx };
    setSelectedAnswers(nextAnswers);

    // If answer is correct and it's the last question
    const isCorrect = optionIdx === currentQ.correctIndex;
    if (Object.keys(nextAnswers).length === totalQuestions) {
      // Calculate score
      let score = 0;
      exam.questions.forEach((q) => {
        if (nextAnswers[q.id] === q.correctIndex) score++;
      });
      const pct = (score / totalQuestions) * 100;
      if (pct >= 70) {
        try {
          confetti({
            particleCount: 100,
            spread: 70,
            origin: { y: 0.6 }
          });
        } catch (e) {}
        if (onPassExam) onPassExam(exam.id, pct);
      }
    }
  };

  const handleFinish = () => {
    setShowResults(true);
  };

  const handleRestart = () => {
    setSelectedAnswers({});
    setCurrentIdx(0);
    setShowResults(false);
  };

  // Calculate score
  let correctCount = 0;
  exam.questions.forEach((q) => {
    if (selectedAnswers[q.id] === q.correctIndex) correctCount++;
  });
  const scorePercent = Math.round((correctCount / totalQuestions) * 100);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
      <div 
        className="w-full max-w-xl bg-[#141417] border border-[#27272A] rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="p-4 border-b border-[#24242A] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-[#F59E0B]/10 text-[#F59E0B]">
              <Award className="w-4 h-4" />
            </span>
            <h3 className="font-extrabold text-sm text-white line-clamp-1">
              {exam.title}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#71717A] hover:text-white hover:bg-[#202026] transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-5 overflow-y-auto flex-1 space-y-5">
          {!showResults ? (
            <>
              {/* Progress and indicator */}
              <div className="flex items-center justify-between text-xs text-[#71717A]">
                <span>السؤال {currentIdx + 1} من {totalQuestions}</span>
                <span className="font-latin font-bold text-[#F59E0B]">
                  {Math.round(((currentIdx + 1) / totalQuestions) * 100)}%
                </span>
              </div>
              <div className="w-full h-1.5 bg-[#1F1F24] rounded-full overflow-hidden">
                <div 
                  className="h-full bg-[#F59E0B] transition-all duration-300"
                  style={{ width: `${((currentIdx + 1) / totalQuestions) * 100}%` }}
                />
              </div>

              {/* Question text */}
              <div className="pt-2">
                <h4 className="font-extrabold text-base text-white leading-relaxed">
                  {currentQ.question}
                </h4>
              </div>

              {/* Options List */}
              <div className="space-y-2.5 pt-2">
                {currentQ.options.map((opt, idx) => {
                  const isSelected = selectedAnswers[currentQ.id] === idx;
                  const isAnswered = selectedAnswers[currentQ.id] !== undefined;
                  const isCorrect = idx === currentQ.correctIndex;

                  let btnStyle = 'border-[#27272A] bg-[#1A1A20] hover:border-[#3F3F4A] text-white';
                  if (isAnswered) {
                    if (isCorrect) {
                      btnStyle = 'border-[#10B981] bg-[#10B981]/15 text-[#10B981] font-bold';
                    } else if (isSelected) {
                      btnStyle = 'border-[#EF4444] bg-[#EF4444]/15 text-[#EF4444]';
                    } else {
                      btnStyle = 'border-[#24242A] bg-[#141418] text-[#52525B] opacity-60';
                    }
                  }

                  return (
                    <button
                      key={idx}
                      disabled={isAnswered}
                      onClick={() => handleSelectOption(currentQ.id, idx)}
                      className={`w-full text-right p-3.5 rounded-xl border text-xs sm:text-sm transition-all flex items-start justify-between gap-3 ${btnStyle}`}
                    >
                      <div className="flex items-start gap-2.5">
                        <span className="w-5 h-5 rounded-md bg-black/40 flex items-center justify-center text-xs font-latin shrink-0 mt-0.5">
                          {String.fromCharCode(65 + idx)}
                        </span>
                        <span>{opt}</span>
                      </div>
                      {isAnswered && isCorrect && <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />}
                    </button>
                  );
                })}
              </div>

              {/* Explanation Box after answer */}
              {selectedAnswers[currentQ.id] !== undefined && (
                <div className="p-3.5 rounded-xl bg-[#18181D] border border-[#27272A] text-xs text-[#A1A1AA] leading-relaxed animate-in fade-in duration-150">
                  <span className="font-bold text-[#F59E0B] block mb-1">💡 تفسير الإجابة:</span>
                  {currentQ.explanation}
                </div>
              )}
            </>
          ) : (
            /* Results Screen */
            <div className="py-6 text-center space-y-4">
              <div className={`w-20 h-20 rounded-full mx-auto flex items-center justify-center border-4 ${
                scorePercent >= 70 ? 'border-[#10B981] bg-[#10B981]/10 text-[#10B981]' : 'border-[#EF4444] bg-[#EF4444]/10 text-[#EF4444]'
              }`}>
                <span className="font-latin text-2xl font-extrabold">{scorePercent}%</span>
              </div>

              <div>
                <h4 className="text-xl font-extrabold text-white">
                  {scorePercent >= 70 ? 'مبروك! اجتزت الامتحان بنجاح 🎉' : 'حاول مرة أخرى لتحسين نتيجتك'}
                </h4>
                <p className="text-xs text-[#A1A1AA] mt-1">
                  أجبت بشكل صحيح على {correctCount} من أصل {totalQuestions} أسئلة.
                </p>
              </div>

              <div className="pt-4 flex justify-center gap-3">
                <button
                  onClick={handleRestart}
                  className="px-4 py-2 rounded-xl bg-[#1E1E24] hover:bg-[#282832] text-xs font-bold text-white flex items-center gap-2"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  إعادة المحاولة
                </button>
                <button
                  onClick={onClose}
                  className="px-5 py-2 rounded-xl bg-[#F59E0B] hover:bg-[#D97706] text-xs font-extrabold text-black"
                >
                  إتمام ومتابعة الدراسة
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer (Next/Prev) */}
        {!showResults && (
          <div className="p-3.5 border-t border-[#24242A] bg-[#111114] flex items-center justify-between">
            <button
              disabled={currentIdx === 0}
              onClick={() => setCurrentIdx(currentIdx - 1)}
              className="px-3 py-1.5 rounded-lg bg-[#18181D] border border-[#27272A] text-xs text-[#A1A1AA] disabled:opacity-30 flex items-center gap-1.5"
            >
              <ArrowRight className="w-3.5 h-3.5" />
              السابق
            </button>

            {currentIdx < totalQuestions - 1 ? (
              <button
                disabled={selectedAnswers[currentQ.id] === undefined}
                onClick={() => setCurrentIdx(currentIdx + 1)}
                className="px-4 py-1.5 rounded-lg bg-[#F59E0B] text-black text-xs font-extrabold disabled:opacity-30 flex items-center gap-1.5"
              >
                التالي
                <ArrowLeft className="w-3.5 h-3.5" />
              </button>
            ) : (
              <button
                disabled={Object.keys(selectedAnswers).length < totalQuestions}
                onClick={handleFinish}
                className="px-4 py-1.5 rounded-lg bg-[#10B981] text-white text-xs font-extrabold disabled:opacity-30"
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
