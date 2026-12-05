import { BrainCircuit } from "lucide-react";
import { motion } from "framer-motion";

export default function HeroSection() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="text-center"
    >
      <div className="mx-auto w-20 h-20 rounded-3xl bg-gradient-to-br from-violet-600 to-purple-700 flex items-center justify-center shadow-xl shadow-violet-300/30">

        <BrainCircuit className="text-white" size={38} />

      </div>

      <h1 className="mt-8 text-5xl font-bold tracking-tight text-slate-900">
        LectureMind AI
      </h1>

      <p className="mt-5 max-w-2xl mx-auto text-lg leading-8 text-slate-500">
        Transform your recorded lecture videos into an intelligent AI tutor.
        Upload a lecture, ask questions, generate summaries and instantly
        understand complex topics.
      </p>
    </motion.div>
  );
}