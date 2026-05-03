import React, { useState, useEffect, useContext } from "react";
import { useParams, Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import productService from "../services/productService";
import userService from "../services/userService";
import Reviews from "../components/Reviews";
import "./ProductDetails.css";
import { CartContext } from "../context/CartContext";

function ProductDetails() {
  const { id } = useParams();
  const { isLoggedIn } = useContext(AuthContext);
  const [product, setProduct] = useState(null);
  const [isFavorite, setIsFavorite] = useState(false);
  const [loading, setLoading] = useState(true);
  const [favoriteLoading, setFavoriteLoading] = useState(false);
  const [error, setError] = useState("");
  const [addingToCart, setAddingToCart] = useState(false);
  const { addToCart } = useContext(CartContext);

  const handleAddToCart = async () => {
    if (!isLoggedIn) {
      alert("Please login to add items to cart");
      return;
    }

    if (!product.inStock) {
      alert("This product is out of stock");
      return;
    }

    setAddingToCart(true);
    try {
      await addToCart(id, 1);
      alert("Added to cart!");
    } catch (error) {
      console.error("Error adding to cart:", error);
      alert(error.response?.data?.message || "Failed to add to cart");
    } finally {
      setAddingToCart(false);
    }
  };

  useEffect(() => {
    fetchProduct();
    if (isLoggedIn) {
      checkIfFavorite();
    }
  }, [id, isLoggedIn]);

  const fetchProduct = async () => {
    try {
      setLoading(true);
      const data = await productService.getProductById(id);
      setProduct(data);
    } catch (err) {
      setError("Product not found");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const checkIfFavorite = async () => {
    try {
      const favorites = await userService.getFavorites();
      const isFav = favorites.some((fav) => fav._id === id);
      setIsFavorite(isFav);
    } catch (err) {
      console.error("Failed to check favorites:", err);
    }
  };

  const handleFavoriteClick = async () => {
    if (!isLoggedIn) {
      alert("Please login to add favorites");
      return;
    }

    setFavoriteLoading(true);
    try {
      if (isFavorite) {
        await userService.removeFromFavorites(id);
        setIsFavorite(false);
        alert("Removed from favorites");
      } else {
        await userService.addToFavorites(id);
        setIsFavorite(true);
        alert("Added to favorites");
      }
    } catch (error) {
      console.error("Error updating favorites:", error);
      alert(error.response?.data?.message || "Failed to update favorites");
    } finally {
      setFavoriteLoading(false);
    }
  };

  const renderStars = (rating) => {
    return (
      <div className="product-rating">
        {[1, 2, 3, 4, 5].map((star) => (
          <span key={star} className={star <= rating ? "star filled" : "star"}>
            ★
          </span>
        ))}
        <span className="rating-text">({rating} / 5)</span>
      </div>
    );
  };

  if (loading) {
    return (
      <div className="product-details-page">
        <div className="loading">Loading product...</div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="product-not-found">
        <h1>Product Not Found</h1>
        <p>The product you're looking for doesn't exist.</p>
        <Link to="/products" className="back-button">
          Back to Products
        </Link>
      </div>
    );
  }

  return (
    <div className="product-details-page">
      <Link to="/products" className="back-link">
        ← Back to Products
      </Link>

      <div className="product-details-container">
        <div className="product-image">
          <img src={product.image} alt={product.name} />
        </div>

        <div className="product-info">
          <h1>{product.name}</h1>

          {product.reviewCount > 0 && renderStars(product.averageRating)}

          <p className="product-brand">Brand: {product.brand}</p>
          <p className="product-category">Category: {product.category}</p>
          <p className="product-price">${product.price}</p>

          <div className="product-stock">
            {product.inStock ? (
              <span className="in-stock">✓ In Stock</span>
            ) : (
              <span className="out-of-stock">✗ Out of Stock</span>
            )}
          </div>

          <div className="product-description">
            <h3>Description</h3>
            <p>{product.description}</p>
          </div>

          <div className="product-actions">
            <button
              className="add-to-cart-btn-large"
              onClick={handleAddToCart}
              disabled={addingToCart || !product.inStock}
            >
              {addingToCart ? "Adding..." : "🛒 Add to Cart"}
            </button>

            {isLoggedIn ? (
              <button
                className={`favorite-button ${isFavorite ? "active" : ""}`}
                onClick={handleFavoriteClick}
                disabled={favoriteLoading}
              >
                {favoriteLoading
                  ? "..."
                  : isFavorite
                  ? "❤️ Remove from Favorites"
                  : "🤍 Add to Favorites"}
              </button>
            ) : (
              <Link to="/login" className="favorite-button">
                Login to Add to Favorites
              </Link>
            )}
            <a href="mailto:info@musichub.com" className="contact-button">
              Contact Us
            </a>
          </div>
        </div>
      </div>

      <Reviews productId={id} />
    </div>
  );
}

export default ProductDetails;
