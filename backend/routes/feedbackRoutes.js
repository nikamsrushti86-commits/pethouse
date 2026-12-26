const express = require('express');
const router = express.Router();

const {
    addFeedback,
    getAllFeedback
} = require('../controllers/feedbackController');

router.post('/', addFeedback);

router.get('/', getAllFeedback);

module.exports = router;