const express = require('express');
const { body, param, query } = require('express-validator');
const userController = require('../controllers/userController');
const { authenticate, authorize } = require('../middleware/auth');
const upload = require('../middleware/upload');

const router = express.Router();

// All user routes require authentication
router.use(authenticate);

// Get all users (Admin & Manager only)
router.get(
  '/',
  authorize('admin', 'manager'),
  userController.getUsers
);

// Create user (Admin only)
router.post(
  '/',
  authorize('admin'),
  [
    body('name')
      .trim()
      .notEmpty()
      .withMessage('Name is required')
      .isLength({ min: 2, max: 50 })
      .withMessage('Name must be between 2 and 50 characters'),
    body('email')
      .isEmail()
      .withMessage('Please provide a valid email')
      .normalizeEmail(),
    body('password')
      .isLength({ min: 6 })
      .withMessage('Password must be at least 6 characters'),
    body('role')
      .optional()
      .isIn(['user', 'manager', 'admin'])
      .withMessage('Invalid role'),
    body('status')
      .optional()
      .isIn(['active', 'inactive'])
      .withMessage('Invalid status'),
  ],
  userController.createUser
);

// Get own profile
router.get('/profile', userController.getProfile);

// Update own profile
router.put(
  '/profile',
  [
    body('name')
      .optional()
      .trim()
      .isLength({ min: 2, max: 50 })
      .withMessage('Name must be between 2 and 50 characters'),
    body('email')
      .optional()
      .isEmail()
      .withMessage('Please provide a valid email')
      .normalizeEmail(),
    body('currentPassword')
      .optional()
      .isLength({ min: 1 })
      .withMessage('Current password is required for password change'),
    body('newPassword')
      .optional()
      .isLength({ min: 6 })
      .withMessage('New password must be at least 6 characters'),
  ],
  userController.updateProfile
);

// Get single user (Admin & Manager)
router.get(
  '/:id',
  authorize('admin', 'manager'),
  [
    param('id')
      .isMongoId()
      .withMessage('Invalid user ID'),
  ],
  userController.getUser
);

// Update user (Admin & Manager, but restricted)
router.put(
  '/:id',
  authorize('admin', 'manager'),
  [
    param('id')
      .isMongoId()
      .withMessage('Invalid user ID'),
    body('name')
      .optional()
      .trim()
      .isLength({ min: 2, max: 50 })
      .withMessage('Name must be between 2 and 50 characters'),
    body('email')
      .optional()
      .isEmail()
      .withMessage('Please provide a valid email')
      .normalizeEmail(),
    body('role')
      .optional()
      .isIn(['user', 'manager', 'admin'])
      .withMessage('Invalid role'),
    body('status')
      .optional()
      .isIn(['active', 'inactive'])
      .withMessage('Invalid status'),
  ],
  userController.updateUser
);

// Delete user / Soft delete (Admin only)
router.delete(
  '/:id',
  authorize('admin'),
  [
    param('id')
      .isMongoId()
      .withMessage('Invalid user ID'),
  ],
  userController.deleteUser
);

// Upload avatar (Admin & Manager)
router.put(
  '/:id/avatar',
  authorize('admin', 'manager'),
  [
    param('id')
      .isMongoId()
      .withMessage('Invalid user ID'),
  ],
  upload,
  userController.uploadAvatar
);

module.exports = router;
