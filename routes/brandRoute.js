const express = require('express');

const router = express.Router();
const { getBrands, getBrand, createBrand, updateBrand, deleteBrand } = require('../controllers/brandController');
const { getBrandValidator, createBrandValidator, updateBrandValidator, deleteBrandValidator } = require('../utils/validators/brandValidator');
const authController = require('../controllers/authController');

router.route('/').get(getBrands).post(authController.protect, authController.allowedTo('admin', 'manager'), createBrandValidator, createBrand);
router.route('/:id').get(getBrandValidator, getBrand).put(authController.protect, authController.allowedTo('admin', 'manager'), updateBrandValidator, updateBrand)
    .delete(authController.protect, authController.allowedTo('admin'), deleteBrandValidator, deleteBrand);

module.exports = router;