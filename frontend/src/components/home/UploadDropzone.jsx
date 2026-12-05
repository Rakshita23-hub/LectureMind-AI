import { UploadCloud } from "lucide-react";
import { useRef } from "react";
import { motion } from "framer-motion";

export default function UploadDropzone({
  video,
  onVideoChange,
  onUpload,
  loading,
}) {
  const inputRef = useRef(null);

  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: .4 }}
      className="mt-14"
    >
      <div
        onClick={() => inputRef.current.click()}
        className="
        bg-white
        rounded-3xl
        border-2
        border-dashed
        border-slate-300
        hover:border-violet-500
        hover:bg-violet-50/30
        transition-all
        duration-300
        px-10
        py-14
        text-center
        cursor-pointer
        shadow-sm
        "
      >
        <div className="w-20 h-20 rounded-full bg-violet-100 flex items-center justify-center mx-auto">

          <UploadCloud
            size={42}
            className="text-violet-600"
          />

        </div>

        <h2 className="mt-8 text-3xl font-semibold text-slate-900">
          Drop your lecture video
        </h2>

        <p className="mt-3 text-slate-500 text-lg">
          Drag & Drop or click to browse
        </p>

        <div className="mt-6 text-sm text-slate-400">
          MP4 • AVI • MOV • MKV • Maximum 2 GB
        </div>

        <button
          type="button"
          className="mt-10 px-8 py-3 rounded-xl bg-violet-600 hover:bg-violet-700 text-white font-medium transition"
        >
          Browse Files
        </button>

        

      </div>
      {video && (
  <div className="mt-8">

    <div className="inline-flex items-center rounded-xl bg-green-100 px-5 py-3">

      <span className="text-green-700 font-medium">
        ✓ {video.name}
      </span>

    </div>

    <button
  type="button"
  onClick={onUpload}
  className="
    mt-8
    mx-auto
    flex
    items-center
    justify-center
    gap-3
    px-12
    py-4
    rounded-2xl
    bg-gradient-to-r
    from-violet-600
    to-purple-700
    text-white
    text-lg
    font-semibold
    shadow-xl
    hover:scale-105
    hover:shadow-2xl
    transition-all
    duration-300
  "
>
  {loading ? "Uploading..." : "🚀 Upload Lecture"}
</button>

  </div>
)}

      <input
        hidden
        ref={inputRef}
        type="file"
        accept="video/*"
        onChange={(e) => onVideoChange(e.target.files[0])}
      />
    </motion.div>
  );
}