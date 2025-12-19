const express = require('express');
const { createFeedback, getAllFeedbacks, getFeedbackById, updateFeedback, deleteFeedback } = require('../controllers/feedbackController');
const auth = require('../middleware/auth');
const router = express.Router();

router.post('/', auth, createFeedback);
router.get('/', getAllFeedbacks);
router.get('/:id', getFeedbackById);
router.put('/:id', updateFeedback);
router.delete('/:id', deleteFeedback);

module.exports = router;