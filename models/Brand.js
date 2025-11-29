const mongoose = require('mongoose');

const brandSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, 'Brand name is required!'],
            unique: [true, 'Brand name must be unique!'],
            minLength: [3, 'Brand name must be at least 3 characters long!'],
            maxLength: [32, 'Brand name must be at most 32 characters long!'],
            trim: true,
        },
        slug: {
            type: String,
            lowercase: true,
        },
        image: String,
    },
    { timestamps: true }
);

const Brand = mongoose.model('Brand', brandSchema);

module.exports = Brand;