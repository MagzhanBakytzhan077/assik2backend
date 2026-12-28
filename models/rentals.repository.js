const pool = require('../db/pool');

const columns = `
    id,
    car_id AS "carId",
    customer_id AS "customerId",
    start_date::text AS "startDate",
    end_date::text AS "endDate",
    created_at AS "createdAt"
`;

// Get all rentals
async function findAll() {
    const result = await pool.query(`
        SELECT ${columns}
        FROM rentals
        ORDER BY created_at, id
    `);

    return result.rows;
}

// Get rental by ID
async function findById(id) {
    const result = await pool.query(
        `SELECT ${columns}
         FROM rentals
         WHERE id = $1`,
        [id]
    );

    return result.rows[0] || null;
}

// Get rentals by car ID
async function findByCarId(carId) {
    const result = await pool.query(
        `SELECT ${columns}
         FROM rentals
         WHERE car_id = $1
         ORDER BY start_date, id`,
        [carId]
    );

    return result.rows;
}

// Get rentals by customer ID
async function findByCustomerId(customerId) {
    const result = await pool.query(
        `SELECT ${columns}
         FROM rentals
         WHERE customer_id = $1
         ORDER BY start_date, id`,
        [customerId]
    );

    return result.rows;
}

// Create rental using a transaction client
async function create(data, client) {
    const result = await client.query(
        `INSERT INTO rentals (
            car_id,
            customer_id,
            start_date,
            end_date
        )
        VALUES ($1, $2, $3, $4)
        RETURNING ${columns}`,
        [
            data.carId,
            data.customerId,
            data.startDate,
            data.endDate
        ]
    );

    return result.rows[0];
}

// Check overlapping rental dates
async function findOverlap(data, client) {
    const result = await client.query(
        `SELECT id
         FROM rentals
         WHERE car_id = $1
           AND start_date < $3::date
           AND end_date > $2::date
         LIMIT 1`,
        [
            data.carId,
            data.startDate,
            data.endDate
        ]
    );

    return result.rows[0] || null;
}

// Delete rental
async function remove(id) {
    const result = await pool.query(
        'DELETE FROM rentals WHERE id = $1',
        [id]
    );

    return result.rowCount > 0;
}

module.exports = {
    findAll,
    findById,
    findByCarId,
    findByCustomerId,
    create,
    findOverlap,
    remove
};