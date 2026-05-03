import React, { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { CartContext } from "../context/CartContext";
import userService from "../services/userService";
import "./ProductTable.css";

function ProductTable({ products, favorites, onFavoriteChange }) {
  const { isLoggedIn } = useContext(AuthContext);
  const { addToCart } = useContext(CartContext);
  const [loadingStates, setLoadingStates] = useState({});

  const handleFavoriteClick = async (productId) => {
    if (!isLoggedIn) {
      alert("Please login to add favorites");
      return;
    }

    setLoadingStates((prev) => ({ ...prev, [productId]: "favorite" }));
    try {
      if (favorites.includes(productId)) {
        await userService.removeFromFavorites(productId);
      } else {
        await userService.addToFavorites(productId);
      }
      if (onFavoriteChange) onFavoriteChange();
    } catch (error) {
      alert(error.response?.data?.message || "Failed to update favorites");
    } finally {
      setLoadingStates((prev) => ({ ...prev, [productId]: null }));
    }
  };

  const handleAddToCart = async (product) => {
    if (!isLoggedIn) {
      alert("Please login to add items to cart");
      return;
    }

    if (!product.inStock) {
      alert("This product is out of stock");
      return;
    }

    setLoadingStates((prev) => ({ ...prev, [product._id]: "cart" }));
    try {
      await addToCart(product._id, 1);
      alert("Added to cart!");
    } catch (error) {
      alert(error.response?.data?.message || "Failed to add to cart");
    } finally {
      setLoadingStates((prev) => ({ ...prev, [product._id]: null }));
    }
  };

  return (
    <div className="product-table-container">
      <table className="product-table">
        <thead>
          <tr>
            <th>Image</th>
            <th>Name</th>
            <th>Category</th>
            <th>Brand</th>
            <th>Price</th>
            <th>Rating</th>
            <th>Stock</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => (
            <tr key={product._id}>
              <td>
                <Link to={`/products/${product._id}`}>
                  <img
                    src={product.image}
                    alt={product.name}
                    className="table-product-image"
                  />
                </Link>
              </td>
              <td>
                <Link
                  to={`/products/${product._id}`}
                  className="table-product-name"
                >
                  {product.name}
                </Link>
              </td>
              <td>
                <span className="table-category">{product.category}</span>
              </td>
              <td>{product.brand}</td>
              <td className="table-price">${product.price}</td>
              <td>
                {product.reviewCount > 0 ? (
                  <span className="table-rating">
                    ⭐ {product.averageRating} ({product.reviewCount})
                  </span>
                ) : (
                  <span className="no-rating">No reviews</span>
                )}
              </td>
              <td>
                <span
                  className={
                    product.inStock ? "in-stock-badge" : "out-stock-badge"
                  }
                >
                  {product.inStock ? "In Stock" : "Out of Stock"}
                </span>
              </td>
              <td>
                <div className="table-actions">
                  <button
                    className="table-cart-btn"
                    onClick={() => handleAddToCart(product)}
                    disabled={
                      !product.inStock || loadingStates[product._id] === "cart"
                    }
                    title="Add to Cart"
                  >
                    🛒
                  </button>
                  {isLoggedIn && (
                    <button
                      className={`table-fav-btn ${
                        favorites.includes(product._id) ? "active" : ""
                      }`}
                      onClick={() => handleFavoriteClick(product._id)}
                      disabled={loadingStates[product._id] === "favorite"}
                      title={
                        favorites.includes(product._id)
                          ? "Remove from Favorites"
                          : "Add to Favorites"
                      }
                    >
                      {favorites.includes(product._id) ? "❤️" : "🤍"}
                    </button>
                  )}
                  <Link
                    to={`/products/${product._id}`}
                    className="table-details-btn"
                    title="View Details"
                  >
                    👁️
                  </Link>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ProductTable;
