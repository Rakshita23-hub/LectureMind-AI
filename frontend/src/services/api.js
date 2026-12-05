import axios from "axios";

const api = axios.create({
  baseURL: "http://127.0.0.1:8000",
});

export const setAuthToken = (token) => {
  if (token) {
    api.defaults.headers.common.Authorization = `Bearer ${token}`;
  } else {
    delete api.defaults.headers.common.Authorization;
  }
};

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("lecturemind_access_token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("lecturemind_access_token");
      localStorage.removeItem("lecturemind_refresh_token");
      localStorage.removeItem("lecturemind_user");
      setAuthToken(null);
      if (!window.location.pathname.includes("/login")) {
        window.location.href = "/login";
      }
    }
    return Promise.reject(error);
  }
);

// Auth Endpoints
export const registerUser = async (payload) => {
  const response = await api.post("/auth/register", payload);
  return response.data;
};

export const loginUser = async (payload) => {
  const response = await api.post("/auth/login", payload);
  return response.data;
};

export const getProfile = async () => {
  const response = await api.get("/auth/me");
  return response.data;
};

// Upload & Status
export const uploadLecture = async (video) => {
  const formData = new FormData();
  formData.append("video", video);

  const response = await api.post("/upload", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return response.data;
};

export const getProcessingStatus = async () => {
  const response = await api.get("/status");
  return response.data;
};

// Lectures CRUD
export const getLectures = async () => {
  const response = await api.get("/lectures");
  return response.data;
};

export const getLectureDetails = async (lectureId) => {
  const response = await api.get(`/lecture/${lectureId}`);
  return response.data;
};

export const deleteLecture = async (lectureId) => {
  const response = await api.delete(`/lecture/${lectureId}`);
  return response.data;
};

// AI Features
export const askQuestion = async (lectureId, question) => {
  const formData = new FormData();
  formData.append("lecture_id", lectureId);
  formData.append("question", question);

  const response = await api.post("/ask", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return response.data;
};

export const getSummary = async (lectureId) => {
  const formData = new FormData();
  formData.append("lecture_id", lectureId);

  const response = await api.post("/summary", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return response.data;
};

export const getNotes = async (lectureId) => {
  const formData = new FormData();
  formData.append("lecture_id", lectureId);

  const response = await api.post("/notes", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return response.data;
};

export const getQuiz = async (lectureId) => {
  const formData = new FormData();
  formData.append("lecture_id", lectureId);

  const response = await api.post("/quiz", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return response.data;
};

export const getKeyPoints = async (lectureId) => {
  const formData = new FormData();
  formData.append("lecture_id", lectureId);

  const response = await api.post("/keypoints", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return response.data;
};

export default api;
