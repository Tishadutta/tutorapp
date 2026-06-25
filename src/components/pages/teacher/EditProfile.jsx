import React, { useState, useEffect } from "react";
import { teacherAPI } from "../../services/api";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const EditProfile = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    subjects: "",
    experience: "",
    hourly_fee: "",
    address: "",
  });

  useEffect(() => {
    teacherAPI.getProfile().then((res) => {
      setFormData({
        name: res.data.name || "",
        phone: res.data.phone || "",
        subjects: res.data.subjects || "",
        experience: res.data.experience || "",
        hourly_fee: res.data.hourly_fee || "",
        address: res.data.address || "",
      });
    });
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await teacherAPI.updateProfile(formData);

      toast.success("Profile updated successfully!");
      navigate("/teacher/dashboard");
    } catch (error) {
      toast.error("Failed to update profile");
    }
  };

  return (
    <div className="min-h-screen bg-background flex justify-center items-center">
      <div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-xl">
        <h2 className="text-2xl font-bold mb-6">Edit Profile</h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            placeholder="Name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="w-full border px-4 py-2 rounded"
          />

          <input
            type="text"
            placeholder="Phone"
            value={formData.phone}
            onChange={(e) =>
              setFormData({ ...formData, phone: e.target.value })
            }
            className="w-full border px-4 py-2 rounded"
          />

          <input
            type="text"
            placeholder="Subjects"
            value={formData.subjects}
            onChange={(e) =>
              setFormData({ ...formData, subjects: e.target.value })
            }
            className="w-full border px-4 py-2 rounded"
          />

          <input
            type="number"
            placeholder="Experience"
            value={formData.experience}
            onChange={(e) =>
              setFormData({ ...formData, experience: e.target.value })
            }
            className="w-full border px-4 py-2 rounded"
          />

          <input
            type="number"
            placeholder="Hourly Fee"
            value={formData.hourly_fee}
            onChange={(e) =>
              setFormData({ ...formData, hourly_fee: e.target.value })
            }
            className="w-full border px-4 py-2 rounded"
          />

          <textarea
            placeholder="Address"
            value={formData.address}
            onChange={(e) =>
              setFormData({ ...formData, address: e.target.value })
            }
            className="w-full border px-4 py-2 rounded"
          />

          <button
            type="submit"
            className="bg-primary text-white px-6 py-2 rounded-lg"
          >
            Save Changes
          </button>
        </form>
      </div>
    </div>
  );
};

export default EditProfile;
