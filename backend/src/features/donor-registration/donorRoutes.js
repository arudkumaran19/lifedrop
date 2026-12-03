const express = require('express');
const router = express.Router();
const Donor = require('../../models/Donor');
const inMemoryStore = require('../../config/inMemoryStore');
const { authenticate } = require('../../middleware/authMiddleware');
const { logAudit } = require('../../services/auditService');
const { tryVerifyAuthHeader, safeServerError } = require('../../config/security');

// Sri Lankan phone validation helper
const isValidSLPhone = (phone) => {
  if (!phone) return false;
  const cleanPhone = phone.replace(/[\s\-]/g, '');
  return /^(?:\+94|0)?7[0-9]{8}$/.test(cleanPhone) || /^(?:\+94|0)?(?:11|21|23|24|25|26|27|31|32|33|34|35|36|37|38|41|45|47|51|52|54|55|57|63|65|66|67|81|91)[0-9]{7}$/.test(cleanPhone);
};

// @route   POST /api/donors
// @desc    Register a new blood donor (Public or Authenticated)
// @access  Public
router.post('/', async (req, res) => {
  try {
    const { name, bloodType, district, phone, lastDonationDate } = req.body;

    // Optional auth attachment if token is passed
    const decoded = tryVerifyAuthHeader(req.headers.authorization);
    const userId = decoded ? decoded.userId : null;

    // Field presence validation
    if (!name || !bloodType || !district || !phone || !lastDonationDate) {
      return res.status(400).json({
        success: false,
        message: 'Please provide all required fields: name, bloodType, district, phone, lastDonationDate.'
      });
    }

    // Blood type validation
    const validBloodTypes = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];
    if (!validBloodTypes.includes(bloodType)) {
      return res.status(400).json({
        success: false,
        message: `Invalid blood type. Must be one of: ${validBloodTypes.join(', ')}`
      });
    }

    // Phone validation
    if (!isValidSLPhone(phone)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid Sri Lankan phone number format. Example: 0771234567 or +94771234567'
      });
    }

    // Date validation - cannot be in future
    const donationDate = new Date(lastDonationDate);
    if (isNaN(donationDate.getTime())) {
      return res.status(400).json({
        success: false,
        message: 'Invalid date provided for last donation date.'
      });
    }

    if (donationDate > new Date()) {
      return res.status(400).json({
        success: false,
        message: 'Last donation date cannot be in the future.'
      });
    }

    let donor;
    if (global.isMongoConnected) {
      donor = await Donor.create({
        userId,
        name,
        bloodType,
        district,
        phone,
        lastDonationDate: donationDate
      });
    } else {
      donor = inMemoryStore.addDonor({
        userId,
        name,
        bloodType,
        district,
        phone,
        lastDonationDate: donationDate.toISOString()
      });
    }

    // Audit Log
    await logAudit({
      actorId: userId || 'GUEST',
      actorRole: userId ? 'RegisteredUser' : 'Guest',
      action: 'DONOR_REGISTERED',
      resourceType: 'Donor',
      resourceId: donor._id.toString(),
      metadata: { bloodType, district }
    });

    res.status(201).json({
      success: true,
      message: 'Donor registered successfully!',
      data: donor
    });
  } catch (error) {
    console.error('Error in Donor Registration:', error);
    return safeServerError(res, 'Server error registering donor', error);
  }
});

// @route   GET /api/donors/me
// @desc    Get donor profile for logged-in user
// @access  Protected
router.get('/me', authenticate, async (req, res) => {
  try {
    let donor;
    if (global.isMongoConnected) {
      donor = await Donor.findOne({ userId: req.user._id });
    } else {
      donor = inMemoryStore.getDonorByUserId(req.user._id.toString());
    }

    res.status(200).json({
      success: true,
      data: donor || null
    });
  } catch (error) {
    console.error('Error fetching own donor profile:', error);
    res.status(500).json({
      success: false,
      message: 'Server error retrieving donor profile'
    });
  }
});

// @route   PATCH /api/donors/me
// @desc    Update donor profile for logged-in user
// @access  Protected
router.patch('/me', authenticate, async (req, res) => {
  try {
    const { bloodType, district, phone, lastDonationDate } = req.body;
    const updateFields = {};

    if (bloodType) {
      const validBloodTypes = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];
      if (!validBloodTypes.includes(bloodType)) {
        return res.status(400).json({ success: false, message: 'Invalid blood type.' });
      }
      updateFields.bloodType = bloodType;
    }

    if (district) updateFields.district = district;

    if (phone) {
      if (!isValidSLPhone(phone)) {
        return res.status(400).json({ success: false, message: 'Invalid Sri Lankan phone format.' });
      }
      updateFields.phone = phone;
    }

    if (lastDonationDate) {
      const donationDate = new Date(lastDonationDate);
      if (isNaN(donationDate.getTime()) || donationDate > new Date()) {
        return res.status(400).json({ success: false, message: 'Invalid or future last donation date.' });
      }
      updateFields.lastDonationDate = donationDate;
    }

    let updatedDonor;
    if (global.isMongoConnected) {
      updatedDonor = await Donor.findOneAndUpdate(
        { userId: req.user._id },
        { ...updateFields, name: req.user.name },
        { new: true, upsert: true }
      );
    } else {
      updatedDonor = inMemoryStore.updateDonorByUserId(req.user._id.toString(), {
        ...updateFields,
        name: req.user.name
      });
    }

    await logAudit({
      actorId: req.user._id.toString(),
      actorName: req.user.name,
      actorRole: req.user.role,
      action: 'DONOR_PROFILE_UPDATED',
      resourceType: 'Donor',
      resourceId: updatedDonor._id.toString()
    });

    res.status(200).json({
      success: true,
      message: 'Donor profile updated successfully!',
      data: updatedDonor
    });
  } catch (error) {
    console.error('Error updating donor profile:', error);
    res.status(500).json({
      success: false,
      message: 'Server error updating donor profile'
    });
  }
});

module.exports = router;
