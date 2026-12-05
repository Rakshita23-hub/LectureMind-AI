import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { HelpCircle, Loader2, Sparkles, Video } from "lucide-react";
import toast from "react-hot-toast";

import { getLectures, getQuiz } from "../services/api";
import QuizCard from "../components/chat/QuizCard";

export default function QuizzesPage() {
  const [lectures, setLectures] = useState([]);
  const [selectedLectureId, setSelectedLectureId] = useState("");
  const [quizData, setQuizData] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function loadLectures() {
      try {
        const res = await getLectures();
        let list = [];
        if (Array.isArray(res)) list = res;
        else if (Array.isArray(res?.data?.lectures)) list = res.data.lectures;
        else if (Array.isArray(res?.lectures)) list = res.lectures;

        setLectures(list);
        if (list.length > 0) {
          setSelectedLectureId(list[0].id);
        }
      } catch (err) {
        console.error("Failed to load lectures:", err);
      }
    }
    loadLectures();
  }, []);

  const handleGenerateQuiz = async (idToUse) => {
    const targetId = idToUse || selectedLectureId;
    if (!targetId) {
      toast.error("Please select a lecture.");
      return;
    }

    try {
      setLoading(true);
      const res = await getQuiz(targetId);
      const qList = res.quiz || res.data?.quiz || res.legacy?.quiz || [];
      setQuizData(qList);
      toast.success("Interactive quiz generated!");
    } catch (err) {
      console.error("Quiz error:", err);
      toast.error("Failed to generate quiz.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
            <HelpCircle className="text-purple-600 dark:text-purple-400" />
            AI Interactive Quizzes ❓
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Test your understanding with AI-generated multiple choice questions from your lecture videos.
          </p>
        </div>
      </div>

      {/* Selector Bar */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-sm">
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <div className="w-10 h-10 rounded-xl bg-purple-500/10 text-purple-600 dark:text-purple-400 flex items-center justify-center shrink-0">
            <Video size={20} />
          </div>
          <div className="w-full sm:w-80">
            <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1">
              Select Lecture
            </label>
            <select
              value={selectedLectureId}
              onChange={(e) => {
                setSelectedLectureId(e.target.value);
                setQuizData([]);
              }}
              className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white text-xs font-semibold focus:outline-none cursor-pointer"
            >
              {lectures.length === 0 ? (
                <option value="">No lectures available</option>
              ) : (
                lectures.map((l) => (
                  <option key={l.id} value={l.id}>
                    {l.title}
                  </option>
                ))
              )}
            </select>
          </div>
        </div>

        <button
          onClick={() => handleGenerateQuiz()}
          disabled={!selectedLectureId || loading}
          className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-700 active:bg-purple-800 text-white font-semibold text-xs shadow-md shadow-purple-600/20 transition flex items-center justify-center gap-2 disabled:opacity-50"
        >
          {loading ? (
            <>
              <Loader2 size={16} className="animate-spin" />
              <span>Generating Quiz...</span>
            </>
          ) : (
            <>
              <Sparkles size={16} />
              <span>Start AI Quiz</span>
            </>
          )}
        </button>
      </div>

      {/* Main Quiz Content */}
      {quizData.length > 0 ? (
        <QuizCard quiz={quizData} onReset={() => setQuizData([])} />
      ) : (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-12 text-center space-y-4 shadow-sm">
          <div className="w-16 h-16 rounded-2xl bg-purple-500/10 text-purple-600 dark:text-purple-400 flex items-center justify-center mx-auto shadow-inner">
            <HelpCircle size={32} />
          </div>
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">Take a Lecture Quiz</h3>
          <p className="text-xs text-slate-500 max-w-md mx-auto">
            Select a lecture and click "Start AI Quiz" to build an interactive quiz based on transcript concepts.
          </p>
          {lectures.length === 0 && (
            <Link
              to="/upload"
              className="inline-block px-5 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-semibold text-xs shadow-md transition"
            >
              Upload Lecture First
            </Link>
          )}
        </div>
      )}
    </div>
  );
}
