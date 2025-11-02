import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import API from '../api/api';
import BidList from '../components/BidList';
import ChatBox from '../components/ChatBox';
import ReviewForm from '../components/ReviewForm';

export default function ProjectPage() {
  const { projectId } = useParams();
  const navigate = useNavigate();
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch project details
  useEffect(() => {
    let mounted = true;
    API.get(`/projects/${projectId}`)
      .then(res => {
        if (mounted) {
          setProject(res.data);
          setLoading(false);
        }
      })
      .catch(err => {
        if (mounted) {
          setError(err.response?.data?.error || err.message);
          setLoading(false);
        }
      });
    return () => { mounted = false; };
  }, [projectId]);

  if (loading) return <div>Loading project...</div>;
  if (error) return <div>Error: {error}</div>;
  if (!project) return <div>No project found.</div>;

  // Derived UI actions
  const user = JSON.parse(localStorage.getItem('user') || 'null');
  const isClient = user?.role === 'client';
  const isFreelancer = user?.role === 'freelancer';
  const canBid = project?.status === 'open' && isFreelancer;

  return (
    <div style={{maxWidth: 900, margin: '2rem auto', padding: '0 1rem'}}>
      <h2>{project.title}</h2>
      <p>{project.description}</p>
      <p>Client: {project.client?.username || project.client}</p>
      <p>Status: {project.status}</p>

      {canBid && (
        <div style={{margin: '1rem 0', padding: '1rem', border: '1px solid #ddd'}}>
          <h3>Place a Bid</h3>
          <BidPlaceholder projectId={projectId} />
        </div>
      )}

      <BidList project={project} user={user} />

      {project.assignedFreelancer && project.status !== 'completed' && (
        <ChatBox roomId={projectId} username={user?.username} />
      )}

      {isClient && project.status === 'completed' && project.assignedFreelancer && (
        <ReviewForm freelancerId={project.assignedFreelancer._id} />
      )}
    </div>
  );
}

// Tiny inline bidder UI (optional helper)
function BidPlaceholder({ projectId }) {
  const [amount, setAmount] = useState('');
  const [msg, setMsg] = useState('');
 const placeBid = async () => {
   try {
     const res = await API.post('/bids', { projectId, amount: Number(amount) });
     setMsg('Bid placed.');
     setAmount('');
   } catch (e) {
     setMsg(e.response?.data?.error || 'Error placing bid');
   }
 };
  return (
    <div style={{display:'flex', gap: '8px', alignItems:'center'}}>
      <input
        type="number"
        placeholder="Your bid amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />
      <button onClick={placeBid}>Submit Bid</button>
      <span style={{color: 'green'}}>{msg}</span>
    </div>
  );
}
