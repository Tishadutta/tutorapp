import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_API_URL;

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");

  if (token) {
    config.headers.token = token;
  }

  return config;
});

// Auth
export const authAPI = {
  login: (data) => api.post("/auth/login", data),
  registerStudent: (data) => api.post("/auth/register/student", data),
  registerTeacher: (data) =>
    api.post("/auth/register/teacher", data, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }),
  logout: () => api.post("/auth/logout"),
};

// Students
export const studentAPI = {
  getProfile: () => api.get("/students/profile"),
  updateProfile: (data) => api.put("/students/profile", data),
};

// Teachers
export const teacherAPI = {
  getAll: () => api.get("/teachers"),

  getProfile: () => api.get("/teachers/profile"),

  getNearby: (lat, lng, radius = 5,subject, maxPrice) => {
    console.log("API getNearby called with:", lat, lng, radius,subject,maxPrice);

    
    return api.get("/teachers/nearby", {
      params: {
        lat,
        lng,
        radius,
        subject,
        maxPrice,
      },
    });
  },

 

  getById: (id) => api.get(`/teachers/${id}`),

  updateProfile: (data) => api.put("/teachers/profile", data),

  uploadProfilePhoto: (file) => {
    const formData = new FormData();
    formData.append("file", file);

    return api.post("/teachers/upload-profile-photo", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
  },
};
  

// Reviews
export const reviewAPI = {
  create: (data) => api.post("/reviews", data),
  getByTeacher: (teacherId) => api.get(`/reviews/${teacherId}`),
};

// Demo Requests
export const demoAPI = {
  request: (data) => api.post("/demo", data),
};

// Admin
export const adminAPI = {
  getPendingTeachers: () => api.get("/admin/pending-teachers"),
  getAllTeachers: () => api.get("/admin/all-teachers"),
  getAllStudents: () => api.get("/admin/all-students"),
  approveTeacher: (id) => api.post(`/admin/approve-teacher/${id}`),
  rejectTeacher: (id) => api.post(`/admin/reject-teacher/${id}`),
  getAnalytics: () => api.get("/admin/analytics"),
};

export default api;
