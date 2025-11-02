import React from "react";
import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const user = JSON.parse(localStorage.getItem('user'));
  const navigate = useNavigate();
  function handleLogout() {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  }
  return (
    <nav style={{background:'#333',color:'#fff',padding:'1em',display:'flex',justifyContent:'space-between'}}>
      <span>Freelancer Marketplace</span>
      <div>
        {user ? (
          <>
            <span>Welcome, {user.username}</span>
            <button onClick={handleLogout} style={{marginLeft:10}}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login" style={{color:'#fff'}}>Login</Link> | <Link to="/register" style={{color:'#fff'}}>Register</Link>
          </>
        )}
      </div>
    </nav>
  );
}
export default Navbar;
