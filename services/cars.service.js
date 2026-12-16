const repository = require('../models/cars.repository');
const { randomUUID } = require('node:crypto');

// Get all cars with search, filters and sorting
async function getAllCars(filters = {}) {
    let cars = await repository.findAll();

    const search = String(filters.q || filters.search || '')
        .trim().toLowerCase();

    const transmission = filters.transmission || '';
    const available = filters.available || '';
    const sort = filters.sort || '';
    const order = filters.order ?? 'asc';

    // Validate sorting parameters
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

    // Search
    if (search) {
        cars = cars.filter(car =>
            `${car.make} ${car.model} ${car.plate}`
                .toLowerCase().includes(search)
        );
    }

    // Filter by transmission
    if (transmission) {
        cars = cars.filter(car =>
            car.transmission === transmission
        );
    }

    // Filter by availability
    if (available === 'true') {
        cars = cars.filter(car => car.available === true);
    }

    if (available === 'false') {
        cars = cars.filter(car => car.available === false);
    }

    // Sorting
    if (sort) {
        cars = [...cars].sort((a, b) => {
            const difference = a[sort] - b[sort];

            return order === 'asc'
                ? difference
                : -difference;
        });
    }

    return cars;
}

// Get one car
async function getCarById(id) {
    return await repository.findById(id);
}

// Create car
async function createCar(data) {
    const cars = await repository.findAll();
    const plate = data.plate.trim().toUpperCase();

    if (cars.some(car => car.plate === plate)) {
        const error = new Error('License plate already exists');
        error.code = 'DUPLICATE_PLATE';
        throw error;
    }

    const now = new Date().toISOString();

    const car = {
        ...data,
        plate,
        id: randomUUID(),
        createdAt: now,
        updatedAt: now
    };

    cars.push(car);
    await repository.saveAll(cars);

    return car;
}

// Update car
async function updateCar(id, data) {
    const cars = await repository.findAll();
    const index = cars.findIndex(car => car.id === id);

    if (index === -1) {
        return null;
    }

    const plate = data.plate.trim().toUpperCase();

    if (cars.some(car => car.plate === plate && car.id !== id)) {
        const error = new Error('License plate already exists');
        error.code = 'DUPLICATE_PLATE';
        throw error;
    }

    cars[index] = {
        ...cars[index],
        ...data,
        plate,
        id,
        createdAt: cars[index].createdAt,
        updatedAt: new Date().toISOString()
    };

    await repository.saveAll(cars);

    return cars[index];
}

// Delete car
async function deleteCar(id) {
    const cars = await repository.findAll();
    const index = cars.findIndex(car => car.id === id);

    if (index === -1) {
        return false;
    }

    cars.splice(index, 1);
    await repository.saveAll(cars);

    return true;
}

module.exports = {
    getAllCars,
    getCarById,
    createCar,
    updateCar,
    deleteCar
};