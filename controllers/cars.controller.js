const service = require('../services/cars.service');
const nhtsa = require('../services/nhtsa.client');

// Check if request is from JSON API
function isApi(req) {
    return req.baseUrl.startsWith('/api/');
}

// Show all cars with filters and pagination
async function listCars(req, res) {
    const filters = {
        search: req.query.q || req.query.search || '',
        transmission: req.query.transmission || '',
        available: req.query.available || '',
        sort: req.query.sort || '',
        order: req.query.order ?? 'asc',
        page: req.query.page ?? 1,
        limit: req.query.limit ?? 5
    };

    const result = await service.getAllCars(filters);

    // JSON API response
    if (isApi(req)) {
        return res.json({
            data: result.cars,
            meta: {
                page: result.page,
                limit: result.limit,
                total: result.total
            }
        });
    }

    // HTML response
    res.render('cars', {
        cars: result.cars,
        filters,
        total: result.total,
        page: result.page,
        limit: result.limit,
        totalPages: result.totalPages,
        msg: req.query.msg || ''
    });
}

// Show car details
async function showCar(req, res) {
    if (isApi(req)) {

        // Add external information if requested
        if (req.query.include === 'external') {
            const externalData = await nhtsa.getModels(
                req.car.make
            );

            return res.json({
                ...req.car,
                source: 'NHTSA',
                enrichment: externalData
            });
        }

        return res.json(req.car);
    }

    res.render('car-details', {
        car: req.car,
        msg: req.query.msg || ''
    });
}

// Show add form
function newCarForm(req, res) {
    res.render('car-form', {
        error: null,
        errors: {},
        car: {}
    });
}

// Create car
async function createCar(req, res) {
    const car = await service.createCar(req.body);

    if (isApi(req)) {
        return res
            .location(`/api/cars/${car.id}`)
            .status(201)
            .json(car);
    }

    res.redirect(303, `/cars/${car.id}?msg=created`);
}

// Show edit form
function editCarForm(req, res) {
    res.render('edit-car', {
        car: req.car,
        error: null,
        errors: {}
    });
}

// Update car
async function updateCar(req, res, next) {
    const car = await service.updateCar(
        req.params.id,
        req.body
    );

    if (!car) {
        const error = new Error('Car not found');
        error.status = 404;
        return next(error);
    }

    if (isApi(req)) {
        return res.json(car);
    }

    res.redirect(303, `/cars/${req.params.id}?msg=updated`);
}

// Delete car
async function deleteCar(req, res, next) {
    const deleted = await service.deleteCar(req.params.id);

    if (!deleted) {
        const error = new Error('Car not found');
        error.status = 404;
        return next(error);
    }

    if (isApi(req)) {
        return res.status(204).end();
    }

    res.redirect(303, '/cars?msg=deleted');
}

module.exports = {
    listCars,
    showCar,
    newCarForm,
    createCar,
    editCarForm,
    updateCar,
    deleteCar
};