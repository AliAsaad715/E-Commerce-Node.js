const slugify = require('slugify');
const asyncHandler = require('express-async-handler');
const bcrypt = require('bcryptjs');
const User = require('../models/User');
const factory = require('./handlersFactory');
const ApiError = require('../utils/ApiError');
const createToken = require('../utils/createToken');


// @desc    get all users
// @route   GET api/v1/users
// @access  Private
exports.getUsers = factory.getAll(User);

// @desc    get a single users
// @route   GET /api/v1/users/:id
// @access  Private
exports.getUser = factory.getOne(User);

// @desc    Create a new user
// @route   POST /api/v1/users
// @access  Private
exports.createUser = factory.createOne(User);

// @desc    Update a user
// @route   PUT /api/v1/users/:id
// @access  Private
exports.updateUser = asyncHandler(async (req, res, next) => {
    req.body.slug = slugify(req.body.name);
    const user = await User.findByIdAndUpdate(
        req.params.id,
        {
            name: req.body.name,
            slug: req.body.slug,
            email: req.body.email,
            profileImg: req.body.profileImg,
            phone: req.body.phone,
            role: req.body.role,
        },
        { new: true }
    );
    if (!user) {
        return next(new ApiError('User not found!', 404));
    }
    res.status(200).json(user);
});

// @desc    Change password user
// @route   PUT /api/v1/users/changePassword/:id
// @access  Private
exports.changePasswordUser = asyncHandler(async (req, res, next) => {
    const user = await User.findByIdAndUpdate(
        req.params.id,
        {
            password: await bcrypt.hash(req.body.newPassword, 12),
            passwordChangedAt: Date.now()
        },
        { new: true }
    );
    if (!user) {
        return next(new ApiError('User not found!', 404));
    }
    res.status(200).json(user);
});

// @desc    Delete a user
// @route   DELETE /api/v1/users/:id
// @access  Private
exports.deleteUser = factory.deleteOne(User);

// @desc    Get Logged user data
// @route   GET /api/v1/users/getMe
// @access  Private/Protect
exports.getLoggedUserData = asyncHandler(async (req, res, next) => {
    req.params.id = req.user.id;
    next();
});

// @desc    Update Logged user password
// @route   GET /api/v1/users/updateMyPassword
// @access  Private/Protect
exports.updateLoggedUserPassword = asyncHandler(async (req, res, next) => {
    // 1- Update password for logged user
    const user = await User.findByIdAndUpdate(
        req.user._id,
        {
            password: await bcrypt.hash(req.body.newPassword, 12),
            passwordChangedAt: Date.now()
        },
        { new: true }
    );

    // 2- Generate token
    const token = createToken(user._id);
    res.status(200).json({ user, token });
});

// @desc   Update Logged user data (without password, role)
// @route   GET /api/v1/users/updateMyData
// @access  Private/Protect
exports.updateLoggedUserData = asyncHandler(async (req, res, next) => {
    const user = await User.findByIdAndUpdate(
        req.user._id,
        {
            name: req.body.name,
            email: req.body.email,
            phone: req.body.phone,
        },
        { new: true }
    );
    res.status(200).json({ data: user });
});

// @desc    Delete Logged user account
// @route   DELETE /api/v1/users/deleteMe
// @access  Private/Protect
exports.deleteLoggedUserAccount = asyncHandler(async (req, res, next) => {
    await User.findByIdAndUpdate(req.user._id, { active: false });
    res.status(204).send();
});

// @desc    Activate Logged user account
// @route   PATCH /api/v1/users/activateMe
// @access  Private/Protect
exports.activateLoggedUserAccount = asyncHandler(async (req, res, next) => {
    await User.findByIdAndUpdate(req.user._id, { active: true });
    res.status(204).send();
});