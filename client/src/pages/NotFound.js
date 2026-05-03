import React from "react";
import { Link } from "react-router-dom";
import "./NotFound.css";

function NotFound() {
  return (
    <div className="not-found-page">
      <div className="not-found-content">
        <div className="not-found-icon">🎸</div>
        <h1>404</h1>
        <h2>Page Not Found</h2>
        <p>Oops! The page you're looking for doesn't exist.</p>
        <p>Maybe you hit a wrong note? Let's get you back on track!</p>

        <div className="not-found-actions">
          <Link to="/" className="home-btn">
            Go to Home
          </Link>
          <Link to="/products" className="products-btn">
            Browse Products
          </Link>
        </div>
      </div>
    </div>
  );
}

export default NotFound;
