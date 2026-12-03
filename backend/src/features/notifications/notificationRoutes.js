const express = require('express');
const mongoose = require('mongoose');
const router = express.Router();
const Notification = require('../../models/Notification');
const inMemoryStore = require('../../config/inMemoryStore');
const { authenticate } = require('../../middleware/authMiddleware');
const { safeServerError } = require('../../config/security');

router.use(authenticate);

// @route   GET /api/notifications
// @desc    Get current user notifications
// @access  Protected
router.get('/', async (req, res) => {
  try {
    let notifications;
    if (global.isMongoConnected) {
      notifications = await Notification.find({ userId: req.user._id })
        .sort({ createdAt: -1 })
        .limit(20);
    } else {
      notifications = inMemoryStore.getNotifications(req.user._id.toString());
    }

    res.status(200).json({
      success: true,
      count: notifications.length,
      unreadCount: notifications.filter((n) => !n.read).length,
      data: notifications
    });
  } catch (error) {
    console.error('Error fetching notifications:', error);
    return safeServerError(res, 'Server error retrieving notifications', error);
  }
});

// @route   PATCH /api/notifications/:id/read
// @desc    Mark a notification as read
// @access  Protected
router.patch('/:id/read', async (req, res) => {
  try {
    let notification;
    if (global.isMongoConnected) {
      if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
        return res.status(404).json({ success: false, message: 'Notification not found' });
      }
      notification = await Notification.findOneAndUpdate(
        { _id: req.params.id, userId: req.user._id },
        { read: true },
        { new: true }
      );
    } else {
      notification = inMemoryStore.markNotificationRead(req.user._id.toString(), req.params.id);
    }

    if (!notification) {
      return res.status(404).json({ success: false, message: 'Notification not found' });
    }

    res.status(200).json({
      success: true,
      message: 'Notification marked as read',
      data: notification
    });
  } catch (error) {
    console.error('Error updating notification:', error);
    return safeServerError(res, 'Server error updating notification status', error);
  }
});

module.exports = router;
