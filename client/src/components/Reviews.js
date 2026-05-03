import React, { useState, useEffect, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import reviewService from "../services/reviewService";
import "./Reviews.css";

function Reviews({ productId }) {
  const { isLoggedIn, user } = useContext(AuthContext);
  const [reviews, setReviews] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    rating: 5,
    comment: "",
  });
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchReviews();
  }, [productId]);

  const fetchReviews = async () => {
    try {
      setLoading(true);
      const data = await reviewService.getReviews(productId);
      setReviews(data);
    } catch (error) {
      console.error("Failed to fetch reviews:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!isLoggedIn) {
      alert("Please login to add a review");
      return;
    }

    setSubmitting(true);
    try {
      await reviewService.addReview(productId, formData);
      alert("Review added successfully!");
      setFormData({ rating: 5, comment: "" });
      setShowForm(false);
      fetchReviews();
    } catch (error) {
      alert(error.response?.data?.message || "Failed to add review");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (reviewId) => {
    if (!window.confirm("Are you sure you want to delete this review?")) {
      return;
    }

    try {
      await reviewService.deleteReview(productId, reviewId);
      alert("Review deleted successfully!");
      fetchReviews();
    } catch (error) {
      alert(error.response?.data?.message || "Failed to delete review");
    }
  };

  const renderStars = (rating) => {
    return (
      <div className="stars">
        {[1, 2, 3, 4, 5].map((star) => (
          <span key={star} className={star <= rating ? "star filled" : "star"}>
            ★
          </span>
        ))}
      </div>
    );
  };

  const canDeleteReview = (review) => {
    return user && (user.id === review.user || user.isAdmin);
  };

  if (loading) {
    return <div className="reviews-loading">Loading reviews...</div>;
  }

  return (
    <div className="reviews-section">
      <div className="reviews-header">
        <h2>Customer Reviews ({reviews.length})</h2>
        {isLoggedIn && !showForm && (
          <button
            className="write-review-btn"
            onClick={() => setShowForm(true)}
          >
            Write a Review
          </button>
        )}
      </div>

      {showForm && (
        <form className="review-form" onSubmit={handleSubmit}>
          <h3>Write Your Review</h3>

          <div className="form-group">
            <label>Rating</label>
            <div className="rating-input">
              {[1, 2, 3, 4, 5].map((star) => (
                <span
                  key={star}
                  className={`star-input ${
                    star <= formData.rating ? "filled" : ""
                  }`}
                  onClick={() => setFormData({ ...formData, rating: star })}
                >
                  ★
                </span>
              ))}
            </div>
          </div>

          <div className="form-group">
            <label>Your Review</label>
            <textarea
              value={formData.comment}
              onChange={(e) =>
                setFormData({ ...formData, comment: e.target.value })
              }
              placeholder="Share your experience with this product..."
              required
              minLength={10}
              maxLength={500}
              rows={5}
            />
            <small>{formData.comment.length}/500 characters</small>
          </div>

          <div className="form-actions">
            <button type="submit" disabled={submitting}>
              {submitting ? "Submitting..." : "Submit Review"}
            </button>
            <button
              type="button"
              onClick={() => {
                setShowForm(false);
                setFormData({ rating: 5, comment: "" });
              }}
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      <div className="reviews-list">
        {reviews.length === 0 ? (
          <div className="no-reviews">
            <p>No reviews yet. Be the first to review this product!</p>
          </div>
        ) : (
          reviews.map((review) => (
            <div key={review._id} className="review-item">
              <div className="review-header">
                <div>
                  <strong>{review.userName}</strong>
                  {renderStars(review.rating)}
                </div>
                <div className="review-date">
                  {new Date(review.createdAt).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "short",
                    day: "numeric",
                  })}
                </div>
              </div>
              <p className="review-comment">{review.comment}</p>
              {canDeleteReview(review) && (
                <button
                  className="delete-review-btn"
                  onClick={() => handleDelete(review._id)}
                >
                  Delete
                </button>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Reviews;
