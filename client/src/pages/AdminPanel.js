import React, { useState, useEffect, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import productService from "../services/productService";
import ProductForm from "../components/ProductForm";
import "./AdminPanel.css";

function AdminPanel() {
  const { isAdmin, isLoggedIn } = useContext(AuthContext);
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [formLoading, setFormLoading] = useState(false);

  useEffect(() => {
    if (!isLoggedIn) {
      navigate("/login");
      return;
    }
    if (!isAdmin) {
      navigate("/");
      return;
    }
    fetchProducts();
  }, [isLoggedIn, isAdmin, navigate]);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const data = await productService.getAllProducts({ limit: 100 });
      setProducts(data.products);
    } catch (err) {
      console.error("Failed to load products:", err);
      alert("Failed to load products");
    } finally {
      setLoading(false);
    }
  };

  const handleCreateProduct = async (productData) => {
    setFormLoading(true);
    try {
      const { _id, createdAt, updatedAt, __v, ...cleanData } = productData;
      cleanData.price = parseFloat(cleanData.price);
      await productService.createProduct(cleanData);
      alert("Product created successfully!");
      setShowForm(false);
      fetchProducts();
    } catch (error) {
      console.error("Error creating product:", error);
      alert(error.response?.data?.message || "Failed to create product");
    } finally {
      setFormLoading(false);
    }
  };

  const handleUpdateProduct = async (productData) => {
    setFormLoading(true);
    try {
      const { _id, createdAt, updatedAt, __v, ...cleanData } = productData;
      cleanData.price = parseFloat(cleanData.price);
      await productService.updateProduct(editingProduct._id, cleanData);
      alert("Product updated successfully!");
      setShowForm(false);
      setEditingProduct(null);
      fetchProducts();
    } catch (error) {
      console.error("Error updating product:", error);
      alert(error.response?.data?.message || "Failed to update product");
    } finally {
      setFormLoading(false);
    }
  };

  const handleDeleteProduct = async (id, name) => {
    if (!window.confirm(`Are you sure you want to delete "${name}"?`)) {
      return;
    }
    try {
      await productService.deleteProduct(id);
      alert("Product deleted successfully!");
      fetchProducts();
    } catch (error) {
      console.error("Error deleting product:", error);
      alert(error.response?.data?.message || "Failed to delete product");
    }
  };

  const handleEdit = (product) => {
    setEditingProduct(product);
    setShowForm(true);
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingProduct(null);
  };

  if (!isLoggedIn || !isAdmin) {
    return null;
  }

  if (loading) {
    return (
      <div className="admin-panel">
        <div className="loading">Loading...</div>
      </div>
    );
  }

  return (
    <div className="admin-panel">
      <div className="admin-header">
        <h1>Admin Panel</h1>
        <button
          className="add-product-btn"
          onClick={() => {
            setEditingProduct(null);
            setShowForm(true);
          }}
          disabled={showForm}
        >
          + Add New Product
        </button>
      </div>

      <div className="admin-nav">
        <a href="/admin" className="admin-nav-item active">
          📦 Products
        </a>
        <a href="/admin/users" className="admin-nav-item">
          👥 Users
        </a>
        <a href="/admin/popular" className="admin-nav-item">
          ❤️ Popular
        </a>
      </div>

      {showForm && (
        <div className="form-section">
          <h2>{editingProduct ? "Edit Product" : "Add New Product"}</h2>
          <ProductForm
            product={editingProduct}
            onSubmit={
              editingProduct ? handleUpdateProduct : handleCreateProduct
            }
            onCancel={handleCancel}
            loading={formLoading}
          />
        </div>
      )}

      <div className="products-section">
        <h2>Manage Products ({products.length})</h2>

        <div className="products-table">
          <table>
            <thead>
              <tr>
                <th>Image</th>
                <th>Name</th>
                <th>Category</th>
                <th>Brand</th>
                <th>Price</th>
                <th>Stock</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr key={product._id}>
                  <td>
                    <img
                      src={product.image}
                      alt={product.name}
                      className="product-thumbnail"
                    />
                  </td>
                  <td>{product.name}</td>
                  <td>{product.category}</td>
                  <td>{product.brand}</td>
                  <td>${product.price}</td>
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
                    <div className="action-buttons">
                      <button
                        className="edit-btn"
                        onClick={() => handleEdit(product)}
                      >
                        Edit
                      </button>
                      <button
                        className="delete-btn"
                        onClick={() =>
                          handleDeleteProduct(product._id, product.name)
                        }
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default AdminPanel;
