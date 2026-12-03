const express = require('express');
const router = express.Router();
const Request = require('../../models/Request');
const inMemoryStore = require('../../config/inMemoryStore');
const { tryVerifyAuthHeader, maskPhone, safeServerError } = require('../../config/security');

// Canonical urgency priority mapping (Critical > Urgent > Standard)
const urgencyPriority = {
  Critical: 1,
  Urgent: 2,
  Standard: 3,
  Normal: 3
};

// @route   GET /api/requests
// @desc    Get active blood requests sorted by urgency (Critical > Urgent > Standard)
// @access  Public (Masked) / Authenticated (Unmasked)
router.get('/', async (req, res) => {
  try {
    const status = typeof req.query.status === 'string' ? req.query.status.trim() : 'Active';
    const bloodType = typeof req.query.bloodType === 'string' ? req.query.bloodType.trim() : '';
    const district = typeof req.query.district === 'string' ? req.query.district.trim() : '';
    const requestType = typeof req.query.requestType === 'string' ? req.query.requestType.trim() : '';

    const filter = {};
    if (status && status !== 'All') filter.status = status;
    if (bloodType && bloodType !== 'All') filter.bloodType = bloodType;
    if (district && district !== 'All') filter.district = district;
    if (requestType && requestType !== 'All') filter.requestType = requestType;

    let requests;
    if (global.isMongoConnected) {
      await Request.updateMany(
        { status: 'Active', expiresAt: { $lt: new Date() } },
        { status: 'Expired' }
      );
      requests = await Request.find(filter).lean();
    } else {
      requests = inMemoryStore.getRequests(filter);
    }

    const sortedRequests = requests.sort((a, b) => {
      const priorityA = urgencyPriority[a.urgency] || 99;
      const priorityB = urgencyPriority[b.urgency] || 99;
      if (priorityA !== priorityB) {
        return priorityA - priorityB;
      }
      const dateA = new Date(a.updatedAt || a.createdAt);
      const dateB = new Date(b.updatedAt || b.createdAt);
      return dateB - dateA;
    });

    const isAuthenticated = Boolean(tryVerifyAuthHeader(req.headers.authorization));

    const sanitizedRequests = sortedRequests.map((r) => ({
      ...r,
      contactPhone: isAuthenticated ? r.contactPhone : maskPhone(r.contactPhone),
      isPhoneMasked: Boolean(r.contactPhone) && !isAuthenticated
    }));

    res.status(200).json({
      success: true,
      count: sanitizedRequests.length,
      data: sanitizedRequests
    });
  } catch (error) {
    console.error('Error retrieving active requests:', error);
    return safeServerError(res, 'Server error retrieving active requests', error);
  }
});

module.exports = router;
