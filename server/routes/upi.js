const express = require('express');
const router = express.Router();
const { parseSMS, parseCSV, importTransactions } = require('../controllers/upiController');
const { protect } = require('../middleware/auth');

router.use(protect);
router.post('/parse-sms', parseSMS);
router.post('/parse-csv', parseCSV);
router.post('/import', importTransactions);

module.exports = router;
