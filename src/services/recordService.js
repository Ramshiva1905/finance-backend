const Record = require('../models/Record');
const logger = require('../utils/logger');

/**
 * Create a new financial record
 */
const createRecord = async (recordData, userId) => {
  try {
    const record = new Record({
      ...recordData,
      createdBy: userId,
    });

    await record.save();
    await record.populate('createdBy', 'name email role');

    logger.info(`Record created: ${record._id}`);
    return record;
  } catch (error) {
    logger.error(`Create Record Error: ${error.message}`);
    throw error;
  }
};

/**
 * Get all records with filtering
 */
const getAllRecords = async (filters = {}, pagination = {}) => {
  try {
    const query = { isDeleted: false };

    // Apply filters
    if (filters.type) query.type = filters.type;
    if (filters.category) query.category = new RegExp(filters.category, 'i');
    if (filters.createdBy) query.createdBy = filters.createdBy;

    // Date range filter
    if (filters.startDate || filters.endDate) {
      query.date = {};
      if (filters.startDate) {
        query.date.$gte = new Date(filters.startDate);
      }
      if (filters.endDate) {
        query.date.$lte = new Date(filters.endDate);
      }
    }

    const total = await Record.countDocuments(query);
    const records = await Record.find(query)
      .populate('createdBy', 'name email role')
      .skip(pagination.skip || 0)
      .limit(pagination.limit || 10)
      .sort({ date: -1 });

    return { records, total };
  } catch (error) {
    logger.error(`Get Records Error: ${error.message}`);
    throw error;
  }
};

/**
 * Get record by ID
 */
const getRecordById = async (id) => {
  try {
    const record = await Record.findOne({
      _id: id,
      isDeleted: false,
    }).populate('createdBy', 'name email role');

    if (!record) {
      throw new Error('Record not found');
    }

    return record;
  } catch (error) {
    logger.error(`Get Record Error: ${error.message}`);
    throw error;
  }
};

/**
 * Update record
 */
const updateRecord = async (id, updateData) => {
  try {
    const record = await Record.findOneAndUpdate(
      { _id: id, isDeleted: false },
      updateData,
      {
        new: true,
        runValidators: true,
      }
    ).populate('createdBy', 'name email role');

    if (!record) {
      throw new Error('Record not found');
    }

    logger.info(`Record updated: ${id}`);
    return record;
  } catch (error) {
    logger.error(`Update Record Error: ${error.message}`);
    throw error;
  }
};

/**
 * Soft delete record
 */
const deleteRecord = async (id) => {
  try {
    const record = await Record.findByIdAndUpdate(
      id,
      {
        isDeleted: true,
        deletedAt: new Date(),
      },
      { new: true }
    );

    if (!record) {
      throw new Error('Record not found');
    }

    logger.info(`Record deleted (soft): ${id}`);
    return record;
  } catch (error) {
    logger.error(`Delete Record Error: ${error.message}`);
    throw error;
  }
};

/**
 * Get dashboard summary
 */
const getDashboardSummary = async (userId, userRole) => {
  try {
    const matchStage = {
      $match: {
        isDeleted: false,
      },
    };

    // If user is not ADMIN, only show their records
    if (userRole !== 'ADMIN') {
      matchStage.$match.createdBy = userId;
    }

    // Total Income and Expense
    const summary = await Record.aggregate([
      matchStage,
      {
        $facet: {
          income: [
            { $match: { type: 'INCOME' } },
            { $group: { _id: null, total: { $sum: '$amount' } } },
          ],
          expense: [
            { $match: { type: 'EXPENSE' } },
            { $group: { _id: null, total: { $sum: '$amount' } } },
          ],
          categoryWise: [
            {
              $group: {
                _id: '$category',
                total: { $sum: '$amount' },
                count: { $sum: 1 },
              },
            },
            { $sort: { total: -1 } },
          ],
          recent: [
            { $sort: { date: -1 } },
            { $limit: 5 },
            {
              $project: {
                amount: 1,
                type: 1,
                category: 1,
                date: 1,
                description: 1,
              },
            },
          ],
        },
      },
    ]);

    const totalIncome = summary[0].income[0]?.total || 0;
    const totalExpense = summary[0].expense[0]?.total || 0;

    return {
      totalIncome,
      totalExpense,
      netBalance: totalIncome - totalExpense,
      categoryWise: summary[0].categoryWise,
      recentTransactions: summary[0].recent,
    };
  } catch (error) {
    logger.error(`Dashboard Summary Error: ${error.message}`);
    throw error;
  }
};

module.exports = {
  createRecord,
  getAllRecords,
  getRecordById,
  updateRecord,
  deleteRecord,
  getDashboardSummary,
};