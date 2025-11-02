const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { createProject, getAllProjects, getProject, assignFreelancer } = require('../controllers/projectController');

router.get('/', getAllProjects);
router.post('/', auth, createProject);
router.get('/:id', getProject);
router.patch('/:id/assign', auth, assignFreelancer);

module.exports = router;
