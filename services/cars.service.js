const repository = require('../models/cars.repository');

// Get all cars with filters and pagination
async function getAllCars(filters = {}) {
    const search = String(
        filters.q || filters.search || ''
    ).trim().toLowerCase();

    const transmission = filters.transmission || '';
    const available = filters.available || '';
    const sort = filters.sort || '';
    const order = filters.order ?? 'asc';

    const page = Number(filters.page ?? 1);
    const limit = Number(filters.limit ?? 5);

    // Validate pagination
    if (!Number.isSafeInteger(page) || page < 1) {
        const error = new Error('Invalid page number');
        error.code = 'BAD_REQUEST';
        throw error;
    }

    if (!Number.isInteger(limit) || limit < 1 || limit > 100) {
        const error = new Error('Limit must be between 1 and 100');
        error.code = 'BAD_REQUEST';
        throw error;
    }

    if (!Number.isSafeInteger((page - 1) * limit)) {
        const error = new Error('Page number is too large');
        error.code = 'BAD_REQUEST';
        throw error;
    }

    // Validate sorting
    if (sort && !['dailyRate', 'year'].includes(sort)) {
        const error = new Error('Invalid sort field');
        error.code = 'BAD_REQUEST';
        throw error;
    }

    if (!['asc', 'desc'].includes(order)) {
        const error = new Error('Invalid sort order');
        error.code = 'BAD_REQUEST';
        throw error;
    }

    // Validate filters
    if (transmission &&
        !['automatic', 'manual'].includes(transmission)) {
        const error = new Error('Invalid transmission filter');
        error.code = 'BAD_REQUEST';
        throw error;
    }

    if (available &&
        !['true', 'false'].includes(available)) {
        const error = new Error('Invalid availability filter');
        error.code = 'BAD_REQUEST';
        throw error;
    }

    return await repository.findAll({
        search,
        transmission,
        available,
        sort,
        order,
        page,
        limit
    });
}

// Get one car
async function getCarById(id) {
    return await repository.findById(id);
}

// Create car
async function createCar(data) {
    return await repository.create({
        ...data,
        plate: data.plate.trim().toUpperCase()
    });
}

// Update car
async function updateCar(id, data) {
    return await repository.update(id, {
        ...data,
        plate: data.plate.trim().toUpperCase()
    });
}

// Delete car
async function deleteCar(id) {
    return await repository.remove(id);
}

module.exports = {
    getAllCars,
    getCarById,
    createCar,
    updateCar,
    deleteCar
};