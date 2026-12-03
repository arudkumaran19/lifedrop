const User = require('../models/User');
const Donor = require('../models/Donor');
const Request = require('../models/Request');
const inMemoryStore = require('../config/inMemoryStore');

const DISTRICT_LIST = [
  'Jaffna', 'Kilinochchi', 'Mannar', 'Mullaitivu', 'Vavuniya',
  'Colombo', 'Gampaha', 'Kalutara', 'Kandy', 'Matale', 'Nuwara Eliya',
  'Galle', 'Matara', 'Hambantota', 'Kurunegala', 'Puttalam',
  'Anuradhapura', 'Polonnaruwa', 'Badulla', 'Moneragala',
  'Ratnapura', 'Kegalle', 'Batticaloa', 'Ampara', 'Trincomalee'
];

const BLOOD_TYPE_LIST = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

async function getAdminAnalytics() {
  let users = [];
  let donors = [];
  let requests = [];

  if (global.isMongoConnected) {
    users = await User.find({}).lean();
    donors = await Donor.find({}).lean();
    requests = await Request.find({}).lean();
  } else {
    users = inMemoryStore.getUsers();
    donors = inMemoryStore.getDonors();
    requests = inMemoryStore.getRequests();
  }

  // Users Breakdown
  const totalUsers = users.length;
  const donorUsersCount = users.filter(u => u.role === 'Donor').length;
  const requesterUsersCount = users.filter(u => u.role === 'Requester').length;
  const hospitalStaffCount = users.filter(u => u.role === 'HospitalStaff').length;
  const adminUsersCount = users.filter(u => u.role === 'Admin').length;

  // Donors Stats
  const totalDonors = donors.length;

  // Requests Stats & Statuses
  const totalRequests = requests.length;
  const activeRequests = requests.filter(r => r.status === 'Active');
  const activeCount = activeRequests.length;
  const criticalCount = activeRequests.filter(r => r.urgency === 'Critical').length;
  const urgentCount = activeRequests.filter(r => r.urgency === 'Urgent').length;
  const standardCount = activeRequests.filter(r => r.urgency === 'Standard' || r.urgency === 'Normal').length;
  const fulfilledCount = requests.filter(r => r.status === 'Fulfilled').length;
  const cancelledCount = requests.filter(r => r.status === 'Cancelled').length;
  const expiredCount = requests.filter(r => r.status === 'Expired').length;

  // Request Types Breakdown
  const hospitalRequestsCount = requests.filter(r => r.requestType === 'Hospital requirement').length;
  const patientRequestsCount = requests.filter(r => r.requestType === 'Patient / family requirement' || !r.requestType).length;

  // Total Requested Units
  const totalUnitsRequested = requests.reduce((sum, r) => sum + (r.unitsRequired || 1), 0);

  // Blood Type Analytics
  const donorsByBloodType = {};
  const requestsByBloodType = {};
  BLOOD_TYPE_LIST.forEach(bt => {
    donorsByBloodType[bt] = donors.filter(d => d.bloodType === bt).length;
    requestsByBloodType[bt] = requests.filter(r => r.bloodType === bt).length;
  });

  // District Analytics & Potential Donor Coverage Gap
  const donorsByDistrict = {};
  const requestsByDistrict = {};
  const criticalByDistrict = {};
  const potentialDonorCoverageGap = [];

  DISTRICT_LIST.forEach(district => {
    const distDonors = donors.filter(d => d.district === district).length;
    const distRequests = activeRequests.filter(r => r.district === district).length;
    const distCritical = activeRequests.filter(r => r.district === district && r.urgency === 'Critical').length;

    donorsByDistrict[district] = distDonors;
    requestsByDistrict[district] = distRequests;
    criticalByDistrict[district] = distCritical;

    if (distDonors > 0 || distRequests > 0) {
      potentialDonorCoverageGap.push({
        district,
        donorsCount: distDonors,
        activeRequestsCount: distRequests,
        criticalRequestsCount: distCritical,
        coverageGap: distDonors - distRequests
      });
    }
  });

  potentialDonorCoverageGap.sort((a, b) => a.coverageGap - b.coverageGap);

  // Regional Need Insight (Historical benchmark data explicitly labeled)
  const regionalContext = {
    sourceYear: 2023,
    disclaimer: "Historical regional collection benchmark data (Not live blood-bank stock)",
    jaffnaCollections2023: 14013,
    kilinochchiCollections2023: 1332,
    nationalTotalCollected2023: 466061,
    nationalDemand2023: 450000
  };

  return {
    kpis: {
      totalUsers,
      donorUsersCount,
      requesterUsersCount,
      hospitalStaffCount,
      adminUsersCount,
      totalDonors,
      totalRequests,
      activeCount,
      criticalCount,
      urgentCount,
      standardCount,
      fulfilledCount,
      cancelledCount,
      expiredCount,
      hospitalRequestsCount,
      patientRequestsCount,
      totalUnitsRequested
    },
    bloodTypeAnalytics: {
      donorsByBloodType,
      requestsByBloodType
    },
    districtAnalytics: {
      donorsByDistrict,
      requestsByDistrict,
      criticalByDistrict
    },
    potentialDonorCoverageGap,
    regionalContext,
    lastUpdated: new Date().toISOString()
  };
}

async function getHospitalAnalytics(hospitalName = '') {
  let donors = [];
  let requests = [];

  if (global.isMongoConnected) {
    donors = await Donor.find({}).lean();
    requests = await Request.find({}).lean();
  } else {
    donors = inMemoryStore.getDonors();
    requests = inMemoryStore.getRequests();
  }

  let hospitalRequests = requests;
  if (hospitalName) {
    hospitalRequests = requests.filter(r => 
      r.patientHospital.toLowerCase().includes(hospitalName.toLowerCase())
    );
  }

  const activeRequests = hospitalRequests.filter(r => r.status === 'Active');
  const activeCount = activeRequests.length;
  const criticalCount = activeRequests.filter(r => r.urgency === 'Critical').length;
  const urgentCount = activeRequests.filter(r => r.urgency === 'Urgent').length;
  const fulfilledCount = hospitalRequests.filter(r => r.status === 'Fulfilled').length;
  const cancelledCount = hospitalRequests.filter(r => r.status === 'Cancelled').length;

  const activeBloodTypes = [...new Set(activeRequests.map(r => r.bloodType))];
  const activeDistricts = [...new Set(activeRequests.map(r => r.district))];
  const potentialDonorsFound = donors.filter(d => 
    activeBloodTypes.includes(d.bloodType) && activeDistricts.includes(d.district)
  ).length;

  return {
    kpis: {
      totalHospitalRequests: hospitalRequests.length,
      activeCount,
      criticalCount,
      urgentCount,
      fulfilledCount,
      cancelledCount,
      potentialDonorsFound
    },
    activeRequests: activeRequests.slice(0, 10),
    lastUpdated: new Date().toISOString()
  };
}

module.exports = {
  getAdminAnalytics,
  getHospitalAnalytics
};
