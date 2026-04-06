const express = require('express');
const dashboardController = require('../controllers/dashboardController');
const { verifyToken, authorize } = require('../middleware/auth');

const router = express.Router();

router.use(verifyToken);

router.get('/summary', authorize('ANALYST', 'ADMIN'), dashboardController.getDashboardSummary);

module.exports = router;