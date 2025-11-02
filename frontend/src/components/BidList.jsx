import React from "react";

function BidList({ project, user, onAssign, onPay }) {
  if (!project.bids?.length) return <div>No bids yet.</div>;

  return (
    <div>
      <h4>Bids</h4>
      <ul>
        {project.bids.map(bid =>
          <li key={bid._id}>
            Amount: {bid.amount} | Status: {bid.status} | By: {bid.freelancer?.username || "Unknown"}
            {user?.role === "client" && project.status === "open" && (
              <button onClick={()=>onAssign(bid._id, bid.freelancer)}>Accept & Assign</button>
            )}
            {user?.role === "client" && bid.status === "accepted" && (
              <button onClick={()=>onPay(bid._id)}>Simulate Payment</button>
            )}
          </li>
        )}
      </ul>
    </div>
  );
}
export default BidList;
