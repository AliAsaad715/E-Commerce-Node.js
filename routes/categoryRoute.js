const express = require('express');

const router = express.Router();
const { getCategoryValidator, createCategoryValidator, updateCategoryValidator, deleteCategoryValidator } = require('../utils/validators/categoryValidator');
const { getCategories, getCategory, createCategory, updateCategory, deleteCategory } = require('../controllers/categoryController');
const subcategoryRoute = require('./subCategoryRoute');
const authService = require('../controllers/authController');

router.use('/:categoryId/subcategories', subcategoryRoute);
router.route('/').get(getCategories).post(authService.protect, authService.allowedTo('admin', 'manager'), createCategoryValidator, createCategory);
router
    .route('/:id')
    .get(getCategoryValidator, getCategory)
    .put(authService.protect, authService.allowedTo('admin', 'manager'), updateCategoryValidator, updateCategory)
    .delete(authService.protect, authService.allowedTo('admin'), deleteCategoryValidator, deleteCategory);

module.exports = router;