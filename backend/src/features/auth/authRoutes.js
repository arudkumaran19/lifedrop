const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const User = require('../../models/User');
const inMemoryStore = require('../../config/inMemoryStore');
const { authenticate } = require('../../middleware/authMiddleware');
const { logAudit } = require('../../services/auditService');
const { signToken, safeServerError } = require('../../config/security');

/**
 * Generate JWT token for user
 */
function generateToken(user) {
  return signToken(user);
}

// @route   POST /api/auth/register
// @desc    Register a new user account (Public)
// @access  Public
router.post('/register', async (req, res) => {
  try {
    const { name, email, password, role, hospitalName } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Please provide all required fields: name, email, password.'
      });
    }

    if (String(password).length < 6) {
      return res.status(400).json({
        success: false,
        message: 'Password must be at least 6 characters long.'
      });
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a valid email address.'
      });
    }

    // Role validation - Prohibit public Admin self-assignment
    let assignedRole = role || 'Donor';
    if (assignedRole === 'Admin') {
      assignedRole = 'Donor'; // Enforce security default
    }

    const validRoles = ['Donor', 'Requester', 'HospitalStaff'];
    if (!validRoles.includes(assignedRole)) {
      assignedRole = 'Donor';
    }

    // Check existing email
    const cleanEmail = email.toLowerCase().trim();
    let existingUser;
    if (global.isMongoConnected) {
      existingUser = await User.findOne({ email: cleanEmail });
    } else {
      existingUser = inMemoryStore.getUserByEmail(cleanEmail);
    }

    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: 'An account with this email address already exists. Please login instead.'
      });
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash(password, salt);

    let newUser;
    if (global.isMongoConnected) {
      newUser = await User.create({
        name,
        email: cleanEmail,
        passwordHash,
        role: assignedRole,
        hospitalName: hospitalName || '',
        status: 'Active'
      });
    } else {
      newUser = inMemoryStore.addUser({
        name,
        email: cleanEmail,
        passwordHash,
        role: assignedRole,
        hospitalName: hospitalName || '',
        status: 'Active'
      });
    }

    const token = generateToken(newUser);

    // Audit Log
    await logAudit({
      actorId: newUser._id.toString(),
      actorName: newUser.name,
      actorRole: newUser.role,
      action: 'USER_REGISTERED',
      resourceType: 'User',
      resourceId: newUser._id.toString(),
      metadata: { role: assignedRole, email: cleanEmail }
    });

    res.status(201).json({
      success: true,
      message: 'Account registered successfully!',
      token,
      user: {
        _id: newUser._id,
        name: newUser.name,
        email: newUser.email,
        role: newUser.role,
        status: newUser.status,
        hospitalName: newUser.hospitalName,
        createdAt: newUser.createdAt
      }
    });
  } catch (error) {
    console.error('Registration Error:', error);
    return safeServerError(res, 'Server error registering user account', error);
  }
});

// @route   POST /api/auth/login
// @desc    Authenticate user & get token
// @access  Public
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Please provide both email and password.'
      });
    }

    const cleanEmail = email.toLowerCase().trim();
    let user;

    if (global.isMongoConnected) {
      user = await User.findOne({ email: cleanEmail }).select('+passwordHash');
    } else {
      user = inMemoryStore.getUserByEmail(cleanEmail);
    }

    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials. Please check your email and password.'
      });
    }

    // Check account status
    if (user.status && user.status !== 'Active') {
      return res.status(403).json({
        success: false,
        message: `Your account has been ${user.status.toLowerCase()}. Access denied.`
      });
    }

    // Validate password
    const isMatch = await bcrypt.compare(password, user.passwordHash);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials. Please check your email and password.'
      });
    }

    const token = generateToken(user);

    // Audit Log
    await logAudit({
      actorId: user._id.toString(),
      actorName: user.name,
      actorRole: user.role,
      action: 'USER_LOGIN',
      resourceType: 'User',
      resourceId: user._id.toString()
    });

    res.status(200).json({
      success: true,
      message: 'Authentication successful!',
      token,
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        status: user.status,
        hospitalName: user.hospitalName,
        createdAt: user.createdAt
      }
    });
  } catch (error) {
    console.error('Login Error:', error);
    return safeServerError(res, 'Server error during authentication processing', error);
  }
});

// @route   GET /api/auth/me
// @desc    Get current user profile
// @access  Protected
router.get('/me', authenticate, (req, res) => {
  const { _id, name, email, role, status, hospitalName, createdAt } = req.user;
  res.status(200).json({
    success: true,
    data: {
      _id,
      name,
      email,
      role,
      status,
      hospitalName,
      createdAt
    }
  });
});

// @route   POST /api/auth/logout
// @desc    Log out user
// @access  Protected
router.post('/logout', authenticate, async (req, res) => {
  await logAudit({
    actorId: req.user._id.toString(),
    actorName: req.user.name,
    actorRole: req.user.role,
    action: 'USER_LOGOUT',
    resourceType: 'User',
    resourceId: req.user._id.toString()
  });

  res.status(200).json({
    success: true,
    message: 'Logged out successfully.'
  });
});

module.exports = router;
