// src/pages/Dashboard.js
import React from "react";
import ProjectList from "../components/ProjectList";

function Dashboard() {
  const user = JSON.parse(localStorage.getItem("user"));
  return (
    <div >
      <h2>Dashboard</h2>
      <ProjectList user={user} />
    </div>
  );
}
export default Dashboard;
