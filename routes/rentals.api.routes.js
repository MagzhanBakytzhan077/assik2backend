const express = require('express');
const controller = require('../controllers/rentals.controller');

const router = express.Router();

// Get all rentals
router.get('/', controller.listRentals);

// Get rental by ID
router.get('/:id', controller.showRental);

// Create rental
router.post('/', controller.createRental);

// Delete rental
router.delete('/:id', controller.deleteRental);

module.exports = router;