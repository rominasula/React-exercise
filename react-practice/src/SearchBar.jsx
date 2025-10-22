import React from "react";

function SearchBar() {
  return (
    <div className="search-bar" style={{ padding: "10px", borderBottom: "1px solid #ccc" }}>
      <input
        type="text"
        placeholder="Search..."
        style={{ width: "100%", padding: "8px", borderRadius: "4px" }}
      />
    </div>
  );
}

export default SearchBar;
