import React, { useState, useEffect } from "react";
import { adminAPI } from "../../services/api";
import { toast } from "react-toastify";
import {
  FaUsers,
  FaChalkboardTeacher,
  FaClock,
  FaUserFriends,
  FaEye,
  FaCheckCircle,
  FaTimesCircle,
  FaChartLine,
  FaSearch,
  FaFilter,
} from "react-icons/fa";

const AdminDashboard = () => {
  const [analytics, setAnalytics] = useState({
    total_students: 0,
    total_teachers: 0,
    pending_teachers: 0,
    active_users: 0,
  });

  const [pendingTeachers, setPendingTeachers] = useState([]);
  const [allTeachers, setAllTeachers] = useState([]);
  const [students, setStudents] = useState([]);
  const [activeTab, setActiveTab] = useState("pending");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedTeacher, setSelectedTeacher] = useState(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const analyticsRes = await adminAPI.getAnalytics();
      setAnalytics(analyticsRes.data);

      const pendingRes = await adminAPI.getPendingTeachers();
      setPendingTeachers(pendingRes.data);

      const teachersRes = await adminAPI.getAllTeachers();
      setAllTeachers(teachersRes.data);

      const studentsRes = await adminAPI.getAllStudents();
      setStudents(studentsRes.data);

      setLoading(false);
    } catch (error) {
      toast.error("Failed to fetch dashboard data");
      setLoading(false);
    }
  };

  const approveTeacher = async (id) => {
    try {
      await adminAPI.approveTeacher(id);
      toast.success("Teacher approved successfully!");
      fetchData();
    } catch (error) {
      toast.error(error.response?.data?.detail || "Failed to approve teacher");
    }
  };

  const rejectTeacher = async (id) => {
    try {
      await adminAPI.rejectTeacher(id);
      toast.success("Teacher rejected and removed!");
      fetchData();
    } catch (error) {
      toast.error(error.response?.data?.detail || "Failed to reject teacher");
    }
  };

  const viewTeacherDetails = (teacher) => {
    setSelectedTeacher(teacher);
    setShowDetailsModal(true);
  };

  const filteredTeachers = pendingTeachers.filter((teacher) => {
    const searchLower = searchTerm.toLowerCase();
    return (
      teacher.name.toLowerCase().includes(searchLower) ||
      teacher.email.toLowerCase().includes(searchLower) ||
      teacher.subjects.toLowerCase().includes(searchLower)
    );
  });

  const AnalyticsCard = ({ icon, title, value, color, subtitle }) => (
    <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-gray-600 text-sm font-medium mb-1">{title}</p>
          <p className={`text-3xl font-bold ${color}`}>{value}</p>
          {subtitle && <p className="text-gray-500 text-sm mt-1">{subtitle}</p>}
        </div>
        <div
          className={`p-4 rounded-full ${color.replace("text-", "bg-").replace("600", "100").replace("500", "100").replace("400", "100")}`}
        >
          {icon}
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-secondary text-white px-6 py-4">
        <div className="container mx-auto flex justify-between items-center">
          <div className="flex items-center gap-3">
            <FaChartLine className="text-2xl" />
            <h1 className="text-2xl font-bold">Admin Dashboard</h1>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-gray-300">Admin Panel</span>
            <button
              onClick={() => (window.location.href = "/")}
              className="bg-primary text-white px-4 py-2 rounded-lg hover:bg-opacity-90"
            >
              Exit Admin
            </button>
          </div>
        </div>
      </div>
      {/* Main Content */}
      <div className="container mx-auto px-6 py-8">
        {/* Analytics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <AnalyticsCard
            icon={
              <FaUsers
                className={`text-2xl ${analytics.total_students > 0 ? "text-primary" : "text-gray-400"}`}
              />
            }
            title="Total Students"
            value={analytics.total_students}
            color="text-primary"
            subtitle="Registered students"
          />

          <AnalyticsCard
            icon={
              <FaChalkboardTeacher
                className={`text-2xl ${analytics.total_teachers > 0 ? "text-accent" : "text-gray-400"}`}
              />
            }
            title="Total Teachers"
            value={analytics.total_teachers}
            color="text-accent"
            subtitle="Verified tutors"
          />

          <AnalyticsCard
            icon={
              <FaClock
                className={`text-2xl ${analytics.pending_teachers > 0 ? "text-yellow-500" : "text-gray-400"}`}
              />
            }
            title="Pending Verifications"
            value={analytics.pending_teachers}
            color="text-yellow-500"
            subtitle="Awaiting approval"
          />

          <AnalyticsCard
            icon={
              <FaUserFriends
                className={`text-2xl ${analytics.active_users > 0 ? "text-green-500" : "text-gray-400"}`}
              />
            }
            title="Active Users"
            value={analytics.active_users}
            color="text-green-500"
            subtitle="Total platform users"
          />
        </div>
        {/* Tabs */}
        <div className="bg-white rounded-lg shadow-md">
          <div className="border-b">
            <div className="flex gap-6 px-6">
              <button
                onClick={() => setActiveTab("pending")}
                className={`py-4 px-2 font-semibold transition border-b-2 ${
                  activeTab === "pending"
                    ? "border-primary text-primary"
                    : "border-transparent text-gray-600 hover:text-gray-800"
                }`}
              >
                <FaClock className="inline mr-2" />
                Pending Verifications ({pendingTeachers.length})
              </button>

              <button
                onClick={() => setActiveTab("all-teachers")}
                className={`py-4 px-2 font-semibold transition border-b-2 ${
                  activeTab === "all-teachers"
                    ? "border-primary text-primary"
                    : "border-transparent text-gray-600 hover:text-gray-800"
                }`}
              >
                <FaChalkboardTeacher className="inline mr-2" />
                All Teachers ({allTeachers.length})
              </button>

              <button
                onClick={() => setActiveTab("students")}
                className={`py-4 px-2 font-semibold transition border-b-2 ${
                  activeTab === "students"
                    ? "border-primary text-primary"
                    : "border-transparent text-gray-600 hover:text-gray-800"
                }`}
              >
                <FaUsers className="inline mr-2" />
                Students ({students.length})
              </button>
            </div>
          </div>
          {/* Tab Content */}
          <div className="p-6">
            {/* Pending Verifications Tab */}
            {activeTab === "pending" && (
              <div>
                {/* Search Bar */}
                <div className="flex gap-4 mb-6">
                  <div className="flex-grow">
                    <div className="flex items-center gap-2 bg-background px-4 py-2 rounded-lg">
                      <FaSearch className="text-gray-500" />
                      <input
                        type="text"
                        placeholder="Search by name, email, or subjects..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="bg-transparent outline-none w-full"
                      />
                    </div>
                  </div>
                  <button className="bg-gray-200 text-gray-700 px-4 py-2 rounded-lg flex items-center gap-2">
                    <FaFilter />
                    Filter
                  </button>
                </div>

                {/* Teachers Table */}
                {loading ? (
                  <div className="text-center py-12">
                    <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-primary mx-auto mb-4"></div>
                    <p className="text-gray-600">Loading...</p>
                  </div>
                ) : filteredTeachers.length === 0 ? (
                  <div className="text-center py-12">
                    <FaCheckCircle className="text-6xl text-green-500 mx-auto mb-4" />
                    <p className="text-xl text-gray-600">
                      No pending verifications!
                    </p>
                    <p className="text-gray-500 mt-2">
                      All teachers have been verified.
                    </p>
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="bg-background border-b-2">
                          <th className="p-4 text-left font-semibold text-secondary">
                            Name
                          </th>
                          <th className="p-4 text-left font-semibold text-secondary">
                            Email
                          </th>
                          <th className="p-4 text-left font-semibold text-secondary">
                            Phone
                          </th>
                          <th className="p-4 text-left font-semibold text-secondary">
                            Subjects
                          </th>
                          <th className="p-4 text-left font-semibold text-secondary">
                            Experience
                          </th>
                          <th className="p-4 text-left font-semibold text-secondary">
                            Fee/Hour
                          </th>
                          <th className="p-4 text-left font-semibold text-secondary">
                            Submitted
                          </th>
                          <th className="p-4 text-left font-semibold text-secondary">
                            Documents
                          </th>
                          <th className="p-4 text-left font-semibold text-secondary">
                            Actions
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredTeachers.map((teacher) => (
                          <tr
                            key={teacher.id}
                            className="border-b hover:bg-gray-50 transition"
                          >
                            <td className="p-4">
                              <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-white font-semibold">
                                  {teacher.name.charAt(0)}
                                </div>
                                <span className="font-semibold">
                                  {teacher.name}
                                </span>
                              </div>
                            </td>
                            <td className="p-4 text-gray-700">
                              {teacher.email}
                            </td>
                            <td className="p-4 text-gray-700">
                              {teacher.phone}
                            </td>
                            <td className="p-4 text-gray-700">
                              {teacher.subjects}
                            </td>
                            <td className="p-4 text-gray-700">
                              {teacher.experience} years
                            </td>
                            <td className="p-4 text-primary font-semibold">
                              ₹{teacher.hourly_fee}
                            </td>
                            <td className="p-4 text-gray-600">
                              {new Date(
                                teacher.created_at,
                              ).toLocaleDateString()}
                            </td>
                            <td className="p-4">
                              <button
                                onClick={() => viewTeacherDetails(teacher)}
                                className="text-primary hover:text-opacity-80 flex items-center gap-1"
                              >
                                <FaEye />
                                View
                              </button>
                            </td>
                            <td className="p-4">
                              <div className="flex gap-2">
                                <button
                                  onClick={() => approveTeacher(teacher.id)}
                                  className="bg-primary text-white px-3 py-1 rounded hover:bg-opacity-90 flex items-center gap-1"
                                >
                                  <FaCheckCircle />
                                  Approve
                                </button>
                                <button
                                  onClick={() => rejectTeacher(teacher.id)}
                                  className="bg-red-500 text-white px-3 py-1 rounded hover:bg-opacity-90 flex items-center gap-1"
                                >
                                  <FaTimesCircle />
                                  Reject
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            )}

            {/* All Teachers Tab */}

            {activeTab === "all-teachers" && (
              <div className="overflow-x-auto">
                {allTeachers.length === 0 ? (
                  <p className="text-center text-gray-500 py-10">
                    No teachers found
                  </p>
                ) : (
                  <table className="w-full">
                    <thead>
                      <tr className="bg-background border-b-2">
                        <th className="p-4 text-left">Name</th>
                        <th className="p-4 text-left">Email</th>
                        <th className="p-4 text-left">Phone</th>
                        <th className="p-4 text-left">Subjects</th>
                        <th className="p-4 text-left">Status</th>
                      </tr>
                    </thead>

                    <tbody>
                      {allTeachers.map((teacher) => (
                        <tr key={teacher.id} className="border-b">
                          <td className="p-4">{teacher.name}</td>
                          <td className="p-4">{teacher.email}</td>
                          <td className="p-4">{teacher.phone}</td>
                          <td className="p-4">{teacher.subjects}</td>
                          <td className="p-4">
                            {teacher.is_verified ? "Verified" : "Pending"}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>
            )}

            {/* Students Tab */}

            {activeTab === "students" && (
              <div className="overflow-x-auto">
                {students.length === 0 ? (
                  <p className="text-center text-gray-500 py-10">
                    No students found
                  </p>
                ) : (
                  <table className="w-full">
                    <thead>
                      <tr className="bg-background border-b-2">
                        <th className="p-4 text-left">Name</th>
                        <th className="p-4 text-left">Email</th>
                        <th className="p-4 text-left">Phone</th>
                      </tr>
                    </thead>

                    <tbody>
                      {students.map((student) => (
                        <tr key={student.id} className="border-b">
                          <td className="p-4">{student.name}</td>
                          <td className="p-4">{student.email}</td>
                          <td className="p-4">{student.phone}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>
            )}
          </div>{" "}
          {/* End p-6 */}
        </div>{" "}
        {/* End bg-white */}
      </div>{" "}
      {/* End container */}
      {/* Teacher Details Modal */}
      {showDetailsModal && selectedTeacher && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full mx-4 max-h-screen overflow-y-auto">
            <div className="bg-primary text-white p-6">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold">
                  Teacher Verification Details
                </h2>
                <button
                  onClick={() => setShowDetailsModal(false)}
                  className="text-white hover:text-opacity-80 text-2xl"
                >
                  ✕
                </button>
              </div>
            </div>

            <div className="p-6">
              {/* Profile Info */}
              <div className="flex items-start gap-6 mb-8">
                <div className="w-32 h-32 bg-gray-200 rounded-full flex items-center justify-center text-4xl text-gray-500">
                  {selectedTeacher.name.charAt(0)}
                </div>
                <div className="flex-grow">
                  <h3 className="text-2xl font-bold text-secondary mb-2">
                    {selectedTeacher.name}
                  </h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-gray-600">Email</p>
                      <p className="font-semibold">{selectedTeacher.email}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Phone</p>
                      <p className="font-semibold">{selectedTeacher.phone}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Experience</p>
                      <p className="font-semibold">
                        {selectedTeacher.experience} years
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Hourly Fee</p>
                      <p className="font-semibold text-primary">
                        ₹{selectedTeacher.hourly_fee}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Subjects */}
              <div className="mb-6">
                <h4 className="text-lg font-semibold text-secondary mb-2">
                  Teaching Subjects
                </h4>
                <p className="text-gray-700">{selectedTeacher.subjects}</p>
              </div>

              {/* Documents */}
              <div className="mb-6">
                <h4 className="text-lg font-semibold text-secondary mb-4">
                  Uploaded Documents
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-background p-4 rounded-lg">
                    <h5 className="font-semibold text-secondary mb-2">
                      📄 Aadhaar Card
                    </h5>
                    {selectedTeacher.aadhaar_url ? (
                      <a
                        href={selectedTeacher.aadhaar_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary hover:text-opacity-80 flex items-center gap-2"
                      >
                        <FaEye />
                        View Document
                      </a>
                    ) : (
                      <p className="text-gray-500">Not uploaded</p>
                    )}
                  </div>

                  <div className="bg-background p-4 rounded-lg">
                    <h5 className="font-semibold text-secondary mb-2">
                      🗳️ Voter ID
                    </h5>
                    {selectedTeacher.voter_id_url ? (
                      <a
                        href={selectedTeacher.voter_id_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary hover:text-opacity-80 flex items-center gap-2"
                      >
                        <FaEye />
                        View Document
                      </a>
                    ) : (
                      <p className="text-gray-500">Not uploaded</p>
                    )}
                  </div>

                  <div className="bg-background p-4 rounded-lg">
                    <h5 className="font-semibold text-secondary mb-2">
                      🎓 Qualification
                    </h5>
                    {selectedTeacher.qualification_url ? (
                      <a
                        href={selectedTeacher.qualification_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary hover:text-opacity-80 flex items-center gap-2"
                      >
                        <FaEye />
                        View Document
                      </a>
                    ) : (
                      <p className="text-gray-500">Not uploaded</p>
                    )}
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4 pt-6 border-t">
                <button
                  onClick={() => {
                    approveTeacher(selectedTeacher.id);
                    setShowDetailsModal(false);
                  }}
                  className="bg-primary text-white px-6 py-3 rounded-lg font-semibold hover:bg-opacity-90 flex items-center gap-2"
                >
                  <FaCheckCircle className="text-xl" />
                  Approve Teacher
                </button>
                <button
                  onClick={() => {
                    rejectTeacher(selectedTeacher.id);
                    setShowDetailsModal(false);
                  }}
                  className="bg-red-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-opacity-90 flex items-center gap-2"
                >
                  <FaTimesCircle className="text-xl" />
                  Reject & Remove
                </button>
                <button
                  onClick={() => setShowDetailsModal(false)}
                  className="bg-gray-300 text-gray-700 px-6 py-3 rounded-lg font-semibold"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
