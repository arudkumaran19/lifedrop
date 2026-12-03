const express = require('express');
const router = express.Router();
const Request = require('../../models/Request');
const inMemoryStore = require('../../config/inMemoryStore');
const { authenticate } = require('../../middleware/authMiddleware');
const { logAudit } = require('../../services/auditService');
const { tryVerifyAuthHeader, safeServerError } = require('../../config/security');

// @route   POST /api/requests
// @desc    Submit a new blood request (Any user or guest)
// @access  Public / Authenticated
router.post('/', async (req, res) => {
  try {
    const { requestType, patientHospital, bloodType, unitsRequired, urgency, district, contactPerson, contactPhone, requesterRole } = req.body;

    const decoded = tryVerifyAuthHeader(req.headers.authorization);
    const requesterId = decoded ? decoded.userId : null;

    // Field presence validation
    if (!patientHospital || !bloodType || !district) {
      return res.status(400).json({
        success: false,
        message: 'Please provide all required fields: patientHospital, bloodType, district.'
      });
    }

    // Enum validations
    const validBloodTypes = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];
    if (!validBloodTypes.includes(bloodType)) {
      return res.status(400).json({
        success: false,
        message: `Invalid blood type. Must be one of: ${validBloodTypes.join(', ')}`
      });
    }

    const validUrgencies = ['Critical', 'Urgent', 'Standard', 'Normal'];
    let normalizedUrgency = urgency || 'Standard';
    if (normalizedUrgency === 'Normal') normalizedUrgency = 'Standard';
    if (!validUrgencies.includes(urgency)) {
      normalizedUrgency = 'Standard';
    }

    const reqType = requestType || (requesterRole === 'Hospital Representative' || requesterRole === 'Medical Officer' ? 'Hospital requirement' : 'Patient / family requirement');
    const units = parseInt(unitsRequired, 10) || 1;

    let bloodRequest;
    if (global.isMongoConnected) {
      bloodRequest = await Request.create({
        requesterId,
        requestType: reqType,
        patientHospital,
        bloodType,
        unitsRequired: units,
        urgency: normalizedUrgency,
        district,
        contactPerson: contactPerson || '',
        contactPhone: contactPhone || '',
        requesterRole: requesterRole || 'Patient Representative',
        status: 'Active',
        expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
      });
    } else {
      bloodRequest = inMemoryStore.addRequest({
        requesterId,
        requestType: reqType,
        patientHospital,
        bloodType,
        unitsRequired: units,
        urgency: normalizedUrgency,
        district,
        contactPerson: contactPerson || '',
        contactPhone: contactPhone || '',
        requesterRole: requesterRole || 'Patient Representative',
        status: 'Active',
        expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString()
      });
    }

    // Audit Log
    await logAudit({
      actorId: requesterId || 'GUEST',
      actorRole: requesterId ? 'RegisteredUser' : 'Guest',
      action: 'BLOOD_REQUEST_CREATED',
      resourceType: 'Request',
      resourceId: bloodRequest._id.toString(),
      metadata: { urgency: normalizedUrgency, bloodType, district, unitsRequired: units, requestType: reqType }
    });

    res.status(201).json({
      success: true,
      message: 'Blood request published successfully!',
      data: bloodRequest
    });
  } catch (error) {
    console.error('Error submitting Blood Request:', error);
    return safeServerError(res, 'Server error creating blood request', error);
  }
});

// @route   GET /api/requests/me
// @desc    Get blood requests created by current user
// @access  Protected
router.get('/me', authenticate, async (req, res) => {
  try {
    let requests;
    if (global.isMongoConnected) {
      requests = await Request.find({ requesterId: req.user._id }).sort({ createdAt: -1 });
    } else {
      requests = inMemoryStore.getRequestsByRequesterId(req.user._id.toString());
    }

    res.status(200).json({
      success: true,
      count: requests.length,
      data: requests
    });
  } catch (error) {
    console.error('Error fetching user requests:', error);
    res.status(500).json({
      success: false,
      message: 'Server error retrieving your blood requests'
    });
  }
});

// @route   PATCH /api/requests/:id/status
// @desc    Update blood request status (Active -> Fulfilled / Cancelled)
// @access  Protected (Requester owner, HospitalStaff, Admin)
router.patch('/:id/status', authenticate, async (req, res) => {
  try {
    const { status } = req.body;
    const requestId = req.params.id;

    const validStatuses = ['Active', 'Fulfilled', 'Cancelled', 'Expired'];
    if (!status || !validStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: `Invalid status. Must be one of: ${validStatuses.join(', ')}`
      });
    }

    let existingRequest;
    if (global.isMongoConnected) {
      const mongoose = require('mongoose');
      if (!mongoose.Types.ObjectId.isValid(requestId)) {
        return res.status(404).json({
          success: false,
          message: 'Blood request record not found.'
        });
      }
      existingRequest = await Request.findById(requestId);
    } else {
      existingRequest = inMemoryStore.getRequestById(requestId);
    }

    if (!existingRequest) {
      return res.status(404).json({
        success: false,
        message: 'Blood request record not found.'
      });
    }

    // Ownership Verification: Allowed if user is owner of the request OR HospitalStaff OR Admin
    const isOwner = existingRequest.requesterId && existingRequest.requesterId.toString() === req.user._id.toString();
    const canManage = isOwner || req.user.role === 'HospitalStaff' || req.user.role === 'Admin';

    if (!canManage) {
      return res.status(403).json({
        success: false,
        message: 'Forbidden. You do not have permission to modify this blood request status.'
      });
    }

    // Set timestamps
    const updateData = { status, updatedAt: new Date() };
    if (status === 'Fulfilled') updateData.fulfilledAt = new Date();
    if (status === 'Cancelled') updateData.cancelledAt = new Date();

    let updatedRequest;
    if (global.isMongoConnected) {
      updatedRequest = await Request.findByIdAndUpdate(requestId, updateData, { new: true });
    } else {
      updatedRequest = inMemoryStore.updateRequestStatus(requestId, updateData);
    }

    // Audit Log
    await logAudit({
      actorId: req.user._id.toString(),
      actorName: req.user.name,
      actorRole: req.user.role,
      action: 'REQUEST_STATUS_UPDATED',
      resourceType: 'Request',
      resourceId: requestId,
      metadata: { previousStatus: existingRequest.status, newStatus: status }
    });

    res.status(200).json({
      success: true,
      message: `Request status updated to ${status} successfully.`,
      data: updatedRequest
    });
  } catch (error) {
    console.error('Error updating request status:', error);
    return safeServerError(res, 'Server error updating request status', error);
  }
});

module.exports = router;
