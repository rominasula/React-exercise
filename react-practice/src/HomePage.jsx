import React from "react";
import Header from "./Header";
import SearchBar from "./SearchBar";
import EmployeeList from "./EmployeeList";

function HomePage() {
  return (
    <div className="home-page" style={{ width: "400px", border: "1px solid black" }}>
      <Header />
      <SearchBar />
      <EmployeeList />
    </div>
  );
}

export default HomePage;
