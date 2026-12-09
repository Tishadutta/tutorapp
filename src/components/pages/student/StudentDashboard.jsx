import React, { useState, useEffect } from "react";
import { teacherAPI } from "../../services/api";
import { toast } from "react-toastify";
import { useAuth } from "../../../context/AuthContext";
import { Link, useNavigate } from "react-router-dom";

const StudentDashboard = () => {
  
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const handleLogout = () => {
    logout();
    navigate("/");
  };
  const [tutors, setTutors] = useState([]);
  const [filters, setFilters] = useState({
    subject: "",
    maxPrice: "",
    
    maxDistance: 5,
  });
  
  const [location, setLocation] = useState({ lat: null, lng: null });

  useEffect(() => {
    getUserLocation();
  }, []);

  const getUserLocation = () => {
    if (!navigator.geolocation) {
      toast.error("Geolocation not supported");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const lat = position.coords.latitude;
        const lng = position.coords.longitude;

        console.log("LOCATION:", lat, lng);

        
        setLocation({ lat, lng });

        toast.success("Location detected successfully.");
      },
      (error) => {
        console.error(error);
        toast.error("Location permission denied. Showing all tutors.");

        teacherAPI.getAll().then((res) => setTutors(res.data));
      },
    );
  };

  const searchNearbyTutors = (lat, lng) => {
    console.log("Sending location:", {
      lat,
      lng,
      radius: filters.maxDistance,
      subject: filters.subject,
      maxPrice: filters.maxPrice,
    });

    teacherAPI
      .getNearby(lat, lng, filters.maxDistance,filters.subject,filters.maxPrice)
      // .then((res) => {
      //   console.log("Nearby tutors response:", res.data);
      //   setTutors(filterTutors(res.data));
      // })
      .then((res) => {
        console.log("API RESPONSE:", res.data);
        setTutors(res.data);
      })
      .catch((err) => {
        console.error("Nearby tutors error:", err.response?.data);
      });
  };

  const filterTutors = (tutors) => {
    return tutors.filter((tutor) => {
      if (
        filters.subject &&
        !tutor.subjects.toLowerCase().includes(filters.subject.toLowerCase())
      )
        return false;
      if (filters.maxPrice && tutor.hourly_fee > filters.maxPrice) return false;
      
      return true;
    });
  };

  // useEffect(() => {
  //   if (location.lat !== null && location.lng !== null) {
  //     searchNearbyTutors(location.lat, location.lng);
  //   }
  // }, [location, filters]);
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-primary text-white px-6 py-4">
        <div className="container mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold">TutorConnect</h1>
          <div className="flex gap-4">
            <span>{user?.email}</span>
            <button
              onClick={handleLogout}
              className="bg-white text-primary px-4 py-2 rounded-lg"
            >
              Logout
            </button>
          </div>
        </div>
      </div>

      {/* Search & Filters */}
      <div className="container mx-auto px-6 py-6">
        <div className="bg-white p-6 rounded-lg shadow-md mb-6">
          <h2 className="text-xl font-semibold mb-4">Find Tutors Nearby</h2>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            <input
              placeholder="Subject"
              value={filters.subject}
              onChange={(e) =>
                setFilters({ ...filters, subject: e.target.value })
              }
              className="px-4 py-2 border rounded-lg"
            />
            <input
              type="number"
              placeholder="Max Price (₹)"
              value={filters.maxPrice}
              onChange={(e) =>
                setFilters({ ...filters, maxPrice: e.target.value })
              }
              className="px-4 py-2 border rounded-lg"
            />

            <button
              onClick={getUserLocation}
              className="bg-primary text-white px-4 py-2 rounded-lg"
            >
              Use My Location
            </button>
            <button
              onClick={() => {
                if (!filters.subject.trim()) {
                  toast.error("Please enter a subject.");
                  return;
                }

                if (!filters.maxPrice) {
                  toast.error("Please enter your affordable fee.");
                  return;
                }

                if (location.lat === null || location.lng === null) {
                  toast.error("Please click Use My Location first.");
                  return;
                }

                searchNearbyTutors(location.lat, location.lng);
              }}
              className="bg-green-600 text-white px-4 py-2 rounded-lg"
            >
              Search Tutors
            </button>
          </div>
        </div>

        {/* Tutors Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tutors.map((tutor,index) => (
            <Link
              key={tutor.id}
              to={`/student/tutor/${tutor.id}`}
              className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition"
            >
              {index === 0 && (
                <div className="text-center text-green-600 font-bold mb-2">
                  ⭐ Recommended Tutor
                </div>
              )}
              <img
                src={tutor.profile_photo_url || "https://picsum.photos/150"}
                alt={tutor.name}
                className="w-32 h-32 rounded-full mx-auto mb-4"
              />
              <h3 className="text-xl font-semibold text-center mb-2">
                {tutor.name}
              </h3>
              <p className="text-gray-600 text-center mb-2">{tutor.subjects}</p>
              <p className="text-gray-600 text-center mb-2">
                ₹{tutor.hourly_fee}/hour
              </p>
              <p className="text-gray-600 text-center mb-2">
                {tutor.experience} years experience
              </p>
              <div className="flex justify-center items-center gap-4">
                <span className="text-accent">★ {tutor.rating || "N/A"}</span>
                {tutor.distance && (
                  <span className="text-primary">
                    {tutor.distance.toFixed(1)} km
                  </span>
                )}
              </div>
              {tutor.ml_score !== undefined && (
                <p className="text-center text-green-600 font-semibold mt-2">
                  ⭐ Recommended Score: {tutor.ml_score}
                </p>
              )}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;
