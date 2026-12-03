const mongoose = require('mongoose');

const requestSchema = new mongoose.Schema(
  {
    requesterId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null
    },
    requestType: {
      type: String,
      enum: ['Hospital requirement', 'Patient / family requirement'],
      default: 'Patient / family requirement'
    },
    patientHospital: {
      type: String,
      required: [true, 'Patient or Hospital name is required'],
      trim: true
    },
    bloodType: {
      type: String,
      required: [true, 'Blood type is required'],
      enum: ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-']
    },
    unitsRequired: {
      type: Number,
      default: 1,
      min: [1, 'At least 1 unit must be requested']
    },
    urgency: {
      type: String,
      required: [true, 'Urgency level is required'],
      enum: ['Critical', 'Urgent', 'Standard'],
      default: 'Standard'
    },
    district: {
      type: String,
      required: [true, 'District is required'],
      trim: true
    },
    contactPerson: {
      type: String,
      trim: true,
      default: ''
    },
    contactPhone: {
      type: String,
      trim: true,
      default: ''
    },
    requesterRole: {
      type: String,
      trim: true,
      default: 'Patient Representative'
    },
    status: {
      type: String,
      enum: ['Active', 'Fulfilled', 'Cancelled', 'Expired'],
      default: 'Active'
    },
    expiresAt: {
      type: Date,
      default: () => new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
    },
    fulfilledAt: {
      type: Date,
      default: null
    },
    cancelledAt: {
      type: Date,
      default: null
    }
  },
  {
    timestamps: true
  }
);

requestSchema.index({ status: 1, urgency: 1, bloodType: 1, district: 1 });

module.exports = mongoose.model('Request', requestSchema);
