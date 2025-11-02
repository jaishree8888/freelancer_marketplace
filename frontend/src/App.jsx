// src/App.js
import React from "react";
import { BrowserRouter, Routes, Route, Navigate, useParams } from "react-router-dom";
import NavBar from "./components/NavBar";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import DashBoard from "./pages/DashBoard";
import ProjectDetails from "./components/ProjectDetails";

function ProjectPage() {
  const user = JSON.parse(localStorage.getItem("user"));
  const { projectId } = useParams();
  return <ProjectDetails projectId={projectId} user={user} />;
}

function App() {
  return (
    <BrowserRouter>
      <NavBar />
      <div className="app-main">
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/dashboard" element={<DashBoard />} />
        <Route path="/projects/:projectId" element={<ProjectPage />} />
        <Route path="*" element={<Navigate to="/login" />} />
      </Routes>
      </div>
    </BrowserRouter>
  );
}
export default App;
