const { createHmac } = require('node:crypto');

const jwt = require('jsonwebtoken');
const asyncHandler = require('express-async-handler');
const bcrypt = require('bcryptjs');
const ApiError = require('../utils/ApiError');
const User = require('../models/User');
const sendEmail = require('../utils/sendEmail');
const createToken = require('../utils/createToken');

// @desc    Signup
// @route   POST /api/v1/auth/signup
// @access  Public
exports.signup = asyncHandler(async (req, res) => {
    // 1- Create user
    const user = await User.create(
        {
            name: req.body.name,
            email: req.body.email,
            password: req.body.password
        }
    );

    // 2- Generate token
    const token = createToken(user._id);
    res.status(201).json({ data: user, token });
});

// @desc    Signin
// @route   POST /api/v1/auth/signin
// @access  Public
exports.signin = asyncHandler(async (req, res, next) => {
    const user = await User.findOne({ email: req.body.email });
    if (!user || !(await bcrypt.compare(req.body.password, user.password))) {
        return next(new ApiError('Invalid credientls!', 401));
    }
    const token = createToken(user._id);
    res.status(200).json({ token })
});

// @desc   make sure the user is logged in
exports.protect = asyncHandler(async (req, res, next) => {
    // 1- Check if token exists, if exist get
    let token;
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        token = req.headers.authorization.split(' ')[1];
    }
    if (!token) {
        next(new ApiError('You are not authanticated!, Please login to get access this route.', 401))
    }

    // 2- Verify token (no change happens, expired token)
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // 3- Check if user exists
    const user = await User.findById(decoded.userId);
    console.log(req.url);
    if (!user.active && req.url !== '/activateMe') {
        next(new ApiError('The account is inactive! Please activate your account.', 401));
    }

    // 4- Check if user change this password after token created
    if (user.passwordChangedAt) {
        const passwordChangedTimestamp = parseInt(user.passwordChangedAt.getTime() / 1000, 10);
        // Password changed after token created (Error)
        if (passwordChangedTimestamp > decoded.iat) {
            next(new ApiError('User recently changed his password. please login again..', 401))
        }
    }
    req.user = user;
    next();
})

// @desc    Authorization (User Permissions)
exports.allowedTo = (...roles) =>
    asyncHandler(async (req, res, next) => {
        // 1- access roles
        // 2- access registered user (req.user.role) 
        if (!roles.includes(req.user.role)) {
            return next(new ApiError('You are not authorized!', 403));
        }
        next();
    });

// @desc    Forgot password
// @route   POST /api/v1/auth/forgotPassword
// @access  Public
exports.forgotPassword = asyncHandler(async (req, res, next) => {
    // 1- Get user by email
    const user = await User.findOne({ email: req.body.email });
    if (!user) {
        return next(new ApiError(`There is no user with that email ${req.body.email}!`, 404))
    }

    // 2- If user exists, Generate hash reset random 6 digits and save it in db
    const resetCode = Math.floor(100000 + Math.random() * 900000).toString();
    const hashedResetCode = createHmac('sha256', 'secret')
        .update(resetCode)
        .digest('hex');
    // Save hashed password reset code into db
    user.passwordResetCode = hashedResetCode;
    // Add expiration time for password reset code (10 min)
    user.passwordResetExpires = Date.now() + 10 * 60 * 1000;
    user.passwordResetIsVerified = false;
    await user.save();

    // 3- Send the reset code via email
    const message = `Hi ${user.name},\n We received a request to reset the password on your E-shop Account. \n ${resetCode} \n Enter this code to complete the reset. \n Thanks for helping us keep your account secure.\n The E-shop Team`;
    try {
        await sendEmail({
            email: user.email,
            subject: 'Your password reset code (valid for 10 min)',
            message,
        });
    } catch (error) {
        user.passwordResetCode = undefined;
        user.passwordResetExpires = undefined;
        user.passwordResetIsVerified = undefined;
        await user.save();
        next(new ApiError(`There is an error in sending email ${error}`, 500));
    }
    return res.status(200).json({ message: 'Success' });
});

// @desc    Verify password reset code
// @route   POST /api/v1/auth/verifyResetCode
// @access  Public
exports.verifyPasswordResetCode = asyncHandler(async (req, res, next) => {
    // 1- Get user based on reset code
    const hashedResetCode = createHmac('sha256', 'secret')
        .update(req.body.resetCode)
        .digest('hex');
    const user = await User.findOne({ passwordResetCode: hashedResetCode, passwordResetExpires: { $gt: Date.now() } });
    if (!user) {
        return next(new ApiError('Reset code invalid or expired!', 400));
    }

    // 2) Reset code valid
    user.passwordResetIsVerified = true;
    await user.save();
    return res.status(200).json({ message: 'Success' });
});

exports.resetPassword = asyncHandler(async (req, res, next) => {
    // 1- Get user based on email
    const user = await User.findOne({ email: req.body.email });
    if (!user) {
        return next(new ApiError(`There is no user with that email ${req.body.email}!`, 404))
    }

    // 2- Check if reset code is verified
    if (!user.passwordResetIsVerified) {
        return next(new ApiError('Reset code is not verified!', 400))
    }
    user.password = req.body.newPassword;
    user.passwordResetCode = undefined;
    user.passwordResetExpires = undefined;
    user.passwordResetIsVerified = undefined;
    await user.save();

    // 3- if everything is ok, generate token
    const token = createToken(user._id);
    return res.status(200).json({ token })
});