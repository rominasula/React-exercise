import React from "react";

function EmployeeListItem({ name, title }) {
  return (
    <div className="employee-list-item" style={{
      display: "flex",
      alignItems: "center",
      padding: "10px",
      borderBottom: "1px solid #ddd"
    }}>
      <div className="avatar" style={{
        width: "40px",
        height: "40px",
        borderRadius: "50%",
        backgroundColor: "#ccc",
        marginRight: "10px"
      }}></div>
      <div className="employee-info">
        <div style={{ fontWeight: "bold" }}>{name}</div>
        <div style={{ fontSize: "12px", color: "gray" }}>{title}</div>
      </div>
    </div>
  );
}

export default EmployeeListItem;
