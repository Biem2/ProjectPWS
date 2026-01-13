const express = require('express');
const router = express.Router();
const danceController = require('../controllers/danceController');
const authApiKey = require('../middleware/authApiKey');
const authAdmin = require('../middleware/authAdmin');
const apiLogger = require('../middleware/apiLogger');

// Public routes (require API key)
router.get('/', authApiKey, apiLogger, danceController.getAll);
router.get('/:id', authApiKey, apiLogger, danceController.getById);

// Admin routes
router.post('/', authAdmin, danceController.create);
router.put('/:id', authAdmin, danceController.update);
router.delete('/:id', authAdmin, danceController.remove);

module.exports = router;