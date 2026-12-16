const express = require('express');
const controller = require('../controllers/cars.controller');
const validateCar = require('../middleware/validate-car');
const loadCar = require('../middleware/load-car');

const router = express.Router();

// List all cars
router.get('/', controller.listCars);

// Show new car form
router.get('/new', controller.newCarForm);

// Create car
router.post('/', validateCar, controller.createCar);

// Show edit form
router.get('/:id/edit', loadCar, controller.editCarForm);

// Update car
router.post('/:id', loadCar, validateCar, controller.updateCar);

// Delete car
router.post('/:id/delete', loadCar, controller.deleteCar);

// Show car details
router.get('/:id', loadCar, controller.showCar);

module.exports = router;