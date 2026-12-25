const express = require('express');
const controller = require('../controllers/customers.controller');

const router = express.Router();

// Get all customers
router.get('/', controller.listCustomers);

// Get customer by ID
router.get('/:id', controller.showCustomer);

// Create customer
router.post('/', controller.createCustomer);

// Update customer
router.put('/:id', controller.updateCustomer);

// Delete customer
router.delete('/:id', controller.deleteCustomer);

module.exports = router;