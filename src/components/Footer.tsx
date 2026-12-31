import { HOSPITAL_META } from '../data/hospitalData';
import type { ComplianceTab, Language } from '../types/hospital';

interface FooterProps {
  lang: Language;
  onNavigateCompliance: (tab: ComplianceTab) => void;
}

export function Footer({ lang, onNavigateCompliance }: FooterProps) {
  return (
    <footer className="bg-canvas py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-border-hairline">
          <div className="md:col-span-5 space-y-3">
            <p className="font-serif text-2xl font-normal text-ink">
              {HOSPITAL_META.name[lang]}
            </p>
            <p className="text-sm text-ink-muted leading-relaxed max-w-sm">
              {HOSPITAL_META.address[lang]}
            </p>
            <p className="text-xs font-mono text-ink-muted">
              Reg. {HOSPITAL_META.registrationNo} · NABH {HOSPITAL_META.nabhNo} · HFR{' '}
              {HOSPITAL_META.hfrId}
            </p>
          </div>

          <div className="md:col-span-3 space-y-2.5 text-sm">
            <p className="text-xs font-medium text-ink">
              {lang === 'en' ? 'Emergency & Contacts' : 'आपातकाल व संपर्क'}
            </p>
            <p className="font-mono text-xs text-emergency">{HOSPITAL_META.emergencyPhone}</p>
            <p className="font-mono text-xs text-ink-muted">
              {lang === 'en' ? 'Ambulance: ' : 'एम्बुलेंस: '}
              {HOSPITAL_META.ambulancePhone}
            </p>
            <p className="font-mono text-xs text-ink-muted">
              {lang === 'en' ? 'OPD Desk: ' : 'OPD डेस्क: '}
              {HOSPITAL_META.opdDeskPhone}
            </p>
            <p className="text-xs text-ink-muted">{HOSPITAL_META.email}</p>
          </div>

          <div className="md:col-span-4 space-y-2.5 text-sm">
            <p className="text-xs font-medium text-ink">
              {lang === 'en' ? 'Mandatory Disclosures' : 'वैधानिक प्रकटीकरण'}
            </p>
            <ul className="grid grid-cols-2 gap-2 text-xs text-ink-muted">
              <li>
                <a href="#tariffs" className="hover:text-ink underline-offset-4 hover:underline">
                  {lang === 'en' ? 'Statutory Rate Card' : 'वैधानिक दर सूची'}
                </a>
              </li>
              <li>
                <a href="#patient-rights" className="hover:text-ink underline-offset-4 hover:underline">
                  {lang === 'en' ? 'Patient Rights Charter' : 'रोगी अधिकार चार्टर'}
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateCompliance('licenses')}
                  className="hover:text-ink underline-offset-4 hover:underline cursor-pointer"
                >
                  {lang === 'en' ? 'PCPNDT & Licenses' : 'PCPNDT व लाइसेंस'}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateCompliance('bmw')}
                  className="hover:text-ink underline-offset-4 hover:underline cursor-pointer"
                >
                  {lang === 'en' ? 'BMW Waste Log' : 'अपशिष्ट लॉग'}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateCompliance('dpdp')}
                  className="hover:text-ink underline-offset-4 hover:underline cursor-pointer"
                >
                  {lang === 'en' ? 'DPDP Privacy Notice' : 'DPDP गोपनीयता'}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateCompliance('grievance')}
                  className="hover:text-ink underline-offset-4 hover:underline cursor-pointer"
                >
                  {lang === 'en' ? 'Grievance Officer' : 'शिकायत अधिकारी'}
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-ink-muted">
          <p>
            © 2026 {HOSPITAL_META.name.en}.{' '}
            {lang === 'en'
              ? 'Demo institutional website modelled on Indian statutory norms.'
              : 'भारतीय वैधानिक मानकों पर आधारित मॉडल अस्पताल वेबसाइट।'}
          </p>
          <p className="font-mono tabular-nums">
            {lang === 'en' ? 'Last compliance review: ' : 'अंतिम समीक्षा: '}
            {HOSPITAL_META.complianceReviewedAt}
          </p>
        </div>
      </div>
    </footer>
  );
}
