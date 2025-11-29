const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: [true, 'Product name is required!'],
            unique: [true, 'Product name must be unique!'],
            minLength: [3, 'Product name must be at least 3 characters long!'],
            maxLength: [100, 'Product name must be at most 100 characters long!'],
            trim: true,
        },
        slug: {
            type: String,
            lowercase: true,
        },
        description: {
            type: String,
            required: [true, 'Product description is required!'],
            minLength: [20, 'Product description must be at least 20 characters long!'],
        },
        quantity: {
            type: Number,
            required: [true, 'Product quantity is required!'],
            min: [0, 'Quantity cannot be negative!']
        },
        sold: {
            type: Number,
            default: 0,
        },
        imageCover: {
            type: String,
            required: [true, 'Product image cover is required!'],
        },
        images: [String],
        colors: [String],
        price: {
            type: Number,
            required: [true, 'Product price is required!'],
            max: [200000, 'Product price must be at most 200000!'],
            trim: true,
            min: [0, 'Price cannot be negative']
        },
        priceAfterDiscount: {
            type: Number,
            validate: {
                validator: function (value) {
                    return value <= this.price;
                },
                message: 'Price after discount cannot be greater than original price'
            },
        },
        category: {
            type: mongoose.Schema.ObjectId,
            ref: 'Category',
            required: [true, 'Product must be belong to category!'],
        },
        subcategories: [{
            type: mongoose.Schema.ObjectId,
            ref: 'SubCategory',
        }],
        brand: {
            type: mongoose.Schema.ObjectId,
            ref: 'Brand',
        },
        ratingsAverage: {
            type: Number,
            default: 0,
            min: [1, 'Rating must be above or equal 1.0'],
            max: [5, 'Rating must be below or equal 5.0'],
        },
        ratingsQuantity: {
            type: Number,
            default: 0,
        }
    },
    { timestamps: true }
);

productSchema.pre(/^find/, function (next) {
    this.populate(
        {
            path: 'category',
            select: 'name -_id'
        }
    );
    next();
});

const Product = mongoose.model('Product', productSchema);
module.exports = Product;


// نموذج محسن كاملاً
// const productSchema = new mongoose.Schema(
//   {
//     title: {
//       type: String,
//       required: true,
//       trim: true,
//       minlength: [3, 'Too short product title'],
//       maxlength: [100, 'Too long product title'],
//     },
//     slug: {
//       type: String,
//       required: true,
//       lowercase: true,
//       unique: true
//     },
//     description: {
//       type: String,
//       required: [true, 'Product description is required'],
//       minlength: [20, 'Too short product description'],
//     },
//     quantity: {
//       type: Number,
//       required: [true, 'Product quantity is required'],
//       min: [0, 'Quantity cannot be negative']
//     },
//     sold: {
//       type: Number,
//       default: 0,
//       min: 0
//     },
//     price: {
//       type: Number,
//       required: [true, 'Product price is required'],
//       min: [0, 'Price cannot be negative'],
//       max: [200000, 'Too long product price'],
//     },
//     priceAfterDiscount: {
//       type: Number,
//       validate: {
//         validator: function(value) {
//           return value <= this.price;
//         },
//         message: 'Price after discount cannot be greater than original price'
//       }
//     },
//     colors: [{
//       type: String,
//       trim: true,
//       uppercase: true
//     }],
//     imageCover: {
//       type: String,
//       required: [true, 'Product Image cover is required'],
//     },
//     images: [{
//       type: String,
//       validate: {
//         validator: function(images) {
//           return images.length <= 10; // تحديد عدد الصور
//         },
//         message: 'Cannot have more than 10 images'
//       }
//     }],
//     category: {
//       type: mongoose.Schema.ObjectId,
//       ref: 'Category',
//       required: [true, 'Product must be belong to category'],
//     },
//     subcategories: [{
//       type: mongoose.Schema.ObjectId,
//       ref: 'SubCategory',
//     }],
//     brand: {
//       type: mongoose.Schema.ObjectId,
//       ref: 'Brand',
//     },
//     ratingsAverage: {
//       type: Number,
//       min: [1, 'Rating must be above or equal 1.0'],
//       max: [5, 'Rating must be below or equal 5.0'],
//       set: val => Math.round(val * 10) / 10,
//     },
//     ratingsQuantity: {
//       type: Number,
//       default: 0,
//       min: 0
//     },
//     status: {
//       type: String,
//       enum: ['active', 'inactive', 'out-of-stock'],
//       default: 'active'
//     }
//   },
//   {
//     timestamps: true,
//     toJSON: { virtuals: true },
//     toObject: { virtuals: true },
//   }
// );

// // إضافة الفهارس
// productSchema.index({ slug: 1 });
// productSchema.index({ category: 1, brand: 1, price: 1 });
// productSchema.index({ ratingsAverage: -1, sold: -1 });