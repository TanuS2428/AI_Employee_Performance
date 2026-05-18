const express = require('express');
const router = express.Router();
const { recommendAction } = require('../controllers/aiController');
const { protect } = require('../middleware/authMiddleware');

router.post('/recommend', protect, recommendAction);

module.exports = router;
