import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { teacherAPI, reviewAPI, demoAPI } from "../../services/api";
import { toast } from "react-toastify";
import { useAuth } from "../../../context/AuthContext";
import {
  FaStar,
  FaMapMarkerAlt,
  FaChalkboardTeacher,
  FaDollarSign,
  FaCheckCircle,
  FaPhone,
  FaEnvelope,
  FaShoppingCart,
  FaCalendarCheck,
  FaHeart,
  FaRegHeart,
} from "react-icons/fa";

const TutorProfile = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();

  const [tutor, setTutor] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [isFavorite, setIsFavorite] = useState(false);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [showDemoForm, setShowDemoForm] = useState(false);
  const [reviewForm, setReviewForm] = useState({
    rating: 5,
    review: "",
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTutorDetails();
    fetchReviews();
  }, [id]);

  const fetchTutorDetails = async () => {
    try {
      const response = await teacherAPI.getById(id);
      setTutor(response.data);
      setLoading(false);
    } catch (error) {
      toast.error("Failed to load tutor details");
      navigate("/student/dashboard");
    }
  };

  const fetchReviews = async () => {
    try {
      const response = await reviewAPI.getByTeacher(id);
      setReviews(response.data);
    } catch (error) {
      console.error("Failed to fetch reviews");
    }
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();

    if (!isAuthenticated()) {
      toast.error("Please login to submit a review");
      navigate("/login");
      return;
    }

    try {
      await reviewAPI.create({
        teacher_id: parseInt(id),
        rating: reviewForm.rating,
        review: reviewForm.review,
      });

      toast.success("Review submitted successfully!");
      setShowReviewForm(false);
      setReviewForm({ rating: 5, review: "" });
      fetchReviews();
    } catch (error) {
      toast.error(error.response?.data?.detail || "Failed to submit review");
    }
  };

  const handleDemoRequest = async () => {
    if (!isAuthenticated()) {
      toast.error("Please login to request a demo class");
      navigate("/login");
      return;
    }

    try {
      await demoAPI.request({
        teacher_id: parseInt(id),
      });

      toast.success("Demo class requested successfully!");
      setShowDemoForm(false);
    } catch (error) {
      toast.error(error.response?.data?.detail || "Failed to request demo");
    }
  };

  const handleContactTutor = () => {
    if (!isAuthenticated()) {
      toast.error("Please login to contact tutor");
      navigate("/login");
      return;
    }

    // Open phone/email in new window
    window.open(`https://wa.me/${tutor.phone}`, "whatsapp");
  };

  const handleAddToFavorite = () => {
    if (!isAuthenticated()) {
      toast.error("Please login to add favorites");
      navigate("/login");
      return;
    }

    setIsFavorite(!isFavorite);
    toast.success(
      isFavorite ? "Removed from favorites" : "Added to favorites!",
    );
  };

  const renderRatingStars = (rating) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <FaStar
          key={i}
          className={i <= rating ? "text-accent" : "text-gray-300"}
        />,
      );
    }
    return stars;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-gray-600">Loading tutor profile...</p>
        </div>
      </div>
    );
  }

  if (!tutor) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <p className="text-xl text-gray-600 mb-4">Tutor not found</p>
          <button
            onClick={() => navigate("/student/dashboard")}
            className="bg-primary text-white px-6 py-2 rounded-lg"
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-primary text-white px-6 py-4">
        <div className="container mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold">TutorConnect</h1>
          <button
            onClick={() => navigate("/student/dashboard")}
            className="bg-white text-primary px-4 py-2 rounded-lg hover:bg-gray-100"
          >
            ← Back to Search
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Tutor Profile */}
          <div className="lg:col-span-2">
            {/* Profile Card */}
            <div className="bg-white rounded-lg shadow-md p-8 mb-6">
              <div className="flex items-start gap-6">
                {/* Profile Photo */}
                <div className="flex-shrink-0">
                  <img
                    src={
                      tutor.profile_photo_url ||
                      "https://via.placeholder.com/200x200?text=Tutor"
                    }
                    alt={tutor.name}
                    className="w-48 h-48 rounded-full object-cover border-4 border-primary"
                  />
                  {tutor.is_verified && (
                    <div className="flex items-center gap-1 mt-3 justify-center">
                      <FaCheckCircle className="text-primary" />
                      <span className="text-sm text-gray-600">
                        Verified Tutor
                      </span>
                    </div>
                  )}
                </div>

                {/* Profile Info */}
                <div className="flex-grow">
                  <div className="flex items-center gap-3 mb-2">
                    <h2 className="text-3xl font-bold text-secondary">
                      {tutor.name}
                    </h2>
                    {handleAddToFavorite && (
                      <button
                        onClick={handleAddToFavorite}
                        className="text-2xl hover:text-accent transition"
                      >
                        {isFavorite ? (
                          <FaHeart className="text-accent" />
                        ) : (
                          <FaRegHeart />
                        )}
                      </button>
                    )}
                  </div>

                  {/* Rating */}
                  <div className="flex items-center gap-2 mb-4">
                    <div className="flex">
                      {renderRatingStars(tutor.rating || 0)}
                    </div>
                    <span className="text-gray-700 font-semibold">
                      {tutor.rating ? tutor.rating.toFixed(1) : "N/A"}
                    </span>
                    <span className="text-gray-500">
                      ({reviews.length} reviews)
                    </span>
                  </div>

                  {/* Subjects */}
                  <div className="mb-4">
                    <h3 className="text-lg font-semibold text-secondary mb-2">
                      <FaChalkboardTeacher className="inline mr-2" />
                      Subjects
                    </h3>
                    <p className="text-gray-700">{tutor.subjects}</p>
                  </div>

                  {/* Experience */}
                  <div className="mb-4">
                    <h3 className="text-lg font-semibold text-secondary mb-2">
                      <FaChalkboardTeacher className="inline mr-2" />
                      Experience
                    </h3>
                    <p className="text-gray-700">{tutor.experience} years</p>
                  </div>

                  {/* Location */}
                  <div className="mb-4">
                    <h3 className="text-lg font-semibold text-secondary mb-2">
                      <FaMapMarkerAlt className="inline mr-2" />
                      Location
                    </h3>
                    <p className="text-gray-700">{tutor.address}</p>
                    {tutor.distance && (
                      <p className="text-primary text-sm mt-1">
                        {tutor.distance.toFixed(1)} km from you
                      </p>
                    )}
                  </div>

                  {/* Contact Info */}
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <h3 className="text-sm font-semibold text-secondary mb-1">
                        <FaPhone className="inline mr-1" />
                        Phone
                      </h3>
                      <p className="text-gray-700">{tutor.phone}</p>
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-secondary mb-1">
                        <FaEnvelope className="inline mr-1" />
                        Email
                      </h3>
                      <p className="text-gray-700">{tutor.email}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Reviews Section */}
            <div className="bg-white rounded-lg shadow-md p-8">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-2xl font-bold text-secondary">
                  Reviews & Ratings
                </h3>
                {isAuthenticated() && (
                  <button
                    onClick={() => setShowReviewForm(!showReviewForm)}
                    className="bg-primary text-white px-4 py-2 rounded-lg hover:bg-opacity-90"
                  >
                    Write a Review
                  </button>
                )}
              </div>

              {/* Review Form */}
              {showReviewForm && (
                <div className="mb-6 bg-background p-6 rounded-lg">
                  <h4 className="text-lg font-semibold mb-4">
                    Submit Your Review
                  </h4>
                  <form onSubmit={handleReviewSubmit}>
                    <div className="mb-4">
                      <label className="block text-sm font-semibold mb-2">
                        Rating
                      </label>
                      <div className="flex gap-2">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <button
                            type="button"
                            key={star}
                            onClick={() =>
                              setReviewForm({ ...reviewForm, rating: star })
                            }
                            className={`text-3xl transition ${
                              star <= reviewForm.rating
                                ? "text-accent"
                                : "text-gray-300"
                            }`}
                          >
                            <FaStar />
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="mb-4">
                      <label className="block text-sm font-semibold mb-2">
                        Your Review
                      </label>
                      <textarea
                        value={reviewForm.review}
                        onChange={(e) =>
                          setReviewForm({
                            ...reviewForm,
                            review: e.target.value,
                          })
                        }
                        className="w-full px-4 py-2 border rounded-lg"
                        rows="4"
                        placeholder="Share your experience with this tutor..."
                      />
                    </div>

                    <div className="flex gap-4">
                      <button
                        type="submit"
                        className="bg-primary text-white px-6 py-2 rounded-lg hover:bg-opacity-90"
                      >
                        Submit Review
                      </button>
                      <button
                        type="button"
                        onClick={() => setShowReviewForm(false)}
                        className="bg-gray-300 text-gray-700 px-6 py-2 rounded-lg"
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                </div>
              )}

              {/* Reviews List */}
              {reviews.length === 0 ? (
                <div className="text-center py-8">
                  <p className="text-gray-600">
                    No reviews yet. Be the first to review!
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {reviews.map((review) => (
                    <div
                      key={review.id}
                      className="bg-background p-4 rounded-lg"
                    >
                      <div className="flex items-center gap-2 mb-2">
                        <div className="flex">
                          {renderRatingStars(review.rating)}
                        </div>
                        <span className="text-sm text-gray-600">
                          {new Date(review.created_at).toLocaleDateString()}
                        </span>
                      </div>
                      <h4 className="font-semibold text-secondary mb-1">
                        {review.student_name}
                      </h4>
                      <p className="text-gray-700">{review.review}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Right Column - Action Cards */}
          <div className="lg:col-span-1">
            {/* Fee Card */}
            <div className="bg-white rounded-lg shadow-md p-6 mb-6">
              <h3 className="text-lg font-semibold text-secondary mb-4">
                <FaDollarSign className="inline mr-2" />
                Teaching Fee
              </h3>
              <p className="text-3xl font-bold text-primary mb-2">
                ₹{tutor.hourly_fee}
              </p>
              <p className="text-gray-600">per hour</p>
            </div>

            {/* Action Buttons */}
            <div className="bg-white rounded-lg shadow-md p-6 mb-6">
              <h3 className="text-lg font-semibold text-secondary mb-4">
                Quick Actions
              </h3>

              <div className="space-y-3">
                <button
                  onClick={handleContactTutor}
                  className="w-full bg-primary text-white px-6 py-3 rounded-lg font-semibold hover:bg-opacity-90 transition flex items-center justify-center gap-2"
                >
                  <FaPhone />
                  Contact Tutor
                </button>

                <button
                  onClick={() => setShowDemoForm(!showDemoForm)}
                  className="w-full bg-accent text-secondary px-6 py-3 rounded-lg font-semibold hover:bg-opacity-90 transition flex items-center justify-center gap-2"
                >
                  <FaCalendarCheck />
                  Request Demo Class
                </button>

                <button
                  onClick={handleAddToFavorite}
                  className="w-full bg-white text-primary border-2 border-primary px-6 py-3 rounded-lg font-semibold hover:bg-primary hover:text-white transition flex items-center justify-center gap-2"
                >
                  {isFavorite ? <FaHeart /> : <FaRegHeart />}
                  {isFavorite ? "Remove from Favorites" : "Add to Favorites"}
                </button>
              </div>
            </div>

            {/* Demo Request Form */}
            {showDemoForm && (
              <div className="bg-white rounded-lg shadow-md p-6 mb-6">
                <h3 className="text-lg font-semibold text-secondary mb-4">
                  <FaCalendarCheck className="inline mr-2" />
                  Request Demo Class
                </h3>
                <div className="bg-background p-4 rounded-lg mb-4">
                  <p className="text-gray-700 mb-2">
                    Hello {tutor.name}, I would like to book a demo class with
                    you.
                  </p>
                  <p className="text-sm text-gray-600">
                    Fee: ₹{tutor.hourly_fee}/hour
                  </p>
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={handleDemoRequest}
                    className="w-full bg-primary text-white px-4 py-2 rounded-lg hover:bg-opacity-90"
                  >
                    Confirm Request
                  </button>
                  <button
                    onClick={() => setShowDemoForm(false)}
                    className="w-full bg-gray-300 text-gray-700 px-4 py-2 rounded-lg"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}

            {/* Tutor Details */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-semibold text-secondary mb-4">
                Tutor Details
              </h3>

              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Experience:</span>
                  <span className="font-semibold">
                    {tutor.experience} years
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Subjects:</span>
                  <span className="font-semibold text-right">
                    {tutor.subjects}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Rating:</span>
                  <span className="font-semibold text-accent">
                    {tutor.rating ? tutor.rating.toFixed(1) : "N/A"} ★
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Verified:</span>
                  <span
                    className={`font-semibold ${tutor.is_verified ? "text-primary" : "text-gray-400"}`}
                  >
                    {tutor.is_verified ? "Yes ✓" : "No"}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TutorProfile;
