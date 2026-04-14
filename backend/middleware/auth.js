const jwt = require('jsonwebtoken');
const User = require('../models/User');

// Verify JWT and attach user to request
exports.authenticate = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];

    if (!token) {
      return res.status(401).json({
        error: 'Not authorized to access this route',
        status: 401,
      });
    }

    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      req.user = await User.findById(decoded.id);

      if (!req.user) {
        return res.status(401).json({
          error: 'User not found',
          status: 401,
        });
      }

      if (req.user.status === 'inactive') {
        return res.status(401).json({
          error: 'Your account has been deactivated',
          status: 401,
        });
      }

      next();
    } catch (error) {
      return res.status(401).json({
        error: 'Not authorized to access this route',
        status: 401,
      });
    }
  } catch (error) {
    return res.status(500).json({
      error: 'Internal server error',
      status: 500,
    });
  }
};

// Check if user has required role(s)
exports.authorize = (...allowedRoles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({
        error: 'Not authorized to access this route',
        status: 401,
      });
    }

    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({
        error: 'Insufficient permissions to access this resource',
        status: 403,
      });
    }

    next();
  };
};
