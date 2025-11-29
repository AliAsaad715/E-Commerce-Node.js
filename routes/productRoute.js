const express = require('express');

const router = express.Router();
const { getProducts, getProduct, createProduct, updateProduct, deleteProduct } = require('../controllers/productController');
const { getProductValidator, createProductValidator, updateProductValidator, deleteProductValidator } = require('../utils/validators/productValidator');
const authController = require('../controllers/authController');

router.route('/').get(getProducts).post(authController.protect, authController.allowedTo('admin', 'manager'), createProductValidator, createProduct);
router.route('/:id').get(getProductValidator, getProduct).put(authController.protect, authController.allowedTo('admin', 'manager'), updateProductValidator, updateProduct).delete(authController.protect, authController.allowedTo('admin'), deleteProductValidator, deleteProduct);

module.exports = router;