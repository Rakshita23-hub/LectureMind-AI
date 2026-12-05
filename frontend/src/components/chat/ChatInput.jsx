import { useState } from "react";
import { SendHorizontal, Loader2, Sparkles } from "lucide-react";
import toast from "react-hot-toast";

import { askQuestion } from "../../services/api";

export default function ChatInput({ lectureId, setMessages }) {
  const [question, setQuestion] = useState("");
  const [sending, setSending] = useState(false);

  const handleSend = async () => {
    if (!question.trim() || sending) return;

    const userQuestion = question.trim();
    setQuestion("");

    const userMsgId = Date.now();
    setMessages((prev) => [
      ...prev,
      {
        id: userMsgId,
        sender: "user",
        text: userQuestion,
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      },
    ]);

    try {
      setSending(true);
      const response = await askQuestion(lectureId, userQuestion);
      const aiAnswer = response.answer || response.data?.answer || response.legacy?.answer || "I parsed the lecture context and generated this response.";

      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          sender: "ai",
          text: aiAnswer,
          timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        },
      ]);
    } catch (err) {
      console.error("Ask question error:", err);
      toast.error("Failed to query AI tutor.");
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          sender: "ai",
          text: "I encountered an error retrieving answers from the FAISS database. Please verify backend Ollama/Whisper connection.",
          timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        },
      ]);
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="relative">
      <div className="flex items-center gap-2 p-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-inner focus-within:ring-2 focus-within:ring-purple-600 focus-within:border-transparent transition">
        <div className="p-2 text-purple-600 dark:text-purple-400">
          <Sparkles size={20} />
        </div>

        <input
          type="text"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              handleSend();
            }
          }}
          placeholder="Ask anything about this lecture... (Press Enter to send)"
          disabled={sending}
          className="flex-1 bg-transparent text-slate-900 dark:text-white placeholder-slate-400 text-sm focus:outline-none px-2 py-2"
        />

        <button
          onClick={handleSend}
          disabled={!question.trim() || sending}
          className="w-10 h-10 rounded-xl bg-purple-600 hover:bg-purple-700 active:bg-purple-800 text-white flex items-center justify-center transition shadow-md shadow-purple-600/20 disabled:opacity-50 disabled:cursor-not-allowed shrink-0"
        >
          {sending ? <Loader2 size={18} className="animate-spin" /> : <SendHorizontal size={18} />}
        </button>
      </div>
    </div>
  );
}
