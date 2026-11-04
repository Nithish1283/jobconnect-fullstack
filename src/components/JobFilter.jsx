import React from "react";

function JobFilter({ filters, onChange, onReset, isMobileOpen }) {
  const jobTypes = ["Full-time", "Part-time", "Contract", "Internship", "Remote"];
  const experienceLevels = [
    { id: "Entry Level", label: "🌱 Entry Level / Fresher (0-1 yrs)" },
    { id: "1 to 3 Years", label: "🚀 1 to 3 Years Experience" },
    { id: "3 to 5 Years", label: "⚡ 3 to 5 Years Experience" },
    { id: "Senior Level", label: "🏆 Senior Level (5+ yrs)" },
  ];

  const handleCheckboxChange = (group, value) => {
    const currentValues = filters[group] || [];
    let newValues;

    if (currentValues.includes(value)) {
      newValues = currentValues.filter((v) => v !== value);
    } else {
      newValues = [...currentValues, value];
    }

    onChange({
      ...filters,
      [group]: newValues,
    });
  };

  const handleSalaryRangeChange = (e) => {
    onChange({
      ...filters,
      maxSalary: parseInt(e.target.value, 10),
    });
  };

  return (
    <aside className={`filters-sidebar ${isMobileOpen ? "show-mobile-filters" : ""}`}>
      <div className="filter-group">
        <h4 className="filter-title">Job Type</h4>
        <div className="filter-options">
          {jobTypes.map((type) => (
            <label key={type} className="filter-checkbox-label">
              <input
                type="checkbox"
                checked={(filters.types || []).includes(type)}
                onChange={() => handleCheckboxChange("types", type)}
              />
              {type}
            </label>
          ))}
        </div>
      </div>

      <div className="filter-group">
        <h4 className="filter-title">Experience Level</h4>
        <div className="filter-options">
          {experienceLevels.map((lvl) => (
            <label key={lvl.id} className="filter-checkbox-label">
              <input
                type="checkbox"
                checked={(filters.experienceLevels || []).includes(lvl.id)}
                onChange={() => handleCheckboxChange("experienceLevels", lvl.id)}
              />
              {lvl.label}
            </label>
          ))}
        </div>
      </div>

      <div className="filter-group">
        <h4 className="filter-title">Max Annual Salary</h4>
        <div className="price-range-wrapper">
          <input
            type="range"
            min="200000"
            max="3000000"
            step="100000"
            value={filters.maxSalary || 3000000}
            onChange={handleSalaryRangeChange}
            style={{ width: "100%", accentColor: "var(--primary-color)" }}
          />
          <div className="price-range-labels">
            <span>₹2,00,000</span>
            <span style={{ color: "var(--primary-color)", fontWeight: "bold" }}>
              ₹{(filters.maxSalary || 3000000).toLocaleString('en-IN')}
            </span>
            <span>₹30,00,000+</span>
          </div>
        </div>
      </div>

      <button className="filter-reset-btn" onClick={onReset}>
        🧹 Reset All Filters
      </button>
    </aside>
  );
}

export default JobFilter;
