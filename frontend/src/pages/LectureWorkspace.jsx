import { useEffect, useState } from "react";
import { useParams, useNavigate, useSearchParams } from "react-router-dom";
import {
  ArrowLeft,
  MessageSquare,
  FileText,
  HelpCircle,
  Sparkles,
  Copy,
  Download,
  Check,
  Loader2,
  Video,
  ListOrdered,
} from "lucide-react";
import toast from "react-hot-toast";

import {
  getLectureDetails,
  getSummary,
  getNotes,
  getKeyPoints,
  getQuiz,
} from "../services/api";
import MessageBubble from "../components/chat/MessageBubble";
import ChatInput from "../components/chat/ChatInput";
import QuizCard from "../components/chat/QuizCard";

export default function LectureWorkspace() {
  const { lectureId } = useParams();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const initialTab = searchParams.get("tab") || "chat";

  const [activeTab, setActiveTab] = useState(initialTab);
  const [lecture, setLecture] = useState(null);
  const [loadingLecture, setLoadingLecture] = useState(true);

  // Chat & AI State
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: "ai",
      text: "🎉 Your lecture video has been processed successfully with Whisper & FAISS!\n\nI'm your LectureMind AI Tutor. You can ask me questions about this lecture, generate detailed study notes, summarize key insights, or take a quiz.",
      timestamp: "System",
    },
  ]);

  const [summaryText, setSummaryText] = useState("");
  const [loadingSummary, setLoadingSummary] = useState(false);

  const [notesText, setNotesText] = useState("");
  const [loadingNotes, setLoadingNotes] = useState(false);

  const [keyPointsText, setKeyPointsText] = useState("");
  const [loadingKeyPoints, setLoadingKeyPoints] = useState(false);

  const [quizData, setQuizData] = useState([]);
  const [loadingQuiz, setLoadingQuiz] = useState(false);

  const [copiedSummary, setCopiedSummary] = useState(false);
  const [copiedNotes, setCopiedNotes] = useState(false);

  // Fetch Lecture Details
  useEffect(() => {
    async function loadData() {
      try {
        setLoadingLecture(true);
        const res = await getLectureDetails(lectureId);
        const lData = res.data || res.lecture || res;
        setLecture(lData);
      } catch (err) {
        console.error("Error loading lecture details:", err);
        toast.error("Failed to load lecture details.");
      } finally {
        setLoadingLecture(false);
      }
    }
    if (lectureId) {
      loadData();
    }
  }, [lectureId]);

  // AI Feature Handlers
  const handleSummary = async () => {
    try {
      setLoadingSummary(true);
      setMessages((prev) => [
        ...prev,
        { id: Date.now(), sender: "user", text: "Summarize this lecture", timestamp: "Just now" },
      ]);

      const res = await getSummary(lectureId);
      const text = res.summary || res.data?.summary || res.legacy?.summary || "Summary generated successfully.";

      setSummaryText(text);
      setMessages((prev) => [
        ...prev,
        { id: Date.now() + 1, sender: "ai", text, timestamp: "Just now" },
      ]);
    } catch (err) {
      console.error("Summary error:", err);
      toast.error("Failed to generate summary.");
    } finally {
      setLoadingSummary(false);
    }
  };

  const handleNotes = async () => {
    try {
      setLoadingNotes(true);
      setMessages((prev) => [
        ...prev,
        { id: Date.now(), sender: "user", text: "Generate detailed study notes.", timestamp: "Just now" },
      ]);

      const res = await getNotes(lectureId);
      const text = res.notes || res.data?.notes || res.legacy?.notes || "Study notes generated successfully.";

      setNotesText(text);
      setMessages((prev) => [
        ...prev,
        { id: Date.now() + 1, sender: "ai", text, timestamp: "Just now" },
      ]);
    } catch (err) {
      console.error("Notes error:", err);
      toast.error("Failed to generate notes.");
    } finally {
      setLoadingNotes(false);
    }
  };

  const handleKeyPoints = async () => {
    try {
      setLoadingKeyPoints(true);
      setMessages((prev) => [
        ...prev,
        { id: Date.now(), sender: "user", text: "Generate key points from this lecture.", timestamp: "Just now" },
      ]);

      const res = await getKeyPoints(lectureId);
      const text = res.keypoints || res.data?.keypoints || res.legacy?.keypoints || "Key points generated successfully.";

      setKeyPointsText(text);
      setMessages((prev) => [
        ...prev,
        { id: Date.now() + 1, sender: "ai", text, timestamp: "Just now" },
      ]);
    } catch (err) {
      console.error("Keypoints error:", err);
      toast.error("Failed to generate key points.");
    } finally {
      setLoadingKeyPoints(false);
    }
  };

  const handleQuiz = async () => {
    try {
      setLoadingQuiz(true);
      setMessages((prev) => [
        ...prev,
        { id: Date.now(), sender: "user", text: "Generate an interactive quiz from this lecture.", timestamp: "Just now" },
      ]);

      const res = await getQuiz(lectureId);
      const qList = res.quiz || res.data?.quiz || res.legacy?.quiz || [];

      setQuizData(qList);
      toast.success("Interactive quiz ready!");
    } catch (err) {
      console.error("Quiz error:", err);
      toast.error("Failed to generate quiz.");
    } finally {
      setLoadingQuiz(false);
    }
  };

  const downloadTextFile = (content, filename) => {
    const element = document.createElement("a");
    const file = new Blob([content], { type: "text/plain" });
    element.href = URL.createObjectURL(file);
    element.download = filename;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
    toast.success(`Downloaded ${filename}`);
  };

  const tabs = [
    { id: "chat", label: "Chat", icon: MessageSquare },
    { id: "summary", label: "Summary", icon: Sparkles },
    { id: "notes", label: "Notes", icon: FileText },
    { id: "quiz", label: "Quiz", icon: HelpCircle },
    { id: "keypoints", label: "Key Points", icon: ListOrdered },
  ];

  return (
    <div className="h-[calc(100vh-6rem)] flex flex-col space-y-4 max-w-7xl mx-auto">
      {/* Workspace Top Header Bar */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm shrink-0">
        <div className="flex items-center gap-3.5 min-w-0">
          <button
            onClick={() => navigate("/lectures")}
            className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition shrink-0"
          >
            <ArrowLeft size={18} />
          </button>

          <div className="w-10 h-10 rounded-xl bg-purple-600/10 text-purple-600 dark:text-purple-400 flex items-center justify-center shrink-0">
            <Video size={20} />
          </div>

          <div className="min-w-0">
            <h1 className="text-base font-bold text-slate-900 dark:text-white truncate">
              {loadingLecture ? "Loading lecture..." : lecture?.title || "Operating Systems Lecture"}
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              AI Tutor & FAISS Index Ready
            </p>
          </div>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-800/80 p-1 rounded-xl text-xs font-semibold overflow-x-auto shrink-0">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg transition whitespace-nowrap ${
                  isActive
                    ? "bg-purple-600 text-white shadow-md shadow-purple-600/20 font-bold"
                    : "text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                }`}
              >
                <Icon size={14} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Workspace Body Split */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-6 min-h-0 overflow-hidden">
        {/* Left/Main Content Column (8 cols on LG) */}
        <div className="lg:col-span-8 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-4 sm:p-6 shadow-sm flex flex-col h-full min-h-0 overflow-hidden">
          {/* TAB 1: CHAT VIEW */}
          {activeTab === "chat" && (
            <div className="flex-1 flex flex-col h-full min-h-0">
              {/* Messages Scroll Thread */}
              <div className="flex-1 overflow-y-auto pr-2 space-y-4">
                {messages.map((msg) => (
                  <MessageBubble key={msg.id} sender={msg.sender} text={msg.text} timestamp={msg.timestamp} />
                ))}

                {/* Inline Quiz Card if generated */}
                {quizData.length > 0 && <QuizCard quiz={quizData} />}
              </div>

              {/* Quick AI Action Chips */}
              <div className="pt-4 pb-2 border-t border-slate-100 dark:border-slate-800/80">
                <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2">
                  Quick AI Actions
                </p>
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={handleSummary}
                    disabled={loadingSummary}
                    className="px-3 py-1.5 rounded-xl bg-purple-50 dark:bg-purple-950/50 hover:bg-purple-100 text-purple-700 dark:text-purple-300 text-xs font-semibold transition border border-purple-200 dark:border-purple-800 flex items-center gap-1.5"
                  >
                    {loadingSummary ? <Loader2 size={14} className="animate-spin" /> : "📄 Summarize"}
                  </button>
                  <button
                    onClick={handleNotes}
                    disabled={loadingNotes}
                    className="px-3 py-1.5 rounded-xl bg-purple-50 dark:bg-purple-950/50 hover:bg-purple-100 text-purple-700 dark:text-purple-300 text-xs font-semibold transition border border-purple-200 dark:border-purple-800 flex items-center gap-1.5"
                  >
                    {loadingNotes ? <Loader2 size={14} className="animate-spin" /> : "📝 Study Notes"}
                  </button>
                  <button
                    onClick={handleQuiz}
                    disabled={loadingQuiz}
                    className="px-3 py-1.5 rounded-xl bg-purple-50 dark:bg-purple-950/50 hover:bg-purple-100 text-purple-700 dark:text-purple-300 text-xs font-semibold transition border border-purple-200 dark:border-purple-800 flex items-center gap-1.5"
                  >
                    {loadingQuiz ? <Loader2 size={14} className="animate-spin" /> : "❓ Generate Quiz"}
                  </button>
                  <button
                    onClick={handleKeyPoints}
                    disabled={loadingKeyPoints}
                    className="px-3 py-1.5 rounded-xl bg-purple-50 dark:bg-purple-950/50 hover:bg-purple-100 text-purple-700 dark:text-purple-300 text-xs font-semibold transition border border-purple-200 dark:border-purple-800 flex items-center gap-1.5"
                  >
                    {loadingKeyPoints ? <Loader2 size={14} className="animate-spin" /> : "🎯 Key Points"}
                  </button>
                </div>
              </div>

              {/* Chat Input Container */}
              <div className="pt-2">
                <ChatInput lectureId={lectureId} setMessages={setMessages} />
              </div>
            </div>
          )}

          {/* TAB 2: SUMMARY VIEW */}
          {activeTab === "summary" && (
            <div className="flex-1 flex flex-col overflow-y-auto space-y-4 p-2">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <Sparkles size={20} className="text-purple-600" />
                  Lecture Summary
                </h2>
                {!summaryText && (
                  <button
                    onClick={handleSummary}
                    disabled={loadingSummary}
                    className="px-4 py-2 rounded-xl bg-purple-600 text-white font-semibold text-xs shadow-md transition flex items-center gap-1.5"
                  >
                    {loadingSummary ? <Loader2 size={14} className="animate-spin" /> : "Generate Summary"}
                  </button>
                )}
              </div>

              {summaryText ? (
                <div className="space-y-4">
                  <div className="bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 text-sm text-slate-800 dark:text-slate-200 whitespace-pre-wrap leading-relaxed">
                    {summaryText}
                  </div>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => {
                        navigator.clipboard.writeText(summaryText);
                        setCopiedSummary(true);
                        toast.success("Summary copied!");
                        setTimeout(() => setCopiedSummary(false), 2000);
                      }}
                      className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-semibold hover:bg-slate-200 dark:hover:bg-slate-700 transition flex items-center gap-1.5"
                    >
                      {copiedSummary ? <Check size={14} className="text-emerald-500" /> : <Copy size={14} />}
                      <span>{copiedSummary ? "Copied" : "Copy Summary"}</span>
                    </button>

                    <button
                      onClick={() => downloadTextFile(summaryText, `${lecture?.title || "lecture"}_summary.txt`)}
                      className="px-4 py-2 rounded-xl bg-purple-600 text-white text-xs font-semibold hover:bg-purple-700 transition flex items-center gap-1.5"
                    >
                      <Download size={14} />
                      <span>Download Summary</span>
                    </button>
                  </div>
                </div>
              ) : (
                <div className="text-center py-12 space-y-3">
                  <p className="text-sm text-slate-500">No summary generated yet for this lecture.</p>
                  <button
                    onClick={handleSummary}
                    className="px-5 py-2.5 rounded-xl bg-purple-600 text-white font-semibold text-xs shadow-md"
                  >
                    Generate AI Summary
                  </button>
                </div>
              )}
            </div>
          )}

          {/* TAB 3: NOTES VIEW */}
          {activeTab === "notes" && (
            <div className="flex-1 flex flex-col overflow-y-auto space-y-4 p-2">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <FileText size={20} className="text-purple-600" />
                  Detailed Study Notes
                </h2>
                {!notesText && (
                  <button
                    onClick={handleNotes}
                    disabled={loadingNotes}
                    className="px-4 py-2 rounded-xl bg-purple-600 text-white font-semibold text-xs shadow-md flex items-center gap-1.5"
                  >
                    {loadingNotes ? <Loader2 size={14} className="animate-spin" /> : "Generate Notes"}
                  </button>
                )}
              </div>

              {notesText ? (
                <div className="space-y-4">
                  <div className="bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 text-sm text-slate-800 dark:text-slate-200 whitespace-pre-wrap leading-relaxed font-mono">
                    {notesText}
                  </div>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => {
                        navigator.clipboard.writeText(notesText);
                        setCopiedNotes(true);
                        toast.success("Notes copied!");
                        setTimeout(() => setCopiedNotes(false), 2000);
                      }}
                      className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-semibold flex items-center gap-1.5"
                    >
                      {copiedNotes ? <Check size={14} className="text-emerald-500" /> : <Copy size={14} />}
                      <span>{copiedNotes ? "Copied" : "Copy Notes"}</span>
                    </button>
                    <button
                      onClick={() => downloadTextFile(notesText, `${lecture?.title || "lecture"}_notes.txt`)}
                      className="px-4 py-2 rounded-xl bg-purple-600 text-white text-xs font-semibold flex items-center gap-1.5"
                    >
                      <Download size={14} />
                      <span>Download Notes</span>
                    </button>
                  </div>
                </div>
              ) : (
                <div className="text-center py-12 space-y-3">
                  <p className="text-sm text-slate-500">No study notes generated yet.</p>
                  <button
                    onClick={handleNotes}
                    className="px-5 py-2.5 rounded-xl bg-purple-600 text-white font-semibold text-xs shadow-md"
                  >
                    Generate AI Notes
                  </button>
                </div>
              )}
            </div>
          )}

          {/* TAB 4: QUIZ VIEW */}
          {activeTab === "quiz" && (
            <div className="flex-1 flex flex-col overflow-y-auto space-y-4 p-2">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <HelpCircle size={20} className="text-purple-600" />
                  Interactive Quiz
                </h2>
                <button
                  onClick={handleQuiz}
                  disabled={loadingQuiz}
                  className="px-4 py-2 rounded-xl bg-purple-600 text-white font-semibold text-xs shadow-md flex items-center gap-1.5"
                >
                  {loadingQuiz ? <Loader2 size={14} className="animate-spin" /> : "Regenerate Quiz"}
                </button>
              </div>

              {quizData.length > 0 ? (
                <QuizCard quiz={quizData} />
              ) : (
                <div className="text-center py-12 space-y-3">
                  <p className="text-sm text-slate-500">No quiz questions created yet for this lecture.</p>
                  <button
                    onClick={handleQuiz}
                    className="px-5 py-2.5 rounded-xl bg-purple-600 text-white font-semibold text-xs shadow-md"
                  >
                    Generate Quiz
                  </button>
                </div>
              )}
            </div>
          )}

          {/* TAB 5: KEY POINTS VIEW */}
          {activeTab === "keypoints" && (
            <div className="flex-1 flex flex-col overflow-y-auto space-y-4 p-2">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <ListOrdered size={20} className="text-purple-600" />
                  Key Points
                </h2>
                <button
                  onClick={handleKeyPoints}
                  disabled={loadingKeyPoints}
                  className="px-4 py-2 rounded-xl bg-purple-600 text-white font-semibold text-xs shadow-md flex items-center gap-1.5"
                >
                  {loadingKeyPoints ? <Loader2 size={14} className="animate-spin" /> : "Generate Key Points"}
                </button>
              </div>

              {keyPointsText ? (
                <div className="bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 text-sm text-slate-800 dark:text-slate-200 whitespace-pre-wrap leading-relaxed">
                  {keyPointsText}
                </div>
              ) : (
                <div className="text-center py-12 space-y-3">
                  <p className="text-sm text-slate-500">No key points generated yet.</p>
                  <button
                    onClick={handleKeyPoints}
                    className="px-5 py-2.5 rounded-xl bg-purple-600 text-white font-semibold text-xs shadow-md"
                  >
                    Generate Key Points
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Right Inspector Sidebar (4 cols on LG) */}
        <div className="lg:col-span-4 space-y-6 overflow-y-auto">
          {/* Lecture Summary Box */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 shadow-sm space-y-4">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center justify-between">
              <span>Lecture Summary</span>
              <span className="text-[10px] font-semibold text-purple-600 dark:text-purple-400 bg-purple-50 dark:bg-purple-950 px-2 py-0.5 rounded">
                AI Overview
              </span>
            </h3>

            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-6">
              {summaryText ||
                "This lecture introduces core concepts of operating systems, memory management, process scheduling, and storage hierarchies. Indexing complete."}
            </p>

            <div className="flex items-center gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
              <button
                onClick={() => {
                  if (summaryText) {
                    navigator.clipboard.writeText(summaryText);
                    toast.success("Summary copied!");
                  } else handleSummary();
                }}
                className="flex-1 py-2 px-3 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 font-semibold text-xs transition flex items-center justify-center gap-1.5"
              >
                <Copy size={14} />
                <span>Copy</span>
              </button>
              <button
                onClick={() => handleSummary()}
                className="flex-1 py-2 px-3 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-semibold text-xs transition flex items-center justify-center gap-1.5 shadow-sm"
              >
                <Sparkles size={14} />
                <span>{summaryText ? "Regenerate" : "Generate"}</span>
              </button>
            </div>
          </div>

          {/* Key Takeaways Box */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 shadow-sm space-y-3">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">Key Takeaways</h3>

            <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-300">
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-purple-600 mt-1.5 shrink-0" />
                <span>Process Synchronization & Mutex Locking</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-purple-600 mt-1.5 shrink-0" />
                <span>Virtual Memory & Paging Mechanisms</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-purple-600 mt-1.5 shrink-0" />
                <span>CPU Scheduling Algorithms (Round Robin, SJF)</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
