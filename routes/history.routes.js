const express = require('express');
const controller = require('../controllers/history.controller');

const router = express.Router();

router.get('/', controller.showHistory);

module.exports = router;