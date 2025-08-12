'use strict';

const express = require('express');
const router = express.Router();
const mbomController = require('../Controllers/MBOM/mbomOperation');

// Route to handle the creation of MBOM data from an uploaded file.
// POST /api/mbom
router.post('/', mbomController.createMbom);

// Route to handle fetching all stored MBOM data.
// GET /api/mbom
router.get('/', mbomController.findAllMboms);

module.exports = router;