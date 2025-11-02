const Project = require('../models/Project');
exports.createProject = async (req, res) => {
  try {
    const project = new Project({
      ...req.body,
      client: req.user.id
    });
    await project.save();
    res.status(201).json(project);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.getAllProjects = async (req, res) => {
  try {
    const projects = await Project.find().populate('assignedFreelancer', 'username').populate('bids');
    res.json(projects);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.getProject = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id).populate('assignedFreelancer').populate('bids');
    if (!project) return res.status(404).json({ error: "Project not found" });
    res.json(project);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.assignFreelancer = async (req, res) => {
  try {
    const { id } = req.params;
    const { freelancerId } = req.body;
    const project = await Project.findByIdAndUpdate(
      id,
      { assignedFreelancer: freelancerId, status: 'assigned' },
      { new: true }
    );
    res.json(project);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
