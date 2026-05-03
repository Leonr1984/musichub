import React, { useState, useEffect } from "react";
import "./ProductForm.css";

const categories = [
  "Electric Guitars",
  "Acoustic Guitars",
  "Bass Guitars",
  "Digital Pianos",
  "Keyboards & Pianos",
  "Drums & Percussion",
  "Electronic Drums",
  "Wind Instruments",
  "Synthesizers",
  "Microphones",
  "Accessories",
];

function ProductForm({ product, onSubmit, onCancel, loading }) {
  const [formData, setFormData] = useState({
    name: "",
    category: "Electric Guitars",
    brand: "",
    price: "",
    description: "",
    image: "",
    inStock: true,
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (product) {
      setFormData({
        name: product.name || "",
        category: product.category || "Electric Guitars",
        brand: product.brand || "",
        price: product.price || "",
        description: product.description || "",
        image: product.image || "",
        inStock: product.inStock !== undefined ? product.inStock : true,
      });
    }
  }, [product]);

  const validateField = (name, value) => {
    let error = "";
    switch (name) {
      case "name":
        if (!value) error = "Product name is required";
        else if (value.length < 2) error = "Name must be at least 2 characters";
        else if (value.length > 100)
          error = "Name must be less than 100 characters";
        break;
      case "brand":
        if (!value) error = "Brand is required";
        else if (value.length < 2)
          error = "Brand must be at least 2 characters";
        break;
      case "price":
        if (!value) error = "Price is required";
        else if (isNaN(value) || parseFloat(value) < 0)
          error = "Price must be a positive number";
        break;
      case "description":
        if (!value) error = "Description is required";
        else if (value.length < 10)
          error = "Description must be at least 10 characters";
        else if (value.length > 1000)
          error = "Description must be less than 1000 characters";
        break;
      case "image":
        if (!value) error = "Image URL is required";
        else if (!value.startsWith("http")) error = "Please enter a valid URL";
        break;
      default:
        break;
    }
    return error;
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    const fieldValue = type === "checkbox" ? checked : value;
    setFormData({ ...formData, [name]: fieldValue });

    if (name !== "inStock" && name !== "category") {
      const error = validateField(name, fieldValue);
      setErrors({ ...errors, [name]: error });
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    if (name !== "inStock" && name !== "category") {
      const error = validateField(name, value);
      setErrors({ ...errors, [name]: error });
    }
  };

  const isFormValid = () => {
    const requiredFields = ["name", "brand", "price", "description", "image"];
    return requiredFields.every((field) => formData[field] && !errors[field]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newErrors = {};
    ["name", "brand", "price", "description", "image"].forEach((field) => {
      const error = validateField(field, formData[field]);
      if (error) newErrors[field] = error;
    });

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    onSubmit(formData);
  };

  const renderField = (name, label, type = "text", placeholder = "") => (
    <div className="form-group">
      <label>{label} *</label>
      <input
        type={type}
        name={name}
        value={formData[name]}
        onChange={handleChange}
        onBlur={handleBlur}
        placeholder={placeholder}
        className={
          errors[name]
            ? "input-error"
            : formData[name] && !errors[name]
            ? "input-success"
            : ""
        }
      />
      {errors[name] && <span className="field-error">⚠ {errors[name]}</span>}
      {formData[name] && !errors[name] && (
        <span className="field-success">✓ Looks good!</span>
      )}
    </div>
  );

  return (
    <form className="product-form" onSubmit={handleSubmit}>
      {renderField("name", "Product Name", "text", "Enter product name")}

      <div className="form-row">
        <div className="form-group">
          <label>Category *</label>
          <select
            name="category"
            value={formData.category}
            onChange={handleChange}
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>
        {renderField("brand", "Brand", "text", "Enter brand name")}
      </div>

      {renderField("price", "Price", "number", "0.00")}
      {renderField(
        "image",
        "Image URL",
        "url",
        "https://example.com/image.jpg"
      )}

      {formData.image && !errors.image && (
        <div className="image-preview">
          <img src={formData.image} alt="Preview" />
        </div>
      )}

      <div className="form-group">
        <label>Description *</label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          onBlur={handleBlur}
          rows="5"
          placeholder="Enter product description (min 10 characters)"
          className={
            errors.description
              ? "input-error"
              : formData.description && !errors.description
              ? "input-success"
              : ""
          }
        />
        <small>{formData.description.length}/1000 characters</small>
        {errors.description && (
          <span className="field-error">⚠ {errors.description}</span>
        )}
        {formData.description && !errors.description && (
          <span className="field-success">✓ Looks good!</span>
        )}
      </div>

      <div className="form-group checkbox-group">
        <label>
          <input
            type="checkbox"
            name="inStock"
            checked={formData.inStock}
            onChange={handleChange}
          />
          In Stock
        </label>
      </div>

      <div className="form-actions">
        <button
          type="submit"
          className="submit-btn"
          disabled={loading || !isFormValid()}
        >
          {loading
            ? "Saving..."
            : product
            ? "Update Product"
            : "Create Product"}
        </button>
        <button
          type="button"
          className="cancel-btn"
          onClick={onCancel}
          disabled={loading}
        >
          Cancel
        </button>
      </div>
    </form>
  );
}

export default ProductForm;
