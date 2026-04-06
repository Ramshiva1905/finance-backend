const recordService = require('../services/recordService');
const { getPaginationParams, createPaginatedResponse } = require('../utils/helpers');
const logger = require('../utils/logger');

/**
 * @desc   Create financial record
 * @route  POST /api/records
 * @access Admin
 */
const createRecord = async (req, res, next) => {
  try {
    const record = await recordService.createRecord(req.body, req.user._id);

    res.status(201).json({
      success: true,
      message: 'Record created successfully',
      data: record,
    });
  } catch (error) {
    logger.error(`Create Record Controller Error: ${error.message}`);
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

/**
 * @desc   Get all records
 * @route  GET /api/records
 * @access Analyst, Admin
 */
const getAllRecords = async (req, res, next) => {
  try {
    const { skip, limit, page } = getPaginationParams(req);

    const filters = {};
    if (req.query.type) filters.type = req.query.type;
    if (req.query.category) filters.category = req.query.category;
    if (req.query.startDate || req.query.endDate) {
      filters.startDate = req.query.startDate;
      filters.endDate = req.query.endDate;
    }

    // Analysts can only see their own records
    if (req.user.role === 'ANALYST') {
      filters.createdBy = req.user._id;
    }

    const { records, total } = await recordService.getAllRecords(filters, { skip, limit });

    res.status(200).json({
      success: true,
      message: 'Records retrieved successfully',
      ...createPaginatedResponse(records, page, limit, total),
    });
  } catch (error) {
    logger.error(`Get Records Controller Error: ${error.message}`);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/**
 * @desc   Get record by ID
 * @route  GET /api/records/:id
 * @access Analyst, Admin
 */
const getRecordById = async (req, res, next) => {
  try {
    const record = await recordService.getRecordById(req.params.id);

    // Analysts can only view their own records
    if (req.user.role === 'ANALYST' && record.createdBy._id.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to view this record',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Record retrieved successfully',
      data: record,
    });
  } catch (error) {
    logger.error(`Get Record Controller Error: ${error.message}`);
    res.status(404).json({
      success: false,
      message: error.message,
    });
  }
};

/**
 * @desc   Update record
 * @route  PUT /api/records/:id
 * @access Admin
 */
const updateRecord = async (req, res, next) => {
  try {
    const record = await recordService.updateRecord(req.params.id, req.body);

    res.status(200).json({
      success: true,
      message: 'Record updated successfully',
      data: record,
    });
  } catch (error) {
    logger.error(`Update Record Controller Error: ${error.message}`);
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

/**
 * @desc   Delete record (soft delete)
 * @route  DELETE /api/records/:id
 * @access Admin
 */
const deleteRecord = async (req, res, next) => {
  try {
    await recordService.deleteRecord(req.params.id);

    res.status(200).json({
      success: true,
      message: 'Record deleted successfully',
    });
  } catch (error) {
    logger.error(`Delete Record Controller Error: ${error.message}`);
    res.status(404).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  createRecord,
  getAllRecords,
  getRecordById,
  updateRecord,
  deleteRecord,
};