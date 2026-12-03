const express = require('express');
const router = express.Router();
const { authenticate, requireRole } = require('../../middleware/authMiddleware');
const { getAdminAnalytics, getHospitalAnalytics } = require('../../services/analyticsService');
const { safeServerError } = require('../../config/security');

// @route   GET /api/analytics/admin
// @desc    Get full platform analytics (Admin only)
// @access  Admin
router.get('/admin', authenticate, requireRole('Admin'), async (req, res) => {
  try {
    const data = await getAdminAnalytics();
    res.status(200).json({
      success: true,
      data
    });
  } catch (error) {
    console.error('Error serving Admin analytics:', error);
    return safeServerError(res, 'Server error retrieving admin analytics data', error);
  }
});

// @route   GET /api/analytics/hospital
// @desc    Get hospital operational analytics (HospitalStaff & Admin)
// @access  HospitalStaff, Admin
router.get('/hospital', authenticate, requireRole('HospitalStaff', 'Admin'), async (req, res) => {
  try {
    const hospitalName = req.user.hospitalName || '';
    const data = await getHospitalAnalytics(hospitalName);
    res.status(200).json({
      success: true,
      data
    });
  } catch (error) {
    console.error('Error serving Hospital analytics:', error);
    return safeServerError(res, 'Server error retrieving hospital analytics data', error);
  }
});

module.exports = router;
