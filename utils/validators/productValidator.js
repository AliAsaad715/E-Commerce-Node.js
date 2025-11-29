const { check } = require('express-validator');
const mongoose = require('mongoose');
const validatorMiddleware = require('../../middlewares/validatorMiddleware');
const Category = require('../../models/Category');
const SubCategory = require('../../models/SubCategory');
const ApiError = require('../ApiError');

exports.getProductValidator = [
    check('id').isMongoId().withMessage('Invalid product id format!'),
    validatorMiddleware
];

exports.createProductValidator = [
    check('title')
        .notEmpty().withMessage('Product title is required!')
        .isLength({ min: 3 }).withMessage('Product name must be at least 3 characters long!')
        .isLength({ max: 100 }).withMessage('Product name must be at most 32 characters long!'),
    check('description')
        .notEmpty().withMessage('Product description is required!')
        .isLength({ min: 20 }).withMessage('Product description must be at least 20 characters long'),
    check('quantity')
        .notEmpty().withMessage('Product quantity is required!')
        .isNumeric().withMessage('Product quantity must be a number!')
        .isInt({ min: 1 }).withMessage('Product quantity must be a positive integer greater than 0!'),
    check('sold')
        .optional()
        .isNumeric().withMessage('Product sold must be a number!'),
    check('price')
        .notEmpty().withMessage('Product price is required!')
        .isFloat({
            min: 0.01,
            max: 200000
        }).withMessage('Product price must be between 0.01 and 200000!'),
    check('priceAfterDiscount')
        .optional()
        .isNumeric().withMessage('Product priceAfterDiscount must be a number!')
        .isFloat({
            min: 0.01,
            max: 200000
        }).withMessage('Product priceAfterDiscount must be between 0.01 and 200000!')
        .custom((value, { req }) => {
            if (req.body.price <= value) {
                throw new Error('PriceAfterDiscount must be lower than price!');
            }
            return true;
        }),
    check('imageCover')
        .notEmpty().withMessage('Product image cover is required!'),
    check('images')
        .optional()
        .isArray()
        .withMessage('Images should be array of string!'),
    check('colors')
        .optional()
        .isArray()
        .withMessage('Colors should be array of string!'),
    check('category')
        .notEmpty().withMessage('Product category is required!')
        .isMongoId().withMessage('Invalid product category id format!')
        .custom(async (categoryId) => {
            const category = await Category.findById(categoryId)
            if (!category) {
                throw new ApiError('Category not found!');
            }
            return true;
        }),
    check('subcategories')
        .optional()
        .isArray()
        .withMessage('Subcategories should be array of id!')
        .custom((value) => value.every(id => mongoose.Types.ObjectId.isValid(id)))
        .withMessage('Invalid product subcategory id format!')
        .custom(async (subcategoriesIds) => {
            const subcategories = await SubCategory.find({ _id: { $exists: true, $in: subcategoriesIds } });
            if (subcategories.length < subcategoriesIds.length) {
                throw new ApiError('SubCategory not found!');
            }
            return true;
        })
        .custom(async (subcategoriesIds, { req }) => {
            const subcategories = await SubCategory.find({ category: req.body.category });
            const subcategoriesFromDB = [];
            subcategories.forEach((subcategory) => {
                subcategoriesFromDB.push(subcategory._id.toString());
            });
            const checker = (target, arr) => target.every((value) => arr.includes(value));
            if (!checker(subcategoriesIds, subcategoriesFromDB)) {
                throw new ApiError('Subcategories not belong to category!');
            }
            return true;
        }),
        // .custom(async (subcategoriesIds) => {
        //     if (new Set(subcategoriesIds).size !== subcategoriesIds.length) {
        //         throw new ApiError('Subcategories are duplicated!');
        //     }
        //     return true;
        // }),
    check('brand')
        .optional()
        .isMongoId().withMessage('Invalid product category id format!'),
    validatorMiddleware
];


exports.updateProductValidator = [
    check('title')
        .optional()
        .isLength({ min: 3 }).withMessage('Product name must be at least 3 characters long!')
        .isLength({ max: 100 }).withMessage('Product name must be at most 32 characters long!'),
    check('description')
        .optional()
        .isLength({ min: 20 }).withMessage('Product description must be at least 20 characters long'),
    check('quantity')
        .optional()
        .isNumeric().withMessage('Product quantity must be a number!')
        .isInt({ min: 1 }).withMessage('Product quantity must be a positive integer greater than 0!'),
    check('category')
        .optional()
        .isMongoId().withMessage('Invalid product category id format!'),
    check('subcategories')
        .optional()
        .isMongoId().withMessage('Invalid product subcategory id format!'),
    check('brand')
        .optional()
        .isMongoId().withMessage('Invalid product category id format!'),
    validatorMiddleware
];

exports.deleteProductValidator = [
    check('id').isMongoId().withMessage('Invalid product id format!'),
    validatorMiddleware
];

