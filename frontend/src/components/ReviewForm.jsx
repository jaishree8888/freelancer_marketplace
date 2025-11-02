import React, { useState } from "react";
import API from "../api/api";

function ReviewForm({ freelancerId }) {
  const [rating, setRating] = useState("");
  const [comment, setComment] = useState("");
  const [feedback, setFeedback] = useState("");
  async function handleReview() {
    try {
      await API.post('/reviews', { freelancerId, rating, comment });
      setFeedback("Review submitted!");
    } catch (e) {
      setFeedback("Error submitting review");
    }
  }
  return (
    <div>
      <h4>Leave a Review</h4>
      <input placeholder="Rating 1-5" type="number" value={rating} onChange={e=>setRating(e.target.value)} />
      <input placeholder="Comment" value={comment} onChange={e=>setComment(e.target.value)} />
      <button onClick={handleReview}>Submit</button>
      <br/>{feedback}
    </div>
  )
}
export default ReviewForm;
