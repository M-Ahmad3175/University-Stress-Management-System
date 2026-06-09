const express = require('express');
const {
  getAllResponses,
  getResponseById,
  deleteResponse,
  filterResponses,
} = require('../controllers/surveyController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.use(protect); // All admin routes are protected

router.get('/responses', getAllResponses);
router.get('/responses/filter', filterResponses);
router.get('/responses/:id', getResponseById);
router.delete('/responses/:id', deleteResponse);

module.exports = router;