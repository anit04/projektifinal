import React, { useState } from "react";

export default function SearchBar({ onSearch, onUseLocation }) {
  const [q, setQ] = useState("");

  return (
    <div className="search-row">
      <input
        className="search-input"
        placeholder="Shkruaj qytetin..."
        value={q}
        onChange={(e) => setQ(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && onSearch(q)}
        aria-label="search-city"
      />
      <div className="search-actions">
        <button
          className="btn btn-primary"
          onClick={() => onSearch(q)}
          aria-label="search-button"
        >
          Kërko
        </button>
        <button
          className="btn btn-ghost"
          onClick={onUseLocation}
          aria-label="use-location"
          title="Use my location"
        >
          📍
        </button>
      </div>
    </div>
  );
}
