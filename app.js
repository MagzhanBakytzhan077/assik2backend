const express = require('express');
const path = require('node:path');
const student = require('./student.json');

const pagesRoutes = require('./routes/pages.routes');
const carsRoutes = require('./routes/cars.routes');
const carsApiRoutes = require('./routes/cars.api.routes');
const customersApiRoutes = require('./routes/customers.api.routes');
const rentalsApiRoutes = require('./routes/rentals.api.routes');
const reportsApiRoutes = require('./routes/reports.api.routes');
const externalApiRoutes = require('./routes/external.api.routes');
const calculatorRoutes = require('./routes/calculator.routes');
const historyRoutes = require('./routes/history.routes');
const calculatorApiRoutes = require('./routes/calculator.api.routes');

const logger = require('./middleware/logger');
const notFound = require('./middleware/not-found');
const errorHandler = require('./middleware/error-handler');

const app = express();

// EJS configuration
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Global student information
app.locals.student = student;

// Middleware
app.use(express.urlencoded({ extended: false }));
app.use(express.json());

app.use(express.static(
    path.join(__dirname, 'public'),
    { index: false }
));

app.use(logger);

// Routes
app.use('/', pagesRoutes);
app.use('/cars', carsRoutes);
app.use('/api/cars', carsApiRoutes);
app.use('/api/customers', customersApiRoutes);
app.use('/api/rentals', rentalsApiRoutes);
app.use('/api/reports', reportsApiRoutes);
app.use('/api/external', externalApiRoutes);
app.use('/calculator', calculatorRoutes);
app.use('/history', historyRoutes);
app.use('/api', calculatorApiRoutes);

// Error handling
app.use(notFound);
app.use(errorHandler);

module.exports = app;