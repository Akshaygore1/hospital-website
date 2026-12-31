import test from 'node:test';
import assert from 'node:assert/strict';
import { BED_WARDS, DOCTORS, TARIFF_ITEMS } from '../data/hospitalData';
import {
  buildTariffCsv,
  calculateBedSummary,
  calculateEstimate,
  filterDoctors,
  filterTariffItems,
  generateRefCode,
  isValidIndianMobile,
  tr,
  validateAppointmentInput,
  validateDpdpInput,
  validateGrievanceInput,
} from './hospitalLogic';

test('calculateBedSummary aggregates totals, available beds, and ventilators accurately', () => {
  const summary = calculateBedSummary(BED_WARDS);
  assert.equal(summary.totalBeds, 240);
  assert.equal(summary.occupiedBeds, 176);
  assert.equal(summary.availableBeds, 64);
  assert.equal(summary.occupancyPct, 73);
  assert.equal(summary.ventilatorsAvailable, 9);
});

test('filterTariffItems matches category, English, Hindi, Marathi text, and tariff code', () => {
  const packages = filterTariffItems(TARIFF_ITEMS, 'packages', 'angioplasty');
  assert.equal(packages.length, 1);
  assert.equal(packages[0].code, 'PKG-302');

  const hindiMatch = filterTariffItems(TARIFF_ITEMS, 'all', 'मोतियाबिंद');
  assert.equal(hindiMatch.length, 1);
  assert.equal(hindiMatch[0].code, 'PKG-314');

  const marathiMatch = filterTariffItems(TARIFF_ITEMS, 'all', 'मोतीबिंदू');
  assert.equal(marathiMatch.length, 1);
  assert.equal(marathiMatch[0].code, 'PKG-314');

  const codeMatch = filterTariffItems(TARIFF_ITEMS, 'diagnostics', 'RAD-401');
  assert.equal(codeMatch.length, 1);
  assert.equal(codeMatch[0].id, 'diag-mri');
});

test('filterDoctors matches department, MMC registration number, and Marathi designation', () => {
  const cardioDocs = filterDoctors(DOCTORS, 'cardiology', '');
  assert.equal(cardioDocs.length, 2);

  const regMatch = filterDoctors(DOCTORS, 'all', 'MMC-2010/04/1892');
  assert.equal(regMatch.length, 1);
  assert.equal(regMatch[0].name, 'Dr. Anjali Sharma');

  const mrMatch = filterDoctors(DOCTORS, 'all', 'प्रसूती');
  assert.equal(mrMatch.length, 1);
  assert.equal(mrMatch[0].name, 'Dr. Anjali Sharma');
});

test('calculateEstimate sums room tiers and quantities accurately', () => {
  const result = calculateEstimate(
    [
      { tariffId: 'room-gen', tier: 'semiPrivate', quantity: 3 },
      { tariffId: 'diag-cbc', tier: 'semiPrivate', quantity: 1 },
      { tariffId: 'pkg-angio', tier: 'semiPrivate', quantity: 1 },
    ],
    TARIFF_ITEMS
  );
  // 3 * 3600 = 10800 + 680 + 18000 = 29480
  assert.equal(result.totalInr, 29480);
  assert.equal(result.itemCount, 5);
  assert.equal(result.hasPmjayCovered, true);
});

test('isValidIndianMobile accepts 10-digit Indian numbers and optional +91 prefix', () => {
  assert.equal(isValidIndianMobile('9822012345'), true);
  assert.equal(isValidIndianMobile('+91 98220 12345'), true);
  assert.equal(isValidIndianMobile('5123456789'), false);
  assert.equal(isValidIndianMobile('98220'), false);
});

test('validateAppointmentInput enforces mandatory unbundled DPDP consent', () => {
  const missingConsent = validateAppointmentInput({
    patientName: 'Aarav Kulkarni',
    mobile: '9822012345',
    email: '',
    preferredDate: '2026-12-31',
    timeSlot: '10:30 AM',
    consentScheduling: false,
  });
  assert.ok(missingConsent.consentScheduling);
  assert.equal(Object.keys(missingConsent).length, 1);

  const valid = validateAppointmentInput({
    patientName: 'Aarav Kulkarni',
    mobile: '9822012345',
    email: 'aarav@example.in',
    preferredDate: '2026-12-31',
    timeSlot: '10:30 AM',
    consentScheduling: true,
  });
  assert.equal(Object.keys(valid).length, 0);
});

test('validateGrievanceInput and validateDpdpInput enforce description and consent', () => {
  const badGrievance = validateGrievanceInput({
    complainantName: 'Priya',
    mobile: '9876543210',
    email: 'invalid-email',
    description: 'Short',
    consentGiven: false,
  });
  assert.ok(badGrievance.email);
  assert.ok(badGrievance.description);
  assert.ok(badGrievance.consentGiven);

  const badDpdp = validateDpdpInput({
    fullName: 'Priya',
    mobile: '9876543210',
    email: '',
    details: 'Erase',
    consentGiven: false,
  });
  assert.ok(badDpdp.email);
  assert.ok(badDpdp.details);
  assert.ok(badDpdp.consentGiven);
});

test('generateRefCode, tr, and buildTariffCsv produce compliant multilingual output', () => {
  assert.equal(generateRefCode('OPD', 0), 'KMI-OPD-2026-0001');
  assert.equal(generateRefCode('GRV', 12), 'KMI-GRV-2026-0013');
  assert.equal(tr('en', 'Hello', 'नमस्ते', 'नमस्कार'), 'Hello');
  assert.equal(tr('hi', 'Hello', 'नमस्ते', 'नमस्कार'), 'नमस्ते');
  assert.equal(tr('mr', 'Hello', 'नमस्ते', 'नमस्कार'), 'नमस्कार');
  const csv = buildTariffCsv(TARIFF_ITEMS.slice(0, 2));
  const lines = csv.split('\n');
  assert.equal(lines.length, 3);
  assert.ok(lines[0].includes('Service Name (HI)'));
  assert.ok(lines[0].includes('Service Name (MR)'));
  assert.ok(lines[1].includes('OPD-101'));
});
