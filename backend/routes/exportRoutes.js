const express = require('express');
const { exportCSV, exportDOCX, exportPDF } = require('../controllers/exportController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.use(protect);
router.get('/csv', exportCSV);
router.get('/docx', exportDOCX);
router.get('/pdf', exportPDF);

module.exports = router;