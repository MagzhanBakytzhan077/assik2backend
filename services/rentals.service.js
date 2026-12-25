const pool = require('../db/pool');
const repository = require('../models/rentals.repository');

// Create an error
function createError(message, status) {
    const error = new Error(message);
    error.status = status;
    return error;
}

// Check UUID format
function isUUID(value) {
    return typeof value === 'string' &&
        /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(value);
}

// Check date format
function isValidDate(value) {
    if (typeof value !== 'string' ||
        !/^\d{4}-\d{2}-\d{2}$/.test(value) ||
        value.startsWith('0000')) {
        return false;
    }

    const date = new Date(value + 'T00:00:00Z');

    return !Number.isNaN(date.getTime()) &&
        date.toISOString().slice(0, 10) === value;
}

// Validate rental data
function validateRental(data) {
    if (!isUUID(data.carId)) {
        throw createError('Invalid car ID', 400);
    }

    if (!isUUID(data.customerId)) {
        throw createError('Invalid customer ID', 400);
    }

    if (!isValidDate(data.startDate) ||
        !isValidDate(data.endDate)) {
        throw createError('Invalid rental dates', 400);
    }

    if (data.endDate <= data.startDate) {
        throw createError(
            'End date must be after start date',
            400
        );
    }

    return {
        carId: data.carId,
        customerId: data.customerId,
        startDate: data.startDate,
        endDate: data.endDate
    };
}

// Get all rentals
async function getAllRentals() {
    return await repository.findAll();
}

// Get rental by ID
async function getRentalById(id) {
    if (!isUUID(id)) {
        throw createError('Invalid rental ID', 400);
    }

    return await repository.findById(id);
}

// Get rentals by car ID
async function getRentalsByCarId(carId) {
    if (!isUUID(carId)) {
        throw createError('Invalid car ID', 400);
    }

    const carResult = await pool.query(
        'SELECT id FROM cars WHERE id = $1',
        [carId]
    );

    if (carResult.rows.length === 0) {
        throw createError('Car not found', 404);
    }

    return await repository.findByCarId(carId);
}

// Get rentals by customer ID
async function getRentalsByCustomerId(customerId) {
    if (!isUUID(customerId)) {
        throw createError('Invalid customer ID', 400);
    }

    const customerResult = await pool.query(
        'SELECT id FROM customers WHERE id = $1',
        [customerId]
    );

    if (customerResult.rows.length === 0) {
        throw createError('Customer not found', 404);
    }

    return await repository.findByCustomerId(customerId);
}

// Create rental with SQL transaction
async function createRental(data) {
    const rental = validateRental(data || {});

    const client = await pool.connect();

    try {
        await client.query(
            'BEGIN ISOLATION LEVEL READ COMMITTED'
        );

        console.log('Transaction started');

        // Lock the selected car
        const carResult = await client.query(
            `SELECT id, available, updated_at
             FROM cars
             WHERE id = $1
             FOR UPDATE`,
            [rental.carId]
        );

        if (carResult.rows.length === 0) {
            throw createError('Car not found', 404);
        }

        if (!carResult.rows[0].available) {
            throw createError('Car is not available', 409);
        }

        console.log(
            'Before update:',
            carResult.rows[0].updated_at
        );

        // Check customer
        const customerResult = await client.query(
            `SELECT id
             FROM customers
             WHERE id = $1
             FOR KEY SHARE`,
            [rental.customerId]
        );

        if (customerResult.rows.length === 0) {
            throw createError('Customer not found', 404);
        }

        // Check overlapping rental dates
        const overlap = await repository.findOverlap(
            rental,
            client
        );

        if (overlap) {
            throw createError(
                'Rental dates overlap',
                409
            );
        }

        // First operation: insert rental
        const result = await repository.create(
            rental,
            client
        );

        console.log('Rental created:', result.id);

        // Second operation: update car
        const updateResult = await client.query(
            `UPDATE cars
             SET updated_at = now()
             WHERE id = $1
             RETURNING id, updated_at`,
            [rental.carId]
        );

        console.log('Updated cars:', updateResult.rowCount);
        console.log('Updated data:', updateResult.rows);

        if (updateResult.rowCount !== 1) {
            throw createError('Car update failed', 500);
        }

        await client.query('COMMIT');

        console.log('Transaction committed');

        return result;

    } catch (error) {
        await client.query('ROLLBACK');

        console.log('Transaction rolled back:', error.message);

        throw error;

    } finally {
        client.release();
    }
}

// Delete rental
async function deleteRental(id) {
    if (!isUUID(id)) {
        throw createError('Invalid rental ID', 400);
    }

    return await repository.remove(id);
}

module.exports = {
    getAllRentals,
    getRentalById,
    getRentalsByCarId,
    getRentalsByCustomerId,
    createRental,
    deleteRental
};