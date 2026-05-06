const express = require('express');
const router = express.Router();
const { register, login, getMe, updateBudget } = require('../controllers/authController');
const { protect } = require('../middleware/auth');

router.post('/register', register);
router.post('/login', login);
router.get('/me', protect, getMe);
router.put('/budget', protect, updateBudget);

module.exports = router;
