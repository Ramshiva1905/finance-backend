const express = require('express');
const authController = require('../controllers/authController');
const { validateLogin, handleValidationErrors } = require('../utils/validators');

const router = express.Router();

router.post('/login', validateLogin, handleValidationErrors, authController.login);

module.exports = router;