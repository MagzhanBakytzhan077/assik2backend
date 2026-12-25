const express = require('express');
const nhtsa = require('../services/nhtsa.client');

const router = express.Router();

// Get car models from NHTSA
router.get('/models', async (req, res) => {
    const result = await nhtsa.getModels(req.query.q);

    res.status(200).json(result);
});

module.exports = router;