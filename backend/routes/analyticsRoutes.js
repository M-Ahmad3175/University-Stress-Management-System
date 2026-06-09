const express = require('express');
const { getAnalyticsData } = require('../controllers/analyticsController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/data', protect, getAnalyticsData);

module.exports = router;