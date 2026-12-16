const express = require('express');
const service = require('../services/cars.service');
const validateCar = require('../middleware/validate-car');
const loadCar = require('../middleware/load-car');

const router = express.Router();

// Get all cars
router.get('/', async (req, res) => {
    const cars = await service.getAllCars(req.query);
    res.json(cars);
});

// Get one car
router.get('/:id', loadCar, (req, res) => {
    res.json(req.car);
});

// Create car
router.post('/', validateCar, async (req, res) => {
    const car = await service.createCar(req.body);
    res.status(201).json(car);
});

// Update car
router.put('/:id', loadCar, validateCar, async (req, res) => {
    const car = await service.updateCar(
        req.params.id,
        req.body
    );

    res.json(car);
});

// Delete car
router.delete('/:id', loadCar, async (req, res) => {
    await service.deleteCar(req.params.id);
    res.status(204).end();
});

module.exports = router;
