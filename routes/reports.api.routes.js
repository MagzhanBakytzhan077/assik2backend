const express = require('express');
const controller = require('../controllers/reports.controller');

const router = express.Router();

// Get rental statistics
router.get('/rentals', controller.getRentalStatistics);

module.exports = router;