const calculate = require('../lib/calculator');
const validate = require('../lib/validate');
const storage = require('../lib/storage');
const { randomUUID } = require('node:crypto');

// Calculate rental cost and save history
async function calculateRental(data) {
    const { ok, values, errors } = validate(data);

    if (!ok) {
        return { ok, values, errors };
    }

    const result = calculate(values);
    const createdAt = new Date().toISOString();

    await storage.append({
        id: randomUUID(),
        input: values,
        result,
        createdAt
    });

    return {
        ok: true,
        values,
        result,
        createdAt
    };
}

// Get calculation history
async function getHistory(limit) {
    const history = await storage.read();

    return history.slice(0, limit);
}

// Clear calculation history
async function clearHistory() {
    await storage.clear();
}

module.exports = {
    calculateRental,
    getHistory,
    clearHistory
};