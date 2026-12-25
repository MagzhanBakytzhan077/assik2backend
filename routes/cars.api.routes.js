const express = require('express');
const controller = require('../controllers/cars.controller');
const rentalsController = require('../controllers/rentals.controller');
const nhtsa = require('../services/nhtsa.client');

const validateCar = require('../middleware/validate-car');
const loadCar = require('../middleware/load-car');

const router = express.Router();

// Get all cars
router.get('/', controller.listCars);

// Get rentals by car ID
router.get('/:id/rentals', rentalsController.listCarRentals);

// Create rental for a specific car
router.post('/:id/rentals', rentalsController.createCarRental);

// Get car with external API information
router.get('/:id/enrichment', loadCar, async (req, res) => {
    const externalData = await nhtsa.getModels(req.car.make);

    res.json({
        car: req.car,
        source: 'NHTSA',
        enrichment: externalData
    });
});

// Get one car
router.get('/:id', loadCar, controller.showCar);

// Create car
router.post('/', validateCar, controller.createCar);

// Update car
router.put('/:id', loadCar, validateCar, controller.updateCar);

// Delete car
router.delete('/:id', loadCar, controller.deleteCar);

module.exports = router;