const pool = require('../db/pool');

async function getRentalStatistics() {
    const result = await pool.query(`
        SELECT
            c.id AS "carId",
            c.make,
            c.model,
            COUNT(r.id)::integer AS "totalRentals",
            COALESCE(
                SUM(r.end_date - r.start_date), 0
            )::integer AS "totalDays",
            COALESCE(
                SUM(
                    (r.end_date - r.start_date) * c.daily_rate
                ), 0
            )::float8 AS "estimatedRevenue"
        FROM cars c
        LEFT JOIN rentals r ON c.id = r.car_id
        GROUP BY c.id, c.make, c.model
        ORDER BY "totalRentals" DESC, c.make, c.model
    `);

    return result.rows;
}

module.exports = {
    getRentalStatistics
};