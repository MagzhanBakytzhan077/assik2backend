const fs = require('node:fs/promises');
const path = require('node:path');

const filePath = path.join(
    __dirname, '../data/cars.json'
);

// Read all cars
async function findAll() {
    const data = await fs.readFile(filePath, 'utf8');
    return JSON.parse(data);
}

// Find car by ID
async function findById(id) {
    const cars = await findAll();
    return cars.find(car => car.id === id);
}

// Save cars to JSON
async function saveAll(cars) {
    await fs.writeFile(
        filePath,
        JSON.stringify(cars, null, 4),
        'utf8'
    );
}

module.exports = {
    findAll,
    findById,
    saveAll
};
