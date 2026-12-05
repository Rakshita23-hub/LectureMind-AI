import { useEffect, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Upload,
  Clock,
  Trash2,
  ExternalLink,
  CheckCircle2,
  Loader2,
  ArrowUpDown,
  MoreVertical,
} from "lucide-react";
import toast from "react-hot-toast";

import { getLectures, deleteLecture } from "../services/api";
import { LectureCoverThumbnail, NoLecturesIllustration } from "../components/illustrations/EmptyStateIllustrations";

export default function MyLectures() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const initialSearch = searchParams.get("search") || "";

  const [lectures, setLectures] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [filterStatus, setFilterStatus] = useState("all");
  const [sortBy, setSortBy] = useState("newest");
  const [activeMenuId, setActiveMenuId] = useState(null);

  useEffect(() => {
    let isMounted = true;
    async function loadData() {
      try {
        setLoading(true);
        const res = await getLectures();
        let list = [];
        if (Array.isArray(res)) list = res;
        else if (Array.isArray(res?.data?.lectures)) list = res.data.lectures;
        else if (Array.isArray(res?.lectures)) list = res.lectures;
        if (isMounted) setLectures(list);
      } catch (err) {
        console.error("Error fetching lectures:", err);
        toast.error("Failed to load lectures.");
      } finally {
        if (isMounted) setLoading(false);
      }
    }
    loadData();
    return () => {
      isMounted = false;
    };
  }, []);

  const handleDelete = async (id, title, e) => {
    e.stopPropagation();
    if (!window.confirm(`Are you sure you want to delete "${title}"?`)) return;

    try {
      await deleteLecture(id);
      toast.success("Lecture deleted successfully.");
      setLectures((prev) => prev.filter((item) => item.id !== id));
    } catch (err) {
      console.error("Delete failed:", err);
      toast.error("Failed to delete lecture.");
    }
  };

  const filteredLectures = lectures
    .filter((item) => {
      const matchSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase());
      if (filterStatus === "ready") return matchSearch; // All saved are ready
      return matchSearch;
    })
    .sort((a, b) => {
      if (sortBy === "newest") return new Date(b.created_at || 0) - new Date(a.created_at || 0);
      if (sortBy === "oldest") return new Date(a.created_at || 0) - new Date(b.created_at || 0);
      if (sortBy === "alphabetical") return a.title.localeCompare(b.title);
      return 0;
    });

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            My Lectures 📚
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Manage, review, and chat with all your uploaded lecture recordings.
          </p>
        </div>

        <Link
          to="/upload"
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-2xl bg-purple-600 hover:bg-purple-700 active:bg-purple-800 text-white font-semibold text-sm shadow-md shadow-purple-600/25 transition shrink-0"
        >
          <Upload size={18} />
          <span>Upload Lecture</span>
        </Link>
      </div>

      {/* Filter & Search Toolbar */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
        {/* Search */}
        <div className="relative w-full md:w-80">
          <Search size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search lectures by title..."
            className="w-full pl-10 pr-4 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white text-sm focus:ring-2 focus:ring-purple-600 focus:outline-none transition"
          />
        </div>

        <div className="flex items-center gap-3 w-full md:w-auto justify-end">
          {/* Status Filter */}
          <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-800 p-1 rounded-xl text-xs font-semibold">
            <button
              onClick={() => setFilterStatus("all")}
              className={`px-3 py-1.5 rounded-lg transition ${
                filterStatus === "all"
                  ? "bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm"
                  : "text-slate-500 hover:text-slate-900 dark:hover:text-white"
              }`}
            >
              All ({lectures.length})
            </button>
            <button
              onClick={() => setFilterStatus("ready")}
              className={`px-3 py-1.5 rounded-lg transition ${
                filterStatus === "ready"
                  ? "bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm"
                  : "text-slate-500 hover:text-slate-900 dark:hover:text-white"
              }`}
            >
              Ready ({lectures.length})
            </button>
          </div>

          {/* Sort Dropdown */}
          <div className="flex items-center gap-2 text-xs font-semibold bg-slate-100 dark:bg-slate-800 px-3 py-2 rounded-xl">
            <ArrowUpDown size={14} className="text-slate-400" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-transparent text-slate-900 dark:text-white focus:outline-none cursor-pointer"
            >
              <option value="newest" className="bg-white dark:bg-slate-900">Newest First</option>
              <option value="oldest" className="bg-white dark:bg-slate-900">Oldest First</option>
              <option value="alphabetical" className="bg-white dark:bg-slate-900">Alphabetical</option>
            </select>
          </div>
        </div>
      </div>

      {/* Lectures Cards Grid */}
      {loading ? (
        <div className="flex flex-col items-center justify-center p-16 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800">
          <Loader2 className="w-8 h-8 text-purple-600 animate-spin mb-2" />
          <p className="text-sm font-semibold text-slate-500">Fetching lecture records...</p>
        </div>
      ) : filteredLectures.length === 0 ? (
        <div className="flex flex-col items-center justify-center text-center p-12 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl space-y-4">
          <NoLecturesIllustration className="w-44 h-44" />
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">No lectures found</h3>
          <p className="text-xs text-slate-500 max-w-md">
            {searchQuery
              ? `No lectures match "${searchQuery}". Try clearing your search query.`
              : "You haven't uploaded any lectures yet. Upload your first lecture to start studying."}
          </p>
          <Link
            to="/upload"
            className="px-5 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-semibold text-xs shadow-md transition"
          >
            Upload Lecture
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {filteredLectures.map((lecture, idx) => (
              <motion.div
                key={lecture.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3, delay: idx * 0.05 }}
                onClick={() => navigate(`/lecture/${lecture.id}`)}
                className="group bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl hover:border-purple-500/40 transition cursor-pointer flex flex-col justify-between relative"
              >
                {/* Video Card Cover Image */}
                <div className="h-44 w-full relative bg-slate-950 overflow-hidden">
                  <LectureCoverThumbnail title={lecture.title} index={idx} />

                  {/* Status Pill */}
                  <div className="absolute top-3 left-3">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/90 text-white backdrop-blur-md shadow-md">
                      <CheckCircle2 size={12} />
                      Ready
                    </span>
                  </div>

                  {/* Options Menu Trigger */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveMenuId(activeMenuId === lecture.id ? null : lecture.id);
                    }}
                    className="absolute top-3 right-3 p-1.5 rounded-full bg-slate-900/60 text-white hover:bg-slate-900 transition backdrop-blur-sm"
                  >
                    <MoreVertical size={16} />
                  </button>

                  {/* Dropdown Menu */}
                  {activeMenuId === lecture.id && (
                    <div
                      onClick={(e) => e.stopPropagation()}
                      className="absolute top-11 right-3 w-40 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl p-1.5 z-20"
                    >
                      <button
                        onClick={() => navigate(`/lecture/${lecture.id}`)}
                        className="w-full flex items-center gap-2 px-3 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition"
                      >
                        <ExternalLink size={14} />
                        <span>Open Workspace</span>
                      </button>
                      <button
                        onClick={(e) => handleDelete(lecture.id, lecture.title, e)}
                        className="w-full flex items-center gap-2 px-3 py-2 text-xs font-semibold text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 rounded-xl transition"
                      >
                        <Trash2 size={14} />
                        <span>Delete Lecture</span>
                      </button>
                    </div>
                  )}
                </div>

                {/* Card Content Body */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <h3 className="text-base font-bold text-slate-900 dark:text-white line-clamp-2 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition">
                      {lecture.title}
                    </h3>
                    <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400 mt-2">
                      <span className="flex items-center gap-1">
                        <Clock size={12} />
                        {new Date(lecture.created_at || "2026-07-29").toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        })}
                      </span>
                    </div>
                  </div>

                  {/* Bottom Action Footer */}
                  <div className="pt-3 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between">
                    <span className="text-xs font-semibold text-purple-600 dark:text-purple-400 flex items-center gap-1 group-hover:translate-x-1 transition">
                      <span>Open workspace</span>
                      <ExternalLink size={14} />
                    </span>

                    <button
                      onClick={(e) => handleDelete(lecture.id, lecture.title, e)}
                      className="p-1.5 text-slate-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/40 rounded-lg transition"
                      title="Delete lecture"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
