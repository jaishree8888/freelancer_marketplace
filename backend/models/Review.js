const mongoose = require('mongoose');
const ReviewSchema = new mongoose.Schema({
  freelancer: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  client: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  rating: Number,
  comment: String
});
module.exports = mongoose.model('Review', ReviewSchema);
