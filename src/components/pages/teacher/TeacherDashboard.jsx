import React, { useState, useEffect } from "react";
import { teacherAPI, demoAPI } from "../../services/api";
import { toast } from "react-toastify";
import { useAuth } from "../../../context/AuthContext";
import { useNavigate } from "react-router-dom";

const TeacherDashboard = () => {
  const navigate = useNavigate();

  const { user, logout } = useAuth();
  const [profile, setProfile] = useState(null);
  const [status, setStatus] = useState("pending");

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = () => {
    teacherAPI.getProfile().then((res) => {
      setProfile(res.data);
      setStatus(res.data.is_verified ? "approved" : "pending");
    });
  };

  const handleUploadPhoto = (e) => {
    const file = e.target.files[0];
    if (file) {
      teacherAPI.uploadProfilePhoto(file).then((res) => {
        toast.success("Profile photo uploaded!");
        fetchProfile();
      });
    }
  };
  const handleLogout = () => {
    logout();
    navigate("/");
  };
  return (
    <div className="min-h-screen bg-background">
      <div className="bg-primary text-white px-6 py-4">
        <div className="container mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold">Teacher Dashboard</h1>
          <button
            onClick={handleLogout}
            className="bg-white text-primary px-4 py-2 rounded-lg"
          >
            Logout
          </button>
        </div>
      </div>

      <div className="container mx-auto px-6 py-6">
        <div className="bg-white p-6 rounded-lg shadow-md mb-6">
          <h2 className="text-xl font-semibold mb-4">Profile Status</h2>
          <div
            className={`px-4 py-2 rounded-lg ${status === "approved" ? "bg-green-100 text-green-800" : "bg-yellow-100 text-yellow-800"}`}
          >
            {status === "approved"
              ? "✓ Profile Approved"
              : "⏳ Pending Verification"}
          </div>
          {status === "pending" && (
            <p className="text-gray-600 mt-2">
              Your profile will be visible after admin approval.
            </p>
          )}
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-4">Manage Profile</h2>
          <input type="file" onChange={handleUploadPhoto} className="mb-4" />
          <button
            onClick={() => navigate("/teacher/edit-profile")}
            className="bg-primary text-white px-6 py-2 rounded-lg"
          >
            Update Profile
          </button>
        </div>
      </div>
    </div>
  );
};

export default TeacherDashboard;
