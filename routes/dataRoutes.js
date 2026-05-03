const express = require('express');
const router = express.Router();
const { getAlerts, createAlert, getMachines, seedMachines } = require('../controllers/dataController');
const { protect, authorize } = require('../middleware/authMiddleware');

// Alert routes
router.get('/alerts', protect, getAlerts); // All logged-in users
router.post('/alerts', protect, authorize('engineer', 'admin'), createAlert); // Engineers only

// Machine routes
router.get('/machines', protect, getMachines); // All logged-in users
router.post('/machines/seed', protect, authorize('admin'), seedMachines); // Admin only

module.exports = router;