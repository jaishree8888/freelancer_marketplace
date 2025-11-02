const Bid = require('../models/Bid');
const Project = require('../models/Project');

exports.placeBid = async (req, res) => {
  try {
    const { projectId, amount } = req.body;
    const bid = new Bid({
      project: projectId,
      freelancer: req.user.id,
      amount
    });
    await bid.save();
    await Project.findByIdAndUpdate(projectId, { $push: { bids: bid._id } });
    res.status(201).json(bid);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.acceptBid = async (req, res) => {
  try {
    const { bidId } = req.body;
    const bid = await Bid.findByIdAndUpdate(bidId, { status: "accepted" }, { new: true });
    res.json(bid);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.simulatePayment = async (req, res) => {
  try {
    const { bidId } = req.body;
    const bid = await Bid.findByIdAndUpdate(bidId, { status: "paid" }, { new: true });
    res.json(bid);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
