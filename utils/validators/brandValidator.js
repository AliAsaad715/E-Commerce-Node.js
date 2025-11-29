const { check } = require('express-validator');
const validatorMiddleware = require('../../middlewares/validatorMiddleware');

exports.createBrandValidator = [
    check('name')
        .notEmpty().withMessage('Brand name is required!')
        .isLength({ min: 3 }).withMessage('Category name must be at least 3 characters long!')
        .isLength({ max: 32 }).withMessage('Category name must be at most 32 characters long!'),
    validatorMiddleware
];

exports.getBrandValidator = [
    check('id').isMongoId().withMessage('Invalid brand id format!'),
    validatorMiddleware
];

exports.updateBrandValidator = [
    check('id').isMongoId().withMessage('Invalid brand id format!'),
    check('name')
        .notEmpty().withMessage('Brand required!')
        .isLength({ min: 3 }).withMessage('Category name must be at least 3 characters long!')
        .isLength({ max: 32 }).withMessage('Category name must be at most 32 characters long!'),
    validatorMiddleware
];

exports.deleteBrandValidator = [
    check('id').isMongoId().withMessage('Invalid brand id format!'),
    validatorMiddleware
];
