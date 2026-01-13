const express = require('express');
const router = express.Router();
const batikController = require('../controllers/batikController');
const authApiKey = require('../middleware/authApiKey');
const authAdmin = require('../middleware/authAdmin');
const apiLogger = require('../middleware/apiLogger');

// Public routes (require API key)
router.get('/', authApiKey, apiLogger, batikController.getAll);
router.get('/:id', authApiKey, apiLogger, batikController.getById);

// Admin routes
router.post('/', authAdmin, batikController.create);
router.put('/:id', authAdmin, batikController.update);
router.delete('/:id', authAdmin, batikController.remove);

module.exports = router;