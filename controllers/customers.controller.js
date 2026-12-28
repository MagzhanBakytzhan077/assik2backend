const service = require('../services/customers.service');

// Get all customers
async function listCustomers(req, res) {
    const customers = await service.getAllCustomers();

    res.json(customers);
}

// Get customer by ID
async function showCustomer(req, res, next) {
    const customer = await service.getCustomerById(
        req.params.id
    );

    if (!customer) {
        const error = new Error('Customer not found');
        error.status = 404;
        return next(error);
    }

    res.json(customer);
}

// Create customer
async function createCustomer(req, res) {
    const customer = await service.createCustomer(
        req.body
    );

    res.status(201).json(customer);
}

// Update customer
async function updateCustomer(req, res, next) {
    const customer = await service.updateCustomer(
        req.params.id,
        req.body
    );

    if (!customer) {
        const error = new Error('Customer not found');
        error.status = 404;
        return next(error);
    }

    res.json(customer);
}

// Delete customer
async function deleteCustomer(req, res, next) {
    const deleted = await service.deleteCustomer(
        req.params.id
    );

    if (!deleted) {
        const error = new Error('Customer not found');
        error.status = 404;
        return next(error);
    }

    res.status(204).end();
}

module.exports = {
    listCustomers,
    showCustomer,
    createCustomer,
    updateCustomer,
    deleteCustomer
};