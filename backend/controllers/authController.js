const jwt = require('jsonwebtoken');
const { validationResult } = require('express-validator');
const User = require('../models/User');

// Generate JWT tokens response
const sendTokenResponse = (user, statusCode, res) => {
  const accessToken = user.getSignedJWT();
  const refreshToken = user.getRefreshJWT();

  // User object without password
  const userResponse = {
    id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
    status: user.status,
    avatar: user.avatar,
  };

  res.status(statusCode).json({
    success: true,
    user: userResponse,
    accessToken,
    refreshToken,
  });
};

// Register user
exports.register = async (req, res) => {
  try {
    // Check for validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        error: 'Validation failed',
        details: errors.array(),
        status: 400,
      });
    }

    const { name, email, password, role } = req.body;

    // Check if user already exists
    let user = await User.findOne({ email });
    if (user) {
      return res.status(409).json({
        error: 'Email already registered',
        status: 409,
      });
    }

    // Validate role - allow user/manager/admin for testing
    const validRoles = ['user', 'manager', 'admin'];
    const userRole = role && validRoles.includes(role) ? role : 'user';

    // Create new user with selected role
    user = new User({
      name,
      email,
      password,
      role: userRole,
      status: 'active',
    });

    await user.save();

    sendTokenResponse(user, 201, res);
  } catch (error) {
    console.error('Register error:', error);
    res.status(500).json({
      error: error.message || 'Internal server error',
      status: 500,
    });
  }
};

// Login user
exports.login = async (req, res) => {
  try {
    // Check for validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        error: 'Validation failed',
        details: errors.array(),
        status: 400,
      });
    }

    const { email, password } = req.body;

    // Find user and include password field
    const user = await User.findOne({ email }).select('+password');
    if (!user) {
      return res.status(401).json({
        error: 'Invalid email or password',
        status: 401,
      });
    }

    // Check if user is active
    if (user.status === 'inactive') {
      return res.status(401).json({
        error: 'Your account has been deactivated',
        status: 401,
      });
    }

    // Check password
    const isPasswordValid = await user.matchPassword(password);
    if (!isPasswordValid) {
      return res.status(401).json({
        error: 'Invalid email or password',
        status: 401,
      });
    }

    sendTokenResponse(user, 200, res);
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({
      error: error.message || 'Internal server error',
      status: 500,
    });
  }
};

// Refresh access token
exports.refreshToken = async (req, res) => {
  try {
    const { refreshToken } = req.body;

    if (!refreshToken) {
      return res.status(400).json({
        error: 'Refresh token is required',
        status: 400,
      });
    }

    const decoded = jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET);
    const user = await User.findById(decoded.id);

    if (!user) {
      return res.status(401).json({
        error: 'User not found',
        status: 401,
      });
    }

    if (user.status === 'inactive') {
      return res.status(401).json({
        error: 'Your account has been deactivated',
        status: 401,
      });
    }

    const newAccessToken = user.getSignedJWT();

    res.status(200).json({
      success: true,
      accessToken: newAccessToken,
    });
  } catch (error) {
    console.error('Refresh token error:', error);
    res.status(401).json({
      error: 'Invalid refresh token',
      status: 401,
    });
  }
};

// Get current logged-in user
exports.getMe = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    res.status(200).json({
      success: true,
      user,
    });
  } catch (error) {
    console.error('Get user error:', error);
    res.status(500).json({
      error: error.message || 'Internal server error',
      status: 500,
    });
  }
};
