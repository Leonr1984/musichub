import React, { useState, useEffect } from "react";
import productService from "../services/productService";
import "./Filters.css";

function Filters({ onFilterChange, currentFilters }) {
  const [categories, setCategories] = useState([]);
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const data = await productService.getCategories();
      setCategories(data);
    } catch (error) {
      console.error("Failed to fetch categories:", error);
    }
  };

  const handleCategoryChange = (category) => {
    onFilterChange({
      ...currentFilters,
      category: category === currentFilters.category ? "" : category,
    });
  };

  const handlePriceChange = (e) => {
    const { name, value } = e.target;
    onFilterChange({ ...currentFilters, [name]: value });
  };

  const handleStockChange = (value) => {
    onFilterChange({
      ...currentFilters,
      inStock: value === currentFilters.inStock ? "" : value,
    });
  };

  const handleSortChange = (e) => {
    const [sortBy, sortOrder] = e.target.value.split("-");
    onFilterChange({ ...currentFilters, sortBy, sortOrder });
  };

  const clearFilters = () => {
    onFilterChange({
      category: "",
      minPrice: "",
      maxPrice: "",
      inStock: "",
      sortBy: "createdAt",
      sortOrder: "desc",
    });
  };

  return (
    <div className="filters-container">
      <div className="filters-header">
        <h3>Filters & Sort</h3>
        <button
          className="toggle-filters-btn"
          onClick={() => setShowFilters(!showFilters)}
        >
          {showFilters ? "Hide" : "Show"} Filters
        </button>
      </div>

      <div className={`filters-content ${showFilters ? "show" : ""}`}>
        <div className="filter-group">
          <label>Sort By</label>
          <select
            value={`${currentFilters.sortBy}-${currentFilters.sortOrder}`}
            onChange={handleSortChange}
          >
            <option value="createdAt-desc">Newest First</option>
            <option value="createdAt-asc">Oldest First</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="name-asc">Name: A to Z</option>
            <option value="name-desc">Name: Z to A</option>
          </select>
        </div>

        <div className="filter-group">
          <label>Category</label>
          <div className="category-buttons">
            {categories.map((cat) => (
              <button
                key={cat}
                className={`category-btn ${
                  currentFilters.category === cat ? "active" : ""
                }`}
                onClick={() => handleCategoryChange(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="filter-group">
          <label>Price Range</label>
          <div className="price-inputs">
            <input
              type="number"
              name="minPrice"
              placeholder="Min"
              value={currentFilters.minPrice}
              onChange={handlePriceChange}
              min="0"
            />
            <span>-</span>
            <input
              type="number"
              name="maxPrice"
              placeholder="Max"
              value={currentFilters.maxPrice}
              onChange={handlePriceChange}
              min="0"
            />
          </div>
        </div>

        <div className="filter-group">
          <label>Availability</label>
          <div className="stock-buttons">
            <button
              className={`stock-btn ${
                currentFilters.inStock === "true" ? "active" : ""
              }`}
              onClick={() => handleStockChange("true")}
            >
              In Stock
            </button>
            <button
              className={`stock-btn ${
                currentFilters.inStock === "false" ? "active" : ""
              }`}
              onClick={() => handleStockChange("false")}
            >
              Out of Stock
            </button>
          </div>
        </div>

        <button className="clear-filters-btn" onClick={clearFilters}>
          Clear All Filters
        </button>
      </div>
    </div>
  );
}

export default Filters;
