import api from "./api";

const userService = {
  getFavorites: async () => {
    const response = await api.get("/users/favorites");
    return response.data;
  },

  addToFavorites: async (productId) => {
    const response = await api.post(`/users/favorites/${productId}`);
    return response.data;
  },

  removeFromFavorites: async (productId) => {
    const response = await api.delete(`/users/favorites/${productId}`);
    return response.data;
  },
};

export default userService;
