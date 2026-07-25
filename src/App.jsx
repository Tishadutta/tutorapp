import React from "react";
import { Routes, Route } from "react-router-dom";
import LandingPage from "./components/pages/LandingPage";
import LoginPage from "./components/pages/LoginPage";
import StudentDashboard from "./components/pages/student/StudentDashboard";
import TeacherDashboard from "./components/pages/teacher/TeacherDashboard";
import AdminDashboard from "./components/pages/admin/AdminDashboard";
import TutorProfile from "./components/pages/student/TutorProfile";
import { AuthProvider } from "./context/AuthContext";
import EditProfile from "./components/pages/teacher/EditProfile";
import AdminLoginPage from "./components/pages/AdminLoginPage";
import ProtectedAdminRoute from "./components/ProtectedAdminRoute";
function App() {
  return (
    <AuthProvider>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/student/dashboard" element={<StudentDashboard />} />
        <Route path="/student/tutor/:id" element={<TutorProfile />} />
        <Route path="/teacher/dashboard" element={<TeacherDashboard />} />
        {/* <Route path="/admin/dashboard" element={<AdminDashboard />} /> */}
        <Route path="/teacher/edit-profile" element={<EditProfile />} />
        <Route path="/admin/login" element={<AdminLoginPage />} />
        <Route
          path="/admin/dashboard"
          element={
            <ProtectedAdminRoute>
              <AdminDashboard />
            </ProtectedAdminRoute>
          }
        />
      </Routes>
    </AuthProvider>
  );
}

export default App;
