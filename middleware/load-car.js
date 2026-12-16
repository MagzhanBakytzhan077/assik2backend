const service = require('../services/cars.service');

async function loadCar(req, res, next) {
    const car = await service.getCarById(req.params.id);

    if (!car) {
        const error = new Error('Car not found');
        error.status = 404;
        return next(error);
    }

    req.car = car;

    next();
}

module.exports = loadCar;
