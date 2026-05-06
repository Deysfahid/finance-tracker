const express = require('express');
const router = express.Router();
const { searchProduct, listProducts } = require('../controllers/productController');
const { protect } = require('../middleware/auth');

router.use(protect);
router.get('/search', searchProduct);
router.get('/list', listProducts);

module.exports = router;
