import React, { useState, useEffect, useContext } from "react";
import { useNavigate, Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import api from "../services/api";
import "./AdminPopular.css";

function AdminPopular() {
  const { isAdmin, isLoggedIn } = useContext(AuthContext);
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isLoggedIn || !isAdmin) {
      navigate("/");
      return;
    }
    fetchPopularProducts();
  }, [isLoggedIn, isAdmin, navigate]);

  const fetchPopularProducts = async () => {
    try {
      setLoading(true);
      const response = await api.get("/admin/popular-products");
      setProducts(response.data);
    } catch (error) {
      console.error("Failed to fetch popular products:", error);
      alert("Failed to load popular products");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="admin-popular-page">
        <div className="loading">Loading popular products...</div>
      </div>
    );
  }

  return (
    <div className="admin-popular-page">
      <div className="admin-popular-header">
        <h1>Popular Products</h1>
        <p>Products sorted by number of users who added them to favorites</p>
      </div>

      <div className="popular-table">
        <table>
          <thead>
            <tr>
              <th>#</th>
              <th>Image</th>
              <th>Product</th>
              <th>Category</th>
              <th>Price</th>
              <th>❤️ Favorites</th>
              <th>⭐ Rating</th>
              <th>Stock</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product, index) => (
              <tr key={product._id}>
                <td className="rank">#{index + 1}</td>
                <td>
                  <img
                    src={product.image}
                    alt={product.name}
                    className="product-thumbnail"
                  />
                </td>
                <td>
                  <Link
                    to={`/products/${product._id}`}
                    className="product-link"
                  >
                    {product.name}
                  </Link>
                  <p className="product-brand">{product.brand}</p>
                </td>
                <td>{product.category}</td>
                <td className="price">${product.price}</td>
                <td>
                  <span
                    className={`favorites-count ${
                      product.favoritesCount > 0 ? "has-favorites" : ""
                    }`}
                  >
                    {product.favoritesCount}
                  </span>
                </td>
                <td>
                  {product.reviewCount > 0 ? (
                    <span className="rating">
                      ⭐ {product.averageRating} ({product.reviewCount})
                    </span>
                  ) : (
                    <span className="no-rating">No reviews</span>
                  )}
                </td>
                <td>
                  <span className={product.inStock ? "in-stock" : "out-stock"}>
                    {product.inStock ? "In Stock" : "Out of Stock"}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default AdminPopular;
