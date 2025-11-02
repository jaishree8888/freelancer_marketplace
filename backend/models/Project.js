const mongoose = require('mongoose');
const ProjectSchema = new mongoose.Schema({
  title: String,
  description: String,
  client: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  bids: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Bid' }],
  assignedFreelancer: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  status: { type: String, enum: ['open', 'assigned', 'completed'], default: 'open' }
});
module.exports = mongoose.model('Project', ProjectSchema);
