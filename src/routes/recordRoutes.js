const express = require('express');
const recordController = require('../controllers/recordController');
const { verifyToken, authorize } = require('../middleware/auth');
const {
  validateCreateRecord,
  validateUpdateRecord,
  handleValidationErrors,
} = require('../utils/validators');

const router = express.Router();

router.use(verifyToken);

router.post(
  '/',
  authorize('ADMIN'),
  validateCreateRecord,
  handleValidationErrors,
  recordController.createRecord
);
router.get('/', authorize('ANALYST', 'ADMIN'), recordController.getAllRecords);
router.get('/:id', authorize('ANALYST', 'ADMIN'), recordController.getRecordById);
router.put(
  '/:id',
  authorize('ADMIN'),
  validateUpdateRecord,
  handleValidationErrors,
  recordController.updateRecord
);
router.delete('/:id', authorize('ADMIN'), recordController.deleteRecord);

module.exports = router;