const express = require('express');
const controller = require('../controllers/calculator.controller');

const router = express.Router();

// Calculate rental cost
router.get('/calculate', controller.calculateRental);

// Get rental history
router.get('/history', controller.getHistory);

// Clear rental history
router.delete('/history', controller.clearHistory);

module.exports = router;