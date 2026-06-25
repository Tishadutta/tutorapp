import React from "react";
import { Link } from "react-router-dom";
import chalkboardBg from "../../assets/chalkboard-bg.png";
import {
  FaUserGraduate,
  FaChalkboardTeacher,
  FaShieldAlt,
  FaMapMarkerAlt,
  FaLock,
  FaComments,
} from "react-icons/fa";

const LandingPage = () => {
  const features = [
    {
      icon: FaShieldAlt,
      title: "Verified Teachers",
      desc: "All tutors verified with documents",
    },
    {
      icon: FaMapMarkerAlt,
      title: "Nearby Search",
      desc: "Find tutors within 5 km",
    },
    {
      icon: FaLock,
      title: "Secure Profiles",
      desc: "Safe and private information",
    },
    {
      icon: FaComments,
      title: "Easy Contact",
      desc: "Connect directly with tutors",
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      {/* Hero Section */}
      <div
        className="relative py-20 bg-cover bg-center"
        style={{
          backgroundImage: `url(${chalkboardBg})`,
        }}
      >
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/50"></div>

        <div className="relative container mx-auto px-6 text-center">
          <h1 className="text-5xl font-bold mb-6 text-white">
            Find Verified Home Tutors
          </h1>

          <p className="text-xl mb-8 text-white">
            Search for Tutors Near You - Connect with qualified teachers today
          </p>

          {/* Blur Glass Container */}
          <div className="bg-white/10 backdrop-blur-xl rounded-3xl px-12 py-8 shadow-2xl border border-white/20 inline-block">
            <div className="flex justify-center gap-16 flex-wrap">
              {/* Student Button */}
              <Link
                to="/login?role=student"
                className="flex flex-col items-center group"
              >
                <div className="w-36 h-36 bg-white rounded-full flex items-center justify-center shadow-lg transition-transform duration-300 group-hover:scale-110">
                  <FaUserGraduate className="text-6xl text-blue-600" />
                </div>

                <h3 className="text-2xl font-semibold mt-4 text-white">
                  Student
                </h3>
              </Link>

              {/* Teacher Button */}
              <Link
                to="/login?role=teacher"
                className="flex flex-col items-center group"
              >
                <div className="w-36 h-36 bg-white rounded-full flex items-center justify-center shadow-lg transition-transform duration-300 group-hover:scale-110">
                  <FaChalkboardTeacher className="text-6xl text-green-600" />
                </div>

                <h3 className="text-2xl font-semibold mt-4 text-white">
                  Teacher
                </h3>
              </Link>
            </div>
          </div>

          {/* Features */}
          <div className="container mx-auto px-6 py-16">
            <h2 className="text-3xl font-bold text-center  text-white">
              Why Choose TutorConnect?
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {features.map((feature, idx) => (
                <div
                  key={idx}
                  className="text-center p-6 bg-white rounded-lg shadow-md"
                >
                  <feature.icon className="text-4xl text-primary mb-4 mx-auto" />
                  <h3 className="text-xl font-semibold mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Testimonials */}
          <div className="bg-white py-16">
            <div className="container mx-auto px-6">
              <h2 className="text-3xl font-bold text-center text-secondary mb-12">
                What Our Users Say
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="p-6 bg-background rounded-lg">
                  <p className="text-gray-700 mb-4">
                    "Found a great math tutor within 2 km of my home. Highly
                    recommended!"
                  </p>
                  <p className="font-semibold">- Priya Sharma, Student</p>
                </div>
                <div className="p-6 bg-background rounded-lg">
                  <p className="text-gray-700 mb-4">
                    "As a tutor, this platform helped me reach more students
                    locally."
                  </p>
                  <p className="font-semibold">- Rajesh Kumar, Teacher</p>
                </div>
                <div className="p-6 bg-background rounded-lg">
                  <p className="text-gray-700 mb-4">
                    "Easy to use and verified tutors. Great experience!"
                  </p>
                  <p className="font-semibold">- Anjali Patel, Student</p>
                </div>
              </div>
            </div>
          </div>

          {/* Footer */}
          <footer className="bg-secondary text-white py-8">
            <div className="container mx-auto px-6 text-center">
              <p>© 2026 TutorConnect. All rights reserved.</p>
            </div>
          </footer>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;
