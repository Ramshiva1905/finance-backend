const authService = require('../services/authService');
const logger = require('../utils/logger');

/**
 * @desc   Login user
 * @route  POST /api/auth/login
 * @access Public
 */
const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const result = await authService.login(email, password);

    res.status(200).json({
      success: true,
      message: 'Login successful',
      data: result,
    });
  } catch (error) {
    logger.error(`Login Controller Error: ${error.message}`);
    res.status(401).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  login,
};