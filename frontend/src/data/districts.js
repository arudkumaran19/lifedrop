export const SRI_LANKAN_DISTRICTS = [
  'Ampara',
  'Anuradhapura',
  'Badulla',
  'Batticaloa',
  'Colombo',
  'Galle',
  'Gampaha',
  'Hambantota',
  'Jaffna',
  'Kalutara',
  'Kandy',
  'Kegalle',
  'Kilinochchi',
  'Kurunegala',
  'Mannar',
  'Matale',
  'Matara',
  'Monaragala',
  'Mullaitivu',
  'Nuwara Eliya',
  'Polonnaruwa',
  'Puttalam',
  'Ratnapura',
  'Trincomalee',
  'Vavuniya'
];

export const CRITICAL_DISTRICTS_DATA = [
  {
    name: 'Jaffna',
    status: 'High Deficit',
    urgencyLevel: 'high',
    donationGapPct: 42,
    neededBloodTypes: ['O-', 'B-', 'A-'],
    monthlyNeedUnits: 1200,
    currentStockPct: 38,
    description: 'Northern Province hospital network faces recurring shortages for emergency surgery and thalassaemia care.'
  },
  {
    name: 'Kilinochchi',
    status: 'Severe Deficit',
    urgencyLevel: 'critical',
    donationGapPct: 58,
    neededBloodTypes: ['O-', 'O+', 'AB-'],
    monthlyNeedUnits: 650,
    currentStockPct: 24,
    description: 'District General Hospital relies heavily on external drives. Immediate voluntary registrants needed.'
  },
  {
    name: 'Mullaitivu',
    status: 'High Deficit',
    urgencyLevel: 'high',
    donationGapPct: 37,
    neededBloodTypes: ['B+', 'O-', 'A+'],
    monthlyNeedUnits: 480,
    currentStockPct: 41,
    description: 'Rural healthcare centers require dedicated blood banking infrastructure and regional donor linkage.'
  },
  {
    name: 'Mannar',
    status: 'Moderate Deficit',
    urgencyLevel: 'medium',
    donationGapPct: 29,
    neededBloodTypes: ['A-', 'B-', 'O+'],
    monthlyNeedUnits: 520,
    currentStockPct: 55,
    description: 'Island and mainland clinics require steady scheduled donor supply to maintain emergency reserves.'
  }
];
