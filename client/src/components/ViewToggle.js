import React from "react";
import { FaThLarge, FaList } from "react-icons/fa";
import "./ViewToggle.css";

function ViewToggle({ view, onViewChange }) {
  return (
    <div className="view-toggle">
      <button
        className={`view-btn ${view === "grid" ? "active" : ""}`}
        onClick={() => onViewChange("grid")}
        title="Grid View"
      >
        <FaThLarge />
      </button>
      <button
        className={`view-btn ${view === "table" ? "active" : ""}`}
        onClick={() => onViewChange("table")}
        title="Table View"
      >
        <FaList />
      </button>
    </div>
  );
}

export default ViewToggle;
