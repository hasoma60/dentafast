import type {
  Patient,
  Provider,
  Appointment,
  Treatment,
  Procedure,
  Invoice,
  Payment,
  DashboardStats,
  Activity,
  TreatmentPlan,
  ToothCondition,
} from '../types';

// Helper to generate IDs
const generateId = () => Math.random().toString(36).substring(2, 11);

// Providers
export const providers: Provider[] = [
  {
    id: 'prov-1',
    userId: 'user-1',
    firstName: 'Michael',
    lastName: 'Smith',
    title: 'Dr.',
    specialty: 'General Dentistry',
    email: 'dr.smith@dentafast.com',
    phone: '(555) 123-4567',
    color: '#3b82f6',
    isActive: true,
  },
  {
    id: 'prov-2',
    userId: 'user-2',
    firstName: 'Sarah',
    lastName: 'Johnson',
    title: 'Dr.',
    specialty: 'Orthodontics',
    email: 'dr.johnson@dentafast.com',
    phone: '(555) 234-5678',
    color: '#8b5cf6',
    isActive: true,
  },
  {
    id: 'prov-3',
    userId: 'user-3',
    firstName: 'Maria',
    lastName: 'Garcia',
    title: '',
    specialty: 'Dental Hygienist',
    email: 'maria.g@dentafast.com',
    phone: '(555) 345-6789',
    color: '#10b981',
    isActive: true,
  },
];

// Procedures
export const procedures: Procedure[] = [
  { id: 'proc-1', code: 'D0120', name: 'Periodic Oral Evaluation', category: 'Diagnostic', defaultFee: 65, duration: 15 },
  { id: 'proc-2', code: 'D0150', name: 'Comprehensive Oral Evaluation', category: 'Diagnostic', defaultFee: 95, duration: 30 },
  { id: 'proc-3', code: 'D0210', name: 'Full Mouth X-rays', category: 'Diagnostic', defaultFee: 150, duration: 20 },
  { id: 'proc-4', code: 'D0220', name: 'Periapical X-ray', category: 'Diagnostic', defaultFee: 35, duration: 10 },
  { id: 'proc-5', code: 'D1110', name: 'Adult Prophylaxis (Cleaning)', category: 'Preventive', defaultFee: 120, duration: 45 },
  { id: 'proc-6', code: 'D1120', name: 'Child Prophylaxis', category: 'Preventive', defaultFee: 85, duration: 30 },
  { id: 'proc-7', code: 'D1206', name: 'Fluoride Treatment', category: 'Preventive', defaultFee: 45, duration: 10 },
  { id: 'proc-8', code: 'D2150', name: 'Amalgam Filling - 2 Surface', category: 'Restorative', defaultFee: 185, duration: 45 },
  { id: 'proc-9', code: 'D2330', name: 'Composite Filling - 1 Surface', category: 'Restorative', defaultFee: 165, duration: 30 },
  { id: 'proc-10', code: 'D2740', name: 'Porcelain Crown', category: 'Restorative', defaultFee: 1250, duration: 90 },
  { id: 'proc-11', code: 'D3310', name: 'Root Canal - Anterior', category: 'Endodontics', defaultFee: 850, duration: 90 },
  { id: 'proc-12', code: 'D7140', name: 'Extraction - Simple', category: 'Oral Surgery', defaultFee: 195, duration: 30 },
  { id: 'proc-13', code: 'D7210', name: 'Extraction - Surgical', category: 'Oral Surgery', defaultFee: 350, duration: 60 },
];

// Patients
export const patients: Patient[] = [
  {
    id: 'pat-1',
    patientNumber: 'P-10001',
    firstName: 'John',
    lastName: 'Anderson',
    dateOfBirth: '1985-03-15',
    gender: 'male',
    email: 'john.anderson@email.com',
    phone: '(555) 111-2222',
    address: {
      street: '123 Main Street',
      city: 'Springfield',
      state: 'IL',
      zipCode: '62701',
      country: 'USA',
    },
    emergencyContact: {
      name: 'Mary Anderson',
      relationship: 'Spouse',
      phone: '(555) 111-2223',
    },
    medicalHistory: {
      allergies: ['Penicillin'],
      medications: ['Lisinopril 10mg'],
      conditions: ['Hypertension'],
    },
    insurance: {
      provider: 'Delta Dental',
      policyNumber: 'DD123456789',
      groupNumber: 'GRP001',
      subscriberName: 'John Anderson',
      subscriberDob: '1985-03-15',
      relationship: 'self',
    },
    createdAt: '2023-01-15T10:00:00Z',
    updatedAt: '2024-12-20T14:30:00Z',
    lastVisit: '2024-12-20T14:30:00Z',
    balance: 150,
    status: 'active',
  },
  {
    id: 'pat-2',
    patientNumber: 'P-10002',
    firstName: 'Emily',
    lastName: 'Chen',
    dateOfBirth: '1992-07-22',
    gender: 'female',
    email: 'emily.chen@email.com',
    phone: '(555) 222-3333',
    address: {
      street: '456 Oak Avenue',
      city: 'Springfield',
      state: 'IL',
      zipCode: '62702',
      country: 'USA',
    },
    emergencyContact: {
      name: 'David Chen',
      relationship: 'Father',
      phone: '(555) 222-3334',
    },
    medicalHistory: {
      allergies: [],
      medications: [],
      conditions: [],
    },
    createdAt: '2023-03-20T09:00:00Z',
    updatedAt: '2024-11-15T11:00:00Z',
    lastVisit: '2024-11-15T11:00:00Z',
    balance: 0,
    status: 'active',
  },
  {
    id: 'pat-3',
    patientNumber: 'P-10003',
    firstName: 'Robert',
    lastName: 'Williams',
    dateOfBirth: '1978-11-08',
    gender: 'male',
    email: 'r.williams@email.com',
    phone: '(555) 333-4444',
    address: {
      street: '789 Pine Road',
      city: 'Springfield',
      state: 'IL',
      zipCode: '62703',
      country: 'USA',
    },
    emergencyContact: {
      name: 'Susan Williams',
      relationship: 'Spouse',
      phone: '(555) 333-4445',
    },
    medicalHistory: {
      allergies: ['Latex', 'Codeine'],
      medications: ['Metformin 500mg', 'Atorvastatin 20mg'],
      conditions: ['Type 2 Diabetes', 'High Cholesterol'],
    },
    insurance: {
      provider: 'Cigna Dental',
      policyNumber: 'CIG987654321',
      subscriberName: 'Robert Williams',
      subscriberDob: '1978-11-08',
      relationship: 'self',
    },
    createdAt: '2022-06-10T14:00:00Z',
    updatedAt: '2024-12-18T16:00:00Z',
    lastVisit: '2024-12-18T16:00:00Z',
    balance: 450,
    status: 'active',
  },
  {
    id: 'pat-4',
    patientNumber: 'P-10004',
    firstName: 'Sofia',
    lastName: 'Martinez',
    dateOfBirth: '2015-04-12',
    gender: 'female',
    email: 'martinez.family@email.com',
    phone: '(555) 444-5555',
    address: {
      street: '321 Elm Street',
      city: 'Springfield',
      state: 'IL',
      zipCode: '62704',
      country: 'USA',
    },
    emergencyContact: {
      name: 'Carlos Martinez',
      relationship: 'Father',
      phone: '(555) 444-5556',
    },
    medicalHistory: {
      allergies: [],
      medications: [],
      conditions: [],
    },
    createdAt: '2023-08-01T10:00:00Z',
    updatedAt: '2024-10-05T09:00:00Z',
    lastVisit: '2024-10-05T09:00:00Z',
    balance: 0,
    status: 'active',
  },
  {
    id: 'pat-5',
    patientNumber: 'P-10005',
    firstName: 'James',
    lastName: 'Thompson',
    dateOfBirth: '1965-09-30',
    gender: 'male',
    email: 'jthompson@email.com',
    phone: '(555) 555-6666',
    address: {
      street: '567 Maple Lane',
      city: 'Springfield',
      state: 'IL',
      zipCode: '62705',
      country: 'USA',
    },
    emergencyContact: {
      name: 'Linda Thompson',
      relationship: 'Spouse',
      phone: '(555) 555-6667',
    },
    medicalHistory: {
      allergies: ['Sulfa drugs'],
      medications: ['Amlodipine 5mg', 'Aspirin 81mg'],
      conditions: ['Heart Disease', 'Hypertension'],
      notes: 'Requires antibiotic premedication before dental procedures',
    },
    insurance: {
      provider: 'Aetna Dental',
      policyNumber: 'AET456789012',
      groupNumber: 'GRP002',
      subscriberName: 'James Thompson',
      subscriberDob: '1965-09-30',
      relationship: 'self',
    },
    createdAt: '2021-02-14T11:00:00Z',
    updatedAt: '2024-12-22T10:00:00Z',
    lastVisit: '2024-12-22T10:00:00Z',
    balance: 0,
    status: 'active',
  },
  {
    id: 'pat-6',
    patientNumber: 'P-10006',
    firstName: 'Amanda',
    lastName: 'Davis',
    dateOfBirth: '1990-01-25',
    gender: 'female',
    email: 'amanda.davis@email.com',
    phone: '(555) 666-7777',
    address: {
      street: '890 Cedar Court',
      city: 'Springfield',
      state: 'IL',
      zipCode: '62706',
      country: 'USA',
    },
    emergencyContact: {
      name: 'Michael Davis',
      relationship: 'Brother',
      phone: '(555) 666-7778',
    },
    medicalHistory: {
      allergies: [],
      medications: ['Birth Control'],
      conditions: [],
    },
    createdAt: '2024-01-10T09:00:00Z',
    updatedAt: '2024-12-01T14:00:00Z',
    lastVisit: '2024-12-01T14:00:00Z',
    balance: 85,
    status: 'active',
  },
  {
    id: 'pat-7',
    patientNumber: 'P-10007',
    firstName: 'William',
    lastName: 'Brown',
    dateOfBirth: '1955-12-03',
    gender: 'male',
    email: 'wbrown55@email.com',
    phone: '(555) 777-8888',
    address: {
      street: '234 Birch Boulevard',
      city: 'Springfield',
      state: 'IL',
      zipCode: '62707',
      country: 'USA',
    },
    emergencyContact: {
      name: 'Patricia Brown',
      relationship: 'Spouse',
      phone: '(555) 777-8889',
    },
    medicalHistory: {
      allergies: ['Ibuprofen'],
      medications: ['Warfarin 5mg', 'Omeprazole 20mg'],
      conditions: ['Atrial Fibrillation', 'GERD'],
      notes: 'On blood thinners - check INR before extractions',
    },
    insurance: {
      provider: 'Medicare Dental',
      policyNumber: 'MED789012345',
      subscriberName: 'William Brown',
      subscriberDob: '1955-12-03',
      relationship: 'self',
    },
    createdAt: '2020-05-20T10:00:00Z',
    updatedAt: '2024-11-28T15:00:00Z',
    lastVisit: '2024-11-28T15:00:00Z',
    balance: 275,
    status: 'active',
  },
  {
    id: 'pat-8',
    patientNumber: 'P-10008',
    firstName: 'Jessica',
    lastName: 'Wilson',
    dateOfBirth: '1988-06-17',
    gender: 'female',
    email: 'jwilson88@email.com',
    phone: '(555) 888-9999',
    address: {
      street: '456 Spruce Street',
      city: 'Springfield',
      state: 'IL',
      zipCode: '62708',
      country: 'USA',
    },
    emergencyContact: {
      name: 'Thomas Wilson',
      relationship: 'Husband',
      phone: '(555) 888-9990',
    },
    medicalHistory: {
      allergies: [],
      medications: [],
      conditions: ['Pregnant - 2nd trimester'],
      notes: 'Currently pregnant - avoid X-rays unless emergency',
    },
    createdAt: '2023-11-05T11:00:00Z',
    updatedAt: '2024-12-15T13:00:00Z',
    lastVisit: '2024-12-15T13:00:00Z',
    balance: 0,
    status: 'active',
  },
];

// Generate today's date helpers
const today = new Date();
const formatDate = (date: Date) => date.toISOString();
const addHours = (date: Date, hours: number) => new Date(date.getTime() + hours * 60 * 60 * 1000);
const addDays = (date: Date, days: number) => new Date(date.getTime() + days * 24 * 60 * 60 * 1000);

// Set base time to 8:00 AM today
const baseTime = new Date(today.getFullYear(), today.getMonth(), today.getDate(), 8, 0, 0);

// Appointments
export const appointments: Appointment[] = [
  {
    id: 'apt-1',
    patientId: 'pat-1',
    patient: patients[0],
    providerId: 'prov-1',
    provider: providers[0],
    startTime: formatDate(addHours(baseTime, 1)),
    endTime: formatDate(addHours(baseTime, 1.75)),
    type: 'cleaning',
    status: 'confirmed',
    reason: 'Regular 6-month cleaning',
    createdAt: formatDate(addDays(today, -7)),
    updatedAt: formatDate(addDays(today, -1)),
  },
  {
    id: 'apt-2',
    patientId: 'pat-2',
    patient: patients[1],
    providerId: 'prov-3',
    provider: providers[2],
    startTime: formatDate(addHours(baseTime, 2)),
    endTime: formatDate(addHours(baseTime, 2.5)),
    type: 'checkup',
    status: 'checked_in',
    createdAt: formatDate(addDays(today, -14)),
    updatedAt: formatDate(today),
  },
  {
    id: 'apt-3',
    patientId: 'pat-3',
    patient: patients[2],
    providerId: 'prov-1',
    provider: providers[0],
    startTime: formatDate(addHours(baseTime, 3)),
    endTime: formatDate(addHours(baseTime, 4)),
    type: 'crown',
    status: 'scheduled',
    reason: 'Crown prep for tooth #19',
    notes: 'Patient has diabetes - monitor healing',
    createdAt: formatDate(addDays(today, -10)),
    updatedAt: formatDate(addDays(today, -10)),
  },
  {
    id: 'apt-4',
    patientId: 'pat-5',
    patient: patients[4],
    providerId: 'prov-2',
    provider: providers[1],
    startTime: formatDate(addHours(baseTime, 4)),
    endTime: formatDate(addHours(baseTime, 5)),
    type: 'root_canal',
    status: 'scheduled',
    reason: 'Root canal treatment - tooth #14',
    notes: 'Patient requires antibiotic premedication',
    createdAt: formatDate(addDays(today, -5)),
    updatedAt: formatDate(addDays(today, -5)),
  },
  {
    id: 'apt-5',
    patientId: 'pat-6',
    patient: patients[5],
    providerId: 'prov-3',
    provider: providers[2],
    startTime: formatDate(addHours(baseTime, 5)),
    endTime: formatDate(addHours(baseTime, 5.75)),
    type: 'cleaning',
    status: 'scheduled',
    createdAt: formatDate(addDays(today, -3)),
    updatedAt: formatDate(addDays(today, -3)),
  },
  {
    id: 'apt-6',
    patientId: 'pat-4',
    patient: patients[3],
    providerId: 'prov-1',
    provider: providers[0],
    startTime: formatDate(addHours(baseTime, 6)),
    endTime: formatDate(addHours(baseTime, 6.5)),
    type: 'checkup',
    status: 'scheduled',
    reason: 'Pediatric checkup',
    createdAt: formatDate(addDays(today, -2)),
    updatedAt: formatDate(addDays(today, -2)),
  },
  // Past appointments
  {
    id: 'apt-7',
    patientId: 'pat-1',
    patient: patients[0],
    providerId: 'prov-1',
    provider: providers[0],
    startTime: formatDate(addDays(addHours(baseTime, 2), -30)),
    endTime: formatDate(addDays(addHours(baseTime, 3), -30)),
    type: 'filling',
    status: 'completed',
    reason: 'Filling tooth #18',
    createdAt: formatDate(addDays(today, -45)),
    updatedAt: formatDate(addDays(today, -30)),
  },
  // Future appointments
  {
    id: 'apt-8',
    patientId: 'pat-7',
    patient: patients[6],
    providerId: 'prov-1',
    provider: providers[0],
    startTime: formatDate(addDays(addHours(baseTime, 3), 1)),
    endTime: formatDate(addDays(addHours(baseTime, 4), 1)),
    type: 'extraction',
    status: 'confirmed',
    reason: 'Surgical extraction - wisdom tooth',
    notes: 'Patient on Warfarin - coordinate with physician',
    createdAt: formatDate(addDays(today, -7)),
    updatedAt: formatDate(addDays(today, -2)),
  },
  {
    id: 'apt-9',
    patientId: 'pat-8',
    patient: patients[7],
    providerId: 'prov-3',
    provider: providers[2],
    startTime: formatDate(addDays(addHours(baseTime, 2), 2)),
    endTime: formatDate(addDays(addHours(baseTime, 2.75), 2)),
    type: 'cleaning',
    status: 'scheduled',
    notes: 'Pregnant patient - no X-rays',
    createdAt: formatDate(addDays(today, -5)),
    updatedAt: formatDate(addDays(today, -5)),
  },
];

// Treatments
export const treatments: Treatment[] = [
  {
    id: 'trt-1',
    patientId: 'pat-1',
    appointmentId: 'apt-7',
    providerId: 'prov-1',
    procedureId: 'proc-9',
    procedure: procedures[8],
    toothNumber: 18,
    surface: 'MO',
    status: 'completed',
    fee: 165,
    createdAt: formatDate(addDays(today, -30)),
    completedAt: formatDate(addDays(today, -30)),
  },
  {
    id: 'trt-2',
    patientId: 'pat-3',
    providerId: 'prov-1',
    procedureId: 'proc-10',
    procedure: procedures[9],
    toothNumber: 19,
    status: 'planned',
    fee: 1250,
    createdAt: formatDate(addDays(today, -15)),
  },
  {
    id: 'trt-3',
    patientId: 'pat-5',
    providerId: 'prov-2',
    procedureId: 'proc-11',
    procedure: procedures[10],
    toothNumber: 14,
    status: 'planned',
    fee: 850,
    createdAt: formatDate(addDays(today, -10)),
  },
];

// Invoices
export const invoices: Invoice[] = [
  {
    id: 'inv-1',
    invoiceNumber: 'INV-2024-001',
    patientId: 'pat-1',
    patient: patients[0],
    items: [
      { id: 'item-1', description: 'Composite Filling - 1 Surface (#18)', procedureCode: 'D2330', quantity: 1, unitPrice: 165, total: 165 },
      { id: 'item-2', description: 'Periodic Oral Evaluation', procedureCode: 'D0120', quantity: 1, unitPrice: 65, total: 65 },
    ],
    subtotal: 230,
    tax: 0,
    discount: 0,
    total: 230,
    amountPaid: 80,
    balance: 150,
    status: 'partial',
    dueDate: formatDate(addDays(today, 15)),
    createdAt: formatDate(addDays(today, -30)),
    updatedAt: formatDate(addDays(today, -25)),
  },
  {
    id: 'inv-2',
    invoiceNumber: 'INV-2024-002',
    patientId: 'pat-3',
    patient: patients[2],
    items: [
      { id: 'item-3', description: 'Comprehensive Oral Evaluation', procedureCode: 'D0150', quantity: 1, unitPrice: 95, total: 95 },
      { id: 'item-4', description: 'Full Mouth X-rays', procedureCode: 'D0210', quantity: 1, unitPrice: 150, total: 150 },
      { id: 'item-5', description: 'Adult Prophylaxis', procedureCode: 'D1110', quantity: 1, unitPrice: 120, total: 120 },
    ],
    subtotal: 365,
    tax: 0,
    discount: 0,
    total: 365,
    amountPaid: 0,
    balance: 365,
    status: 'pending',
    dueDate: formatDate(addDays(today, 30)),
    createdAt: formatDate(addDays(today, -5)),
    updatedAt: formatDate(addDays(today, -5)),
  },
  {
    id: 'inv-3',
    invoiceNumber: 'INV-2024-003',
    patientId: 'pat-2',
    patient: patients[1],
    items: [
      { id: 'item-6', description: 'Adult Prophylaxis', procedureCode: 'D1110', quantity: 1, unitPrice: 120, total: 120 },
      { id: 'item-7', description: 'Fluoride Treatment', procedureCode: 'D1206', quantity: 1, unitPrice: 45, total: 45 },
    ],
    subtotal: 165,
    tax: 0,
    discount: 0,
    total: 165,
    amountPaid: 165,
    balance: 0,
    status: 'paid',
    dueDate: formatDate(addDays(today, -15)),
    createdAt: formatDate(addDays(today, -45)),
    updatedAt: formatDate(addDays(today, -40)),
  },
];

// Payments
export const payments: Payment[] = [
  {
    id: 'pay-1',
    invoiceId: 'inv-1',
    amount: 80,
    method: 'card',
    reference: 'VISA ****4532',
    createdAt: formatDate(addDays(today, -25)),
    createdBy: 'user-4',
  },
  {
    id: 'pay-2',
    invoiceId: 'inv-3',
    amount: 165,
    method: 'insurance',
    reference: 'Delta Dental - Claim #DD789012',
    createdAt: formatDate(addDays(today, -40)),
    createdBy: 'user-4',
  },
];

// Tooth conditions for dental chart
export const toothConditions: ToothCondition[] = [
  { id: 'tc-1', patientId: 'pat-1', toothNumber: 18, condition: 'filling', surface: 'MO', recordedAt: formatDate(addDays(today, -30)), recordedBy: 'prov-1' },
  { id: 'tc-2', patientId: 'pat-1', toothNumber: 3, condition: 'cavity', surface: 'O', recordedAt: formatDate(addDays(today, -30)), recordedBy: 'prov-1' },
  { id: 'tc-3', patientId: 'pat-3', toothNumber: 19, condition: 'crown_needed', recordedAt: formatDate(addDays(today, -15)), recordedBy: 'prov-1' },
  { id: 'tc-4', patientId: 'pat-3', toothNumber: 14, condition: 'root_canal_needed', recordedAt: formatDate(addDays(today, -15)), recordedBy: 'prov-1' },
  { id: 'tc-5', patientId: 'pat-5', toothNumber: 1, condition: 'missing', recordedAt: formatDate(addDays(today, -365)), recordedBy: 'prov-1' },
  { id: 'tc-6', patientId: 'pat-5', toothNumber: 16, condition: 'missing', recordedAt: formatDate(addDays(today, -365)), recordedBy: 'prov-1' },
  { id: 'tc-7', patientId: 'pat-7', toothNumber: 32, condition: 'extraction_needed', recordedAt: formatDate(addDays(today, -14)), recordedBy: 'prov-1' },
];

// Recent activity
export const recentActivity: Activity[] = [
  { id: 'act-1', type: 'payment', message: 'Payment of $80 received from John Anderson', timestamp: formatDate(addDays(today, -1)), userId: 'user-4' },
  { id: 'act-2', type: 'appointment', message: 'Emily Chen checked in for appointment', timestamp: formatDate(addHours(today, -1)), userId: 'user-5' },
  { id: 'act-3', type: 'patient', message: 'New patient Amanda Davis registered', timestamp: formatDate(addDays(today, -2)), userId: 'user-5' },
  { id: 'act-4', type: 'treatment', message: 'Treatment plan created for Robert Williams', timestamp: formatDate(addDays(today, -3)), userId: 'user-1' },
  { id: 'act-5', type: 'appointment', message: 'Appointment scheduled for William Brown', timestamp: formatDate(addDays(today, -4)), userId: 'user-5' },
];

// Dashboard stats
export const getDashboardStats = (): DashboardStats => {
  const todayStart = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  const todayEnd = new Date(todayStart.getTime() + 24 * 60 * 60 * 1000);

  const todayAppointments = appointments.filter(apt => {
    const aptDate = new Date(apt.startTime);
    return aptDate >= todayStart && aptDate < todayEnd;
  });

  const checkedIn = todayAppointments.filter(apt => apt.status === 'checked_in' || apt.status === 'in_progress');

  const pendingPayments = invoices
    .filter(inv => inv.status === 'pending' || inv.status === 'partial')
    .reduce((sum, inv) => sum + inv.balance, 0);

  return {
    todayAppointments: todayAppointments.length,
    checkedInPatients: checkedIn.length,
    pendingPayments,
    todayRevenue: 1250,
    weeklyAppointments: 32,
    monthlyRevenue: 28500,
    newPatientsThisMonth: 5,
    upcomingAppointments: todayAppointments.slice(0, 5),
    recentActivity: recentActivity.slice(0, 5),
  };
};

// Mock API service functions
export const mockApi = {
  // Patients
  getPatients: () => Promise.resolve([...patients]),
  getPatient: (id: string) => Promise.resolve(patients.find(p => p.id === id)),
  searchPatients: (query: string) => {
    const lower = query.toLowerCase();
    return Promise.resolve(
      patients.filter(
        p =>
          p.firstName.toLowerCase().includes(lower) ||
          p.lastName.toLowerCase().includes(lower) ||
          p.phone.includes(query) ||
          p.patientNumber.toLowerCase().includes(lower)
      )
    );
  },

  // Appointments
  getAppointments: () => Promise.resolve([...appointments]),
  getAppointmentsByDate: (date: Date) => {
    const start = new Date(date.getFullYear(), date.getMonth(), date.getDate());
    const end = new Date(start.getTime() + 24 * 60 * 60 * 1000);
    return Promise.resolve(
      appointments.filter(apt => {
        const aptDate = new Date(apt.startTime);
        return aptDate >= start && aptDate < end;
      })
    );
  },
  getPatientAppointments: (patientId: string) =>
    Promise.resolve(appointments.filter(apt => apt.patientId === patientId)),

  // Providers
  getProviders: () => Promise.resolve([...providers]),

  // Procedures
  getProcedures: () => Promise.resolve([...procedures]),

  // Treatments
  getTreatments: () => Promise.resolve([...treatments]),
  getPatientTreatments: (patientId: string) =>
    Promise.resolve(treatments.filter(t => t.patientId === patientId)),

  // Invoices
  getInvoices: () => Promise.resolve([...invoices]),
  getPatientInvoices: (patientId: string) =>
    Promise.resolve(invoices.filter(inv => inv.patientId === patientId)),

  // Dashboard
  getDashboardStats: () => Promise.resolve(getDashboardStats()),

  // Tooth conditions
  getPatientToothConditions: (patientId: string) =>
    Promise.resolve(toothConditions.filter(tc => tc.patientId === patientId)),
};
