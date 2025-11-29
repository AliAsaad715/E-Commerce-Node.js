const Product = require('../models/Product');
const factory = require("./handlersFactory");

// @desc    Get all products
// @route   GET /api/v1/products
// @access  Public
exports.getProducts = factory.getAll(Product);
// -1 Filtering
// const queryStringObject = qs.parse(req.query);
// const excludeFields = ['page', 'limit', 'sort', 'fields', 'keyword'];
// excludeFields.forEach(field => delete queryStringObject[field]);

// // Apply filteration using [gte, gt, lte, lt]
// let queryStr = JSON.stringify(queryStringObject);
// queryStr = queryStr.replace(/\b(gte|gt|lte|lt)\b/g, (match) => `$${match}`);

// 2- Pagination
// const page = req.query.page * 1 || 1;
// const limit = req.query.limit * 1 || 10;
// const skip = (page - 1) * limit;

// // Build query
// let mongooseQuery = Product.find(JSON.parse(queryStr)).skip(skip).limit(limit)
//     .populate({ path: "category", select: "name -_id" });

// 3- Sorting
// if (req.query.sort) {
//     const sortBy = req.query.sort.split(',').join(' ');
//     mongooseQuery = mongooseQuery.sort(sortBy);
// } else {
//     mongooseQuery = mongooseQuery.sort('-createdAt')
// }

// 4- Fields Limiting
// if (req.query.fields) {
//     const queryFields = req.query.fields.split(',').join(' ');
//     mongooseQuery = mongooseQuery.select(queryFields);
// } else {
//     mongooseQuery = mongooseQuery.select('-__v');
// }

// // 5- Search
// if (req.query.keyword) {
//     const query = {};
//     query.$or = [
//         { title: { $regex: req.query.keyword, $options: 'i' } },
//         { description: { $regex: req.query.keyword, $options: 'i' } }
//     ];
//     mongooseQuery = mongooseQuery.find(query);
// }
// res.render('index.ejs', { products: products });
// });

// @desc    Get a single product
// @route   GET /api/v1/products/:id
// @access  Public
exports.getProduct = factory.getOne(Product);

// @desc    Create a new product
// @route   POST /api/v1/products
// @access  Private
exports.createProduct = factory.createOne(Product);

// @desc    Update a product
// @route   PUT /api/v1/products/:id
// @access  Private
exports.updateProduct = factory.updateOne(Product);

// @desc    Delete a product
// @route   DELETE /api/v1/products/:id
// @access  Private
exports.deleteProduct = factory.deleteOne(Product);