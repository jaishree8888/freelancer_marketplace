import React, { useState, useEffect } from "react";
import API from "../api/api";
import { useNavigate } from "react-router-dom";

function ProjectList({ user }) {
  const [projects, setProjects] = useState([]);
  const navigate = useNavigate();
  useEffect(() => {
    API.get("/projects").then(res => setProjects(res.data));
  }, []);

  return (
    <div style={{margin:'2em auto',maxWidth:600}}>
      <h3>Available Projects</h3>
      {projects.length === 0 && <div>No projects yet.</div>}
      {projects.map(p => (
        <div key={p._id} style={{border:'1px solid #ccc',padding:'1em',marginBottom:'1em'}}>
          <h4>{p.title}</h4>
          <p>{p.description}</p>
          <p>Status: {p.status}</p>
          <button onClick={()=>navigate(`/projects/${p._id}`)}>Details</button>
        </div>
      ))}
    </div>
  );
}
export default ProjectList;
