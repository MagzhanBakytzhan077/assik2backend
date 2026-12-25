const pool = require('../db/pool');

const columns = `
    id, make, model, year, plate,
    daily_rate::float8 AS "dailyRate",
    transmission, seats, available,
    created_at AS "createdAt",
    updated_at AS "updatedAt"
`;

// Get cars with filters and pagination
async function findAll(filters = {}) {
    const conditions = [];
    const values = [];

    if (filters.search) {
        values.push(filters.search);

        conditions.push(`
            strpos(
                LOWER(make || ' ' || model || ' ' || plate),
                LOWER($${values.length})
            ) > 0
        `);
    }

    if (filters.transmission) {
        values.push(filters.transmission);

        conditions.push(
            `transmission = $${values.length}`
        );
    }

    if (filters.available === 'true' ||
        filters.available === 'false') {

        values.push(filters.available === 'true');

        conditions.push(
            `available = $${values.length}`
        );
    }

    const where = conditions.length > 0
        ? ' WHERE ' + conditions.join(' AND ')
        : '';

    // Count matching cars
    const countResult = await pool.query(
        `SELECT COUNT(*) FROM cars${where}`,
        values
    );

    const total = Number(countResult.rows[0].count);

    let sql = `SELECT ${columns} FROM cars${where}`;

    const sortFields = {
        dailyRate: 'daily_rate',
        year: 'year'
    };

    const sortColumn = Object.hasOwn(
        sortFields, filters.sort
    ) ? sortFields[filters.sort] : null;

    const order = filters.order === 'desc'
        ? 'DESC'
        : 'ASC';

    if (sortColumn) {
        sql += ` ORDER BY ${sortColumn} ${order}, id`;
    } else {
        sql += ' ORDER BY created_at, id';
    }

    // Pagination
    const page = filters.page ?? 1;
    const limit = filters.limit ?? 5;
    const offset = (page - 1) * limit;

    values.push(limit);
    sql += ` LIMIT $${values.length}`;

    values.push(offset);
    sql += ` OFFSET $${values.length}`;

    const result = await pool.query(sql, values);

    return {
        cars: result.rows,
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit)
    };
}

// Get car by ID
async function findById(id) {
    const result = await pool.query(
        `SELECT ${columns}
         FROM cars
         WHERE id = $1`,
        [id]
    );

    return result.rows[0] || null;
}

// Create car
async function create(data) {
    const result = await pool.query(
        `INSERT INTO cars (
            make, model, year, plate,
            daily_rate, transmission,
            seats, available
        )
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
        RETURNING ${columns}`,
        [
            data.make,
            data.model,
            data.year,
            data.plate,
            data.dailyRate,
            data.transmission,
            data.seats,
            data.available
        ]
    );

    return result.rows[0];
}

// Update car
async function update(id, data) {
    const result = await pool.query(
        `UPDATE cars
         SET make = $1,
             model = $2,
             year = $3,
             plate = $4,
             daily_rate = $5,
             transmission = $6,
             seats = $7,
             available = $8,
             updated_at = now()
         WHERE id = $9
         RETURNING ${columns}`,
        [
            data.make,
            data.model,
            data.year,
            data.plate,
            data.dailyRate,
            data.transmission,
            data.seats,
            data.available,
            id
        ]
    );

    return result.rows[0] || null;
}

// Delete car
async function remove(id) {
    const result = await pool.query(
        'DELETE FROM cars WHERE id = $1',
        [id]
    );

    return result.rowCount > 0;
}

module.exports = {
    findAll,
    findById,
    create,
    update,
    remove
};