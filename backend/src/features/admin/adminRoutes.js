const express = require('express');
const router = express.Router();
const User = require('../../models/User');
const AuditLog = require('../../models/AuditLog');
const inMemoryStore = require('../../config/inMemoryStore');
const { authenticate, requireRole } = require('../../middleware/authMiddleware');
const { logAudit } = require('../../services/auditService');

// Require authentication and Admin role for all admin endpoints
router.use(authenticate);
router.use(requireRole('Admin'));

// @route   GET /api/admin/users
// @desc    Get all registered users
// @access  Admin
router.get('/users', async (req, res) => {
  try {
    let users;
    if (global.isMongoConnected) {
      users = await User.find({}).select('-passwordHash').sort({ createdAt: -1 });
    } else {
      users = inMemoryStore.getUsers();
    }

    res.status(200).json({
      success: true,
      count: users.length,
      data: users
    });
  } catch (error) {
    console.error('Error fetching admin users:', error);
    res.status(500).json({
      success: false,
      message: 'Server error retrieving users list'
    });
  }
});

// @route   PATCH /api/admin/users/:id/role
// @desc    Update a user's role
// @access  Admin
router.patch('/users/:id/role', async (req, res) => {
  try {
    const { role } = req.body;
    const userId = req.params.id;

    const validRoles = ['Donor', 'Requester', 'HospitalStaff', 'Admin'];
    if (!role || !validRoles.includes(role)) {
      return res.status(400).json({
        success: false,
        message: `Invalid role specified. Must be one of: ${validRoles.join(', ')}`
      });
    }

    // Prevent Admin self-demotion
    if (req.user._id.toString() === userId && role !== 'Admin') {
      return res.status(400).json({
        success: false,
        message: 'Security protection: You cannot demote your own Admin account role.'
      });
    }

    let updatedUser;
    if (global.isMongoConnected) {
      const mongoose = require('mongoose');
      if (!mongoose.Types.ObjectId.isValid(userId)) {
        return res.status(404).json({ success: false, message: 'User record not found.' });
      }
      updatedUser = await User.findByIdAndUpdate(
        userId,
        { role },
        { new: true, runValidators: true }
      ).select('-passwordHash');
    } else {
      updatedUser = inMemoryStore.updateUser(userId, { role });
    }

    if (!updatedUser) {
      return res.status(404).json({ success: false, message: 'User record not found.' });
    }

    // Audit Log
    await logAudit({
      actorId: req.user._id.toString(),
      actorName: req.user.name,
      actorRole: req.user.role,
      action: 'CHANGED_ROLE',
      resourceType: 'User',
      resourceId: userId,
      metadata: { newRole: role, targetUserEmail: updatedUser.email }
    });

    res.status(200).json({
      success: true,
      message: `User role updated to ${role} successfully.`,
      data: updatedUser
    });
  } catch (error) {
    console.error('Error updating user role:', error);
    res.status(500).json({
      success: false,
      message: 'Server error updating user role'
    });
  }
});

// @route   PATCH /api/admin/users/:id/status
// @desc    Update a user's account lifecycle status (Active / Suspended / Deactivated)
// @access  Admin
router.patch('/users/:id/status', async (req, res) => {
  try {
    const { status } = req.body;
    const userId = req.params.id;

    const validStatuses = ['Active', 'Suspended', 'Deactivated'];
    if (!status || !validStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: `Invalid status. Must be one of: ${validStatuses.join(', ')}`
      });
    }

    // Prevent Admin self-deactivation
    if (req.user._id.toString() === userId && status !== 'Active') {
      return res.status(400).json({
        success: false,
        message: 'Security protection: You cannot suspend or deactivate your own Admin account.'
      });
    }

    let updatedUser;
    if (global.isMongoConnected) {
      const mongoose = require('mongoose');
      if (!mongoose.Types.ObjectId.isValid(userId)) {
        return res.status(404).json({ success: false, message: 'User record not found.' });
      }
      updatedUser = await User.findByIdAndUpdate(
        userId,
        { status },
        { new: true, runValidators: true }
      ).select('-passwordHash');
    } else {
      updatedUser = inMemoryStore.updateUser(userId, { status });
    }

    if (!updatedUser) {
      return res.status(404).json({ success: false, message: 'User record not found.' });
    }

    // Audit Log
    await logAudit({
      actorId: req.user._id.toString(),
      actorName: req.user.name,
      actorRole: req.user.role,
      action: `ACCOUNT_${status.toUpperCase()}`,
      resourceType: 'User',
      resourceId: userId,
      metadata: { newStatus: status, targetUserEmail: updatedUser.email }
    });

    res.status(200).json({
      success: true,
      message: `Account status set to ${status} successfully.`,
      data: updatedUser
    });
  } catch (error) {
    console.error('Error updating user status:', error);
    res.status(500).json({
      success: false,
      message: 'Server error updating account status'
    });
  }
});

// @route   GET /api/admin/audit-logs
// @desc    Get audit logs
// @access  Admin
router.get('/audit-logs', async (req, res) => {
  try {
    let logs;
    if (global.isMongoConnected) {
      logs = await AuditLog.find({}).sort({ timestamp: -1 }).limit(100);
    } else {
      logs = inMemoryStore.getAuditLogs();
    }

    res.status(200).json({
      success: true,
      count: logs.length,
      data: logs
    });
  } catch (error) {
    console.error('Error fetching audit logs:', error);
    res.status(500).json({
      success: false,
      message: 'Server error retrieving audit log records'
    });
  }
});

module.exports = router;
