import { CheckCircle2, Loader2 } from "lucide-react";

export default function UploadProgress({ progress }) {
  const steps = [
    "Uploading Video",
    "Extracting Audio",
    "Generating Transcript",
    "Extracting Slides (OCR)",
    "Building AI Knowledge Base",
  ];

  return (
    <div className="mt-10 bg-white rounded-3xl shadow-md border p-8">

      <h2 className="text-2xl font-semibold mb-6">
        Processing Lecture
      </h2>

      <div className="w-full bg-slate-200 rounded-full h-3 mb-8">
        <div
          className="bg-gradient-to-r from-violet-600 to-purple-600 h-3 rounded-full transition-all duration-500"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="space-y-4">
        {steps.map((step, index) => {

  const completed = progress >= (index + 1) * 20;

  return (
    <div
      key={index}
      className="flex items-center gap-3"
    >
      {completed ? (
        <CheckCircle2
          className="text-green-600"
          size={22}
        />
      ) : (
        <Loader2
          className="animate-spin text-violet-600"
          size={22}
        />
      )}

      <span>{step}</span>

    </div>
  );

})}      </div>
    </div>
  );
}