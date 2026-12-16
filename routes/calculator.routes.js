const express = require('express');
const controller = require('../controllers/calculator.controller');

const router = express.Router();

// Show calculator form
router.get('/', controller.showCalculator);

// Calculate rental cost
router.post('/', controller.calculateRental);

module.exports = router;