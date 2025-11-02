const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { placeBid, acceptBid, simulatePayment } = require('../controllers/bidController');

router.post('/', auth, placeBid);
router.patch('/accept', auth, acceptBid);
router.patch('/pay', auth, simulatePayment);

module.exports = router;
