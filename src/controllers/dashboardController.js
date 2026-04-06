const recordService = require('../services/recordService');
const logger = require('../utils/logger');

const getDashboardSummary = async (req, res, next) => {
  try {
    const summary = await recordService.getDashboardSummary(req.user._id, req.user.role);

    res.status(200).json({
      success: true,
      message: 'Dashboard summary retrieved successfully',
      data: summary,
    });
  } catch (error) {
    logger.error(`Dashboard Controller Error: ${error.message}`);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  getDashboardSummary,
};