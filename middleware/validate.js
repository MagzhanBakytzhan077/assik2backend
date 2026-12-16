function validate(schema) {
    return (req, res, next) => {
        const body = req.body || {};
        const values = {};
        const errors = {};

        for (const [field, rules] of Object.entries(schema)) {
            let value = body[field];

            if (typeof value === 'string') {
                value = value.trim();
            }

            if (rules.type === 'boolean') {
                values[field] = value === true ||
                    value === 'true' || value === 'on';
                continue;
            }

            if (value === undefined || value === null || value === '') {
                if (rules.required) {
                    errors[field] = `${field} is required`;
                }
                continue;
            }

            if (rules.type === 'string') {
                if (typeof value !== 'string') {
                    errors[field] = `${field} must be a string`;
                    continue;
                }

                if (rules.uppercase) {
                    value = value.toUpperCase();
                }
            }

            if (rules.type === 'number' || rules.type === 'integer') {
                if (typeof value !== 'number' &&
                    typeof value !== 'string') {
                    errors[field] = `${field} must be a number`;
                    continue;
                }

                value = Number(value);

                if (!Number.isFinite(value)) {
                    errors[field] = `${field} must be a number`;
                    continue;
                }

                if (rules.type === 'integer' &&
                    !Number.isInteger(value)) {
                    errors[field] = `${field} must be an integer`;
                    continue;
                }
            }

            if (rules.type === 'date') {
                const date = new Date(value);

                if (typeof value !== 'string' ||
                    !/^\d{4}-\d{2}-\d{2}$/.test(value) ||
                    Number.isNaN(date.getTime()) ||
                    date.toISOString().slice(0, 10) !== value) {
                    errors[field] = `${field} must be a valid date`;
                    continue;
                }
            }

            if (rules.type === 'enum' &&
                !rules.values.includes(value)) {
                errors[field] = `Invalid ${field}`;
                continue;
            }

            const size = typeof value === 'string'
                ? value.length : value;

            if (rules.min !== undefined && size < rules.min) {
                errors[field] = `${field} minimum is ${rules.min}`;
            }

            if (rules.max !== undefined && size > rules.max) {
                errors[field] = `${field} maximum is ${rules.max}`;
            }

            if (rules.pattern && !rules.pattern.test(value)) {
                errors[field] = `Invalid ${field} format`;
            }

            values[field] = value;
        }

        if (Object.keys(errors).length > 0) {
            const err = new Error('Validation failed');
            err.status = 400;
            err.errors = errors;
            err.values = body;

            return next(err);
        }

        req.body = values;
        next();
    };
}

module.exports = validate;