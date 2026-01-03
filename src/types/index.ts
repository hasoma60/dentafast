// Patient Types
export interface Patient {
  id: string;
  patientNumber: string;
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  gender: 'male' | 'female' | 'other';
  email: string;
  phone: string;
  address: Address;
  emergencyContact: EmergencyContact;
  medicalHistory: MedicalHistory;
  insurance?: Insurance;
  createdAt: string;
  updatedAt: string;
  lastVisit?: string;
  balance: number;
  status: 'active' | 'inactive';
  notes?: string;
  avatar?: string;
}

export interface Address {
  street: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
}

export interface EmergencyContact {
  name: string;
  relationship: string;
  phone: string;
}

export interface MedicalHistory {
  allergies: string[];
  medications: string[];
  conditions: string[];
  notes?: string;
}

export interface Insurance {
  provider: string;
  policyNumber: string;
  groupNumber?: string;
  subscriberName: string;
  subscriberDob: string;
  relationship: 'self' | 'spouse' | 'child' | 'other';
}

// Appointment Types
export interface Appointment {
  id: string;
  patientId: string;
  patient?: Patient;
  providerId: string;
  provider?: Provider;
  startTime: string;
  endTime: string;
  type: AppointmentType;
  status: AppointmentStatus;
  notes?: string;
  reason?: string;
  createdAt: string;
  updatedAt: string;
}

export type AppointmentType =
  | 'checkup'
  | 'cleaning'
  | 'filling'
  | 'extraction'
  | 'root_canal'
  | 'crown'
  | 'consultation'
  | 'emergency'
  | 'follow_up'
  | 'other';

export type AppointmentStatus =
  | 'scheduled'
  | 'confirmed'
  | 'checked_in'
  | 'in_progress'
  | 'completed'
  | 'cancelled'
  | 'no_show';

export const appointmentTypeLabels: Record<AppointmentType, string> = {
  checkup: 'Check-up',
  cleaning: 'Cleaning',
  filling: 'Filling',
  extraction: 'Extraction',
  root_canal: 'Root Canal',
  crown: 'Crown',
  consultation: 'Consultation',
  emergency: 'Emergency',
  follow_up: 'Follow-up',
  other: 'Other',
};

export const appointmentTypeColors: Record<AppointmentType, string> = {
  checkup: 'bg-blue-100 text-blue-800',
  cleaning: 'bg-green-100 text-green-800',
  filling: 'bg-yellow-100 text-yellow-800',
  extraction: 'bg-red-100 text-red-800',
  root_canal: 'bg-purple-100 text-purple-800',
  crown: 'bg-indigo-100 text-indigo-800',
  consultation: 'bg-gray-100 text-gray-800',
  emergency: 'bg-red-100 text-red-800',
  follow_up: 'bg-teal-100 text-teal-800',
  other: 'bg-gray-100 text-gray-800',
};

export const appointmentStatusLabels: Record<AppointmentStatus, string> = {
  scheduled: 'Scheduled',
  confirmed: 'Confirmed',
  checked_in: 'Checked In',
  in_progress: 'In Progress',
  completed: 'Completed',
  cancelled: 'Cancelled',
  no_show: 'No Show',
};

export const appointmentStatusColors: Record<AppointmentStatus, string> = {
  scheduled: 'bg-blue-100 text-blue-800',
  confirmed: 'bg-green-100 text-green-800',
  checked_in: 'bg-teal-100 text-teal-800',
  in_progress: 'bg-yellow-100 text-yellow-800',
  completed: 'bg-gray-100 text-gray-800',
  cancelled: 'bg-red-100 text-red-800',
  no_show: 'bg-orange-100 text-orange-800',
};

// Provider Types
export interface Provider {
  id: string;
  userId: string;
  firstName: string;
  lastName: string;
  title: string;
  specialty: string;
  email: string;
  phone: string;
  color: string;
  avatar?: string;
  isActive: boolean;
}

// Treatment Types
export interface Treatment {
  id: string;
  patientId: string;
  appointmentId?: string;
  providerId: string;
  procedureId: string;
  procedure?: Procedure;
  toothNumber?: number;
  surface?: string;
  status: 'planned' | 'in_progress' | 'completed';
  notes?: string;
  fee: number;
  createdAt: string;
  completedAt?: string;
}

export interface Procedure {
  id: string;
  code: string;
  name: string;
  category: string;
  description?: string;
  defaultFee: number;
  duration: number;
}

export interface TreatmentPlan {
  id: string;
  patientId: string;
  createdBy: string;
  status: 'draft' | 'presented' | 'accepted' | 'declined' | 'in_progress' | 'completed';
  items: TreatmentPlanItem[];
  totalEstimate: number;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface TreatmentPlanItem {
  id: string;
  procedureId: string;
  procedure?: Procedure;
  toothNumber?: number;
  priority: 'high' | 'medium' | 'low';
  fee: number;
  status: 'pending' | 'scheduled' | 'completed';
}

// Dental Chart Types
export interface ToothCondition {
  id: string;
  patientId: string;
  toothNumber: number;
  condition: string;
  surface?: string;
  notes?: string;
  recordedAt: string;
  recordedBy: string;
}

// Billing Types
export interface Invoice {
  id: string;
  invoiceNumber: string;
  patientId: string;
  patient?: Patient;
  items: InvoiceItem[];
  subtotal: number;
  tax: number;
  discount: number;
  total: number;
  amountPaid: number;
  balance: number;
  status: 'draft' | 'pending' | 'partial' | 'paid' | 'overdue' | 'cancelled';
  dueDate: string;
  createdAt: string;
  updatedAt: string;
}

export interface InvoiceItem {
  id: string;
  description: string;
  procedureCode?: string;
  quantity: number;
  unitPrice: number;
  total: number;
}

export interface Payment {
  id: string;
  invoiceId: string;
  amount: number;
  method: 'cash' | 'card' | 'check' | 'insurance' | 'other';
  reference?: string;
  notes?: string;
  createdAt: string;
  createdBy: string;
}

// User Types
export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: UserRole;
  avatar?: string;
  isActive: boolean;
  lastLogin?: string;
}

export type UserRole = 'admin' | 'dentist' | 'hygienist' | 'receptionist' | 'billing';

// Dashboard Stats
export interface DashboardStats {
  todayAppointments: number;
  checkedInPatients: number;
  pendingPayments: number;
  todayRevenue: number;
  weeklyAppointments: number;
  monthlyRevenue: number;
  newPatientsThisMonth: number;
  upcomingAppointments: Appointment[];
  recentActivity: Activity[];
}

export interface Activity {
  id: string;
  type: 'appointment' | 'payment' | 'patient' | 'treatment';
  message: string;
  timestamp: string;
  userId?: string;
}

// Search Types
export interface SearchResult {
  type: 'patient' | 'appointment';
  id: string;
  title: string;
  subtitle: string;
  data: Patient | Appointment;
}

// Clinic Settings
export interface ClinicSettings {
  name: string;
  address: Address;
  phone: string;
  email: string;
  website?: string;
  logo?: string;
  workingHours: WorkingHours;
  appointmentDuration: number;
  taxRate: number;
}

export interface WorkingHours {
  monday: DayHours;
  tuesday: DayHours;
  wednesday: DayHours;
  thursday: DayHours;
  friday: DayHours;
  saturday: DayHours;
  sunday: DayHours;
}

export interface DayHours {
  isOpen: boolean;
  openTime: string;
  closeTime: string;
  breakStart?: string;
  breakEnd?: string;
}
