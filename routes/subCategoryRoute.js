const express = require('express');

// mergeParams: Allow us to access parameters from other routers
// ex: We need to access categoryId from category router
const router = express.Router({ mergeParams: true });
const
    {
        getSubCategories,
        getSubCategory,
        createSubCategory,
        updateSubCategory,
        deleteSubCategory,
        setCategoryIdToBody,
        createFilterObject
    }
        = require('../controllers/subCategoryController');
const
    {
        createSubCategoryValidator,
        getSubcategoryValidator,
        updateSubCategoryValidator,
        deleteSubcategoryValidator
    }
        = require('../utils/validators/subCategoryValidator');

const authController = require('../controllers/authController');

router.route('/').get(createFilterObject, getSubCategories).post(authController.protect, authController.allowedTo('admin', 'manager'), setCategoryIdToBody, createSubCategoryValidator, createSubCategory);
router.route('/:id')
    .get(getSubcategoryValidator, getSubCategory)
    .put(authController.protect, authController.allowedTo('admin', 'manager'), updateSubCategoryValidator, updateSubCategory)
    .delete(authController.protect, authController.allowedTo('admin'), deleteSubcategoryValidator, deleteSubCategory);

module.exports = router;