import React, { useContext, useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { CartContext } from "../context/CartContext";
import userService from "../services/userService";
import "./ProductCard.css";

function ProductCard({ product, onFavoriteChange, initialIsFavorite = false }) {
  const { isLoggedIn } = useContext(AuthContext);
  const { addToCart } = useContext(CartContext);
  const [isFavorite, setIsFavorite] = useState(initialIsFavorite);
  const [loading, setLoading] = useState(false);
  const [addingToCart, setAddingToCart] = useState(false);

  useEffect(() => {
    setIsFavorite(initialIsFavorite);
  }, [initialIsFavorite]);

  const handleFavoriteClick = async (e) => {
    e.preventDefault();
    e.stopPropagation();

    if (!isLoggedIn) {
      alert("Please login to add favorites");
      return;
    }

    setLoading(true);
    try {
      if (isFavorite) {
        await userService.removeFromFavorites(product._id);
        setIsFavorite(false);
      } else {
        await userService.addToFavorites(product._id);
        setIsFavorite(true);
      }

      if (onFavoriteChange) {
        onFavoriteChange();
      }
    } catch (error) {
      console.error("Error updating favorites:", error);
      const errorMessage =
        error.response?.data?.message || "Failed to update favorites";
      alert(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = async (e) => {
    e.preventDefault();
    e.stopPropagation();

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
      await addToCart(product._id, 1);
      alert("Added to cart!");
    } catch (error) {
      console.error("Error adding to cart:", error);
      alert(error.response?.data?.message || "Failed to add to cart");
    } finally {
      setAddingToCart(false);
    }
  };

  return (
    <div className="product-card">
      <Link to={`/products/${product._id}`} className="card-link">
        <div className="product-image">
          <img src={product.image} alt={product.name} />
          {!product.inStock && (
            <div className="out-of-stock-badge">Out of Stock</div>
          )}
        </div>

        <div className="product-content">
          <h3 className="product-name">{product.name}</h3>
          <p className="product-category">{product.category}</p>
          <p className="product-brand">{product.brand}</p>
          <p className="product-price">${product.price}</p>

          {product.reviewCount > 0 && (
            <div className="product-rating-mini">
              <span className="star-mini">★</span>
              <span>
                {product.averageRating} ({product.reviewCount})
              </span>
            </div>
          )}
        </div>
      </Link>

      <div className="product-actions">
        <button
          className="add-to-cart-btn"
          onClick={handleAddToCart}
          disabled={addingToCart || !product.inStock}
        >
          {addingToCart ? "..." : "🛒 Add to Cart"}
        </button>

        {isLoggedIn && (
          <button
            className={`favorite-btn ${isFavorite ? "active" : ""}`}
            onClick={handleFavoriteClick}
            disabled={loading}
            title={isFavorite ? "Remove from favorites" : "Add to favorites"}
          >
            {isFavorite ? "❤️" : "🤍"}
          </button>
        )}
      </div>
    </div>
  );
}

export default ProductCard;
