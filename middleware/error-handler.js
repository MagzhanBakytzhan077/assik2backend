function errorHandler(err, req, res, next) {
    if (res.headersSent) {
        return next(err);
    }

    let status = err.status || 500;
    let message = err.message;

    // Application errors
    if (err.code === 'BAD_REQUEST') {
        status = 400;
    }

    if (err.code === 'DUPLICATE_PLATE') {
        status = 409;
    }

    // PostgreSQL: duplicate value
    if (err.code === '23505') {
        status = 409;

        message = err.constraint === 'cars_plate_key'
            ? 'License plate already exists'
            : 'Record already exists';
    }

    // PostgreSQL: foreign key and restrict violations
    if (['23503', '23001'].includes(err.code)) {
        status = 409;
        message = 'Operation conflicts with related records';
    }

    // PostgreSQL: invalid data
    if (['23502', '23514', '22P02', '22001', '22003']
        .includes(err.code)) {
        status = 400;
        message = 'Invalid data';
    }

    // PostgreSQL: overlapping records
    if (err.code === '23P01') {
        status = 409;
        message = 'Rental dates overlap';
    }

    // Internal server error
    if (status === 500) {
        console.error('Error code:', err.code);
        console.error(err.stack);
        message = 'Internal server error';
    }

    const errorName = {
        400: 'BadRequest',
        404: 'NotFound',
        409: 'Conflict',
        500: 'InternalServerError'
    };

    // JSON errors
    if (req.originalUrl.startsWith('/api/')) {
        return res.status(status).json({
            error: errorName[status] || 'Error',
            message,
            details: err.errors || undefined
        });
    }

    // Create and edit form errors
    if ((status === 400 || status === 409) &&
        req.method === 'POST') {

        const values = err.values || req.body || {};

        if (req.path === '/cars' || req.path === '/cars/') {
            return res.status(status).render('car-form', {
                car: values,
                error: message,
                errors: err.errors || {}
            });
        }

        if (/^\/cars\/[^/]+\/?$/.test(req.path) && req.car) {
            return res.status(status).render('edit-car', {
                car: {
                    ...req.car,
                    ...values,
                    id: req.car.id
                },
                error: message,
                errors: err.errors || {}
            });
        }
    }

    // Other HTML errors
    res.status(status).render('error', {
        status,
        message,
        errors: err.errors || {}
    });
}

module.exports = errorHandler;