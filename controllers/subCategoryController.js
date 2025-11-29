const SubCategory = require('../models/SubCategory');
const factory = require("./handlersFactory");

// Nested route
// GET /api/v1/categories/:categoryId/subcategories
exports.createFilterObject = (req, res, next) => {
    let filterObject = {};
    if (req.params.categoryId) {
        filterObject = { category: req.params.categoryId };
    }
    req.filterObject = filterObject;
    next();
};

// @desc    Get all subcategories
// @route   GET /api/v1/subcategories
// @access  Public
exports.getSubCategories = factory.getAll(SubCategory);

// @desc    Get a single subcategory
// @route   GET /api/v1/subcategories/:id
// @access  Public
exports.getSubCategory = factory.getOne(SubCategory);


// Nested route
exports.setCategoryIdToBody = (req, res, next) => {
    if (req.params.categoryId) {
        req.body.category = req.params.categoryId;
    }
    next();
};

// @desc    Create a new subcategory
// @route   POST /api/v1/subcategories
// @access  Private
exports.createSubCategory = factory.createOne(SubCategory);

// @desc    Update a subcategory
// @route   PUT /api/v1/subcategories/:id
// @access  Private
exports.updateSubCategory = factory.updateOne(SubCategory);

// @desc    Delete a subcategory
// @route   DELETE /api/v1/subcategories/:id
// @access  Private
exports.deleteSubCategory = factory.deleteOne(SubCategory);