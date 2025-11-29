const { check } = require('express-validator');
const validatorMiddleware = require('../../middlewares/validatorMiddleware');
const ApiError = require('../ApiError');
const User = require('../../models/User');

exports.signupValidator = [
    check('name')
        .notEmpty()
        .withMessage('Name is required!')
        .isLength({ min: 3 })
        .withMessage('Name must be at least 3 characters long!'),

    check('email')
        .notEmpty()
        .withMessage('Email is required!')
        .isEmail()
        .withMessage('Invalid email address!')
        .custom(async (value) => {
            const user = await User.findOne({ email: value });
            if (user) {
                throw new ApiError('E-mail already exists!');
            }
            return true;
        }),

    check('password')
        .notEmpty()
        .withMessage('Password is required!')
        .isLength({ min: 6 })
        .withMessage('Password must be at least 3 characters long!')
        .custom((password, { req }) => {
            if (password !== req.body.confirmPassword) {
                throw new ApiError('Confrim password  is incorrect!');
            }
            return true;
        }),

    check('confirmPassword')
        .notEmpty()
        .withMessage('Confirm password is required!'),
    validatorMiddleware
];

exports.signinValidator = [
    check('email')
        .notEmpty()
        .withMessage('Email is required!')
        .isEmail()
        .withMessage('Invalid email address!'),

    check('password')
        .notEmpty()
        .withMessage('Password is required!')
        .isLength({ min: 6 })
        .withMessage('Password must be at least 3 characters long!'),
    validatorMiddleware
];

exports.resetPasswordValidator = [
    check('newPassword')
        .notEmpty()
        .withMessage('Password is required!')
        .isLength({ min: 6 })
        .withMessage('Password must be at least 3 characters long!')
        .custom((password, { req }) => {
            if (password !== req.body.confirmNewPassword) {
                throw new ApiError('Confrim new password is incorrect!');
            }
            return true;
        }),

    check('confirmNewPassword')
        .notEmpty()
        .withMessage('Confirm new password is required!'),
    validatorMiddleware
]