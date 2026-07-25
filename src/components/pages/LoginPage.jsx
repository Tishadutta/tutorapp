import React, { useState , useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { toast } from "react-toastify";

const LoginPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { login, registerStudent, registerTeacher } = useAuth();

  const [mode, setMode] = useState("student-login");
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    name: "",
    phone: "",

    aadhaar_file: null,
    voter_file: null,
    qualification_file: null,

    experience: 0,
    subjects: "",
    hourly_fee: 0,
    address: "",

    latitude: "",
    longitude: "",
  });

  const roleFromQuery = new URLSearchParams(location.search).get("role");
  console.log("URL Role:", roleFromQuery);
  console.log("Current Mode:", mode);

  useEffect(() => {
    if (roleFromQuery === "student" || roleFromQuery === "teacher") {
      setMode(roleFromQuery + "-login");
    }
  }, [roleFromQuery]);

  const getCurrentLocation = () => {
    if (!navigator.geolocation) {
      toast.error("Geolocation is not supported by your browser");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setFormData((prev) => ({
          ...prev,
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        }));

        toast.success("Location captured successfully");
      },
      () => {
        toast.error("Unable to fetch location");
      },
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (
           mode === "student-login" ||
           mode === "teacher-login" 
          //  mode === "admin-login"
      ) {
        let role = "";

        if (mode === "student-login") {
          role = "student";
        } else if (mode === "teacher-login") {
          role = "teacher";
        }
// } else if (mode === "admin-login") {
//   role = "admin";
// }
       console.log("Trying login for:", role);
       console.log("Current Mode:", mode);
       console.log("Sending Role:", role);
       await login(formData.email, formData.password, role);

       console.log("Login successful");
       toast.success("Login successful!");

       if (role === "student") {
         console.log("Navigating to student");
         navigate("/student/dashboard");
       } else if (role === "teacher") {
         console.log("Navigating to teacher");
         navigate("/teacher/dashboard");
       } else {
         console.log("Navigating to admin");
         navigate("/admin/dashboard");
       } 
      } else if (mode === "student-register") {
        await registerStudent({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          password: formData.password,
          address: formData.address,
        });
        toast.success("Registration successful! Please login.");
        setMode("student-login");
      } else if (mode === "teacher-register") {
        console.log("Teacher Registration Data:", {
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          experience: formData.experience,
          subjects: formData.subjects,
          hourly_fee: formData.hourly_fee,
        });
        const teacherData = new FormData();

        teacherData.append("name", formData.name);
        teacherData.append("email", formData.email);
        teacherData.append("phone", formData.phone);
        teacherData.append("password", formData.password);

        teacherData.append("latitude", formData.latitude);

        teacherData.append("longitude", formData.longitude);

        teacherData.append("experience", Number(formData.experience));

        teacherData.append("hourly_fee", Number(formData.hourly_fee));

        teacherData.append("subjects", formData.subjects);

        teacherData.append("address", formData.address);

        teacherData.append("aadhaar_file", formData.aadhaar_file);

        teacherData.append("voter_file", formData.voter_file);

        teacherData.append("qualification_file", formData.qualification_file);

        await registerTeacher(teacherData);
        toast.success(
          "Registration successful! Please wait for admin verification.",
        );
        setMode("teacher-login");
      }
    } catch (error) {
      toast.error(error.response?.data?.detail || "Something went wrong");
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center py-12 px-4">
      <div className="max-w-md w-full bg-white rounded-lg shadow-lg p-8">
        <div className="flex justify-center mb-6">
          <button
            onClick={() => setMode("student-login")}
            className={`px-4 py-2 ${mode === "student-login" || mode === "student-register" ? "bg-primary text-white" : "bg-gray-200"}`}
          >
            Student
          </button>
          <button
            onClick={() => setMode("teacher-login")}
            className={`px-4 py-2 ${mode === "teacher-login" || mode === "teacher-register" ? "bg-primary text-white" : "bg-gray-200"}`}
          >
            Teacher
          </button>
          {/* <button
            onClick={() => setMode("admin-login")}
            className={`px-4 py-2 ${
              mode === "admin-login" ? "bg-primary text-white" : "bg-gray-200"
            }`}
          >
            Admin
          </button> */}
        </div>

        <div className="flex justify-center mb-6 gap-4">
          {mode.includes("login") && (
            <button
              onClick={() => setMode(mode.replace("login", "register"))}
              className="text-primary"
            >
              Register
            </button>
          )}
          {mode.includes("register") && (
            <button
              onClick={() => setMode(mode.replace("register", "login"))}
              className="text-primary"
            >
              Login
            </button>
          )}
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {mode.includes("register") && (
            <>
              <input
                type="text"
                placeholder="Full Name"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                className="w-full px-4 py-2 border rounded-lg"
                required
              />
              <input
                type="tel"
                placeholder="Phone Number"
                value={formData.phone}
                onChange={(e) =>
                  setFormData({ ...formData, phone: e.target.value })
                }
                className="w-full px-4 py-2 border rounded-lg"
                required
              />
              <input
                type="text"
                placeholder="Address"
                value={formData.address}
                onChange={(e) =>
                  setFormData({ ...formData, address: e.target.value })
                }
                className="w-full px-4 py-2 border rounded-lg"
                required
              />
            </>
          )}

          <input
            type="email"
            placeholder="Email"
            value={formData.email}
            onChange={(e) =>
              setFormData({ ...formData, email: e.target.value })
            }
            className="w-full px-4 py-2 border rounded-lg"
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={formData.password}
            onChange={(e) =>
              setFormData({ ...formData, password: e.target.value })
            }
            className="w-full px-4 py-2 border rounded-lg"
            required
          />

          {mode === "teacher-register" && (
            <>
              <div>
                <label className="block text-sm font-medium mb-1">
                  Aadhaar Card
                </label>

                <input
                  type="file"
                  accept=".jpg,.jpeg,.png,.pdf"
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      aadhaar_file: e.target.files[0],
                    })
                  }
                  className="w-full px-4 py-2 border rounded-lg"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">
                  Voter ID Card
                </label>

                <input
                  type="file"
                  accept=".jpg,.jpeg,.png,.pdf"
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      voter_file: e.target.files[0],
                    })
                  }
                  className="w-full px-4 py-2 border rounded-lg"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">
                  Qualification Certificate
                </label>

                <input
                  type="file"
                  accept=".jpg,.jpeg,.png,.pdf"
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      qualification_file: e.target.files[0],
                    })
                  }
                  className="w-full px-4 py-2 border rounded-lg"
                  required
                />
              </div>
              <button
                type="button"
                onClick={getCurrentLocation}
                className="w-full bg-blue-500 text-white py-2 rounded-lg"
              >
                📍 Use My Current Location
              </button>

              {formData.latitude && formData.longitude && (
                <div className="text-green-600 text-sm">
                  Location Captured Successfully
                </div>
              )}
              
              <input
                type="number"
                placeholder="Experience (years)"
                value={formData.experience}
                onChange={(e) =>
                  setFormData({ ...formData, experience: e.target.value })
                }
                className="w-full px-4 py-2 border rounded-lg"
              />
              <input
                type="text"
                placeholder="Subjects"
                value={formData.subjects}
                onChange={(e) =>
                  setFormData({ ...formData, subjects: e.target.value })
                }
                className="w-full px-4 py-2 border rounded-lg"
                required
              />
              <input
                type="number"
                placeholder="Hourly Fee (₹)"
                value={formData.hourly_fee}
                onChange={(e) =>
                  setFormData({ ...formData, hourly_fee: e.target.value })
                }
                className="w-full px-4 py-2 border rounded-lg"
                required
              />
            </>
          )}

          <button
            type="submit"
            className="w-full bg-primary text-white py-3 rounded-lg font-semibold hover:bg-opacity-90"
          >
            {mode.includes("login") ? "Login" : "Register"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;
