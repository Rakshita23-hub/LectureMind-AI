import { useState } from "react";
import { uploadLecture } from "../services/api";

export default function useUpload() {
  const [video, setVideo] = useState(null);

  const [loading, setLoading] = useState(false);

  const [lectureReady, setLectureReady] = useState(false);

  const [lectureId, setLectureId] = useState(null);

  const [progress, setProgress] = useState(0);

  const handleVideoChange = (file) => {
    setVideo(file);
    setLectureReady(false);
    setLectureId(null);
    setProgress(0);
  };

  const handleUpload = async () => {
    if (!video) return;

    try {
      setLoading(true);

      setProgress(15);

      const data = await uploadLecture(video);

      setProgress(100);

      setLectureId(data.lecture_id);

      setLectureReady(true);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return {
    video,
    loading,
    lectureReady,
    lectureId,
    progress,

    handleVideoChange,
    handleUpload,
  };
}