const User = require('../models/User');
const inMemoryStore = require('../config/inMemoryStore');
const { verifyToken } = require('../config/security');

/**
 * Authenticate JWT and fetch live server-side user role & account status
 * (OWASP compliant: does not rely solely on unvalidated payload claims)
 */
async function authenticate(req, res, next) {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({
        success: false,
        message: 'Authentication required. Please provide a valid Authorization token.'
      });
    }

    const token = authHeader.split(' ')[1];
    let decoded;
    try {
      decoded = verifyToken(token);
    } catch (err) {
      return res.status(401).json({
        success: false,
        message: 'Invalid or expired authentication token. Please sign in again.'
      });
    }

    let user;
    if (global.isMongoConnected) {
      user = await User.findById(decoded.userId).select('-passwordHash');
    } else {
      user = inMemoryStore.getUserById(decoded.userId);
    }

    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Authenticated user account no longer exists.'
      });
    }

    if (user.status && user.status !== 'Active') {
      return res.status(403).json({
        success: false,
        message: `Your account has been ${user.status.toLowerCase()}. Please contact system administration.`
      });
    }

    // Attach fresh user object to request
    req.user = user;
    next();
  } catch (error) {
    console.error('Authentication Error:', error);
    return res.status(500).json({
      success: false,
      message: 'Server error during authentication processing'
    });
  }
}

/**
 * Require specific roles for route access
 */
function requireRole(...allowedRoles) {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: 'Authentication required'
      });
    }

    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: `Access denied. Requires one of the following roles: ${allowedRoles.join(', ')}`
      });
    }

    next();
  };
}

/**
 * Check ownership of a resource or administrative override
 */
function checkOwnershipOrRoles(ownerId, allowedRoles = ['Admin']) {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ success: false, message: 'Authentication required' });
    }

    const isOwner = ownerId && ownerId.toString() === req.user._id.toString();
    const hasRole = allowedRoles.includes(req.user.role);

    if (!isOwner && !hasRole) {
      return res.status(403).json({
        success: false,
        message: 'Forbidden. You do not have authorization to manage this resource.'
      });
    }

    next();
  };
}

module.exports = {
  authenticate,
  requireRole,
  checkOwnershipOrRoles
};
