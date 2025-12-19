const express = require('express');
const router = express.Router();

const { getProducts,createProduct } = require('../controller/productController');

router.get('/products', getProducts);
router.post('/products', createProduct);


module.exports = router;
