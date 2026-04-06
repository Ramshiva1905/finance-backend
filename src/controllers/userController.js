const userService = require('../services/userService');
const { getPaginationParams, createPaginatedResponse } = require('../utils/helpers');
const logger = require('../utils/logger');

const createUser = async (req, res, next) => {
  try {
    const user = await userService.createUser(req.body);

    res.status(201).json({
      success: true,
      message: 'User created successfully',
      data: user,
    });
  } catch (error) {
    logger.error(`Create User Controller Error: ${error.message}`);
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

const getAllUsers = async (req, res, next) => {
  try {
    const { skip, limit, page } = getPaginationParams(req);

    const filters = {};
    if (req.query.role) filters.role = req.query.role;
    if (req.query.status) filters.status = req.query.status;

    const { users, total } = await userService.getAllUsers(filters, { skip, limit });

    res.status(200).json({
      success: true,
      message: 'Users retrieved successfully',
      ...createPaginatedResponse(users, page, limit, total),
    });
  } catch (error) {
    logger.error(`Get Users Controller Error: ${error.message}`);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const getUserById = async (req, res, next) => {
  try {
    const user = await userService.getUserById(req.params.id);

    res.status(200).json({
      success: true,
      message: 'User retrieved successfully',
      data: user,
    });
  } catch (error) {
    logger.error(`Get User Controller Error: ${error.message}`);
    res.status(404).json({
      success: false,
      message: error.message,
    });
  }
};

const updateUser = async (req, res, next) => {
  try {
    const user = await userService.updateUser(req.params.id, req.body);

    res.status(200).json({
      success: true,
      message: 'User updated successfully',
      data: user,
    });
  } catch (error) {
    logger.error(`Update User Controller Error: ${error.message}`);
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

const deleteUser = async (req, res, next) => {
  try {
    await userService.deleteUser(req.params.id);

    res.status(200).json({
      success: true,
      message: 'User deleted successfully',
    });
  } catch (error) {
    logger.error(`Delete User Controller Error: ${error.message}`);
    res.status(404).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  createUser,
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser,
};