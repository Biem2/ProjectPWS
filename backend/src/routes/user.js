const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const authApiKey = require('../middleware/authApiKey');

// Register new user and get API key
router.post('/register', userController.register);

// Get API key info (requires API key)
router.get('/info', authApiKey, userController.getApiKeyInfo);

module.exports = router;