const express = require('express');
const router = express.Router();
const { listSprints, createSprint, getSprint, updateSprint, deleteSprint, getSprintHealth } = require('../controllers/sprints');

// List all sprints
router.get('/', listSprints);

// CRUD
router.post('/', createSprint);
router.get('/:id', getSprint);
router.put('/:id', updateSprint);
router.delete('/:id', deleteSprint);

// AI health
router.get('/:id/health', getSprintHealth);

module.exports = router;
