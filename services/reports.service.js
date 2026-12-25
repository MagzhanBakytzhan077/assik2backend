const repository = require('../models/reports.repository');

async function getRentalStatistics() {
    return await repository.getRentalStatistics();
}

module.exports = {
    getRentalStatistics
};