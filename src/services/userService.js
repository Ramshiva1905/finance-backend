const User = require('../models/User');
const logger = require('../utils/logger');

/**
 * Create a new user
 */
const createUser = async (userData) => {
  try {
    // Check if user already exists
    const existingUser = await User.findOne({ email: userData.email });
    if (existingUser) {
      throw new Error('Email already registered');
    }

    const user = new User(userData);
    await user.save();

    logger.info(`User created: ${user._id}`);
    return user;
  } catch (error) {
    logger.error(`Create User Error: ${error.message}`);
    throw error;
  }
};

/**
 * Get all users
 */
const getAllUsers = async (filters = {}, pagination = {}) => {
  try {
    const query = { ...filters };
    
    const total = await User.countDocuments(query);
    const users = await User.find(query)
      .skip(pagination.skip || 0)
      .limit(pagination.limit || 10)
      .select('-password')
      .sort({ createdAt: -1 });

    return { users, total };
  } catch (error) {
    logger.error(`Get Users Error: ${error.message}`);
    throw error;
  }
};

/**
 * Get user by ID
 */
const getUserById = async (id) => {
  try {
    const user = await User.findById(id).select('-password');
    if (!user) {
      throw new Error('User not found');
    }
    return user;
  } catch (error) {
    logger.error(`Get User Error: ${error.message}`);
    throw error;
  }
};

/**
 * Update user
 */
const updateUser = async (id, updateData) => {
  try {
    const user = await User.findByIdAndUpdate(
      id,
      updateData,
      {
        new: true,
        runValidators: true,
      }
    ).select('-password');

    if (!user) {
      throw new Error('User not found');
    }

    logger.info(`User updated: ${id}`);
    return user;
  } catch (error) {
    logger.error(`Update User Error: ${error.message}`);
    throw error;
  }
};

/**
 * Delete user
 */
const deleteUser = async (id) => {
  try {
    const user = await User.findByIdAndDelete(id);
    if (!user) {
      throw new Error('User not found');
    }

    logger.info(`User deleted: ${id}`);
    return user;
  } catch (error) {
    logger.error(`Delete User Error: ${error.message}`);
    throw error;
  }
};

module.exports = {
  createUser,
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser,
};