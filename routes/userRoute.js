const express = require('express');

const router = express.Router();

const { getUsers, getUser, createUser, updateUser, deleteUser, changePasswordUser, getLoggedUserData, updateLoggedUserPassword, updateLoggedUserData, deleteLoggedUserAccount, activateLoggedUserAccount } = require('../controllers/userController');
const { getUserValidator, createUserValidator, updateUserValidator, deleteUserValidator, changePasswordValidator, updateMyPasswordValidator, updateLoggedUserDataValidator } = require('../utils/validators/userValidator');
const authController = require('../controllers/authController');

router.use(authController.protect);
router.get('/getMe', getLoggedUserData, getUser);
router.patch('/updateMyPassword', updateMyPasswordValidator, updateLoggedUserPassword);
router.patch('/updateMe', updateLoggedUserDataValidator, updateLoggedUserData);
router.delete('/deleteMe', deleteLoggedUserAccount);
router.patch('/activateMe', activateLoggedUserAccount);

router.use(authController.allowedTo('admin, manager'));
router.route('/').get(getUsers).post(createUserValidator, createUser);
router.route('/:id').get(getUserValidator, getUser).put(updateUserValidator, updateUser).delete(deleteUserValidator, deleteUser);
router.route('/changePassword/:id').patch(changePasswordValidator, changePasswordUser);

module.exports = router;