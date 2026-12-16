const validate = require('./validate');

const carSchema = {
    make: {
        type: 'string',
        required: true,
        min: 1
    },

    model: {
        type: 'string',
        required: true,
        min: 1
    },

    year: {
        type: 'integer',
        required: true,
        min: 2000,
        max: new Date().getFullYear()
    },

    plate: {
        type: 'string',
        required: true,
        uppercase: true,
        pattern: /^[0-9]{3}[A-Z]{3}[0-9]{2}$/
    },

    dailyRate: {
        type: 'number',
        required: true,
        min: 0.01
    },

    transmission: {
        type: 'enum',
        required: true,
        values: ['automatic', 'manual']
    },

    seats: {
        type: 'integer',
        required: true,
        min: 2,
        max: 9
    },

    available: {
        type: 'boolean'
    }
};

module.exports = validate(carSchema);
