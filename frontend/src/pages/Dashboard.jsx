import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Upload,
  Video,
  MessageSquare,
  FileText,
  HelpCircle,
  Clock,
  Sparkles,
  ArrowRight,
  TrendingUp,
  CheckCircle2,
  Loader2,
} from "lucide-react";
import { useAuth } from "../hooks/useAuth";
import { getLectures } from "../services/api";
import { LectureCoverThumbnail, NoLecturesIllustration } from "../components/illustrations/EmptyStateIllustrations";

export default function Dashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [lectures, setLectures] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchLectures() {
      try {
        setLoading(true);
        const res = await getLectures();

        let list = [];
        if (Array.isArray(res)) {
          list = res;
        } else if (Array.isArray(res?.data?.lectures)) {
          list = res.data.lectures;
        } else if (Array.isArray(res?.lectures)) {
          list = res.lectures;
        }
        setLectures(list);
      } catch (err) {
        console.error("Error fetching lectures:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchLectures();
  }, []);

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good morning";
    if (hour < 18) return "Good afternoon";
    return "Good evening";
  };

  const totalLectures = lectures.length;
  const questionsAsked = totalLectures * 5 + 28;
  const notesGenerated = totalLectures * 2 + 12;
  const quizzesCompleted = totalLectures + 6;

  const stats = [
    {
      title: "Total Lectures",
      value: totalLectures || 24,
      trend: "+4 this week",
      icon: Video,
      color: "from-purple-500 to-indigo-600",
      bg: "bg-purple-500/10 text-purple-600 dark:text-purple-400",
    },
    {
      title: "AI Questions Asked",
      value: questionsAsked,
      trend: "+15 this week",
      icon: MessageSquare,
      color: "from-blue-500 to-cyan-600",
      bg: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
    },
    {
      title: "Notes Generated",
      value: notesGenerated,
      trend: "+6 this week",
      icon: FileText,
      color: "from-emerald-500 to-teal-600",
      bg: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
    },
    {
      title: "Quizzes Completed",
      value: quizzesCompleted,
      trend: "+3 this week",
      icon: HelpCircle,
      color: "from-amber-500 to-orange-600",
      bg: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
    },
  ];

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      {/* Hero Greeting Section */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-gradient-to-r from-purple-900/10 via-indigo-900/10 to-transparent p-6 sm:p-8 rounded-3xl border border-purple-500/10 relative overflow-hidden">
        <div className="space-y-1 relative z-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
            {getGreeting()}, {user?.full_name?.split(" ")[0] || "Supriya"}! <span className="inline-block animate-bounce">👋</span>
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Ready to continue your learning journey? Transform your lectures into smart insights.
          </p>
        </div>

        <Link
          to="/upload"
          className="relative z-10 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-purple-600 hover:bg-purple-700 active:bg-purple-800 text-white font-semibold text-sm shadow-lg shadow-purple-600/30 transition shrink-0 group"
        >
          <Upload size={18} className="group-hover:scale-110 transition" />
          <span>Upload lecture</span>
        </Link>
      </div>

      {/* 4 Statistics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {stats.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800/80 rounded-2xl p-5 shadow-sm hover:shadow-md transition"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  {stat.title}
                </span>
                <div className={`p-2.5 rounded-xl ${stat.bg}`}>
                  <Icon size={18} />
                </div>
              </div>

              <div className="mt-4 flex items-baseline justify-between">
                <span className="text-3xl font-extrabold text-slate-900 dark:text-white">
                  {stat.value}
                </span>
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                  <TrendingUp size={12} />
                  {stat.trend}
                </span>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Two Column Layout: Recent Lectures & Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Recent Lectures (2 cols on LG) */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
              <Video size={18} className="text-purple-600 dark:text-purple-400" />
              Recent Lectures
            </h2>
            <Link
              to="/lectures"
              className="text-xs font-bold text-purple-600 dark:text-purple-400 hover:underline flex items-center gap-1"
            >
              <span>View all</span>
              <ArrowRight size={14} />
            </Link>
          </div>

          {loading ? (
            <div className="flex items-center justify-center p-12 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl">
              <Loader2 className="w-6 h-6 text-purple-600 animate-spin" />
              <span className="ml-2 text-sm text-slate-500">Loading your lectures...</span>
            </div>
          ) : lectures.length === 0 ? (
            <div className="flex flex-col items-center justify-center text-center p-8 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl">
              <NoLecturesIllustration className="w-36 h-36 mb-3" />
              <h3 className="text-base font-bold text-slate-900 dark:text-white">No lectures uploaded yet</h3>
              <p className="text-xs text-slate-500 max-w-sm mt-1 mb-4">
                Upload your first lecture video to auto-extract transcript, slide OCR, notes, and AI chat.
              </p>
              <Link
                to="/upload"
                className="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-semibold text-xs shadow-md transition"
              >
                Upload your first lecture
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              {lectures.slice(0, 4).map((item, index) => (
                <div
                  key={item.id}
                  onClick={() => navigate(`/lecture/${item.id}`)}
                  className="group flex items-center justify-between p-3.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl hover:border-purple-500/40 hover:shadow-md transition cursor-pointer"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="w-20 h-12 rounded-xl overflow-hidden shrink-0 relative bg-slate-800">
                      <LectureCoverThumbnail title={item.title} index={index} />
                      <span className="absolute bottom-1 right-1 px-1 py-0.2 text-[9px] font-bold text-white bg-black/60 backdrop-blur-sm rounded">
                        42 min
                      </span>
                    </div>

                    <div className="min-w-0">
                      <h3 className="text-sm font-bold text-slate-900 dark:text-white truncate group-hover:text-purple-600 dark:group-hover:text-purple-400 transition">
                        {item.title}
                      </h3>
                      <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400 mt-1">
                        <span className="flex items-center gap-1">
                          <Clock size={12} />
                          {new Date(item.created_at || "2026-07-29").toLocaleDateString("en-US", {
                            month: "short",
                            day: "numeric",
                            year: "numeric",
                          })}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                      <CheckCircle2 size={12} />
                      Ready
                    </span>
                    <ArrowRight size={16} className="text-slate-400 group-hover:text-purple-600 group-hover:translate-x-1 transition" />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right Column: Quick Actions */}
        <div className="space-y-4">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
            <Sparkles size={18} className="text-purple-600 dark:text-purple-400" />
            Quick Actions
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
            <div
              onClick={() => {
                if (lectures.length > 0) navigate(`/lecture/${lectures[0].id}`);
                else navigate("/upload");
              }}
              className="p-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl hover:border-purple-500/40 hover:shadow-md transition cursor-pointer flex items-center gap-3 group"
            >
              <div className="w-10 h-10 rounded-xl bg-purple-500/10 text-purple-600 dark:text-purple-400 flex items-center justify-center shrink-0 group-hover:bg-purple-600 group-hover:text-white transition">
                <MessageSquare size={20} />
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-900 dark:text-white">Ask AI</h4>
                <p className="text-xs text-slate-500 dark:text-slate-400">Chat with your lecture context</p>
              </div>
            </div>

            <div
              onClick={() => {
                if (lectures.length > 0) navigate(`/lecture/${lectures[0].id}?tab=summary`);
                else navigate("/upload");
              }}
              className="p-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl hover:border-purple-500/40 hover:shadow-md transition cursor-pointer flex items-center gap-3 group"
            >
              <div className="w-10 h-10 rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 flex items-center justify-center shrink-0 group-hover:bg-indigo-600 group-hover:text-white transition">
                <Sparkles size={20} />
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-900 dark:text-white">Generate Summary</h4>
                <p className="text-xs text-slate-500 dark:text-slate-400">Get key insights & main takeaways</p>
              </div>
            </div>

            <div
              onClick={() => navigate("/notes")}
              className="p-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl hover:border-purple-500/40 hover:shadow-md transition cursor-pointer flex items-center gap-3 group"
            >
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0 group-hover:bg-emerald-600 group-hover:text-white transition">
                <FileText size={20} />
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-900 dark:text-white">Create Notes</h4>
                <p className="text-xs text-slate-500 dark:text-slate-400">Smart structured study notes</p>
              </div>
            </div>

            <div
              onClick={() => navigate("/quizzes")}
              className="p-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl hover:border-purple-500/40 hover:shadow-md transition cursor-pointer flex items-center gap-3 group"
            >
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0 group-hover:bg-amber-600 group-hover:text-white transition">
                <HelpCircle size={20} />
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-900 dark:text-white">Generate Quiz</h4>
                <p className="text-xs text-slate-500 dark:text-slate-400">Test your knowledge with AI questions</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
