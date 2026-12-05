import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FileText, Copy, Download, Loader2, Sparkles, Video, Check } from "lucide-react";
import toast from "react-hot-toast";

import { getLectures, getNotes } from "../services/api";

export default function StudyNotesPage() {
  const [lectures, setLectures] = useState([]);
  const [selectedLectureId, setSelectedLectureId] = useState("");
  const [notes, setNotes] = useState("");
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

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

  const handleGenerateNotes = async (idToUse) => {
    const targetId = idToUse || selectedLectureId;
    if (!targetId) {
      toast.error("Please select a lecture.");
      return;
    }

    try {
      setLoading(true);
      const res = await getNotes(targetId);
      const notesContent = res.notes || res.data?.notes || res.legacy?.notes || "No notes extracted.";
      setNotes(notesContent);
      toast.success("Study notes generated successfully!");
    } catch (err) {
      console.error("Notes error:", err);
      toast.error("Failed to generate notes.");
    } finally {
      setLoading(false);
    }
  };

  const selectedLecture = lectures.find((l) => String(l.id) === String(selectedLectureId));

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
            <FileText className="text-purple-600 dark:text-purple-400" />
            AI Study Notes 📝
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Generate and export comprehensive, structured AI study notes from your lecture recordings.
          </p>
        </div>
      </div>

      {/* Lecture Selector Bar */}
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
                setNotes("");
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
          onClick={() => handleGenerateNotes()}
          disabled={!selectedLectureId || loading}
          className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-700 active:bg-purple-800 text-white font-semibold text-xs shadow-md shadow-purple-600/20 transition flex items-center justify-center gap-2 disabled:opacity-50"
        >
          {loading ? (
            <>
              <Loader2 size={16} className="animate-spin" />
              <span>Generating Notes...</span>
            </>
          ) : (
            <>
              <Sparkles size={16} />
              <span>Generate Notes</span>
            </>
          )}
        </button>
      </div>

      {/* Main Notes Content Card */}
      {notes ? (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
            <div>
              <h2 className="text-base font-bold text-slate-900 dark:text-white">
                Study Notes: {selectedLecture?.title}
              </h2>
              <p className="text-xs text-slate-400">AI Transcribed & Summarized</p>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => {
                  navigator.clipboard.writeText(notes);
                  setCopied(true);
                  toast.success("Notes copied to clipboard!");
                  setTimeout(() => setCopied(false), 2000);
                }}
                className="px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-200 text-xs font-semibold transition flex items-center gap-1.5"
              >
                {copied ? <Check size={14} className="text-emerald-500" /> : <Copy size={14} />}
                <span>{copied ? "Copied" : "Copy"}</span>
              </button>

              <button
                onClick={() => {
                  const element = document.createElement("a");
                  const file = new Blob([notes], { type: "text/plain" });
                  element.href = URL.createObjectURL(file);
                  element.download = `${selectedLecture?.title || "lecture"}_notes.txt`;
                  document.body.appendChild(element);
                  element.click();
                  document.body.removeChild(element);
                }}
                className="px-3.5 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-semibold transition flex items-center gap-1.5 shadow-sm"
              >
                <Download size={14} />
                <span>Export</span>
              </button>
            </div>
          </div>

          <div className="bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800/80 rounded-2xl p-6 text-sm text-slate-800 dark:text-slate-200 whitespace-pre-wrap leading-relaxed font-sans">
            {notes}
          </div>
        </div>
      ) : (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-12 text-center space-y-4 shadow-sm">
          <div className="w-16 h-16 rounded-2xl bg-purple-500/10 text-purple-600 dark:text-purple-400 flex items-center justify-center mx-auto shadow-inner">
            <FileText size={32} />
          </div>
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">Generate AI Study Notes</h3>
          <p className="text-xs text-slate-500 max-w-md mx-auto">
            Select an uploaded lecture above and click "Generate Notes" to extract structured study points, key definitions, and formulas.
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
