import React, { useEffect, useState } from "react";
import API from "../api/api";
import BidList from "./BidList";
import ChatBox from "./ChatBox";
import ReviewForm from "./ReviewForm";

function ProjectDetails({ projectId, user }) {
  const [project, setProject] = useState(null);
  const [amount, setAmount] = useState("");
  const [feedback, setFeedback] = useState("");
  useEffect(() => {
    API.get(`/projects/${projectId}`).then(res => setProject(res.data));
  }, [projectId]);

  async function handleBid() {
    try {
      await API.post(`/bids`, { projectId, amount });
      setFeedback("Bid placed!");
      setAmount("");
    } catch (err) {
      setFeedback(err.response?.data?.error || "Error placing bid");
    }
  }

  async function handleAssign(bidId, freelancerId) {
    await API.patch(`/bids/accept`, { bidId });
    await API.patch(`/projects/${projectId}/assign`, { freelancerId });
    setFeedback("Freelancer assigned and bid accepted.");
  }

  async function handlePay(bidId) {
    await API.patch(`/bids/pay`, { bidId });
    setFeedback("Payment simulated as complete.");
  }

  if (!project) return <div>Loading...</div>;
  return (
    <div style={{maxWidth:600,margin:'2em auto'}}>
      <h2>{project.title}</h2>
      <p>{project.description}</p>
      <p>Status: {project.status}</p>

      {user?.role === "freelancer" && project.status === "open" && (
        <div>
          <h4>Place Your Bid</h4>
          <input type="number" value={amount} onChange={e=>setAmount(e.target.value)} />
          <button onClick={handleBid}>Place Bid</button>
        </div>
      )}

      <BidList project={project} user={user} onAssign={handleAssign} onPay={handlePay} />

      {project.assignedFreelancer && project.status !== "completed" && (
        <ChatBox roomId={project._id} username={user?.username} />
      )}
      <br/>
      {/* Client can leave review after completion*/}
      {user?.role === "client" && project.status === "completed" && project.assignedFreelancer && (
        <ReviewForm freelancerId={project.assignedFreelancer._id} />
      )}
      <div>{feedback}</div>
    </div>
  );
}
export default ProjectDetails;
