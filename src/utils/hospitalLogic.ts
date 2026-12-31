import type {
  AppointmentRecord,
  BedWard,
  Doctor,
  DpdpRequestRecord,
  EstimateLineItem,
  GrievanceRecord,
  Language,
  TariffCategory,
  TariffItem,
} from '../types/hospital';

export function tr(lang: Language, en: string, hi: string, mr: string): string {
  if (lang === 'hi') return hi;
  if (lang === 'mr') return mr;
  return en;
}

export interface BedSummary {
  totalBeds: number;
  occupiedBeds: number;
  availableBeds: number;
  occupancyPct: number;
  ventilatorsAvailable: number;
}

export function calculateBedSummary(wards: BedWard[]): BedSummary {
  const totalBeds = wards.reduce((sum, w) => sum + w.total, 0);
  const occupiedBeds = wards.reduce((sum, w) => sum + w.occupied, 0);
  const availableBeds = Math.max(0, totalBeds - occupiedBeds);
  const occupancyPct = totalBeds > 0 ? Math.round((occupiedBeds / totalBeds) * 100) : 0;
  const ventilatorsAvailable = wards.reduce((sum, w) => sum + (w.ventilatorsAvailable ?? 0), 0);
  return { totalBeds, occupiedBeds, availableBeds, occupancyPct, ventilatorsAvailable };
}

export function filterTariffItems(
  items: TariffItem[],
  category: TariffCategory,
  query: string,
  departmentId: string = 'all'
): TariffItem[] {
  const trimmed = query.trim().toLowerCase();
  return items.filter((item) => {
    if (category !== 'all' && item.category !== category) return false;
    if (departmentId !== 'all' && item.departmentId !== departmentId) return false;
    if (!trimmed) return true;
    return (
      item.name.en.toLowerCase().includes(trimmed) ||
      item.name.hi.toLowerCase().includes(trimmed) ||
      item.name.mr.toLowerCase().includes(trimmed) ||
      item.code.toLowerCase().includes(trimmed) ||
      item.inclusions.en.toLowerCase().includes(trimmed) ||
      item.inclusions.hi.toLowerCase().includes(trimmed) ||
      item.inclusions.mr.toLowerCase().includes(trimmed)
    );
  });
}

export function filterDoctors(doctors: Doctor[], departmentId: string, query: string): Doctor[] {
  const trimmed = query.trim().toLowerCase();
  return doctors.filter((doc) => {
    if (departmentId !== 'all' && doc.departmentId !== departmentId) return false;
    if (!trimmed) return true;
    return (
      doc.name.toLowerCase().includes(trimmed) ||
      doc.registrationNumber.toLowerCase().includes(trimmed) ||
      doc.qualifications.toLowerCase().includes(trimmed) ||
      doc.designation.en.toLowerCase().includes(trimmed) ||
      doc.designation.hi.toLowerCase().includes(trimmed) ||
      doc.designation.mr.toLowerCase().includes(trimmed)
    );
  });
}

export interface ComputedEstimateLine {
  tariff: TariffItem;
  tier: 'general' | 'semiPrivate' | 'private';
  quantity: number;
  unitPriceInr: number;
  lineTotalInr: number;
}

export function getUnitTariff(tariff: TariffItem, tier: 'general' | 'semiPrivate' | 'private'): number {
  if (tier === 'general') return tariff.generalInr;
  if (tier === 'semiPrivate') return tariff.semiPrivateInr;
  return tariff.privateInr;
}

export function calculateEstimate(
  lines: EstimateLineItem[],
  catalog: TariffItem[]
): {
  items: ComputedEstimateLine[];
  totalInr: number;
  itemCount: number;
  hasPmjayCovered: boolean;
} {
  const map = new Map(catalog.map((t) => [t.id, t]));
  const items: ComputedEstimateLine[] = [];
  let totalInr = 0;
  let itemCount = 0;
  let hasPmjayCovered = false;

  for (const line of lines) {
    if (line.quantity <= 0) continue;
    const tariff = map.get(line.tariffId);
    if (!tariff) continue;
    const unitPriceInr = getUnitTariff(tariff, line.tier);
    const lineTotalInr = unitPriceInr * line.quantity;
    items.push({
      tariff,
      tier: line.tier,
      quantity: line.quantity,
      unitPriceInr,
      lineTotalInr,
    });
    totalInr += lineTotalInr;
    itemCount += line.quantity;
    if (tariff.pmjayStatus !== 'non-empanelled') {
      hasPmjayCovered = true;
    }
  }

  return { items, totalInr, itemCount, hasPmjayCovered };
}

export function formatInr(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function isValidIndianMobile(raw: string): boolean {
  const digits = raw.replace(/\D/g, '');
  const normalized = digits.length === 12 && digits.startsWith('91') ? digits.slice(2) : digits;
  return /^[6-9]\d{9}$/.test(normalized);
}

export function isValidOptionalEmail(raw: string): boolean {
  const trimmed = raw.trim();
  if (!trimmed) return true;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
}

export interface ValidationErrors {
  [field: string]: string;
}

export function validateAppointmentInput(input: {
  patientName: string;
  mobile: string;
  email: string;
  preferredDate: string;
  timeSlot: string;
  consentScheduling: boolean;
}): ValidationErrors {
  const errors: ValidationErrors = {};
  if (input.patientName.trim().length < 2) {
    errors.patientName = 'Please enter the patient’s full name (minimum 2 characters).';
  }
  if (!isValidIndianMobile(input.mobile)) {
    errors.mobile = 'Enter a valid 10-digit Indian mobile number starting with 6–9.';
  }
  if (!isValidOptionalEmail(input.email)) {
    errors.email = 'Enter a valid email address or leave this field blank.';
  }
  if (!input.preferredDate) {
    errors.preferredDate = 'Select a preferred consultation date.';
  }
  if (!input.timeSlot) {
    errors.timeSlot = 'Choose an available OPD time slot.';
  }
  if (!input.consentScheduling) {
    errors.consentScheduling =
      'Explicit DPDP consent is required to process your contact details for scheduling.';
  }
  return errors;
}

export function validateGrievanceInput(input: {
  complainantName: string;
  mobile: string;
  email: string;
  description: string;
  consentGiven: boolean;
}): ValidationErrors {
  const errors: ValidationErrors = {};
  if (input.complainantName.trim().length < 2) {
    errors.complainantName = 'Enter your full name.';
  }
  if (!isValidIndianMobile(input.mobile)) {
    errors.mobile = 'Enter a valid 10-digit Indian mobile number.';
  }
  if (!isValidOptionalEmail(input.email)) {
    errors.email = 'Enter a valid email address or leave blank.';
  }
  if (input.description.trim().length < 15) {
    errors.description = 'Please describe the concern in at least 15 characters.';
  }
  if (!input.consentGiven) {
    errors.consentGiven = 'Explicit consent is required so the GRO can review and respond to this grievance.';
  }
  return errors;
}

export function validateDpdpInput(input: {
  fullName: string;
  mobile: string;
  email: string;
  details: string;
  consentGiven: boolean;
}): ValidationErrors {
  const errors: ValidationErrors = {};
  if (input.fullName.trim().length < 2) {
    errors.fullName = 'Enter the Data Principal’s full name.';
  }
  if (!isValidIndianMobile(input.mobile)) {
    errors.mobile = 'Enter a registered 10-digit Indian mobile number.';
  }
  if (!input.email.trim() || !isValidOptionalEmail(input.email)) {
    errors.email = 'Enter a valid email address for identity verification response.';
  }
  if (input.details.trim().length < 10) {
    errors.details = 'Specify which record, consent, or personal data this request covers.';
  }
  if (!input.consentGiven) {
    errors.consentGiven = 'Confirm authorization to verify your identity under the DPDP Act 2023.';
  }
  return errors;
}

export function generateRefCode(prefix: string, existingCount: number): string {
  const seq = String(existingCount + 1).padStart(4, '0');
  const year = 2026;
  return `KMI-${prefix}-${year}-${seq}`;
}

export function buildTariffCsv(items: TariffItem[]): string {
  const headers = [
    'Code',
    'Service Name (EN)',
    'Service Name (HI)',
    'Service Name (MR)',
    'Category',
    'Unit',
    'General Ward (INR)',
    'Semi-Private (INR)',
    'Private (INR)',
    'PM-JAY Status',
    'Inclusions',
  ];
  const escapeCell = (val: string | number) => `"${String(val).replace(/"/g, '""')}"`;
  const rows = items.map((item) =>
    [
      item.code,
      item.name.en,
      item.name.hi,
      item.name.mr,
      item.category,
      item.unit.en,
      item.generalInr,
      item.semiPrivateInr,
      item.privateInr,
      item.pmjayStatus,
      item.inclusions.en,
    ]
      .map(escapeCell)
      .join(',')
  );
  return [headers.map(escapeCell).join(','), ...rows].join('\n');
}

const STORAGE_KEYS = {
  appointments: 'kmi_appointments_v1',
  grievances: 'kmi_grievances_v1',
  dpdpRequests: 'kmi_dpdp_requests_v1',
};

export function loadStoredList<T>(key: string): T[] {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveStoredList<T>(key: string, items: T[]): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(items));
  } catch {
    // ignore quota errors gracefully
  }
}

export const storageAccess = {
  keys: STORAGE_KEYS,
  loadAppointments: () => loadStoredList<AppointmentRecord>(STORAGE_KEYS.appointments),
  saveAppointments: (items: AppointmentRecord[]) => saveStoredList(STORAGE_KEYS.appointments, items),
  loadGrievances: () => loadStoredList<GrievanceRecord>(STORAGE_KEYS.grievances),
  saveGrievances: (items: GrievanceRecord[]) => saveStoredList(STORAGE_KEYS.grievances, items),
  loadDpdpRequests: () => loadStoredList<DpdpRequestRecord>(STORAGE_KEYS.dpdpRequests),
  saveDpdpRequests: (items: DpdpRequestRecord[]) => saveStoredList(STORAGE_KEYS.dpdpRequests, items),
};
