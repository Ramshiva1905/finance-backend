const express = require('express');
const userController = require('../controllers/userController');
const { verifyToken, authorize } = require('../middleware/auth');
const {
  validateCreateUser,
  validateUpdateUser,
  handleValidationErrors,
} = require('../utils/validators');

const router = express.Router();

router.use(verifyToken);
router.use(authorize('ADMIN'));

router.post('/', validateCreateUser, handleValidationErrors, userController.createUser);
router.get('/', userController.getAllUsers);
router.get('/:id', userController.getUserById);
router.put('/:id', validateUpdateUser, handleValidationErrors, userController.updateUser);
router.delete('/:id', userController.deleteUser);

module.exports = router;