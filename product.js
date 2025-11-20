const express = require('express');
const { getProducts, getSingleProducts, createProduct } = require('../controllers/productController');

const router = express.Router();

router.route('/products').get(getProducts);
router.route('/product/:id').get(getSingleProducts);
router.post("/product", createProduct);

module.exports = router;
