const bcrypt = require('bcryptjs');

const getPastDate = (monthsAgo) => {
  const d = new Date();
  d.setMonth(d.getMonth() - monthsAgo);
  return d.toISOString();
};

const defaultPasswordHash = bcrypt.hashSync('demo123', 10);

let inMemoryUsers = [
  {
    _id: 'user_donor_1',
    name: 'Kasun Perera',
    email: 'donor.demo@example.com',
    passwordHash: defaultPasswordHash,
    role: 'Donor',
    status: 'Active',
    hospitalName: '',
    createdAt: getPastDate(6)
  },
  {
    _id: 'user_req_1',
    name: 'Sinnathamby Kanthasamy',
    email: 'requester.demo@example.com',
    passwordHash: defaultPasswordHash,
    role: 'Requester',
    status: 'Active',
    hospitalName: '',
    createdAt: getPastDate(3)
  },
  {
    _id: 'user_hosp_1',
    name: 'Dr. Nimali Ratnayake',
    email: 'hospital.demo@example.com',
    passwordHash: defaultPasswordHash,
    role: 'HospitalStaff',
    status: 'Active',
    hospitalName: 'Jaffna Teaching Hospital',
    createdAt: getPastDate(12)
  },
  {
    _id: 'user_admin_1',
    name: 'System Admin',
    email: 'admin.demo@example.com',
    passwordHash: defaultPasswordHash,
    role: 'Admin',
    status: 'Active',
    hospitalName: '',
    createdAt: getPastDate(24)
  }
];

let inMemoryDonors = [
  {
    _id: 'mem_donor_1',
    userId: 'user_donor_1',
    name: 'Kasun Perera',
    bloodType: 'O+',
    district: 'Jaffna',
    phone: '0771234567',
    lastDonationDate: getPastDate(5),
    createdAt: getPastDate(5)
  },
  {
    _id: 'mem_donor_2',
    userId: null,
    name: 'Sinnathamby Thennavan',
    bloodType: 'A+',
    district: 'Jaffna',
    phone: '0712345678',
    lastDonationDate: getPastDate(2),
    createdAt: getPastDate(2)
  },
  {
    _id: 'mem_donor_3',
    userId: null,
    name: 'Kavindi Fernando',
    bloodType: 'B+',
    district: 'Kilinochchi',
    phone: '0753456789',
    lastDonationDate: getPastDate(6),
    createdAt: getPastDate(6)
  },
  {
    _id: 'mem_donor_4',
    userId: null,
    name: 'Mohamed Rizwan',
    bloodType: 'O-',
    district: 'Colombo',
    phone: '0764567890',
    lastDonationDate: getPastDate(1),
    createdAt: getPastDate(1)
  },
  {
    _id: 'mem_donor_5',
    userId: null,
    name: 'Tharindu Jayasinghe',
    bloodType: 'AB+',
    district: 'Kandy',
    phone: '0785678901',
    lastDonationDate: getPastDate(4),
    createdAt: getPastDate(4)
  },
  {
    _id: 'mem_donor_6',
    userId: null,
    name: 'Priyanka Kulasinghe',
    bloodType: 'A-',
    district: 'Kilinochchi',
    phone: '0706789012',
    lastDonationDate: getPastDate(8),
    createdAt: getPastDate(8)
  },
  {
    _id: 'mem_donor_7',
    userId: null,
    name: 'Vimalan Nathan',
    bloodType: 'B-',
    district: 'Jaffna',
    phone: '0727890123',
    lastDonationDate: getPastDate(3),
    createdAt: getPastDate(3)
  },
  {
    _id: 'mem_donor_8',
    userId: null,
    name: 'Nuwan Wijesinghe',
    bloodType: 'O+',
    district: 'Gampaha',
    phone: '0748901234',
    lastDonationDate: getPastDate(12),
    createdAt: getPastDate(12)
  },
  {
    _id: 'mem_donor_9',
    userId: null,
    name: 'Dilini Bandara',
    bloodType: 'AB-',
    district: 'Galle',
    phone: '0779012345',
    lastDonationDate: getPastDate(0.5),
    createdAt: getPastDate(0.5)
  },
  {
    _id: 'mem_donor_10',
    userId: null,
    name: 'Santhush Wickramaratne',
    bloodType: 'A+',
    district: 'Kurunegala',
    phone: '0710123456',
    lastDonationDate: getPastDate(5),
    createdAt: getPastDate(5)
  },
  {
    _id: 'mem_donor_11',
    userId: null,
    name: 'Anuradha Senanayake',
    bloodType: 'B+',
    district: 'Anuradhapura',
    phone: '0751234567',
    lastDonationDate: getPastDate(7),
    createdAt: getPastDate(7)
  },
  {
    _id: 'mem_donor_12',
    userId: null,
    name: 'Lakshan Silva',
    bloodType: 'O+',
    district: 'Colombo',
    phone: '0762345678',
    lastDonationDate: getPastDate(2.5),
    createdAt: getPastDate(2.5)
  },
  {
    _id: 'mem_donor_13',
    userId: null,
    name: 'Niroshani Kumar',
    bloodType: 'A+',
    district: 'Jaffna',
    phone: '0783456789',
    lastDonationDate: getPastDate(10),
    createdAt: getPastDate(10)
  },
  {
    _id: 'mem_donor_14',
    userId: null,
    name: 'Subashini Kanagaratnam',
    bloodType: 'O-',
    district: 'Kilinochchi',
    phone: '0704567890',
    lastDonationDate: getPastDate(4.5),
    createdAt: getPastDate(4.5)
  },
  {
    _id: 'mem_donor_15',
    userId: null,
    name: 'Buddhika Rathnayake',
    bloodType: 'B-',
    district: 'Kandy',
    phone: '0725678901',
    lastDonationDate: getPastDate(1),
    createdAt: getPastDate(1)
  }
];

let inMemoryRequests = [
  {
    _id: 'mem_req_1',
    requesterId: 'user_req_1',
    requestType: 'Patient / family requirement',
    patientHospital: 'Jaffna Teaching Hospital - ICU Bed 4',
    bloodType: 'O-',
    unitsRequired: 2,
    urgency: 'Critical',
    district: 'Jaffna',
    contactPerson: 'Dr. S. Kanthasamy',
    contactPhone: '0778901234',
    requesterRole: 'Medical Officer',
    status: 'Active',
    expiresAt: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString(),
    createdAt: new Date(Date.now() - 1000 * 60 * 18).toISOString(),
    updatedAt: new Date(Date.now() - 1000 * 60 * 18).toISOString()
  },
  {
    _id: 'mem_req_2',
    requesterId: null,
    requestType: 'Patient / family requirement',
    patientHospital: 'Kilinochchi District General Hospital',
    bloodType: 'A+',
    unitsRequired: 1,
    urgency: 'Critical',
    district: 'Kilinochchi',
    contactPerson: 'Nimali Ratnayake',
    contactPhone: '0719012345',
    requesterRole: 'Patient Family Member',
    status: 'Active',
    expiresAt: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000).toISOString(),
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 4).toISOString(),
    updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 4).toISOString()
  },
  {
    _id: 'mem_req_3',
    requesterId: 'user_hosp_1',
    requestType: 'Hospital requirement',
    patientHospital: 'National Hospital Colombo - Emergency Ward 2',
    bloodType: 'B+',
    unitsRequired: 3,
    urgency: 'Urgent',
    district: 'Colombo',
    contactPerson: 'Sister Perera',
    contactPhone: '0750123456',
    requesterRole: 'Hospital Representative',
    status: 'Active',
    expiresAt: new Date(Date.now() + 6 * 24 * 60 * 60 * 1000).toISOString(),
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 6).toISOString(),
    updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 6).toISOString()
  },
  {
    _id: 'mem_req_4',
    requesterId: null,
    requestType: 'Patient / family requirement',
    patientHospital: 'Tellippalai Cancer Hospital',
    bloodType: 'AB-',
    unitsRequired: 2,
    urgency: 'Urgent',
    district: 'Jaffna',
    contactPerson: 'V. Ramanathan',
    contactPhone: '0761234567',
    requesterRole: 'Voluntary Coordinator',
    status: 'Active',
    expiresAt: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString(),
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 12).toISOString(),
    updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 12).toISOString()
  },
  {
    _id: 'mem_req_5',
    requesterId: null,
    requestType: 'Patient / family requirement',
    patientHospital: 'Kandy General Hospital - Maternity Ward',
    bloodType: 'O+',
    unitsRequired: 1,
    urgency: 'Standard',
    district: 'Kandy',
    contactPerson: 'Bandara Herath',
    contactPhone: '0782345678',
    requesterRole: 'Patient Family Member',
    status: 'Active',
    expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
    updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString()
  },
  {
    _id: 'mem_req_6',
    requesterId: null,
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
    fulfilledAt: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString(),
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 48).toISOString(),
    updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString()
  }
];

let inMemoryAuditLogs = [
  {
    _id: 'log_1',
    actorId: 'user_admin_1',
    actorName: 'System Admin',
    actorRole: 'Admin',
    action: 'USER_REGISTERED',
    resourceType: 'User',
    resourceId: 'user_donor_1',
    metadata: { role: 'Donor' },
    timestamp: getPastDate(6)
  },
  {
    _id: 'log_2',
    actorId: 'user_hosp_1',
    actorName: 'Dr. Nimali Ratnayake',
    actorRole: 'HospitalStaff',
    action: 'REQUEST_STATUS_UPDATED',
    resourceType: 'Request',
    resourceId: 'mem_req_6',
    metadata: { newStatus: 'Fulfilled' },
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString()
  }
];

let inMemoryNotifications = [
  {
    _id: 'notif_1',
    userId: 'user_donor_1',
    type: 'CRITICAL_REQUEST',
    title: 'Critical O- Request in Jaffna',
    message: 'Jaffna Teaching Hospital requires urgent O- blood for ICU bed 4.',
    read: false,
    createdAt: new Date(Date.now() - 1000 * 60 * 18).toISOString()
  },
  {
    _id: 'notif_2',
    userId: 'user_donor_1',
    type: 'PROFILE_UPDATE',
    title: 'Donor Profile Registered',
    message: 'Your voluntary donor profile is active for donor discovery.',
    read: true,
    createdAt: getPastDate(1)
  }
];

// Helper Store Accessors
const getUsers = () => inMemoryUsers.map(u => ({ ...u, passwordHash: undefined }));
const getUserByEmail = (email) => inMemoryUsers.find(u => u.email.toLowerCase() === email.toLowerCase());
const getUserById = (id) => inMemoryUsers.find(u => u._id.toString() === id.toString());

const addUser = (userData) => {
  const newUser = {
    _id: `user_${Date.now()}`,
    ...userData,
    status: userData.status || 'Active',
    createdAt: new Date().toISOString()
  };
  inMemoryUsers.unshift(newUser);
  return newUser;
};

const updateUser = (id, fields) => {
  const user = inMemoryUsers.find(u => u._id.toString() === id.toString());
  if (user) {
    Object.assign(user, fields);
    return { ...user, passwordHash: undefined };
  }
  return null;
};

const getDonors = (filter = {}) => {
  let result = [...inMemoryDonors];
  if (filter.bloodType && filter.bloodType !== 'All') {
    result = result.filter(d => d.bloodType === filter.bloodType);
  }
  if (filter.district && filter.district !== 'All') {
    result = result.filter(d => d.district === filter.district);
  }
  result.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  return result;
};

const getDonorByUserId = (userId) => inMemoryDonors.find(d => d.userId && d.userId.toString() === userId.toString());

const addDonor = (donorData) => {
  const newDonor = {
    _id: `mem_donor_${Date.now()}`,
    ...donorData,
    createdAt: new Date().toISOString()
  };
  inMemoryDonors.unshift(newDonor);
  return newDonor;
};

const updateDonorByUserId = (userId, fields) => {
  let donor = inMemoryDonors.find(d => d.userId && d.userId.toString() === userId.toString());
  if (donor) {
    Object.assign(donor, fields);
  } else {
    donor = {
      _id: `mem_donor_${Date.now()}`,
      userId,
      ...fields,
      createdAt: new Date().toISOString()
    };
    inMemoryDonors.unshift(donor);
  }
  return donor;
};

const getRequests = (filter = {}) => {
  let result = [...inMemoryRequests];
  if (filter.status && filter.status !== 'All') {
    result = result.filter(r => r.status === filter.status);
  }
  if (filter.bloodType && filter.bloodType !== 'All') {
    result = result.filter(r => r.bloodType === filter.bloodType);
  }
  if (filter.district && filter.district !== 'All') {
    result = result.filter(r => r.district === filter.district);
  }
  if (filter.requestType && filter.requestType !== 'All') {
    result = result.filter(r => r.requestType === filter.requestType);
  }
  return result;
};

const getRequestById = (id) => inMemoryRequests.find(r => r._id.toString() === id.toString());

const getRequestsByRequesterId = (requesterId) =>
  inMemoryRequests.filter(r => r.requesterId && r.requesterId.toString() === requesterId.toString());

const addRequest = (requestData) => {
  const newRequest = {
    _id: `mem_req_${Date.now()}`,
    ...requestData,
    unitsRequired: requestData.unitsRequired || 1,
    requestType: requestData.requestType || 'Patient / family requirement',
    urgency: requestData.urgency || 'Standard',
    status: 'Active',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  inMemoryRequests.unshift(newRequest);
  return newRequest;
};

const updateRequestStatus = (id, { status, fulfilledAt, cancelledAt }) => {
  const req = inMemoryRequests.find(r => r._id.toString() === id.toString());
  if (req) {
    req.status = status;
    req.updatedAt = new Date().toISOString();
    if (fulfilledAt) req.fulfilledAt = fulfilledAt.toISOString();
    if (cancelledAt) req.cancelledAt = cancelledAt.toISOString();
    return req;
  }
  return null;
};

const getAuditLogs = () => [...inMemoryAuditLogs];

const addAuditLog = (logData) => {
  const newLog = {
    _id: `log_${Date.now()}`,
    ...logData,
    timestamp: logData.timestamp ? logData.timestamp.toISOString() : new Date().toISOString()
  };
  inMemoryAuditLogs.unshift(newLog);
  return newLog;
};

const getNotifications = (userId) => inMemoryNotifications.filter(n => n.userId.toString() === userId.toString());

const markNotificationRead = (userId, id) => {
  const notif = inMemoryNotifications.find(n => n.userId.toString() === userId.toString() && n._id.toString() === id.toString());
  if (notif) notif.read = true;
  return notif;
};

module.exports = {
  getUsers,
  getUserByEmail,
  getUserById,
  addUser,
  updateUser,
  getDonors,
  getDonorByUserId,
  addDonor,
  updateDonorByUserId,
  getRequests,
  getRequestById,
  getRequestsByRequesterId,
  addRequest,
  updateRequestStatus,
  getAuditLogs,
  addAuditLog,
  getNotifications,
  markNotificationRead
};
