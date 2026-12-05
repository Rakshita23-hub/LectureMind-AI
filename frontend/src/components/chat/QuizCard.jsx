import { useState } from "react";
import { CheckCircle2, XCircle, Trophy, ArrowRight, RotateCcw } from "lucide-react";

export default function QuizCard({ quiz, onReset }) {
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);

  if (!quiz || quiz.length === 0) {
    return null;
  }

  const question = quiz[current];

  const handleSubmit = () => {
    if (!selected) return;
    if (selected === question.answer) {
      setScore((prev) => prev + 1);
    }
    setSubmitted(true);
  };

  const handleNext = () => {
    setSelected("");
    setSubmitted(false);
    if (current < quiz.length - 1) {
      setCurrent((prev) => prev + 1);
    }
  };

  const handleRestart = () => {
    setCurrent(0);
    setSelected("");
    setSubmitted(false);
    setScore(0);
    if (onReset) onReset();
  };

  const finished = current === quiz.length - 1 && submitted;

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-md my-4 space-y-6">
      {/* Quiz Header */}
      <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
        <div>
          <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Trophy size={18} className="text-purple-600 dark:text-purple-400" />
            Lecture AI Quiz
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Question {current + 1} of {quiz.length}
          </p>
        </div>

        <span className="px-3 py-1 rounded-full text-xs font-extrabold bg-purple-100 dark:bg-purple-950 text-purple-700 dark:text-purple-300">
          Score: {score} / {quiz.length}
        </span>
      </div>

      {!finished ? (
        <div className="space-y-4">
          <h4 className="text-sm font-bold text-slate-900 dark:text-white leading-snug">
            {question.question}
          </h4>

          <div className="space-y-2.5">
            {question.options?.map((option, idx) => {
              const isSelected = selected === option;
              const isCorrectOption = option === question.answer;

              let optionStyle = "border-slate-200 dark:border-slate-800 hover:border-purple-500 bg-slate-50 dark:bg-slate-950";
              if (submitted) {
                if (isCorrectOption) {
                  optionStyle = "border-emerald-500 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 font-semibold";
                } else if (isSelected && !isCorrectOption) {
                  optionStyle = "border-rose-500 bg-rose-500/10 text-rose-700 dark:text-rose-300 font-semibold";
                }
              } else if (isSelected) {
                optionStyle = "border-purple-600 bg-purple-500/10 text-purple-900 dark:text-purple-100 font-semibold ring-2 ring-purple-600/30";
              }

              return (
                <label
                  key={idx}
                  className={`flex items-center gap-3 p-3.5 rounded-2xl border cursor-pointer text-xs transition ${optionStyle}`}
                >
                  <input
                    type="radio"
                    name="quiz_option"
                    value={option}
                    checked={isSelected}
                    disabled={submitted}
                    onChange={(e) => setSelected(e.target.value)}
                    className="w-4 h-4 text-purple-600 focus:ring-purple-500 cursor-pointer"
                  />
                  <span className="flex-1">{option}</span>
                </label>
              );
            })}
          </div>

          {!submitted ? (
            <button
              onClick={handleSubmit}
              disabled={!selected}
              className="mt-4 px-6 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-700 active:bg-purple-800 text-white font-semibold text-xs shadow-md shadow-purple-600/20 transition disabled:opacity-50"
            >
              Submit Answer
            </button>
          ) : (
            <div className="mt-4 p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold">
                {selected === question.answer ? (
                  <span className="flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400">
                    <CheckCircle2 size={16} /> Correct Answer!
                  </span>
                ) : (
                  <span className="flex items-center gap-1.5 text-rose-600 dark:text-rose-400">
                    <XCircle size={16} /> Incorrect
                  </span>
                )}
              </div>

              <p className="text-xs text-slate-600 dark:text-slate-300">
                <strong>Correct Answer:</strong> {question.answer}
              </p>
              {question.explanation && (
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  <strong>Explanation:</strong> {question.explanation}
                </p>
              )}

              <div className="pt-2">
                <button
                  onClick={handleNext}
                  className="px-5 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-semibold text-xs shadow-md transition flex items-center gap-1.5"
                >
                  <span>Next Question</span>
                  <ArrowRight size={14} />
                </button>
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="text-center py-6 space-y-4">
          <div className="w-16 h-16 rounded-full bg-purple-500/20 text-purple-600 dark:text-purple-400 flex items-center justify-center mx-auto shadow-inner">
            <Trophy size={32} />
          </div>

          <h3 className="text-lg font-bold text-slate-900 dark:text-white">
            Quiz Completed! 🎉
          </h3>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            You scored <strong className="text-purple-600 dark:text-purple-400">{score}</strong> out of <strong>{quiz.length}</strong> questions ({Math.round((score / quiz.length) * 100)}%).
          </p>

          <button
            onClick={handleRestart}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-semibold text-xs transition shadow-md"
          >
            <RotateCcw size={14} />
            <span>Retake Quiz</span>
          </button>
        </div>
      )}
    </div>
  );
}