import React, { useState } from "react";
import { useJobs } from "../context/JobContext";

function SearchBar({ onSearch, initialFilters = {} }) {
  const { categories } = useJobs();
  const [keyword, setKeyword] = useState(initialFilters.keyword || "");
  const [location, setLocation] = useState(initialFilters.location || "");
  const [category, setCategory] = useState(initialFilters.category || "");

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch({ keyword, location, category });
  };

  return (
    <form className="search-bar-wrapper" onSubmit={handleSubmit}>
      <div className="search-field">
        <span className="search-field-icon">🔍</span>
        <input
          type="text"
          placeholder="Job title, skills or company..."
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
        />
      </div>

      <div className="search-field">
        <span className="search-field-icon">📍</span>
        <input
          type="text"
          placeholder="City, state or 'Remote'..."
          value={location}
          onChange={(e) => setLocation(e.target.value)}
        />
      </div>

      <div className="search-field">
        <span className="search-field-icon">💼</span>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          style={{ cursor: "pointer" }}
        >
          <option value="">All Categories</option>
          {categories.map((cat) => (
            <option key={cat.id} value={cat.id}>
              {cat.icon} {cat.name}
            </option>
          ))}
        </select>
      </div>

      <button className="btn btn-primary" type="submit" style={{ flexShrink: 0 }}>
        Search Jobs
      </button>
    </form>
  );
}

export default SearchBar;
