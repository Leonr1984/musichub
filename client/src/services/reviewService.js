import api from "./api";

const reviewService = {
  getReviews: async (productId) => {
    const response = await api.get(`/reviews/${productId}`);
    return response.data;
  },

  addReview: async (productId, reviewData) => {
    const response = await api.post(`/reviews/${productId}`, reviewData);
    return response.data;
  },

  deleteReview: async (productId, reviewId) => {
    const response = await api.delete(`/reviews/${productId}/${reviewId}`);
    return response.data;
  },
};

export default reviewService;
