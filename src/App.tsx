import { useEffect, useMemo, useState } from 'react';
import { BedLedger } from './components/BedLedger';
import { BookingModal, RequestsDrawer } from './components/BookingAndRequestsModals';
import { ComplianceHub } from './components/ComplianceHub';
import { DepartmentsSection } from './components/DepartmentsSection';
import { DoctorDirectory } from './components/DoctorDirectory';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroAndRibbon } from './components/HeroAndRibbon';
import { PatientRightsCharter } from './components/PatientRightsCharter';
import { TariffAndEstimator } from './components/TariffAndEstimator';
import {
  BED_WARDS,
  CLINICAL_DEPARTMENTS,
  DOCTORS,
  TARIFF_ITEMS,
} from './data/hospitalData';
import type {
  AppointmentRecord,
  ComplianceTab,
  DpdpRequestRecord,
  FontScale,
  GrievanceRecord,
  Language,
} from './types/hospital';
import {
  calculateBedSummary,
  generateRefCode,
  storageAccess,
} from './utils/hospitalLogic';

export default function App() {
  const [lang, setLang] = useState<Language>('en');
  const [fontScale, setFontScale] = useState<FontScale>('md');
  const [highContrast, setHighContrast] = useState(false);

  const [doctorDeptFilter, setDoctorDeptFilter] = useState('all');
  const [tariffDeptFilter, setTariffDeptFilter] = useState('all');
  const [complianceTab, setComplianceTab] = useState<ComplianceTab>('licenses');

  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingDoctorId, setBookingDoctorId] = useState(DOCTORS[0].id);
  const [requestsOpen, setRequestsOpen] = useState(false);

  const [appointments, setAppointments] = useState<AppointmentRecord[]>(() =>
    storageAccess.loadAppointments()
  );
  const [grievances, setGrievances] = useState<GrievanceRecord[]>(() =>
    storageAccess.loadGrievances()
  );
  const [dpdpRequests, setDpdpRequests] = useState<DpdpRequestRecord[]>(() =>
    storageAccess.loadDpdpRequests()
  );

  const bedSummary = useMemo(() => calculateBedSummary(BED_WARDS), []);

  useEffect(() => {
    document.documentElement.setAttribute('data-font-scale', fontScale);
  }, [fontScale]);

  useEffect(() => {
    document.documentElement.classList.toggle('high-contrast', highContrast);
  }, [highContrast]);

  useEffect(() => {
    document.documentElement.lang = lang === 'hi' ? 'hi' : 'en';
  }, [lang]);

  useEffect(() => {
    storageAccess.saveAppointments(appointments);
  }, [appointments]);

  useEffect(() => {
    storageAccess.saveGrievances(grievances);
  }, [grievances]);

  useEffect(() => {
    storageAccess.saveDpdpRequests(dpdpRequests);
  }, [dpdpRequests]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleBookClick = (doctorId?: string) => {
    setBookingDoctorId(doctorId || DOCTORS[0].id);
    setBookingOpen(true);
  };

  const handleSubmitBooking = (input: {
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
  }): AppointmentRecord => {
    const record: AppointmentRecord = {
      id: `apt-${Date.now()}`,
      referenceNo: generateRefCode('OPD', appointments.length),
      ...input,
      status: 'Confirmed',
      createdAt: new Date().toISOString(),
    };
    setAppointments((prev) => [record, ...prev]);
    return record;
  };

  const handleSubmitGrievance = (input: {
    complainantName: string;
    mobile: string;
    email: string;
    category: GrievanceRecord['category'];
    description: string;
    consentGiven: boolean;
  }): GrievanceRecord => {
    const record: GrievanceRecord = {
      id: `grv-${Date.now()}`,
      ticketNo: generateRefCode('GRV', grievances.length),
      ...input,
      status: 'Submitted',
      createdAt: new Date().toISOString(),
      slaTargetDays: 7,
    };
    setGrievances((prev) => [record, ...prev]);
    return record;
  };

  const handleSubmitDpdpRequest = (input: {
    fullName: string;
    mobile: string;
    email: string;
    requestType: DpdpRequestRecord['requestType'];
    details: string;
    consentGiven: boolean;
  }): DpdpRequestRecord => {
    const record: DpdpRequestRecord = {
      id: `dpdp-${Date.now()}`,
      requestNo: generateRefCode('DPDP', dpdpRequests.length),
      ...input,
      status: 'Logged',
      createdAt: new Date().toISOString(),
    };
    setDpdpRequests((prev) => [record, ...prev]);
    return record;
  };

  const handleNavigateCompliance = (tab: ComplianceTab) => {
    setComplianceTab(tab);
    scrollToSection('compliance');
  };

  const savedCount = appointments.length + grievances.length + dpdpRequests.length;

  return (
    <div className="min-h-screen flex flex-col bg-canvas text-ink">
      <a href="#main-content" className="skip-link">
        {lang === 'en' ? 'Skip to main content' : 'मुख्य सामग्री पर जाएं'}
      </a>

      <Header lang={lang} onBookClick={() => handleBookClick()} />

      <main id="main-content" className="flex-1">
        <HeroAndRibbon
          lang={lang}
          onLanguageChange={setLang}
          fontScale={fontScale}
          onFontScaleChange={setFontScale}
          highContrast={highContrast}
          onToggleContrast={() => setHighContrast((prev) => !prev)}
          bedSummary={bedSummary}
          savedCount={savedCount}
          onBookClick={() => handleBookClick()}
          onOpenRequests={() => setRequestsOpen(true)}
        />

        <BedLedger lang={lang} wards={BED_WARDS} summary={bedSummary} />

        <DepartmentsSection
          lang={lang}
          departments={CLINICAL_DEPARTMENTS}
          onSelectDepartmentForDoctors={(deptId) => {
            setDoctorDeptFilter(deptId);
            scrollToSection('doctors');
          }}
          onSelectDepartmentForTariffs={(deptId) => {
            setTariffDeptFilter(deptId);
            scrollToSection('tariffs');
          }}
        />

        <TariffAndEstimator
          lang={lang}
          tariffs={TARIFF_ITEMS}
          selectedDeptFilter={tariffDeptFilter}
          onChangeDeptFilter={setTariffDeptFilter}
        />

        <DoctorDirectory
          lang={lang}
          doctors={DOCTORS}
          selectedDeptFilter={doctorDeptFilter}
          onChangeDeptFilter={setDoctorDeptFilter}
          onBookDoctor={(doctorId) => handleBookClick(doctorId)}
        />

        <ComplianceHub
          lang={lang}
          activeTab={complianceTab}
          onChangeTab={setComplianceTab}
          grievances={grievances}
          onSubmitGrievance={handleSubmitGrievance}
          dpdpRequests={dpdpRequests}
          onSubmitDpdpRequest={handleSubmitDpdpRequest}
          onOpenRequestsDrawer={() => setRequestsOpen(true)}
        />

        <PatientRightsCharter lang={lang} />
      </main>

      <Footer lang={lang} onNavigateCompliance={handleNavigateCompliance} />

      <BookingModal
        open={bookingOpen}
        onClose={() => setBookingOpen(false)}
        lang={lang}
        initialDoctorId={bookingDoctorId}
        onOpenPrivacyTab={() => handleNavigateCompliance('dpdp')}
        onSubmitBooking={handleSubmitBooking}
        onOpenRequests={() => setRequestsOpen(true)}
      />

      <RequestsDrawer
        open={requestsOpen}
        onClose={() => setRequestsOpen(false)}
        lang={lang}
        appointments={appointments}
        grievances={grievances}
        dpdpRequests={dpdpRequests}
        onCancelAppointment={(id) =>
          setAppointments((prev) =>
            prev.map((a) => (a.id === id ? { ...a, status: 'Cancelled' } : a))
          )
        }
        onWithdrawReminderConsent={(id) =>
          setAppointments((prev) =>
            prev.map((a) => (a.id === id ? { ...a, consentReminders: false } : a))
          )
        }
        onWithdrawGrievance={(id) =>
          setGrievances((prev) =>
            prev.map((g) => (g.id === id ? { ...g, status: 'Withdrawn' } : g))
          )
        }
      />
    </div>
  );
}
