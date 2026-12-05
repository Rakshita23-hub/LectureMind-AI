import { useState } from "react";
import { Sparkles, User, Copy, Check, ThumbsUp, ThumbsDown } from "lucide-react";
import toast from "react-hot-toast";

export default function MessageBubble({ sender, text, timestamp }) {
  const isUser = sender === "user";
  const [copied, setCopied] = useState(false);
  const [liked, setLiked] = useState(null);

  const handleCopy = () => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    toast.success("Copied to clipboard!");
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className={`flex gap-3 mb-6 ${isUser ? "flex-row-reverse" : "flex-row"}`}>
      {/* Avatar */}
      <div
        className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 text-white font-bold shadow-md ${
          isUser
            ? "bg-gradient-to-tr from-indigo-600 to-purple-600"
            : "bg-gradient-to-tr from-purple-600 to-pink-600"
        }`}
      >
        {isUser ? <User size={18} /> : <Sparkles size={18} />}
      </div>

      {/* Message Box */}
      <div className={`max-w-[80%] space-y-1.5 ${isUser ? "items-end" : "items-start"}`}>
        <div className="flex items-center gap-2 text-[11px] font-semibold text-slate-400 px-1">
          <span>{isUser ? "You" : "LectureMind AI"}</span>
          <span>•</span>
          <span>{timestamp || "Just now"}</span>
        </div>

        <div
          className={`rounded-2xl px-5 py-4 text-sm leading-relaxed whitespace-pre-wrap shadow-sm border ${
            isUser
              ? "bg-purple-600 text-white border-purple-500/50 rounded-tr-xs"
              : "bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 border-slate-200 dark:border-slate-800 rounded-tl-xs"
          }`}
        >
          {text}
        </div>

        {/* AI Action toolbar */}
        {!isUser && (
          <div className="flex items-center gap-2 text-xs text-slate-400 pt-1 px-1">
            <button
              onClick={handleCopy}
              className="p-1 rounded-md hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-700 dark:hover:text-slate-200 transition flex items-center gap-1"
              title="Copy message"
            >
              {copied ? <Check size={14} className="text-emerald-500" /> : <Copy size={14} />}
              <span className="text-[11px]">{copied ? "Copied" : "Copy"}</span>
            </button>
            <button
              onClick={() => setLiked(liked === "up" ? null : "up")}
              className={`p-1 rounded-md hover:bg-slate-100 dark:hover:bg-slate-800 transition ${
                liked === "up" ? "text-purple-600 dark:text-purple-400" : ""
              }`}
              title="Helpful"
            >
              <ThumbsUp size={14} />
            </button>
            <button
              onClick={() => setLiked(liked === "down" ? null : "down")}
              className={`p-1 rounded-md hover:bg-slate-100 dark:hover:bg-slate-800 transition ${
                liked === "down" ? "text-rose-600 dark:text-rose-400" : ""
              }`}
              title="Not helpful"
            >
              <ThumbsDown size={14} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}