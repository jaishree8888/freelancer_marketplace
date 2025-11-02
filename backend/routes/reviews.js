const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { leaveReview, getFreelancerReviews } = require('../controllers/reviewController');

router.post('/', auth, leaveReview);
router.get('/:freelancerId', getFreelancerReviews);

module.exports = router;
