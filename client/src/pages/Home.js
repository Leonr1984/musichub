import React, { useState, useEffect, useContext } from "react";
import { Link } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import productService from "../services/productService";
import userService from "../services/userService";
import { AuthContext } from "../context/AuthContext";
import "./Home.css";

function Home() {
  const { isLoggedIn } = useContext(AuthContext);
  const [products, setProducts] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProducts();
    if (isLoggedIn) {
      fetchFavorites();
    }
  }, [isLoggedIn]);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const data = await productService.getAllProducts({ limit: 6 });
      setProducts(data.products);
    } catch (err) {
      console.error("Failed to load products:", err);
    } finally {
      setLoading(false);
    }
  };

  const fetchFavorites = async () => {
    try {
      const data = await userService.getFavorites();
      setFavorites(data.map((fav) => fav._id));
    } catch (err) {
      console.error("Failed to load favorites:", err);
    }
  };

  const handleFavoriteChange = () => {
    if (isLoggedIn) {
      fetchFavorites();
    }
  };

  return (
    <div className="home">
      <div className="hero-section">
        <h1>Welcome to MusicHub</h1>
        <p>Discover the Perfect Instrument for Your Musical Journey</p>
        <Link to="/products" className="cta-button">
          Explore Products
        </Link>
      </div>

      <div className="featured-section">
        <h2>Featured Products</h2>
        <p>Our top picks for this month</p>

        {loading ? (
          <div className="loading">Loading products...</div>
        ) : (
          <>
            <div className="products-grid">
              {products.map((product) => (
                <ProductCard
                  key={product._id}
                  product={product}
                  initialIsFavorite={favorites.includes(product._id)}
                  onFavoriteChange={handleFavoriteChange}
                />
              ))}
            </div>

            <div className="view-all-container">
              <Link to="/products" className="view-all-btn">
                View All Products
              </Link>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default Home;
