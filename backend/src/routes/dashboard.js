const express = require('express');
const router = express.Router();
const dashboardController = require('../controllers/dashboardController');
const authAdmin = require('../middleware/authAdmin');

// All dashboard routes require admin authentication
router.use(authAdmin);

// Statistics
router.get('/statistics', dashboardController.getStatistics);

// Recent activity
router.get('/activity', dashboardController.getRecentActivity);

// User management
router.get('/users', dashboardController.getAllUsers);
router.put('/users/:id/status', dashboardController.updateUserStatus);
router.delete('/users/:id', dashboardController.deleteUser);

module.exports = router;