const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController')


/**
 * @route POST /api/auth/register
 * @desc Register a new user
 * @access Public
 */
router.post('/register', authController.userRegisterController);

/**
 * @route GET /api/auth/verify-email
 * @desc Verify user's email address
 * @access Public
 */
router.get('/verify-email', authController.verifyEmailController);

/**
 * @route POST /api/auth/login
 * @desc Login a user and return a JWT token
 * @access Public
 */
router.post('/login', authController.userLoginController);

module.exports = router;