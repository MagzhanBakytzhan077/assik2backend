const service = require('../services/rentals.service');

// Get all rentals
async function listRentals(req, res) {
    const rentals = await service.getAllRentals();

    res.json(rentals);
}

// Get rental by ID
async function showRental(req, res, next) {
    const rental = await service.getRentalById(
        req.params.id
    );

    if (!rental) {
        const error = new Error('Rental not found');
        error.status = 404;
        return next(error);
    }

    res.json(rental);
}

// Get rentals by car ID
async function listCarRentals(req, res) {
    const rentals = await service.getRentalsByCarId(
        req.params.id
    );

    res.json(rentals);
}

// Get rentals by customer ID
async function listCustomerRentals(req, res) {
    const rentals = await service.getRentalsByCustomerId(
        req.params.id
    );

    res.json(rentals);
}

// Create rental
async function createRental(req, res) {
    const rental = await service.createRental(
        req.body
    );

    res.status(201)
        .location(`/api/rentals/${rental.id}`)
        .json(rental);
}

// Create rental for a specific car
async function createCarRental(req, res) {
    const data = {
        ...req.body,
        carId: req.params.id
    };

    const rental = await service.createRental(data);

    res.status(201)
        .location(`/api/rentals/${rental.id}`)
        .json(rental);
}

// Delete rental
async function deleteRental(req, res, next) {
    const deleted = await service.deleteRental(
        req.params.id
    );

    if (!deleted) {
        const error = new Error('Rental not found');
        error.status = 404;
        return next(error);
    }

    res.status(204).end();
}

module.exports = {
    listRentals,
    showRental,
    listCarRentals,
    listCustomerRentals,
    createRental,
    createCarRental,
    deleteRental
};