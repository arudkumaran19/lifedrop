const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');
const dns = require('dns');

try {
  dns.setServers(['8.8.8.8', '8.8.4.4']);
} catch (e) {}

const User = require('../models/User');
const Donor = require('../models/Donor');
const Request = require('../models/Request');
const AuditLog = require('../models/AuditLog');
const Notification = require('../models/Notification');

dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/lifedrop';

const getPastDate = (monthsAgo) => {
  const d = new Date();
  d.setMonth(d.getMonth() - monthsAgo);
  return d;
};

const seedDatabase = async () => {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('[Seed]: Connected to MongoDB');

    await User.deleteMany({});
    await Donor.deleteMany({});
    await Request.deleteMany({});
    await AuditLog.deleteMany({});
    await Notification.deleteMany({});
    console.log('[Seed]: Cleared existing database collections');

    const defaultPasswordHash = await bcrypt.hash('demo123', 10);

    // Seed Demo Users
    const users = await User.insertMany([
      {
        name: 'Kasun Perera',
        email: 'donor.demo@example.com',
        passwordHash: defaultPasswordHash,
        role: 'Donor',
        status: 'Active'
      },
      {
        name: 'Sinnathamby Kanthasamy',
        email: 'requester.demo@example.com',
        passwordHash: defaultPasswordHash,
        role: 'Requester',
        status: 'Active'
      },
      {
        name: 'Dr. Nimali Ratnayake',
        email: 'hospital.demo@example.com',
        passwordHash: defaultPasswordHash,
        role: 'HospitalStaff',
        status: 'Active',
        hospitalName: 'Jaffna Teaching Hospital'
      },
      {
        name: 'System Admin',
        email: 'admin.demo@example.com',
        passwordHash: defaultPasswordHash,
        role: 'Admin',
        status: 'Active'
      }
    ]);
    console.log(`[Seed]: Created ${users.length} demo users`);

    const donorUser = users.find(u => u.email === 'donor.demo@example.com');
    const requesterUser = users.find(u => u.email === 'requester.demo@example.com');
    const hospitalUser = users.find(u => u.email === 'hospital.demo@example.com');

    // Seed Donors
    const sampleDonors = [
      {
        userId: donorUser._id,
        name: 'Kasun Perera',
        bloodType: 'O+',
        district: 'Jaffna',
        phone: '0771234567',
        lastDonationDate: getPastDate(5)
      },
      {
        name: 'Sinnathamby Thennavan',
        bloodType: 'A+',
        district: 'Jaffna',
        phone: '0712345678',
        lastDonationDate: getPastDate(2)
      },
      {
        name: 'Kavindi Fernando',
        bloodType: 'B+',
        district: 'Kilinochchi',
        phone: '0753456789',
        lastDonationDate: getPastDate(6)
      },
      {
        name: 'Mohamed Rizwan',
        bloodType: 'O-',
        district: 'Colombo',
        phone: '0764567890',
        lastDonationDate: getPastDate(1)
      },
      {
        name: 'Tharindu Jayasinghe',
        bloodType: 'AB+',
        district: 'Kandy',
        phone: '0785678901',
        lastDonationDate: getPastDate(4)
      },
      {
        name: 'Priyanka Kulasinghe',
        bloodType: 'A-',
        district: 'Kilinochchi',
        phone: '0706789012',
        lastDonationDate: getPastDate(8)
      },
      {
        name: 'Vimalan Nathan',
        bloodType: 'B-',
        district: 'Jaffna',
        phone: '0727890123',
        lastDonationDate: getPastDate(3)
      },
      {
        name: 'Nuwan Wijesinghe',
        bloodType: 'O+',
        district: 'Gampaha',
        phone: '0748901234',
        lastDonationDate: getPastDate(12)
      },
      {
        name: 'Dilini Bandara',
        bloodType: 'AB-',
        district: 'Galle',
        phone: '0779012345',
        lastDonationDate: getPastDate(0.5)
      },
      {
        name: 'Santhush Wickramaratne',
        bloodType: 'A+',
        district: 'Kurunegala',
        phone: '0710123456',
        lastDonationDate: getPastDate(5)
      },
      {
        name: 'Anuradha Senanayake',
        bloodType: 'B+',
        district: 'Anuradhapura',
        phone: '0751234567',
        lastDonationDate: getPastDate(7)
      },
      {
        name: 'Lakshan Silva',
        bloodType: 'O+',
        district: 'Colombo',
        phone: '0762345678',
        lastDonationDate: getPastDate(2.5)
      },
      {
        name: 'Niroshani Kumar',
        bloodType: 'A+',
        district: 'Jaffna',
        phone: '0783456789',
        lastDonationDate: getPastDate(10)
      },
      {
        name: 'Subashini Kanagaratnam',
        bloodType: 'O-',
        district: 'Kilinochchi',
        phone: '0704567890',
        lastDonationDate: getPastDate(4.5)
      },
      {
        name: 'Buddhika Rathnayake',
        bloodType: 'B-',
        district: 'Kandy',
        phone: '0725678901',
        lastDonationDate: getPastDate(1)
      }
    ];

    const createdDonors = await Donor.insertMany(sampleDonors);
    console.log(`[Seed]: Inserted ${createdDonors.length} donors`);

    // Seed Blood Requests
    const sampleRequests = [
      {
        requesterId: requesterUser._id,
        requestType: 'Patient / family requirement',
        patientHospital: 'Jaffna Teaching Hospital - ICU Bed 4',
        bloodType: 'O-',
        unitsRequired: 2,
        urgency: 'Critical',
        district: 'Jaffna',
        contactPerson: 'Dr. S. Kanthasamy',
        contactPhone: '0778901234',
        requesterRole: 'Medical Officer',
        status: 'Active'
      },
      {
        requestType: 'Patient / family requirement',
        patientHospital: 'Kilinochchi District General Hospital',
        bloodType: 'A+',
        unitsRequired: 1,
        urgency: 'Critical',
        district: 'Kilinochchi',
        contactPerson: 'Nimali Ratnayake',
        contactPhone: '0719012345',
        requesterRole: 'Patient Family Member',
        status: 'Active'
      },
      {
        requesterId: hospitalUser._id,
        requestType: 'Hospital requirement',
        patientHospital: 'National Hospital Colombo - Emergency Ward 2',
        bloodType: 'B+',
        unitsRequired: 3,
        urgency: 'Urgent',
        district: 'Colombo',
        contactPerson: 'Sister Perera',
        contactPhone: '0750123456',
        requesterRole: 'Hospital Representative',
        status: 'Active'
      },
      {
        requestType: 'Patient / family requirement',
        patientHospital: 'Tellippalai Cancer Hospital',
        bloodType: 'AB-',
        unitsRequired: 2,
        urgency: 'Urgent',
        district: 'Jaffna',
        contactPerson: 'V. Ramanathan',
        contactPhone: '0761234567',
        requesterRole: 'Voluntary Coordinator',
        status: 'Active'
      },
      {
        requestType: 'Patient / family requirement',
        patientHospital: 'Kandy General Hospital - Maternity Ward',
        bloodType: 'O+',
        unitsRequired: 1,
        urgency: 'Standard',
        district: 'Kandy',
        contactPerson: 'Bandara Herath',
        contactPhone: '0782345678',
        requesterRole: 'Patient Family Member',
        status: 'Active'
      },
      {
        requestType: 'Hospital requirement',
        patientHospital: 'Galle Karapitiya Teaching Hospital',
        bloodType: 'A-',
        unitsRequired: 2,
        urgency: 'Standard',
        district: 'Galle',
        contactPerson: 'Dr. Priyadarshani',
        contactPhone: '0703456789',
        requesterRole: 'Medical Officer',
        status: 'Fulfilled',
        fulfilledAt: new Date()
      }
    ];

    const createdRequests = await Request.insertMany(sampleRequests);
    console.log(`[Seed]: Inserted ${createdRequests.length} requests`);

    // Seed Audit Logs
    await AuditLog.create({
      actorId: hospitalUser._id,
      actorName: hospitalUser.name,
      actorRole: hospitalUser.role,
      action: 'REQUEST_STATUS_UPDATED',
      resourceType: 'Request',
      resourceId: createdRequests[5]._id,
      metadata: { newStatus: 'Fulfilled' }
    });

    // Seed Notifications
    await Notification.create({
      userId: donorUser._id,
      type: 'CRITICAL_REQUEST',
      title: 'Critical O- Request in Jaffna',
      message: 'Jaffna Teaching Hospital requires urgent O- blood for ICU bed 4.',
      read: false
    });

    console.log('[Seed]: Database seeding complete!');
    process.exit(0);
  } catch (error) {
    console.error('[Seed Error]:', error);
    process.exit(1);
  }
};

seedDatabase();
