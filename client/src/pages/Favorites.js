import React, { useState, useEffect, useContext } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import ProductCard from "../components/ProductCard";
import userService from "../services/userService";
import "./Favorites.css";

function Favorites() {
  const { isLoggedIn } = useContext(AuthContext);
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (isLoggedIn) {
      fetchFavorites();
    } else {
      setLoading(false);
    }
  }, [isLoggedIn]);

  const fetchFavorites = async () => {
    try {
      setLoading(true);
      setError("");
      const data = await userService.getFavorites();
      setFavorites(data);
    } catch (err) {
      console.error("Error fetching favorites:", err);
      setError("Failed to load favorites");
    } finally {
      setLoading(false);
    }
  };

  const handleFavoriteChange = () => {
    fetchFavorites();
  };

  if (!isLoggedIn) {
    return (
      <div className="favorites-page">
        <div className="not-logged-in">
          <h1>Please Login</h1>
          <p>You need to be logged in to view your favorites</p>
          <Link to="/login" className="login-link-btn">
            Go to Login
          </Link>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="favorites-page">
        <div className="loading">Loading favorites...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="favorites-page">
        <div className="error-message">{error}</div>
        <button onClick={fetchFavorites} className="retry-button">
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="favorites-page">
      <h1>My Favorites</h1>
      <p>Your saved products ({favorites.length})</p>

      {favorites.length > 0 ? (
        <div className="favorites-grid">
          {favorites.map((product) => (
            <ProductCard
              key={product._id}
              product={product}
              initialIsFavorite={true}
              onFavoriteChange={handleFavoriteChange}
            />
          ))}
        </div>
      ) : (
        <div className="empty-message">
          <p>No favorites yet. Start exploring products!</p>
          <Link to="/products" className="browse-btn">
            Browse Products
          </Link>
        </div>
      )}
    </div>
  );
}

export default Favorites;
