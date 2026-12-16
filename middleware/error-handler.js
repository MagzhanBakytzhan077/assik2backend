function errorHandler(err, req, res, next) {
    if (res.headersSent) {
        return next(err);
    }

    let status = err.status || 500;

    if (err.code === 'BAD_REQUEST') {
        status = 400;
    }

    if (err.code === 'DUPLICATE_PLATE') {
        status = 409;
    }

    if (status === 500) {
        console.error(err.stack);
    }

    const message = status === 500
        ? 'Internal server error'
        : err.message;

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