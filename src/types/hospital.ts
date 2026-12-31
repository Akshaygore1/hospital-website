export type Language = 'en' | 'hi' | 'mr';

export type FontScale = 'sm' | 'md' | 'lg';

export type TariffCategory = 'all' | 'opd' | 'rooms' | 'packages' | 'diagnostics' | 'critical';

export type ComplianceTab = 'licenses' | 'insurance' | 'bmw' | 'dpdp' | 'grievance';

export type RightsCategory = 'all' | 'billing' | 'consent' | 'emergency';

export interface LocalizedText {
  en: string;
  hi: string;
  mr: string;
}

export interface BedWard {
  id: string;
  name: LocalizedText;
  category: 'general' | 'private' | 'critical' | 'maternity';
  total: number;
  occupied: number;
  dailyTariffInr: number;
  ventilatorsAvailable?: number;
  notes: LocalizedText;
}

export interface ClinicalDepartment {
  id: string;
  index: string;
  name: LocalizedText;
  summary: LocalizedText;
  leadDoctorId: string;
  opdWindow: LocalizedText;
  consultRangeInr: [number, number];
  proceduresCount: number;
  image?: string;
  imageAlt?: string;
  featuredSpan?: 'wide' | 'standard';
  floorWing: LocalizedText;
}

export interface TariffItem {
  id: string;
  code: string;
  name: LocalizedText;
  category: Exclude<TariffCategory, 'all'>;
  departmentId: string;
  unit: LocalizedText;
  generalInr: number;
  semiPrivateInr: number;
  privateInr: number;
  pmjayStatus: 'covered' | 'partial' | 'non-empanelled';
  inclusions: LocalizedText;
}

export interface Doctor {
  id: string;
  name: string;
  initials: string;
  departmentId: string;
  designation: LocalizedText;
  qualifications: string;
  registrationNumber: string;
  council: string;
  experienceYears: number;
  languages: string[];
  opdDays: LocalizedText;
  opdHours: string;
  consultationFeeInr: number;
  followUpFeeInr: number;
  portrait?: string;
  portraitAlt?: string;
  plateTone: 'forest' | 'slate' | 'stone' | 'moss';
}

export interface StatutoryLicense {
  id: string;
  authority: LocalizedText;
  title: LocalizedText;
  certificateNo: string;
  validUntil: string;
  status: LocalizedText;
  scope: LocalizedText;
}

export interface EmpanelledInsurer {
  id: string;
  name: string;
  type: 'govt' | 'insurer' | 'tpa';
  deskExtension: string;
  cashlessTurnaround: LocalizedText;
  notes: LocalizedText;
}

export interface BmwWasteRecord {
  id: string;
  categoryLabel: LocalizedText;
  colorCode: 'Yellow' | 'Red' | 'White' | 'Blue';
  swatchClass: string;
  contents: LocalizedText;
  monthlyKg: number;
  treatmentMethod: LocalizedText;
}

export interface PatientRight {
  number: string;
  category: Exclude<RightsCategory, 'all'>;
  title: LocalizedText;
  description: LocalizedText;
  highlighted?: boolean;
}

export interface EstimateLineItem {
  tariffId: string;
  tier: 'general' | 'semiPrivate' | 'private';
  quantity: number;
}

export interface AppointmentRecord {
  id: string;
  referenceNo: string;
  doctorId: string;
  doctorName: string;
  departmentName: string;
  feeInr: number;
  patientName: string;
  mobile: string;
  email: string;
  preferredDate: string;
  timeSlot: string;
  consentScheduling: boolean;
  consentReminders: boolean;
  status: 'Confirmed' | 'Cancelled';
  createdAt: string;
}

export interface GrievanceRecord {
  id: string;
  ticketNo: string;
  complainantName: string;
  mobile: string;
  email: string;
  category: 'Billing & Tariff' | 'Clinical Care' | 'Staff Conduct' | 'Records Access' | 'Facility & Safety';
  description: string;
  consentGiven: boolean;
  status: 'Submitted' | 'Under Review' | 'Withdrawn';
  createdAt: string;
  slaTargetDays: number;
}

export interface DpdpRequestRecord {
  id: string;
  requestNo: string;
  fullName: string;
  mobile: string;
  email: string;
  requestType: 'Access Personal Data' | 'Correct Data' | 'Withdraw Consent' | 'Erase Data';
  details: string;
  consentGiven: boolean;
  status: 'Logged' | 'Completed';
  createdAt: string;
}
