const { validationResult } = require('express-validator');
const User = require('../models/User');

// Get all users with pagination, search, and filters
exports.getUsers = async (req, res) => {
  try {
    const { page = 1, limit = 10, search = '', role = '', status = '' } = req.query;
    const skip = (page - 1) * limit;

    // Build filter object
    const filter = {};
    
    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } }
      ];
    }

    if (role) {
      filter.role = role;
    }

    if (status) {
      filter.status = status;
    }

    // Manager can only view non-admin users, Admin can view all
    if (req.user.role === 'manager') {
      filter.role = { $ne: 'admin' };
    }

    // Get total count for pagination
    const total = await User.countDocuments(filter);

    // Get users with pagination
    const users = await User.find(filter)
      .populate('createdBy', 'name email')
      .populate('updatedBy', 'name email')
      .limit(limit)
      .skip(skip)
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      users,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error('Get users error:', error);
    res.status(500).json({
      error: error.message || 'Internal server error',
      status: 500,
    });
  }
};

// Create new user (Admin only)
exports.createUser = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        error: 'Validation failed',
        details: errors.array(),
        status: 400,
      });
    }

    const { name, email, password, role, status } = req.body;

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(409).json({
        error: 'Email already in use',
        status: 409,
      });
    }

    // Only admin can create admin role
    if (role === 'admin' && req.user.role !== 'admin') {
      return res.status(403).json({
        error: 'Only admins can create admin users',
        status: 403,
      });
    }

    const user = new User({
      name,
      email,
      password,
      role: role || 'user',
      status: status || 'active',
      createdBy: req.user._id,
      updatedBy: req.user._id,
    });

    await user.save();

    // Return user without password
    const userResponse = user.toObject();
    delete userResponse.password;

    res.status(201).json({
      success: true,
      user: userResponse,
    });
  } catch (error) {
    console.error('Create user error:', error);
    res.status(500).json({
      error: error.message || 'Internal server error',
      status: 500,
    });
  }
};

// Get single user by ID
exports.getUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id)
      .populate('createdBy', 'name email')
      .populate('updatedBy', 'name email');

    if (!user) {
      return res.status(404).json({
        error: 'User not found',
        status: 404,
      });
    }

    // Users can always view their own profile
    // Managers can view non-admin users (including admins if they have permission)
    // Admins can view anyone
    if (req.user._id.toString() !== req.params.id) {
      // Not viewing own profile - check permissions
      if (req.user.role === 'user') {
        return res.status(403).json({
          error: 'Insufficient permissions',
          status: 403,
        });
      }
      if (req.user.role === 'manager' && user.role === 'admin') {
        return res.status(403).json({
          error: 'Insufficient permissions',
          status: 403,
        });
      }
    }

    res.status(200).json({
      success: true,
      user,
    });
  } catch (error) {
    console.error('Get user error:', error);
    if (error.kind === 'ObjectId') {
      return res.status(404).json({
        error: 'User not found',
        status: 404,
      });
    }
    res.status(500).json({
      error: error.message || 'Internal server error',
      status: 500,
    });
  }
};

// Update user
exports.updateUser = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        error: 'Validation failed',
        details: errors.array(),
        status: 400,
      });
    }

    let user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({
        error: 'User not found',
        status: 404,
      });
    }

    // Users can update their own profile
    // Managers can update non-admin users
    // Admins can update anyone
    if (req.user._id.toString() !== req.params.id) {
      // Not updating own profile - check permissions
      if (req.user.role === 'manager' && user.role === 'admin') {
        return res.status(403).json({
          error: 'Insufficient permissions',
          status: 403,
        });
      }
      if (req.user.role === 'user') {
        return res.status(403).json({
          error: 'Insufficient permissions',
          status: 403,
        });
      }
    }

    // Only admin can change roles or set admin role
    const { name, email, role, status, currentPassword, newPassword } = req.body;

    // Handle password change
    if (newPassword) {
      // For own profile, require current password
      if (req.user._id.toString() === req.params.id && currentPassword) {
        const isPasswordValid = await user.matchPassword(currentPassword);
        if (!isPasswordValid) {
          return res.status(401).json({
            error: 'Current password is incorrect',
            status: 401,
          });
        }
      }
      user.password = newPassword;
    }

    if (role && role !== user.role) {
      if (req.user.role !== 'admin') {
        return res.status(403).json({
          error: 'Only admins can change user roles',
          status: 403,
        });
      }
      if (role === 'admin' && req.user.role !== 'admin') {
        return res.status(403).json({
          error: 'Only admins can assign admin role',
          status: 403,
        });
      }
    }

    // Check email uniqueness if changing email
    if (email && email !== user.email) {
      const existingUser = await User.findOne({ email });
      if (existingUser) {
        return res.status(409).json({
          error: 'Email already in use',
          status: 409,
        });
      }
    }

    // Update fields
    if (name) user.name = name;
    if (email) user.email = email;
    if (role) user.role = role;
    if (status) user.status = status;
    user.updatedBy = req.user._id;

    await user.save();

    const userResponse = user.toObject();
    delete userResponse.password;

    res.status(200).json({
      success: true,
      user: userResponse,
    });
  } catch (error) {
    console.error('Update user error:', error);
    if (error.kind === 'ObjectId') {
      return res.status(404).json({
        error: 'User not found',
        status: 404,
      });
    }
    res.status(500).json({
      error: error.message || 'Internal server error',
      status: 500,
    });
  }
};

// Delete user (soft delete - set to inactive)
exports.deleteUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({
        error: 'User not found',
        status: 404,
      });
    }

    // Prevent deleting admin users (except by other admins)
    if (user.role === 'admin' && req.user.role !== 'admin') {
      return res.status(403).json({
        error: 'Cannot delete admin users',
        status: 403,
      });
    }

    // Soft delete
    user.status = 'inactive';
    user.updatedBy = req.user._id;
    await user.save();

    res.status(200).json({
      success: true,
      message: 'User has been deactivated',
    });
  } catch (error) {
    console.error('Delete user error:', error);
    if (error.kind === 'ObjectId') {
      return res.status(404).json({
        error: 'User not found',
        status: 404,
      });
    }
    res.status(500).json({
      error: error.message || 'Internal server error',
      status: 500,
    });
  }
};

// Get own profile
exports.getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id)
      .populate('createdBy', 'name email')
      .populate('updatedBy', 'name email');

    res.status(200).json({
      success: true,
      user,
    });
  } catch (error) {
    console.error('Get profile error:', error);
    res.status(500).json({
      error: error.message || 'Internal server error',
      status: 500,
    });
  }
};

// Update own profile
exports.updateProfile = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        error: 'Validation failed',
        details: errors.array(),
        status: 400,
      });
    }

    const user = await User.findById(req.user._id).select('+password');
    const { name, email, currentPassword, newPassword } = req.body;

    // Update name and email
    if (name) user.name = name;
    if (email) {
      const existingUser = await User.findOne({ email });
      if (existingUser && existingUser._id.toString() !== user._id.toString()) {
        return res.status(409).json({
          error: 'Email already in use',
          status: 409,
        });
      }
      user.email = email;
    }

    // Change password if provided
    if (newPassword) {
      if (!currentPassword) {
        return res.status(400).json({
          error: 'Current password is required to change password',
          status: 400,
        });
      }

      const isPasswordValid = await user.matchPassword(currentPassword);
      if (!isPasswordValid) {
        return res.status(401).json({
          error: 'Current password is incorrect',
          status: 401,
        });
      }

      user.password = newPassword;
    }

    user.updatedBy = req.user._id;
    await user.save();

    const userResponse = user.toObject();
    delete userResponse.password;

    res.status(200).json({
      success: true,
      user: userResponse,
      message: 'Profile updated successfully',
    });
  } catch (error) {
    console.error('Update profile error:', error);
    res.status(500).json({
      error: error.message || 'Internal server error',
      status: 500,
    });
  }
};

// Upload avatar
exports.uploadAvatar = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        error: 'No file uploaded',
        status: 400,
      });
    }

    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({
        error: 'User not found',
        status: 404,
      });
    }

    // Construct avatar path
    const avatarPath = `/uploads/avatars/${req.file.filename}`;
    user.avatar = avatarPath;
    user.updatedBy = req.user._id;
    await user.save();

    const userResponse = user.toObject();
    delete userResponse.password;

    res.status(200).json({
      success: true,
      user: userResponse,
      message: 'Avatar uploaded successfully',
    });
  } catch (error) {
    console.error('Upload avatar error:', error);
    if (error.kind === 'ObjectId') {
      return res.status(404).json({
        error: 'User not found',
        status: 404,
      });
    }
    res.status(500).json({
      error: error.message || 'Internal server error',
      status: 500,
    });
  }
};
