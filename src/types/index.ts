export type UserRole = 'patient_family' | 'advocate_pro';

export interface Advocate {
  id: string;
  name: string;
  avatar: string;
  title: string;
  experienceYears: number;
  rating: number;
  reviewsCount: number;
  languages: string[];
  specializations: string[];
  certifications: string[];
  status: 'available' | 'on_duty' | 'assigned';
  currentHospital?: string;
  patientHandledCount: number;
  bio: string;
  phone: string;
}

export interface PatientStay {
  id: string;
  patientName: string;
  age: number;
  gender: string;
  bloodGroup: string;
  admissionDate: string;
  expectedDischargeDate: string;
  hospitalName: string;
  hospitalBranch: string;
  roomNumber: string;
  attendingPhysician: string;
  primaryDiagnosis: string;
  procedureName: string;
  assignedAdvocate: Advocate;
  status: 'admitted' | 'surgery_scheduled' | 'post_op_recovery' | 'discharge_in_progress' | 'discharged';
  stayDays: number;
  estimatedHospitalBill: number;
  emergencyContact: {
    name: string;
    relation: string;
    phone: string;
  };
}

export interface InsuranceClaim {
  id: string;
  patientId: string;
  policyProvider: string;
  policyNumber: string;
  tpaDeskName: string;
  claimAmountRequested: number;
  preAuthApprovedAmount: number;
  finalSettlementAmount: number;
  status: 'pre_auth_submitted' | 'under_tpa_query' | 'pre_auth_approved' | 'enhancement_requested' | 'final_bill_audit' | 'claim_settled';
  coveragePercentage: number;
  estimatedFamilySavingsHours: number;
  lastUpdate: string;
  queries: {
    id: string;
    question: string;
    status: 'resolved' | 'pending';
    resolvedBy: string;
    resolvedAt: string;
  }[];
  documentsRequired: {
    id: string;
    name: string;
    category: string;
    uploaded: boolean;
    verifiedByTPA: boolean;
    verifiedByAdvocate: boolean;
  }[];
}

export interface MedicalRecord {
  id: string;
  title: string;
  category: 'discharge_summary' | 'lab_report' | 'radiology_scan' | 'prescription' | 'insurance_policy' | 'consent_form';
  date: string;
  doctor: string;
  hospital: string;
  fileSize: string;
  fileType: string;
  encryptedHash: string;
  isEncrypted: boolean;
  sensitivityLevel: 'standard' | 'restricted' | 'critical_phi';
  summary: string;
  keyFindings?: string[];
}

export interface RecoveryMetric {
  day: string;
  date: string;
  heartRate: number;
  spO2: number;
  systolicBp: number;
  diastolicBp: number;
  painLevel: number; // 1-10
  temperature: number; // Fahrenheit
  ambulationDistanceMeters: number;
  notes: string;
}

export interface RecoveryMilestone {
  id: string;
  title: string;
  description: string;
  targetDay: number;
  completed: boolean;
  completedAt?: string;
  verifiedBy: string;
}

export interface MessageUpdate {
  id: string;
  senderId: string;
  senderName: string;
  senderRole: 'advocate' | 'relative' | 'patient' | 'doctor';
  timestamp: string;
  text: string;
  type: 'message' | 'status_alert' | 'insurance_alert' | 'vitals_alert' | 'paperwork_alert';
  attachmentUrl?: string;
  attachmentName?: string;
}

export interface Consultation {
  id: string;
  doctorName: string;
  specialty: string;
  date: string;
  time: string;
  hospital: string;
  room: string;
  advocateAttending: boolean;
  status: 'upcoming' | 'completed' | 'cancelled';
  keyNotes?: string;
}

export interface PricingCalculation {
  hospitalBilling: number;
  stayDays: number;
  baseFee: number;
  percentageFee: number;
  isPercentageApplicable: boolean;
  effectiveBaseFee: number;
  daysEligibleForDailyRate: number;
  dailyRateTotal: number;
  totalServiceFee: number;
}

/**
 * Calculates ZenMed service fee based on hospital bill & stay duration:
 * - ₹5,000 fixed price up to ₹70,000 billing.
 * - Above ₹70,000 billing, 5% of billing amount (which includes the ₹5,000 base).
 * - ₹300 per day starting from Day 3 onwards.
 */
export function calculateZenMedFee(billingAmount: number, days: number): PricingCalculation {
  const isPercentageApplicable = billingAmount > 70000;
  const baseFee = 5000;
  const percentageFee = isPercentageApplicable ? Math.round(billingAmount * 0.05) : 5000;
  const effectiveBaseFee = Math.max(baseFee, percentageFee);

  const daysEligibleForDailyRate = Math.max(0, days - 2);
  const dailyRateTotal = daysEligibleForDailyRate * 300;
  const totalServiceFee = effectiveBaseFee + dailyRateTotal;

  return {
    hospitalBilling: billingAmount,
    stayDays: days,
    baseFee,
    percentageFee,
    isPercentageApplicable,
    effectiveBaseFee,
    daysEligibleForDailyRate,
    dailyRateTotal,
    totalServiceFee,
  };
}
