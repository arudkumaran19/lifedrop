const express = require('express');
const router = express.Router();
const Donor = require('../../models/Donor');
const inMemoryStore = require('../../config/inMemoryStore');
const { tryVerifyAuthHeader, maskPhone, safeServerError } = require('../../config/security');

// @route   GET /api/donors
// @desc    Get all donors with optional filtering by bloodType and district (Privacy Aware)
// @access  Public (Masked) / Authenticated (Unmasked)
router.get('/', async (req, res) => {
  try {
    const bloodType = typeof req.query.bloodType === 'string' ? req.query.bloodType.trim() : '';
    const district = typeof req.query.district === 'string' ? req.query.district.trim() : '';
    const filter = {};

    if (bloodType && bloodType !== 'All') {
      filter.bloodType = bloodType;
    }

    if (district && district !== 'All') {
      filter.district = district;
    }

    let donors;
    if (global.isMongoConnected) {
      donors = await Donor.find(filter).sort({ createdAt: -1 }).lean();
    } else {
      donors = inMemoryStore.getDonors(filter);
    }

    const isAuthenticated = Boolean(tryVerifyAuthHeader(req.headers.authorization));

    // Apply donor privacy rule: Mask phone number for unauthenticated requests
    const sanitizedDonors = donors.map((d) => ({
      _id: d._id,
      name: d.name,
      bloodType: d.bloodType,
      district: d.district,
      lastDonationDate: d.lastDonationDate,
      phone: isAuthenticated ? d.phone : maskPhone(d.phone, 'Contact Protected'),
      isPhoneMasked: !isAuthenticated,
      createdAt: d.createdAt
    }));

    res.status(200).json({
      success: true,
      count: sanitizedDonors.length,
      data: sanitizedDonors
    });
  } catch (error) {
    console.error('Error browsing donors:', error);
    return safeServerError(res, 'Server error retrieving donors', error);
  }
});

// @route   GET /api/donors/potential-matches
// @desc    Get potentially relevant donors for a request (by bloodType & district)
// @access  Public / Authenticated
router.get('/potential-matches', async (req, res) => {
  try {
    const bloodType = typeof req.query.bloodType === 'string' ? req.query.bloodType.trim() : '';
    const district = typeof req.query.district === 'string' ? req.query.district.trim() : '';

    if (!bloodType || !district) {
      return res.status(400).json({
        success: false,
        message: 'Both bloodType and district query parameters are required.'
      });
    }

    let donors;
    if (global.isMongoConnected) {
      donors = await Donor.find({ bloodType, district }).sort({ lastDonationDate: 1 }).lean();
    } else {
      donors = inMemoryStore.getDonors({ bloodType, district });
    }

    const isAuthenticated = Boolean(tryVerifyAuthHeader(req.headers.authorization));

    const matchedDonors = donors.map((d) => ({
      _id: d._id,
      name: d.name,
      bloodType: d.bloodType,
      district: d.district,
      lastDonationDate: d.lastDonationDate,
      phone: isAuthenticated ? d.phone : maskPhone(d.phone, 'Contact Protected'),
      isPhoneMasked: !isAuthenticated,
      matchExplanation: {
        bloodTypeMatch: true,
        districtMatch: true,
        disclaimer: 'Indicative discovery only. Not a medical compatibility or real-time availability determination.'
      }
    }));

    res.status(200).json({
      success: true,
      count: matchedDonors.length,
      data: matchedDonors
    });
  } catch (error) {
    console.error('Error finding potential donors:', error);
    return safeServerError(res, 'Server error finding potential donor matches', error);
  }
});

module.exports = router;
