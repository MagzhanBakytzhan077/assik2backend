const fs = require('node:fs/promises');
const path = require('node:path');
const pool = require('./pool');

async function setup() {
    const client = await pool.connect();

    try {
        const schema = await fs.readFile(
            path.join(__dirname, 'schema.sql'), 'utf8'
        );

        const seed = await fs.readFile(
            path.join(__dirname, 'seed.sql'), 'utf8'
        );

        await client.query('BEGIN');

        await client.query(schema);
        console.log('Tables created successfully');

        await client.query(seed);
        console.log('Seed data inserted successfully');

        await client.query('COMMIT');

        console.log('Database setup completed');
    } catch (error) {
        await client.query('ROLLBACK');
        throw error;
    } finally {
        client.release();
    }
}

setup()
    .catch(error => {
        console.error('Setup error:', error.message);
        process.exitCode = 1;
    })
    .finally(() => pool.end());