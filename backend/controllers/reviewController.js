const Review = require('../models/Review');
const User = require('../models/User');

exports.leaveReview = async (req, res) => {
  try {
    const { freelancerId, rating, comment } = req.body;
    const review = new Review({
      freelancer: freelancerId,
      client: req.user.id,
      rating,
      comment
    });
    await review.save();
    await User.findByIdAndUpdate(freelancerId, { $push: { reviews: review._id } });
    // update average rating
    const freelancer = await User.findById(freelancerId).populate('reviews');
    const avg = (freelancer.reviews.reduce((a, r) => a + r.rating, 0) / freelancer.reviews.length);
    freelancer.rating = avg;
    await freelancer.save();
    res.json(review);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.getFreelancerReviews = async (req, res) => {
  try {
    const reviews = await Review.find({ freelancer: req.params.freelancerId }).populate('client', 'username');
    res.json(reviews);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
