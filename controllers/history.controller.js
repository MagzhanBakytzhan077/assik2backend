const service = require('../services/calculator.service');

// Show last 10 calculations
async function showHistory(req, res) {
    const history = await service.getHistory(10);

    res.render('history', {
        history
    });
}

module.exports = {
    showHistory
};