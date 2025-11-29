const mongoose = require('mongoose');

// 1- Create Schema
const categorySchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, 'Category name is required!'],
            unique: [true, 'Category name must be unique!'],
            minlength: [3, 'Category name must be at least 3 characters long!'],
            maxlength: [32, 'Category name must be at most 32 characters long!'],
            trim: true,
        },
        slug: {
            type: String,
            lowercase: true
        },
        image: String,
    },
    { timestamps: true }
);

const Category = mongoose.model('Category', categorySchema);

module.exports = Category;