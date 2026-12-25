const repository = require('../models/customers.repository');

// Validate customer data
function validateCustomer(data) {
    const fullName = typeof data.fullName === 'string'
        ? data.fullName.trim() : '';

    const email = typeof data.email === 'string'
        ? data.email.trim().toLowerCase() : '';

    const phone = typeof data.phone === 'string'
        ? data.phone.trim() : '';

    const errors = {};

    if (!fullName || fullName.length > 100) {
        errors.fullName = 'Full name must be between 1 and 100 characters';
    }

    if (email.length > 150 ||
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        errors.email = 'Invalid email address';
    }

    if (!phone || phone.length > 30 ||
        !/^\+?[0-9\s()-]+$/.test(phone) ||
        !/[0-9]/.test(phone)) {
        errors.phone = 'Invalid phone number';
    }

    if (Object.keys(errors).length > 0) {
        const error = new Error('Invalid customer data');
        error.code = 'BAD_REQUEST';
        error.errors = errors;
        throw error;
    }

    return {
        fullName,
        email,
        phone
    };
}

// Get all customers
async function getAllCustomers() {
    return await repository.findAll();
}

// Get customer by ID
async function getCustomerById(id) {
    return await repository.findById(id);
}

// Create customer
async function createCustomer(data) {
    const customer = validateCustomer(data || {});

    return await repository.create(customer);
}

// Update customer
async function updateCustomer(id, data) {
    const customer = validateCustomer(data || {});

    return await repository.update(id, customer);
}

// Delete customer
async function deleteCustomer(id) {
    return await repository.remove(id);
}

module.exports = {
    getAllCustomers,
    getCustomerById,
    createCustomer,
    updateCustomer,
    deleteCustomer
};