const mongoose = require('mongoose');

const subCategorySchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, 'SubCategory name is required'],
            unique: [true, 'SubCategory name must be unique!'],
            minlength: [2, 'SubCategory name must be at least 2 characters long!'],
            maxlength: [32, 'SubCategory name must be at most 32 characters long!'],
            trim: true,
        },
        slug: {
            type: String,
            lowercase: true
        },
        category: {
            type: mongoose.Schema.ObjectId,
            ref: 'Category',
            required: [true, 'Category id is required'],
        }
    },
    { timestamps: true }
);

const SubCategory = mongoose.model('SubCategory', subCategorySchema);

module.exports = SubCategory;