const express = require('express');

const router = express.Router();
const { signup, signin, forgotPassword, verifyPasswordResetCode, resetPassword } = require('../controllers/authController');
const { signupValidator, signinValidator, resetPasswordValidator } = require('../utils/validators/authValidator');

router.post('/signup', signupValidator, signup);
router.post('/signin', signinValidator, signin);
router.post('/forgotPassword', forgotPassword);
router.post('/verifyResetCode', verifyPasswordResetCode);
router.patch('/resetPassword', resetPasswordValidator, resetPassword);

module.exports = router;
