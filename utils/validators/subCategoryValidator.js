const { check } = require('express-validator');
const validatorMiddleware = require('../../middlewares/validatorMiddleware');

exports.createSubCategoryValidator = [
    check('name')
        .notEmpty().withMessage('Category name is required!')
        .isLength({ min: 2 }).withMessage('SubCategory name must be at least 3 characters long!')
        .isLength({ max: 32 }).withMessage('SubCategory name must be at most 32 characters long!'),
    check('category')
        .notEmpty().withMessage('Category id is required')
        .isMongoId().withMessage('Invalid category id format'),
    validatorMiddleware
];

exports.getSubcategoryValidator = [
    check('id').isMongoId().withMessage('Invalid subcategory id format'),
    validatorMiddleware
];

exports.updateSubCategoryValidator = [
    check('id').isMongoId().withMessage('Invalid subcategory id format'),
    check('name')
        .isLength({ min: 2 }).withMessage('Subcategory name must be at least 3 characters long!')
        .isLength({ max: 32 }).withMessage('Subcategory name must be at most 32 characters long!'),
    validatorMiddleware
];

exports.deleteSubcategoryValidator = [
    check('id').isMongoId().withMessage('Invalid subcategory id format'),
    validatorMiddleware
];