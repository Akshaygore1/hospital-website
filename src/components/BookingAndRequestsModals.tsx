import { CheckCircle2, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { CLINICAL_DEPARTMENTS, DOCTORS } from '../data/hospitalData';
import type {
  AppointmentRecord,
  DpdpRequestRecord,
  GrievanceRecord,
  Language,
} from '../types/hospital';
import { formatInr, tr, validateAppointmentInput } from '../utils/hospitalLogic';

const TIME_SLOTS = ['09:30 AM', '10:30 AM', '11:45 AM', '02:30 PM', '04:00 PM'];

interface BookingModalProps {
  open: boolean;
  onClose: () => void;
  lang: Language;
  initialDoctorId: string;
  onOpenPrivacyTab: () => void;
  onSubmitBooking: (input: {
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
  }) => AppointmentRecord;
  onOpenRequests: () => void;
}

export function BookingModal({
  open,
  onClose,
  lang,
  initialDoctorId,
  onOpenPrivacyTab,
  onSubmitBooking,
  onOpenRequests,
}: BookingModalProps) {
  const [doctorId, setDoctorId] = useState(initialDoctorId || DOCTORS[0].id);
  const [patientName, setPatientName] = useState('');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [preferredDate, setPreferredDate] = useState('2026-12-31');
  const [timeSlot, setTimeSlot] = useState(TIME_SLOTS[1]);
  const [consentScheduling, setConsentScheduling] = useState(false);
  const [consentReminders, setConsentReminders] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [confirmed, setConfirmed] = useState<AppointmentRecord | null>(null);

  useEffect(() => {
    if (open) {
      setDoctorId(initialDoctorId || DOCTORS[0].id);
      setErrors({});
      setConfirmed(null);
      setConsentScheduling(false);
      setConsentReminders(false);
    }
  }, [open, initialDoctorId]);

  if (!open) return null;

  const selectedDoctor = DOCTORS.find((d) => d.id === doctorId) ?? DOCTORS[0];
  const deptName =
    CLINICAL_DEPARTMENTS.find((d) => d.id === selectedDoctor.departmentId)?.name[lang] ?? '';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validateAppointmentInput({
      patientName,
      mobile,
      email,
      preferredDate,
      timeSlot,
      consentScheduling,
    });
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    const record = onSubmitBooking({
      doctorId: selectedDoctor.id,
      doctorName: selectedDoctor.name,
      departmentName: deptName,
      feeInr: selectedDoctor.consultationFeeInr,
      patientName: patientName.trim(),
      mobile: mobile.trim(),
      email: email.trim(),
      preferredDate,
      timeSlot,
      consentScheduling,
      consentReminders,
    });
    setConfirmed(record);
    setPatientName('');
    setMobile('');
    setEmail('');
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink/50 backdrop-blur-[2px]"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-lg max-h-[92vh] overflow-y-auto bg-surface border border-border-hairline rounded-lg p-6 sm:p-7">
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-border-hairline">
          <div>
            <p className="text-xs font-medium text-forest">
              {tr(lang, 'DPDP Act 2023 Compliant Form', 'DPDP अधिनियम 2023 अनुपालित फॉर्म', 'DPDP अधिनियम २०२३ अनुरूप अर्ज')}
            </p>
            <h2 id="booking-modal-title" className="mt-1 font-serif text-2xl font-normal text-ink">
              {tr(lang, 'Book OPD Consultation', 'OPD परामर्श बुक करें', 'OPD सल्ला बुक करा')}
            </h2>
          </div>
          <button
            type="button"
            aria-label="Close booking dialog"
            onClick={onClose}
            className="p-1.5 rounded-md text-ink-muted hover:text-ink hover:bg-surface-subtle cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {confirmed ? (
          <div className="py-6 space-y-5">
            <div className="p-4 rounded-md bg-forest-tint border border-forest/30 space-y-1.5">
              <p className="font-medium text-forest flex items-center gap-2 text-sm">
                <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                {tr(lang, 'Appointment Confirmed', 'परामर्श निश्चित हो गया', 'अपॉइंटमेंट निश्चित झाले')}
              </p>
              <p className="font-mono text-base font-medium text-ink">{confirmed.referenceNo}</p>
              <p className="text-xs text-ink-muted">
                {confirmed.doctorName} · {confirmed.preferredDate} · {confirmed.timeSlot}
              </p>
              <p className="text-xs font-mono text-ink">
                {tr(lang, 'Standard fee payable at desk: ', 'डेस्क पर देय शुल्क: ', 'डेस्कवर देय मानक शुल्क: ')}
                {formatInr(confirmed.feeInr)}
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenRequests();
                }}
                className="px-4 py-2.5 text-sm font-medium text-white bg-forest rounded-md hover:bg-forest-hover cursor-pointer"
              >
                {tr(lang, 'View Saved Requests', 'सहेजे गए अनुरोध देखें', 'जतन केलेल्या विनंत्या पहा')}
              </button>
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 text-sm font-medium text-ink border border-border-hairline rounded-md hover:bg-surface-subtle cursor-pointer"
              >
                {tr(lang, 'Done', 'बंद करें', 'पूर्ण झाले')}
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-5 space-y-4" noValidate>
            <div>
              <label htmlFor="book-doctor" className="block text-xs font-medium text-ink mb-1">
                {tr(lang, 'Select Physician', 'चिकित्सक चुनें', 'डॉक्टर निवडा')}
              </label>
              <select
                id="book-doctor"
                value={doctorId}
                onChange={(e) => setDoctorId(e.target.value)}
                className="w-full px-3 py-2 text-sm bg-canvas border border-border-hairline rounded-md text-ink"
              >
                {DOCTORS.map((doc) => (
                  <option key={doc.id} value={doc.id}>
                    {doc.name} — {formatInr(doc.consultationFeeInr)} ({doc.registrationNumber})
                  </option>
                ))}
              </select>
              <p className="mt-1.5 text-xs text-ink-muted">
                {selectedDoctor.qualifications} · {deptName} ·{' '}
                <span className="font-mono text-ink">
                  {formatInr(selectedDoctor.consultationFeeInr)}
                </span>{' '}
                ({tr(lang, 'Follow-up', 'फॉलो-अप', 'फॉलो-अप')}:{' '}
                {formatInr(selectedDoctor.followUpFeeInr)})
              </p>
            </div>

            <div>
              <label htmlFor="book-name" className="block text-xs font-medium text-ink mb-1">
                {tr(lang, 'Patient Full Name *', 'रोगी का पूरा नाम *', 'रुग्णाचे पूर्ण नाव *')}
              </label>
              <input
                id="book-name"
                type="text"
                value={patientName}
                onChange={(e) => setPatientName(e.target.value)}
                className="w-full px-3 py-2 text-sm bg-canvas border border-border-hairline rounded-md text-ink"
              />
              {errors.patientName && (
                <p className="mt-1 text-xs text-emergency">{errors.patientName}</p>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="book-mobile" className="block text-xs font-medium text-ink mb-1">
                  {tr(lang, 'Mobile Number (+91) *', 'मोबाइल नंबर (+91) *', 'मोबाइल नंबर (+91) *')}
                </label>
                <input
                  id="book-mobile"
                  type="tel"
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value)}
                  placeholder="98XXXXXXXX"
                  className="w-full px-3 py-2 text-sm bg-canvas border border-border-hairline rounded-md text-ink"
                />
                {errors.mobile && <p className="mt-1 text-xs text-emergency">{errors.mobile}</p>}
              </div>
              <div>
                <label htmlFor="book-email" className="block text-xs font-medium text-ink mb-1">
                  {tr(lang, 'Email (Optional)', 'ईमेल (वैकल्पिक)', 'ईमेल (ऐच्छिक)')}
                </label>
                <input
                  id="book-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3 py-2 text-sm bg-canvas border border-border-hairline rounded-md text-ink"
                />
                {errors.email && <p className="mt-1 text-xs text-emergency">{errors.email}</p>}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="book-date" className="block text-xs font-medium text-ink mb-1">
                  {tr(lang, 'Preferred Date *', 'पसंदीदा तिथि *', 'पसंतीची तारीख *')}
                </label>
                <input
                  id="book-date"
                  type="date"
                  value={preferredDate}
                  onChange={(e) => setPreferredDate(e.target.value)}
                  className="w-full px-3 py-2 text-sm bg-canvas border border-border-hairline rounded-md text-ink"
                />
                {errors.preferredDate && (
                  <p className="mt-1 text-xs text-emergency">{errors.preferredDate}</p>
                )}
              </div>
              <div>
                <label htmlFor="book-slot" className="block text-xs font-medium text-ink mb-1">
                  {tr(lang, 'Time Slot *', 'समय स्लॉट *', 'वेळ स्लॉट *')}
                </label>
                <select
                  id="book-slot"
                  value={timeSlot}
                  onChange={(e) => setTimeSlot(e.target.value)}
                  className="w-full px-3 py-2 text-sm bg-canvas border border-border-hairline rounded-md text-ink"
                >
                  {TIME_SLOTS.map((slot) => (
                    <option key={slot} value={slot}>
                      {slot}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Unbundled DPDP Act 2023 explicit consents (never pre-checked!) */}
            <div className="pt-3 border-t border-border-hairline space-y-3">
              <label className="flex items-start gap-2.5 text-xs text-ink leading-relaxed cursor-pointer">
                <input
                  type="checkbox"
                  checked={consentScheduling}
                  onChange={(e) => setConsentScheduling(e.target.checked)}
                  className="mt-0.5 w-4 h-4 accent-forest shrink-0"
                />
                <span>
                  {tr(
                    lang,
                    'Required: I give explicit consent to process my contact details solely to schedule this OPD appointment. ',
                    'आवश्यक: मैं इस OPD अपॉइंटमेंट को निर्धारित करने के लिए अपने संपर्क विवरण के उपयोग की स्पष्ट सहमति देता/देती हूँ। ',
                    'आवश्यक: ही OPD अपॉइंटमेंट निश्चित करण्यासाठीच माझ्या संपर्क तपशिलाचा वापर करण्यास मी स्पष्ट संमती देतो/देते. '
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onOpenPrivacyTab();
                    }}
                    className="text-forest underline cursor-pointer"
                  >
                    {tr(lang, 'Read Privacy Notice', 'गोपनीयता सूचना पढ़ें', 'गोपनीयता सूचना वाचा')}
                  </button>
                </span>
              </label>
              {errors.consentScheduling && (
                <p className="text-xs text-emergency">{errors.consentScheduling}</p>
              )}

              <label className="flex items-start gap-2.5 text-xs text-ink-muted leading-relaxed cursor-pointer">
                <input
                  type="checkbox"
                  checked={consentReminders}
                  onChange={(e) => setConsentReminders(e.target.checked)}
                  className="mt-0.5 w-4 h-4 accent-forest shrink-0"
                />
                <span>
                  {tr(
                    lang,
                    'Optional: Send me appointment reminder messages and lab report readiness alerts (you may withdraw this anytime).' ,
                    'वैकल्पिक: मुझे अपॉइंटमेंट रिमाइंडर व जांच रिपोर्ट सूचनाएं भेजें (कभी भी वापस लिया जा सकता है)।',
                    'ऐच्छिक: मला अपॉइंटमेंट स्मरणपत्रे व तपासणी अहवाल सूचना पाठवा (ही संमती कधीही मागे घेता येईल).'
                  )}
                </span>
              </label>
            </div>

            <div className="pt-2 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 text-sm font-medium text-ink border border-border-hairline rounded-md hover:bg-surface-subtle cursor-pointer"
              >
                {tr(lang, 'Cancel', 'रद्द करें', 'रद्द करा')}
              </button>
              <button
                type="submit"
                className="px-5 py-2.5 text-sm font-medium text-white bg-forest rounded-md hover:bg-forest-hover transition-colors cursor-pointer"
              >
                {tr(lang, 'Confirm OPD Booking', 'बुकिंग पुष्टि करें', 'बुकिंग निश्चित करा')}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

interface RequestsDrawerProps {
  open: boolean;
  onClose: () => void;
  lang: Language;
  appointments: AppointmentRecord[];
  grievances: GrievanceRecord[];
  dpdpRequests: DpdpRequestRecord[];
  onCancelAppointment: (id: string) => void;
  onWithdrawReminderConsent: (id: string) => void;
  onWithdrawGrievance: (id: string) => void;
}

export function RequestsDrawer({
  open,
  onClose,
  lang,
  appointments,
  grievances,
  dpdpRequests,
  onCancelAppointment,
  onWithdrawReminderConsent,
  onWithdrawGrievance,
}: RequestsDrawerProps) {
  if (!open) return null;
  const totalCount = appointments.length + grievances.length + dpdpRequests.length;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="requests-drawer-title"
      className="fixed inset-0 z-50 flex justify-end bg-ink/40 backdrop-blur-[2px]"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-md h-full bg-surface border-l border-border-hairline overflow-y-auto p-6 flex flex-col gap-6">
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-border-hairline">
          <div>
            <h2 id="requests-drawer-title" className="font-serif text-2xl font-normal text-ink">
              {tr(lang, 'Saved Requests & Consents', 'सहेजे गए अनुरोध व सहमतियाँ', 'जतन केलेल्या विनंत्या व संमती')}
            </h2>
            <p className="text-xs text-ink-muted mt-1">
              {tr(
                lang,
                'Stored locally in your browser. Manage appointments or withdraw DPDP consents anytime.',
                'आपके ब्राउज़र में सहेजा गया। कभी भी रद्द करें या सहमति वापस लें।',
                'तुमच्या ब्राउझरमध्ये स्थानिक पातळीवर जतन. कधीही भेटी व्यवस्थापित करा किंवा DPDP संमती मागे घ्या.'
              )}
            </p>
          </div>
          <button
            type="button"
            aria-label="Close saved requests drawer"
            onClick={onClose}
            className="p-1.5 rounded-md text-ink-muted hover:text-ink hover:bg-surface-subtle cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {totalCount === 0 ? (
          <p className="py-12 text-center text-sm text-ink-muted">
            {tr(
              lang,
              'No OPD bookings, grievances, or DPDP requests have been submitted yet.',
              'अभी तक कोई OPD बुकिंग, शिकायत या DPDP अनुरोध दर्ज नहीं हुआ है।',
              'अजून कोणतीही OPD बुकिंग, तक्रार किंवा DPDP विनंती नोंदवलेली नाही.'
            )}
          </p>
        ) : (
          <div className="space-y-8">
            {appointments.length > 0 && (
              <div className="space-y-3">
                <h3 className="text-xs font-medium text-ink-muted">
                  {tr(lang, 'OPD Appointments', 'OPD अपॉइंटमेंट', 'OPD अपॉइंटमेंट्स')} ({appointments.length})
                </h3>
                <div className="divide-y divide-border-hairline border-t border-b border-border-hairline">
                  {appointments.map((apt) => (
                    <div key={apt.id} className="py-3.5 space-y-1.5 text-xs">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono font-medium text-ink">{apt.referenceNo}</span>
                        <span className={apt.status === 'Confirmed' ? 'text-forest font-medium' : 'text-ink-muted'}>
                          {apt.status}
                        </span>
                      </div>
                      <p className="text-sm font-medium text-ink">{apt.doctorName}</p>
                      <p className="text-ink-muted">
                        {apt.patientName} · {apt.preferredDate} · {apt.timeSlot} ·{' '}
                        {formatInr(apt.feeInr)}
                      </p>
                      <p className="text-ink-muted">
                        {tr(lang, 'Reminders consent:', 'रिमाइंडर सहमति:', 'स्मरणपत्र संमती:')}{' '}
                        {apt.consentReminders
                          ? tr(lang, 'Granted', 'दी गई', 'दिलेली')
                          : tr(lang, 'Not granted / Withdrawn', 'नहीं दी / वापस ली', 'नाही / मागे घेतली')}
                      </p>
                      {apt.status === 'Confirmed' && (
                        <div className="pt-1.5 flex items-center gap-4">
                          {apt.consentReminders && (
                            <button
                              type="button"
                              onClick={() => onWithdrawReminderConsent(apt.id)}
                              className="text-ink underline underline-offset-2 hover:text-forest cursor-pointer"
                            >
                              {tr(lang, 'Withdraw SMS consent', 'SMS सहमति वापस लें', 'SMS संमती मागे घ्या')}
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => onCancelAppointment(apt.id)}
                            className="text-emergency underline underline-offset-2 cursor-pointer"
                          >
                            {tr(lang, 'Cancel visit', 'रद्द करें', 'भेट रद्द करा')}
                          </button>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {grievances.length > 0 && (
              <div className="space-y-3">
                <h3 className="text-xs font-medium text-ink-muted">
                  {tr(lang, 'Grievances', 'शिकायतें', 'तक्रारी')} ({grievances.length})
                </h3>
                <div className="divide-y divide-border-hairline border-t border-b border-border-hairline">
                  {grievances.map((grv) => (
                    <div key={grv.id} className="py-3.5 space-y-1.5 text-xs">
                      <div className="flex items-center justify-between">
                        <span className="font-mono font-medium text-ink">{grv.ticketNo}</span>
                        <span className="text-ink-muted">{grv.status}</span>
                      </div>
                      <p className="text-sm font-medium text-ink">{grv.category}</p>
                      <p className="text-ink-muted line-clamp-2">{grv.description}</p>
                      {grv.status !== 'Withdrawn' && (
                        <button
                          type="button"
                          onClick={() => onWithdrawGrievance(grv.id)}
                          className="pt-1 text-emergency underline underline-offset-2 cursor-pointer"
                        >
                          {tr(lang, 'Withdraw grievance', 'शिकायत वापस लें', 'तक्रार मागे घ्या')}
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {dpdpRequests.length > 0 && (
              <div className="space-y-3">
                <h3 className="text-xs font-medium text-ink-muted">
                  {tr(lang, 'DPDP Data Requests', 'DPDP डेटा अनुरोध', 'DPDP डेटा विनंत्या')} ({dpdpRequests.length})
                </h3>
                <div className="divide-y divide-border-hairline border-t border-b border-border-hairline">
                  {dpdpRequests.map((req) => (
                    <div key={req.id} className="py-3.5 space-y-1 text-xs">
                      <div className="flex items-center justify-between">
                        <span className="font-mono font-medium text-ink">{req.requestNo}</span>
                        <span className="text-forest">{req.status}</span>
                      </div>
                      <p className="text-sm font-medium text-ink">{req.requestType}</p>
                      <p className="text-ink-muted">{req.details}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
