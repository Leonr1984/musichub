import React, { useState, useEffect, useContext, useCallback } from "react";
import ProductCard from "../components/ProductCard";
import ProductTable from "../components/ProductTable";
import Filters from "../components/Filters";
import Pagination from "../components/Pagination";
import ViewToggle from "../components/ViewToggle";
import productService from "../services/productService";
import userService from "../services/userService";
import { AuthContext } from "../context/AuthContext";
import "./Products.css";

function Products() {
  const { isLoggedIn } = useContext(AuthContext);
  const [products, setProducts] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [view, setView] = useState("grid");
  const [filters, setFilters] = useState({
    category: "",
    minPrice: "",
    maxPrice: "",
    inStock: "",
    sortBy: "createdAt",
    sortOrder: "desc",
  });
  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 1,
    totalProducts: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchProducts = useCallback(
    async (page = 1) => {
      try {
        setLoading(true);
        const params = {
          page,
          limit: 9,
          search: searchTerm,
          ...filters,
        };

        Object.keys(params).forEach((key) => {
          if (params[key] === "" || params[key] === undefined) {
            delete params[key];
          }
        });

        const data = await productService.getAllProducts(params);
        setProducts(data.products);
        setPagination({
          currentPage: data.currentPage,
          totalPages: data.totalPages,
          totalProducts: data.totalProducts,
        });
      } catch (err) {
        setError("Failed to load products. Please try again.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    },
    [searchTerm, filters]
  );

  const fetchFavorites = useCallback(async () => {
    try {
      const data = await userService.getFavorites();
      setFavorites(data.map((fav) => fav._id));
    } catch (err) {
      console.error("Failed to load favorites:", err);
    }
  }, []);

  useEffect(() => {
    fetchProducts(1);
  }, [fetchProducts]);

  useEffect(() => {
    if (isLoggedIn) {
      fetchFavorites();
    }
  }, [isLoggedIn, fetchFavorites]);

  const handleFavoriteChange = () => {
    if (isLoggedIn) fetchFavorites();
  };

  const handleFilterChange = useCallback((newFilters) => {
    setFilters(newFilters);
    setPagination((prev) => ({ ...prev, currentPage: 1 }));
  }, []);

  const handlePageChange = (page) => {
    setPagination((prev) => ({ ...prev, currentPage: page }));
    fetchProducts(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
    setPagination((prev) => ({ ...prev, currentPage: 1 }));
  };

  if (error) {
    return (
      <div className="products-page">
        <div className="error-message">{error}</div>
        <button onClick={() => fetchProducts(1)} className="retry-button">
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="products-page">
      <div className="products-header">
        <h1>Our Products</h1>
        <p>
          Browse our collection of {pagination.totalProducts} musical
          instruments
        </p>
      </div>

      <div className="search-section">
        <input
          type="text"
          placeholder="Search by name, category, or brand..."
          className="search-input"
          value={searchTerm}
          onChange={handleSearchChange}
        />
      </div>

      <Filters onFilterChange={handleFilterChange} currentFilters={filters} />

      {!loading && products.length > 0 && (
        <div className="results-info">
          <p className="results-count">
            Showing {(pagination.currentPage - 1) * 9 + 1} -{" "}
            {Math.min(pagination.currentPage * 9, pagination.totalProducts)} of{" "}
            {pagination.totalProducts} products
          </p>
          <ViewToggle view={view} onViewChange={setView} />
        </div>
      )}

      {loading ? (
        <div className="loading">Loading products...</div>
      ) : products.length > 0 ? (
        <>
          {view === "grid" ? (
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
          ) : (
            <ProductTable
              products={products}
              favorites={favorites}
              onFavoriteChange={handleFavoriteChange}
            />
          )}

          {pagination.totalPages > 1 && (
            <Pagination
              currentPage={pagination.currentPage}
              totalPages={pagination.totalPages}
              onPageChange={handlePageChange}
            />
          )}
        </>
      ) : (
        <div className="no-results">
          <p>No products found</p>
          <p>Try adjusting your filters or search terms</p>
        </div>
      )}
    </div>
  );
}

export default Products;
