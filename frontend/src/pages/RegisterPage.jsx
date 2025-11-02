// RegisterPage.js
import React from "react";
import AuthForm from "../components/AuthForm";
import { useNavigate } from "react-router-dom";

export default function RegisterPage() {
  const navigate = useNavigate();
  return <AuthForm type="register" onAuth={() => navigate("/login")} />;
}
