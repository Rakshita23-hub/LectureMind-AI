import { Bot, FileVideo } from "lucide-react";
import { useState } from "react";

import MessageBubble from "./MessageBubble";
import ChatInput from "./ChatInput";
import QuizCard from "./QuizCard";
import {
  getSummary,
  getNotes,
  getKeyPoints,
  getQuiz,
} from "../../services/api";
export default function ChatContainer({ lectureId }) {
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: "ai",
      text:
        "🎉 Your lecture has been processed successfully!\n\nI'm LectureMind AI. You can now ask me anything about your uploaded lecture, request summaries, explain difficult concepts, or generate study notes.",
    },
  ]);
  const [quizData, setQuizData] = useState([]);
  const handleQuiz = async () => {
  try {

    setMessages((prev) => [
      ...prev,
      {
        id: Date.now(),
        sender: "user",
        text: "Generate a quiz from this lecture.",
      },
    ]);
 
    const response = await getQuiz(lectureId);

console.log(response);

setQuizData(response.quiz);

  } catch (err) {
    console.error(err);
  }
};
  const handleKeyPoints = async () => {
  try {
    setMessages((prev) => [
      ...prev,
      {
        id: Date.now(),
        sender: "user",
        text: "Generate the key points from this lecture.",
      },
    ]);

    const response = await getKeyPoints(lectureId);

    setMessages((prev) => [
      ...prev,
      {
        id: Date.now() + 1,
        sender: "ai",
        text: response.keypoints,
      },
    ]);
  } catch (err) {
    console.error(err);
  }
};
  const handleNotes = async () => {
  try {
    setMessages((prev) => [
      ...prev,
      {
        id: Date.now(),
        sender: "user",
        text: "Generate detailed study notes.",
      },
    ]);

    const response = await getNotes(lectureId);

    setMessages((prev) => [
      ...prev,
      {
        id: Date.now() + 1,
        sender: "ai",
        text: response.notes,
      },
    ]);
  } catch (err) {
    console.error(err);
  }
};
  const handleSummary = async () => {
    try {
      // Show user request
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now(),
          sender: "user",
          text: "Summarize this lecture",
        },
      ]);

      const response = await getSummary(lectureId);

      // Show AI response
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          sender: "ai",
          text: response.summary,
        },
      ]);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="h-[85vh] flex flex-col bg-white rounded-3xl shadow-xl overflow-hidden">

      {/* Header */}
      <div className="border-b bg-gradient-to-r from-violet-600 to-purple-700 text-white px-8 py-5 flex items-center justify-between">

        <div className="flex items-center gap-4">

          <div className="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center">
            <FileVideo size={24} />
          </div>

          <div>
            <h2 className="text-xl font-bold">
              Operating Systems Lecture
            </h2>

            <p className="text-violet-100 text-sm">
              AI Tutor is ready
            </p>
          </div>

        </div>

      </div>

      {/* Welcome Card */}
      <div className="px-8 pt-8">

        <div className="bg-violet-50 border border-violet-200 rounded-2xl p-6 flex gap-4">

          <div className="w-12 h-12 rounded-full bg-violet-600 text-white flex items-center justify-center">
            <Bot size={22} />
          </div>

          <div>
            <h3 className="font-semibold text-slate-900">
              Welcome to LectureMind AI
            </h3>

            <p className="text-slate-600 mt-2 leading-7">
              Your lecture has been indexed successfully.
              Ask questions, request summaries,
              explain concepts, or generate study notes.
            </p>
          </div>

        </div>

      </div>

      {/* Messages */}
<div className="flex-1 overflow-y-auto px-8 py-6">

  {messages.map((msg) => (
    <MessageBubble
      key={msg.id}
      sender={msg.sender}
      text={msg.text}
    />
  ))}

  {quizData.length > 0 && (
    <QuizCard quiz={quizData} />
  )}

</div>

      {/* Bottom Section */}
      <div className="border-t bg-white p-5">

        {/* AI Actions */}
        <div className="mb-4">

          <p className="text-sm font-semibold text-slate-500 mb-3">
            AI Actions
          </p>

          <div className="flex flex-wrap gap-3">

            <button
              onClick={handleSummary}
              className="px-4 py-2 rounded-xl bg-violet-100 hover:bg-violet-200 text-violet-700 font-medium transition"
            >
              📄 Summarize
            </button>

            <button
  onClick={handleNotes}
  className="px-4 py-2 rounded-xl bg-violet-100 hover:bg-violet-200 text-violet-700 font-medium transition"
>
  📝 Notes
</button>

            <button
    onClick={handleQuiz}
             className="px-4 py-2 rounded-xl bg-violet-100 hover:bg-violet-200 text-violet-700 font-medium transition"
             >
              ❓ Quiz
            </button>

            <button
  onClick={handleKeyPoints}
  className="px-4 py-2 rounded-xl bg-violet-100 hover:bg-violet-200 text-violet-700 font-medium transition"
>
  🎯 Key Points
</button>

          </div>

        </div>

        {/* Chat Input */}
        <ChatInput
          lectureId={lectureId}
          messages={messages}
          setMessages={setMessages}
        />

      </div>

    </div>
  );
}