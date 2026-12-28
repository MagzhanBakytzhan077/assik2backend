const service = require('../services/reports.service');

async function getRentalStatistics(req, res) {
    const statistics = await service.getRentalStatistics();

    res.status(200).json(statistics);
}

module.exports = {
    getRentalStatistics
};