import React, { useState } from "react";
import API from "../api/api";

function AuthForm({ type, onAuth }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("client");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (type === "login") {
        const res = await API.post("/auth/login", { username, password });
        localStorage.setItem("token", res.data.token);
        localStorage.setItem("user", JSON.stringify(res.data.user));
        onAuth();
      } else {
        await API.post("/auth/register", { username, password, role });
        alert("Registered! Login now");
        onAuth();
      }
    } catch (err) {
      setError(err.response?.data?.error || "Auth failed");
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{maxWidth:350, margin:'1em auto', display:'flex', flexDirection:'column', gap:10}}>
      <input value={username} onChange={e=>setUsername(e.target.value)} placeholder="Username" required />
      <input type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Password" required />
      {type === "register" && (
        <select value={role} onChange={e=>setRole(e.target.value)}>
          <option value="client">Client</option>
          <option value="freelancer">Freelancer</option>
        </select>
      )}
      <button>{type === "login" ? "Login" : "Register"}</button>
      {error && <span style={{color:'red'}}>{error}</span>}
    </form>
  );
}
export default AuthForm;
