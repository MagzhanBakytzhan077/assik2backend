const pool = require('../db/pool');

const columns = `
    id,
    full_name AS "fullName",
    email,
    phone,
    created_at AS "createdAt"
`;

// Get all customers
async function findAll() {
    const result = await pool.query(`
        SELECT ${columns}
        FROM customers
        ORDER BY created_at, id
    `);

    return result.rows;
}

// Get customer by ID
async function findById(id) {
    const result = await pool.query(
        `SELECT ${columns}
         FROM customers
         WHERE id = $1`,
        [id]
    );

    return result.rows[0] || null;
}

// Create customer
async function create(data) {
    const result = await pool.query(
        `INSERT INTO customers (
            full_name,
            email,
            phone
        )
        VALUES ($1, $2, $3)
        RETURNING ${columns}`,
        [
            data.fullName,
            data.email,
            data.phone
        ]
    );

    return result.rows[0];
}

// Update customer
async function update(id, data) {
    const result = await pool.query(
        `UPDATE customers
         SET full_name = $1,
             email = $2,
             phone = $3
         WHERE id = $4
         RETURNING ${columns}`,
        [
            data.fullName,
            data.email,
            data.phone,
            id
        ]
    );

    return result.rows[0] || null;
}

// Delete customer
async function remove(id) {
    const result = await pool.query(
        'DELETE FROM customers WHERE id = $1',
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