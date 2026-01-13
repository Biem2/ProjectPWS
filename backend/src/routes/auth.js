const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const authAdmin = require('../middleware/authAdmin');

// Admin login
router.post('/login', authController.login);

// Admin profile (protected)
router.get('/profile', authAdmin, authController.getProfile);

// Update password (protected)
router.put('/password', authAdmin, authController.updatePassword);

module.exports = router;