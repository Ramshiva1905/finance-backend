const User = require('../models/User');
const logger = require('../utils/logger');
const { generateToken } = require('../utils/helpers');

/**
 * Login user and return JWT token
 */
const login = async (email, password) => {
  try {
    if (!email || !password) {
      throw new Error('Please provide email and password');
    }

    // Check for user (include password field)
    const user = await User.findOne({ email }).select('+password');
    if (!user) {
      throw new Error('Invalid credentials');
    }

    // Check if user is active
    if (user.status !== 'ACTIVE') {
      throw new Error('User account is inactive');
    }

    // Check if passwords match
    const isMatch = await user.matchPassword(password);
    if (!isMatch) {
      throw new Error('Invalid credentials');
    }

    const token = generateToken(user._id);
    logger.info(`User logged in: ${user._id}`);

    return {
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        status: user.status,
      },
    };
  } catch (error) {
    logger.error(`Login Error: ${error.message}`);
    throw error;
  }
};

module.exports = {
  login,
};