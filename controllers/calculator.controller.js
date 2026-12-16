const service = require('../services/calculator.service');

// Show calculator form
function showCalculator(req, res) {
    res.render('calculator', {
        values: {},
        errors: {}
    });
}

// Calculate rental cost
async function calculateRental(req, res) {
    const isApi = req.baseUrl.startsWith('/api');

    const data = isApi ? req.query : req.body;

    const calculation = await service.calculateRental(data);

    if (!calculation.ok) {
        if (isApi) {
            return res.status(400).json({
                error: 'BadRequest',
                errors: calculation.errors
            });
        }

        return res.status(400).render('calculator', {
            values: calculation.values,
            errors: calculation.errors
        });
    }

    if (isApi) {
        return res.json({
            input: calculation.values,
            result: calculation.result,
            calculatedAt: calculation.createdAt
        });
    }

    res.render('result', {
        values: calculation.values,
        result: calculation.result
    });
}

// Get rental history
async function getHistory(req, res) {
    const limit = Number(req.query.limit ?? 20);

    if (!Number.isInteger(limit) || limit < 1 || limit > 100) {
        return res.status(400).json({
            error: 'BadRequest',
            message: 'Limit must be between 1 and 100'
        });
    }

    const history = await service.getHistory(limit);

    res.json(history);
}

// Clear rental history
async function clearHistory(req, res) {
    await service.clearHistory();

    res.status(204).end();
}

module.exports = {
    showCalculator,
    calculateRental,
    getHistory,
    clearHistory
};