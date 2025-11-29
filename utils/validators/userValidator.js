const { check } = require('express-validator');
const bcrypt = require('bcryptjs');
const User = require('../../models/User');
const ApiError = require('../ApiError');
const validatorMiddleware = require('../../middlewares/validatorMiddleware');

exports.createUserValidator = [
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
            if (password !== req.body.passwordConfirm) {
                throw new ApiError('Confrim password  is incorrect!');
            }
            return true;
        }),

    check('confirmPassword')
        .notEmpty()
        .withMessage('Confirm password is required!'),

    check('phone')
        .optional()
        .isMobilePhone('ar-SY')
        .withMessage('Invalid phone number only accepted SYRIA numbers!'),

    check('profileImg')
        .optional(),

    check('role')
        .optional(),
    validatorMiddleware
];

exports.getUserValidator = [
    check('id')
        .isMongoId()
        .withMessage('Invalid user id format!'),
    validatorMiddleware
];

exports.updateUserValidator = [
    check('id')
        .isMongoId()
        .withMessage('Invalid user id format!'),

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

    check('phone')
        .optional()
        .isMobilePhone('ar-SY')
        .withMessage('Invalid phone number only accepted SYRIA numbers!'),
        
    validatorMiddleware
];

exports.changePasswordValidator = [
    check('id')
        .isMongoId()
        .withMessage('Invalid user id format!'),

    check('currentPassword')
        .notEmpty()
        .withMessage('Current password is required!'),

    check('newPassword')
        .notEmpty()
        .withMessage('New password is required!')
        .isLength({ min: 6 })
        .withMessage('New password must be at least 3 characters long!'),

    check('confirmNewPassword')
        .notEmpty()
        .withMessage('Confirmation password is required!')
        .custom(async (value, { req }) => {
            // 1- Verify current password
            const user = await User.findById(req.params.id);
            if (!user) {
                throw new ApiError('User not found!', 404);
            }
            const isCorrectPassword = await bcrypt.compare(req.body.currentPassword, user.password);
            if (!isCorrectPassword) {
                throw new ApiError('Incorrect current password!', 404);
            }
            // 2- Verify password confirm
            if (value !== req.body.newPassword) {
                throw new ApiError('Confirm password is incorrect!');
            }
            return true;
        }),
    validatorMiddleware
];

exports.deleteUserValidator = [
    check('id')
        .isMongoId()
        .withMessage('Invalid user id format!'),
    validatorMiddleware
];

exports.updateMyPasswordValidator = [
    check('currentPassword')
        .notEmpty()
        .withMessage('Current password is required!'),

    check('newPassword')
        .notEmpty()
        .withMessage('New password is required!')
        .isLength({ min: 6 })
        .withMessage('New password must be at least 3 characters long!'),

    check('confirmNewPassword')
        .notEmpty()
        .withMessage('Confirmation password is required!')
        .custom(async (value, { req }) => {
            // 1- Verify current password
            const user = await User.findById(req.user._id);
            if (!user) {
                throw new ApiError('User not found!', 404);
            }
            const isCorrectPassword = await bcrypt.compare(req.body.currentPassword, user.password);
            if (!isCorrectPassword) {
                throw new ApiError('Incorrect current password!', 404);
            }
            // 2- Verify password confirm
            if (value !== req.body.newPassword) {
                throw new ApiError('Confirm password is incorrect!');
            }
            return true;
        }),
    validatorMiddleware
];

exports.updateLoggedUserDataValidator = [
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

    check('phone')
        .optional()
        .isMobilePhone('ar-SY')
        .withMessage('Invalid phone number only accepted SYRIA numbers!'),

    validatorMiddleware
];