import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  UploadCloud,
  FileVideo,
  CheckCircle2,
  Loader2,
  Clock,
  ArrowLeft,
  Sparkles,
  AlertCircle,
  X,
} from "lucide-react";
import toast from "react-hot-toast";

import { uploadLecture, getProcessingStatus } from "../services/api";

export default function UploadPage() {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  const [selectedFile, setSelectedFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentStepText, setCurrentStepText] = useState("Idle");
  const [dragActive, setDragActive] = useState(false);

  // Poll status while uploading/processing
  useEffect(() => {
    let timer;
    if (uploading) {
      timer = setInterval(async () => {
        try {
          const res = await getProcessingStatus();
          const data = res.data || res;
          if (data?.progress) {
            setProgress((prev) => Math.max(prev, data.progress));
          }
          if (data?.step) {
            setCurrentStepText(data.step);
          }
        } catch {
          // ignore status polling error
        }
      }, 1500);
    }
    return () => clearInterval(timer);
  }, [uploading]);

  const handleFileSelect = (file) => {
    if (!file) return;
    if (!file.type.startsWith("video/") && !file.name.match(/\.(mp4|mov|avi|mkv|webm)$/i)) {
      toast.error("Please upload a valid video file (.mp4, .mov, .avi, .mkv)");
      return;
    }
    setSelectedFile(file);
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileSelect(e.dataTransfer.files[0]);
    }
  };

  const handleUploadSubmit = async () => {
    if (!selectedFile) return;

    try {
      setUploading(true);
      setProgress(5);
      setCurrentStepText("Uploading Video...");

      // Smooth progress tick
      const tick = setInterval(() => {
        setProgress((prev) => (prev < 90 ? prev + 3 : prev));
      }, 400);

      const res = await uploadLecture(selectedFile);
      clearInterval(tick);

      setProgress(100);
      setCurrentStepText("Lecture Ready");
      toast.success("Lecture processed successfully!");

      const newLectureId = res.lecture_id || res.data?.lecture_id || res.legacy?.lecture_id;

      setTimeout(() => {
        if (newLectureId) {
          navigate(`/lecture/${newLectureId}`);
        } else {
          navigate("/lectures");
        }
      }, 1000);
    } catch (err) {
      console.error("Upload error:", err);
      toast.error(err.response?.data?.message || err.response?.data?.detail || "Upload failed.");
      setUploading(false);
    }
  };

  const formatFileSize = (bytes) => {
    if (!bytes) return "0 MB";
    const mb = bytes / (1024 * 1024);
    return `${mb.toFixed(1)} MB`;
  };

  const timelineSteps = [
    { title: "Upload Video", threshold: 10, desc: "Store lecture media safely" },
    { title: "Extract Audio", threshold: 20, desc: "Separate audio track" },
    { title: "Transcribe Speech (Whisper)", threshold: 35, desc: "AI speech-to-text transcription" },
    { title: "Extract Video Frames", threshold: 50, desc: "Sampling slide frames" },
    { title: "OCR on Slides", threshold: 65, desc: "Extract text from slides" },
    { title: "Merge & FAISS Index", threshold: 85, desc: "Building vector embedding store" },
    { title: "Lecture Ready", threshold: 100, desc: "Workspace ready for AI Chat" },
  ];

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Top Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate(-1)}
            className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition"
          >
            <ArrowLeft size={18} />
          </button>
          <div>
            <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Upload Lecture
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Upload a lecture video to transcribe speech, run OCR, and enable AI tutor chat.
            </p>
          </div>
        </div>
      </div>

      {/* Main Split Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Side: Upload Dropzone & Video File Card (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          {!selectedFile ? (
            <div
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
              className={`p-10 border-2 border-dashed rounded-3xl text-center cursor-pointer transition-all duration-300 flex flex-col items-center justify-center min-h-[320px] bg-white dark:bg-slate-900 ${
                dragActive
                  ? "border-purple-600 bg-purple-500/10 scale-[1.01]"
                  : "border-slate-300 dark:border-slate-800 hover:border-purple-500 hover:bg-purple-500/5"
              }`}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept="video/*,.mp4,.mov,.avi,.mkv"
                onChange={(e) => e.target.files?.[0] && handleFileSelect(e.target.files[0])}
                className="hidden"
              />

              <div className="w-16 h-16 rounded-2xl bg-purple-500/10 text-purple-600 dark:text-purple-400 flex items-center justify-center mb-4 shadow-inner">
                <UploadCloud size={32} />
              </div>

              <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                Drag & drop your lecture video here
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-sm">
                Supports MP4, MOV, AVI, or MKV up to 2GB. Speech will be auto-transcribed using OpenAI Whisper.
              </p>

              <button
                type="button"
                className="mt-6 px-6 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-semibold text-xs shadow-md shadow-purple-600/20 transition"
              >
                Browse Files
              </button>
            </div>
          ) : (
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 space-y-6 shadow-sm">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-purple-600/10 text-purple-600 flex items-center justify-center shrink-0">
                    <FileVideo size={24} />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white truncate max-w-xs">
                      {selectedFile.name}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {formatFileSize(selectedFile.size)} • Ready for processing
                    </p>
                  </div>
                </div>

                {!uploading && (
                  <button
                    onClick={() => setSelectedFile(null)}
                    className="p-2 rounded-xl text-slate-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition"
                  >
                    <X size={18} />
                  </button>
                )}
              </div>

              {/* Upload Progress Bar */}
              {uploading && (
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span className="text-purple-600 dark:text-purple-400 flex items-center gap-1.5">
                      <Loader2 size={14} className="animate-spin" />
                      {currentStepText}
                    </span>
                    <span className="text-slate-900 dark:text-white font-bold">{progress}%</span>
                  </div>

                  <div className="h-3 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden p-0.5">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${progress}%` }}
                      transition={{ duration: 0.3 }}
                      className="h-full bg-gradient-to-r from-purple-600 to-indigo-500 rounded-full shadow-sm"
                    />
                  </div>

                  <p className="text-[11px] text-slate-400 pt-1">
                    This may take a few minutes depending on the size of your lecture video.
                  </p>
                </div>
              )}

              {/* Upload Action Button */}
              {!uploading && (
                <button
                  onClick={handleUploadSubmit}
                  className="w-full py-3.5 px-6 rounded-2xl bg-purple-600 hover:bg-purple-700 active:bg-purple-800 text-white font-semibold shadow-lg shadow-purple-600/25 flex items-center justify-center gap-2 transition"
                >
                  <Sparkles size={18} />
                  <span>Start AI Processing</span>
                </button>
              )}
            </div>
          )}

          <div className="bg-purple-50 dark:bg-purple-950/40 border border-purple-200 dark:border-purple-900/60 rounded-2xl p-4 flex gap-3 text-xs text-purple-900 dark:text-purple-200">
            <AlertCircle size={18} className="text-purple-600 shrink-0 mt-0.5" />
            <p>
              <strong>AI Pipeline:</strong> Speech audio is extracted and transcribed via Whisper. Slide frames are parsed with OCR. Text chunks are embedded into a high-speed FAISS vector store.
            </p>
          </div>
        </div>

        {/* Right Side: Processing Timeline (5 cols) */}
        <div className="lg:col-span-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 space-y-6 shadow-sm h-fit">
          <h2 className="text-base font-bold text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
            <Clock size={18} className="text-purple-600" />
            Processing Timeline
          </h2>

          <div className="space-y-4 relative before:absolute before:left-3.5 before:top-3 before:bottom-3 before:w-0.5 before:bg-slate-200 dark:before:bg-slate-800">
            {timelineSteps.map((step, idx) => {
              const isCompleted = progress >= step.threshold || progress === 100;
              const isInProgress = uploading && progress < step.threshold && (idx === 0 || progress >= timelineSteps[idx - 1].threshold);

              return (
                <div key={step.title} className="flex items-start gap-3.5 relative z-10">
                  <div
                    className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0 transition ${
                      isCompleted
                        ? "bg-emerald-500 text-white shadow-md shadow-emerald-500/30"
                        : isInProgress
                        ? "bg-purple-600 text-white ring-4 ring-purple-500/20 shadow-md"
                        : "bg-slate-100 dark:bg-slate-800 text-slate-400"
                    }`}
                  >
                    {isCompleted ? (
                      <CheckCircle2 size={16} />
                    ) : isInProgress ? (
                      <Loader2 size={14} className="animate-spin" />
                    ) : (
                      idx + 1
                    )}
                  </div>

                  <div>
                    <h4
                      className={`text-xs font-bold transition ${
                        isCompleted
                          ? "text-slate-900 dark:text-white"
                          : isInProgress
                          ? "text-purple-600 dark:text-purple-400"
                          : "text-slate-400"
                      }`}
                    >
                      {step.title}
                    </h4>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                      {isInProgress ? "In Progress..." : isCompleted ? "Completed" : step.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
