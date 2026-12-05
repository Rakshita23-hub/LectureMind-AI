import { useState } from "react";
import HeroSection from "../components/home/HeroSection";
import UploadDropzone from "../components/home/UploadDropzone";
import UploadProgress from "../components/home/UploadProgress";
import { uploadLecture } from "../services/api";
import ChatContainer from "../components/chat/ChatContainer";

export default function Home() {
  const [video, setVideo] = useState(null);
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [chatReady, setChatReady] = useState(false);
  const [lectureId, setLectureId] = useState(null);

  const handleVideoChange = (file) => {
    setVideo(file);
  };

const handleUpload = async () => {
  if (!video) return;

  try {
    setLoading(true);
    setProgress(0);

    // Start upload
    const uploadPromise = uploadLecture(video);

    // Smooth progress animation
    let current = 0;

    const interval = setInterval(() => {
      current += 5;

      if (current < 95) {
        setProgress(current);
      }
    }, 300);

    // Wait for backend
    const data = await uploadPromise;

    console.log(data);

    // Save lecture id
    setLectureId(data.lecture_id);

    clearInterval(interval);

    setProgress(100);

    setTimeout(() => {
      setLoading(false);
      setChatReady(true);
    }, 600);

  } catch (err) {
    console.error(err);
    setLoading(false);
  }
};
    if (chatReady) {
  return (
    <div className="h-full p-6">
      <ChatContainer lectureId={lectureId} />
    </div>
  );
}
if (loading) {
  return (
    <div className="h-full flex items-center justify-center p-8">
      <div className="w-full max-w-4xl">
        <UploadProgress progress={progress} />
      </div>
    </div>
  );
}

return (
  <div className="h-full flex items-center justify-center px-8">
    <div className="w-full max-w-5xl">
      <HeroSection />

      <UploadDropzone
        video={video}
        onVideoChange={handleVideoChange}
        onUpload={handleUpload}
        loading={loading}
      />
    </div>
  </div>
);
}