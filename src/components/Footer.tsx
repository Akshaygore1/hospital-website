import { HOSPITAL_META } from '../data/hospitalData';
import type { ComplianceTab, Language } from '../types/hospital';
import { tr } from '../utils/hospitalLogic';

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
              {tr(lang, 'Emergency & Contacts', 'आपातकाल व संपर्क', 'आपत्कालीन व संपर्क')}
            </p>
            <p className="font-mono text-xs text-emergency">{HOSPITAL_META.emergencyPhone}</p>
            <p className="font-mono text-xs text-ink-muted">
              {tr(lang, 'Ambulance: ', 'एम्बुलेंस: ', 'रुग्णवाहिका: ')}
              {HOSPITAL_META.ambulancePhone}
            </p>
            <p className="font-mono text-xs text-ink-muted">
              {tr(lang, 'OPD Desk: ', 'OPD डेस्क: ', 'OPD कक्ष: ')}
              {HOSPITAL_META.opdDeskPhone}
            </p>
            <p className="text-xs text-ink-muted">{HOSPITAL_META.email}</p>
          </div>

          <div className="md:col-span-4 space-y-2.5 text-sm">
            <p className="text-xs font-medium text-ink">
              {tr(lang, 'Mandatory Disclosures', 'वैधानिक प्रकटीकरण', 'वैधानिक प्रगटीकरण')}
            </p>
            <ul className="grid grid-cols-2 gap-2 text-xs text-ink-muted">
              <li>
                <a href="#tariffs" className="hover:text-ink underline-offset-4 hover:underline">
                  {tr(lang, 'Statutory Rate Card', 'वैधानिक दर सूची', 'वैधानिक दरपत्रक')}
                </a>
              </li>
              <li>
                <a href="#patient-rights" className="hover:text-ink underline-offset-4 hover:underline">
                  {tr(lang, 'Patient Rights Charter', 'रोगी अधिकार चार्टर', 'रुग्ण हक्क सनद')}
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateCompliance('licenses')}
                  className="hover:text-ink underline-offset-4 hover:underline cursor-pointer"
                >
                  {tr(lang, 'PCPNDT & Licenses', 'PCPNDT व लाइसेंस', 'PCPNDT व परवाने')}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateCompliance('bmw')}
                  className="hover:text-ink underline-offset-4 hover:underline cursor-pointer"
                >
                  {tr(lang, 'BMW Waste Log', 'अपशिष्ट लॉग', 'कचरा व्यवस्थापन लॉग')}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateCompliance('dpdp')}
                  className="hover:text-ink underline-offset-4 hover:underline cursor-pointer"
                >
                  {tr(lang, 'DPDP Privacy Notice', 'DPDP गोपनीयता', 'DPDP गोपनीयता सूचना')}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateCompliance('grievance')}
                  className="hover:text-ink underline-offset-4 hover:underline cursor-pointer"
                >
                  {tr(lang, 'Grievance Officer', 'शिकायत अधिकारी', 'तक्रार निवारण अधिकारी')}
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-ink-muted">
          <p>
            © 2026 {HOSPITAL_META.name.en}.{' '}
            {tr(
              lang,
              'Demo institutional website modelled on Indian statutory norms.',
              'भारतीय वैधानिक मानकों पर आधारित मॉडल अस्पताल वेबसाइट।',
              'भारतीय वैधानिक मानकांवर आधारित नमुना रुग्णालय वेबसाइट.'
            )}
          </p>
          <p className="font-mono tabular-nums">
            {tr(lang, 'Last compliance review: ', 'अंतिम समीक्षा: ', 'अंतिम पडताळणी: ')}
            {HOSPITAL_META.complianceReviewedAt}
          </p>
        </div>
      </div>
    </footer>
  );
}
