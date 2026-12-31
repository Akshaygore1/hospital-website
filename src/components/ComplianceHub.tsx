import { AlertTriangle, CheckCircle2, Leaf, LockKeyhole, Scale, ShieldCheck } from 'lucide-react';
import { useState } from 'react';
import {
  BMW_WASTE_RECORDS,
  EMPANELLED_INSURERS,
  HOSPITAL_META,
  STATUTORY_LICENSES,
  UI_COPY,
} from '../data/hospitalData';
import type {
  ComplianceTab,
  DpdpRequestRecord,
  GrievanceRecord,
  Language,
} from '../types/hospital';
import { tr, validateDpdpInput, validateGrievanceInput } from '../utils/hospitalLogic';

interface ComplianceHubProps {
  lang: Language;
  activeTab: ComplianceTab;
  onChangeTab: (tab: ComplianceTab) => void;
  grievances: GrievanceRecord[];
  onSubmitGrievance: (input: {
    complainantName: string;
    mobile: string;
    email: string;
    category: GrievanceRecord['category'];
    description: string;
    consentGiven: boolean;
  }) => GrievanceRecord;
  dpdpRequests: DpdpRequestRecord[];
  onSubmitDpdpRequest: (input: {
    fullName: string;
    mobile: string;
    email: string;
    requestType: DpdpRequestRecord['requestType'];
    details: string;
    consentGiven: boolean;
  }) => DpdpRequestRecord;
  onOpenRequestsDrawer: () => void;
}

const TABS: Array<{ id: ComplianceTab; en: string; hi: string; mr: string }> = [
  { id: 'licenses', en: 'Statutory Licenses', hi: 'वैधानिक लाइसेंस', mr: 'वैधानिक परवाने' },
  { id: 'insurance', en: 'Insurance & PM-JAY', hi: 'बीमा व PM-JAY', mr: 'विमा व PM-JAY' },
  { id: 'bmw', en: 'BMW Environmental Log', hi: 'जैव-चिकित्सा अपशिष्ट', mr: 'जैव-वैद्यकीय कचरा नोंद' },
  { id: 'dpdp', en: 'DPDP Privacy & Data Rights', hi: 'DPDP गोपनीयता', mr: 'DPDP गोपनीयता व हक्क' },
  { id: 'grievance', en: 'Grievance Redressal', hi: 'शिकायत निवारण', mr: 'तक्रार निवारण' },
];

export function ComplianceHub({
  lang,
  activeTab,
  onChangeTab,
  grievances,
  onSubmitGrievance,
  dpdpRequests,
  onSubmitDpdpRequest,
  onOpenRequestsDrawer,
}: ComplianceHubProps) {
  // Grievance form state
  const [gName, setGName] = useState('');
  const [gMobile, setGMobile] = useState('');
  const [gEmail, setGEmail] = useState('');
  const [gCategory, setGCategory] = useState<GrievanceRecord['category']>('Billing & Tariff');
  const [gDesc, setGDesc] = useState('');
  const [gConsent, setGConsent] = useState(false);
  const [gErrors, setGErrors] = useState<Record<string, string>>({});
  const [gReceipt, setGReceipt] = useState<GrievanceRecord | null>(null);

  // DPDP form state
  const [dName, setDName] = useState('');
  const [dMobile, setDMobile] = useState('');
  const [dEmail, setDEmail] = useState('');
  const [dType, setDType] = useState<DpdpRequestRecord['requestType']>('Access Personal Data');
  const [dDetails, setDDetails] = useState('');
  const [dConsent, setDConsent] = useState(false);
  const [dErrors, setDErrors] = useState<Record<string, string>>({});
  const [dReceipt, setDReceipt] = useState<DpdpRequestRecord | null>(null);

  const totalBmwKg = BMW_WASTE_RECORDS.reduce((sum, r) => sum + r.monthlyKg, 0);

  const handleGrievanceSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validateGrievanceInput({
      complainantName: gName,
      mobile: gMobile,
      email: gEmail,
      description: gDesc,
      consentGiven: gConsent,
    });
    setGErrors(errs);
    if (Object.keys(errs).length > 0) return;

    const created = onSubmitGrievance({
      complainantName: gName.trim(),
      mobile: gMobile.trim(),
      email: gEmail.trim(),
      category: gCategory,
      description: gDesc.trim(),
      consentGiven: gConsent,
    });
    setGReceipt(created);
    setGName('');
    setGMobile('');
    setGEmail('');
    setGDesc('');
    setGConsent(false);
  };

  const handleDpdpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validateDpdpInput({
      fullName: dName,
      mobile: dMobile,
      email: dEmail,
      details: dDetails,
      consentGiven: dConsent,
    });
    setDErrors(errs);
    if (Object.keys(errs).length > 0) return;

    const created = onSubmitDpdpRequest({
      fullName: dName.trim(),
      mobile: dMobile.trim(),
      email: dEmail.trim(),
      requestType: dType,
      details: dDetails.trim(),
      consentGiven: dConsent,
    });
    setDReceipt(created);
    setDName('');
    setDMobile('');
    setDEmail('');
    setDDetails('');
    setDConsent(false);
  };

  return (
    <section id="compliance" className="scroll-mt-16 py-16 lg:py-24 border-b border-border-hairline bg-canvas">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-medium text-forest tracking-wide mb-2">
            {UI_COPY.sections.complianceKicker[lang]}
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-normal text-ink tracking-tight">
            {UI_COPY.sections.complianceTitle[lang]}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-ink-muted leading-relaxed">
            {UI_COPY.sections.complianceSub[lang]}
          </p>
        </div>

        {/* Underline tab bar */}
        <div
          role="tablist"
          aria-label="Regulatory compliance disclosures"
          className="flex items-center gap-6 border-b border-border-hairline overflow-x-auto mb-8"
        >
          {TABS.map((tab) => (
            <button
              key={tab.id}
              role="tab"
              type="button"
              aria-selected={activeTab === tab.id}
              onClick={() => onChangeTab(tab.id)}
              className={`pb-3.5 text-sm font-medium border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === tab.id
                  ? 'border-forest text-ink'
                  : 'border-transparent text-ink-muted hover:text-ink'
              }`}
            >
              {tab[lang]}
            </button>
          ))}
        </div>

        {/* Panel 1: Statutory Licenses */}
        {activeTab === 'licenses' && (
          <div className="space-y-6">
            {/* Mandatory bilingual PCPNDT legal prohibition notice */}
            <div className="p-5 rounded-lg border border-emergency/30 bg-emergency-tint flex items-start gap-3.5">
              <AlertTriangle className="w-5 h-5 text-emergency shrink-0 mt-0.5" aria-hidden="true" />
              <div className="space-y-1 text-sm">
                <p className="font-semibold text-emergency">
                  {tr(
                    lang,
                    'Statutory PCPNDT Notice — Sex Determination Prohibited',
                    'वैधानिक PCPNDT सूचना — लिंग निर्धारण कानूनन अपराध है',
                    'वैधानिक PCPNDT सूचना — लिंग निदान कायद्याने गुन्हा आहे'
                  )}
                </p>
                <p className="text-ink leading-relaxed">
                  {tr(
                    lang,
                    'Pre-natal sex determination is strictly illegal and punishable under the Pre-Conception and Pre-Natal Diagnostic Techniques (PCPNDT) Act, 1994. Registration No.: ',
                    'गर्भधारण पूर्व एवं प्रसव पूर्व निदान तकनीक (PCPNDT) अधिनियम, 1994 के अंतर्गत लिंग निर्धारण पूर्णतः प्रतिबंधित और दंडनीय अपराध है। पंजीकरण संख्या: ',
                    'गर्भधारणापूर्व व प्रसूतीपूर्व निदान तंत्र (PCPNDT) अधिनियम, १९९४ अंतर्गत लिंग निदान करणे पूर्णपणे बेकायदेशीर आणि दंडनीय गुन्हा आहे. नोंदणी क्रमांक: '
                  )}
                  <span className="font-mono font-medium">{HOSPITAL_META.pcpndtNo}</span>
                </p>
              </div>
            </div>

            <div className="bg-surface border border-border-hairline rounded-lg overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[720px]">
                  <thead>
                    <tr className="border-b border-border-hairline bg-surface-subtle/60 text-xs font-medium text-ink-muted">
                      <th className="py-3.5 px-5">{tr(lang, 'Licence / Accreditation', 'लाइसेंस / मान्यता', 'परवाना / मान्यता')}</th>
                      <th className="py-3.5 px-4">{tr(lang, 'Certificate No.', 'प्रमाणपत्र संख्या', 'प्रमाणपत्र क्र.')}</th>
                      <th className="py-3.5 px-4">{tr(lang, 'Valid Until', 'वैधता', 'वैधता')}</th>
                      <th className="py-3.5 px-5">{tr(lang, 'Status', 'स्थिति', 'स्थिती')}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border-hairline text-sm">
                    {STATUTORY_LICENSES.map((lic) => (
                      <tr key={lic.id} className="hover:bg-surface-subtle/40 transition-colors">
                        <td className="py-4 px-5">
                          <div className="font-medium text-ink">{lic.title[lang]}</div>
                          <div className="text-xs text-ink-muted mt-0.5">
                            {lic.authority[lang]} · {lic.scope[lang]}
                          </div>
                        </td>
                        <td className="py-4 px-4 font-mono text-xs sm:text-sm text-ink whitespace-nowrap">
                          {lic.certificateNo}
                        </td>
                        <td className="py-4 px-4 font-mono text-xs sm:text-sm text-ink-muted whitespace-nowrap tabular-nums">
                          {lic.validUntil}
                        </td>
                        <td className="py-4 px-5 text-xs sm:text-sm font-medium text-forest whitespace-nowrap">
                          {lic.status[lang]}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Panel 2: Insurance & PM-JAY */}
        {activeTab === 'insurance' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8 bg-surface border border-border-hairline rounded-lg overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[600px]">
                  <thead>
                    <tr className="border-b border-border-hairline bg-surface-subtle/60 text-xs font-medium text-ink-muted">
                      <th className="py-3.5 px-5">{tr(lang, 'Scheme / Insurer / TPA', 'योजना / बीमा / TPA', 'योजना / विमा / TPA')}</th>
                      <th className="py-3.5 px-4">{tr(lang, 'Category', 'श्रेणी', 'प्रकार')}</th>
                      <th className="py-3.5 px-4">{tr(lang, 'Turnaround', 'अनुमानित समय', 'अंदाजित वेळ')}</th>
                      <th className="py-3.5 px-5 text-right">{tr(lang, 'Desk Ext.', 'डेस्क एक्सटेंशन', 'डेस्क विस्तार')}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border-hairline text-sm">
                    {EMPANELLED_INSURERS.map((ins) => (
                      <tr key={ins.id} className="hover:bg-surface-subtle/40 transition-colors">
                        <td className="py-3.5 px-5">
                          <div className="font-medium text-ink">{ins.name}</div>
                          <div className="text-xs text-ink-muted mt-0.5">{ins.notes[lang]}</div>
                        </td>
                        <td className="py-3.5 px-4 text-xs text-ink-muted whitespace-nowrap">
                          {ins.type === 'govt'
                            ? tr(lang, 'Govt. Scheme', 'सरकारी योजना', 'सरकारी योजना')
                            : ins.type === 'insurer'
                              ? tr(lang, 'Direct Insurer', 'बीमा कंपनी', 'विमा कंपनी')
                              : 'TPA'}
                        </td>
                        <td className="py-3.5 px-4 text-xs text-ink whitespace-nowrap">
                          {ins.cashlessTurnaround[lang]}
                        </td>
                        <td className="py-3.5 px-5 text-right font-mono text-xs text-ink-muted whitespace-nowrap">
                          {ins.deskExtension}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <aside className="lg:col-span-4 bg-surface border border-border-hairline rounded-lg p-6 space-y-4">
              <div className="flex items-center gap-2 text-forest">
                <ShieldCheck className="w-5 h-5" aria-hidden="true" />
                <h3 className="font-serif text-xl font-normal text-ink">
                  {tr(lang, 'IRDAI Cashless Checklist', 'IRDAI कैशलेस दस्तावेज़', 'IRDAI कॅशलेस कागदपत्रे')}
                </h3>
              </div>
              <p className="text-xs text-ink-muted leading-relaxed">
                {tr(
                  lang,
                  'Per IRDAI norms, initial cashless authorization is requested within 1 hour and discharge clearance tracked within 3 hours of final bill submission.',
                  'IRDAI मानकों के अनुसार प्रारंभिक कैशलेस स्वीकृति 1 घंटे और अंतिम बिल जमा होने के 3 घंटे के भीतर डिस्चार्ज प्रक्रिया ट्रैक की जाती है।',
                  'IRDAI नियमांनुसार प्रारंभिक कॅशलेस मंजुरी १ तासात आणि अंतिम बिल सादर केल्यानंतर ३ तासांत डिस्चार्ज प्रक्रिया ट्रॅक केली जाते.'
                )}
              </p>
              <ul className="divide-y divide-border-hairline border-t border-border-hairline text-sm text-ink">
                <li className="py-2.5">
                  {tr(lang, '1. Valid Health Insurance / PM-JAY / CGHS Card', '1. वैध बीमा / PM-JAY / CGHS कार्ड', '१. वैध आरोग्य विमा / PM-JAY / CGHS कार्ड')}
                </li>
                <li className="py-2.5">
                  {tr(lang, '2. Government Photo ID (Aadhaar / PAN / Voter ID)', '2. सरकारी फोटो पहचान पत्र', '२. सरकारी फोटो ओळखपत्र (आधार / पॅन / मतदार ओळखपत्र)')}
                </li>
                <li className="py-2.5">
                  {tr(lang, '3. Doctor admission advice & recent diagnostic reports', '3. चिकित्सक का भर्ती परामर्श व जांच रिपोर्ट', '३. डॉक्टरांचा प्रवेश सल्ला व अलीकडील तपासणी अहवाल')}
                </li>
                <li className="py-2.5">
                  {tr(lang, '4. Past treatment summary for pre-existing conditions', '4. पूर्व बीमारी के उपचार का सारांश (यदि हो)', '४. पूर्वीच्या आजारावरील उपचाराचा सारांश (असल्यास)')}
                </li>
              </ul>
              <p className="text-xs text-ink-muted font-mono">
                {tr(lang, 'TPA Desk: 08:00–20:00 IST · ', 'TPA डेस्क: 08:00–20:00 IST · ', 'TPA डेस्क: 08:00–20:00 IST · ')}
                {HOSPITAL_META.opdDeskPhone}
              </p>
            </aside>
          </div>
        )}

        {/* Panel 3: BMW Environmental Log */}
        {activeTab === 'bmw' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 bg-surface border border-border-hairline rounded-lg">
              <div className="flex items-start gap-3">
                <Leaf className="w-5 h-5 text-forest shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="font-medium text-ink text-sm">
                    {tr(
                      lang,
                      'Biomedical Waste Management Rules — Monthly Disclosure (Nov 2026)',
                      'जैव-चिकित्सा अपशिष्ट प्रबंधन नियम — मासिक विवरण (नवंबर 2026)',
                      'जैव-वैद्यकीय कचरा व्यवस्थापन नियम — मासिक प्रकटीकरण (नोव्हेंबर २०२६)'
                    )}
                  </p>
                  <p className="text-xs text-ink-muted mt-1">
                    {tr(lang, 'SPCB Authorisation:', 'प्रदूषण बोर्ड प्राधिकरण:', 'MPCB / प्रदूषण मंडळ प्राधिकार:')}{' '}
                    <span className="font-mono text-ink">{HOSPITAL_META.spcbBmwAuth}</span> · CBWTF:{' '}
                    {HOSPITAL_META.cbwtfPartner}
                  </p>
                </div>
              </div>
              <div className="text-left sm:text-right shrink-0">
                <p className="text-xs text-ink-muted">{tr(lang, 'Total Treated', 'कुल निस्तारित', 'एकूण प्रक्रिया केलेला')}</p>
                <p className="font-mono text-xl font-medium text-ink tabular-nums">
                  {totalBmwKg.toLocaleString('en-IN')} kg
                </p>
              </div>
            </div>

            <div className="bg-surface border border-border-hairline rounded-lg overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[660px]">
                  <thead>
                    <tr className="border-b border-border-hairline bg-surface-subtle/60 text-xs font-medium text-ink-muted">
                      <th className="py-3.5 px-5">{tr(lang, 'Segregation Bin Category', 'श्रेणी (रंग कोड)', 'वर्गीकरण डबा श्रेणी (रंग कोड)')}</th>
                      <th className="py-3.5 px-4">{tr(lang, 'Waste Contents', 'अपशिष्ट प्रकार', 'कचऱ्याचे घटक')}</th>
                      <th className="py-3.5 px-4 text-right">{tr(lang, 'Monthly Qty (kg)', 'मासिक मात्रा (किग्रा)', 'मासिक प्रमाण (किलो)')}</th>
                      <th className="py-3.5 px-5">{tr(lang, 'Authorised Treatment', 'अधिकृत निस्तारण विधि', 'अधिकृत प्रक्रिया पद्धत')}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border-hairline text-sm">
                    {BMW_WASTE_RECORDS.map((row) => (
                      <tr key={row.id} className="hover:bg-surface-subtle/40 transition-colors">
                        <td className="py-4 px-5 font-medium text-ink">
                          <div className="flex items-center gap-2.5">
                            <span
                              className={`w-3 h-3 rounded-sm shrink-0 ${row.swatchClass}`}
                              aria-hidden="true"
                            />
                            <span>{row.categoryLabel[lang]}</span>
                          </div>
                        </td>
                        <td className="py-4 px-4 text-xs text-ink-muted max-w-xs leading-relaxed">
                          {row.contents[lang]}
                        </td>
                        <td className="py-4 px-4 text-right font-mono tabular-nums font-medium text-ink whitespace-nowrap">
                          {row.monthlyKg} kg
                        </td>
                        <td className="py-4 px-5 text-xs text-ink-muted">
                          {row.treatmentMethod[lang]}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Panel 4: DPDP Act 2023 Privacy Notice & Data Principal Rights */}
        {activeTab === 'dpdp' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-6 space-y-5 bg-surface border border-border-hairline rounded-lg p-6">
              <div className="flex items-center gap-2 text-forest">
                <LockKeyhole className="w-5 h-5" aria-hidden="true" />
                <h3 className="font-serif text-2xl font-normal text-ink">
                  {tr(lang, 'Privacy Notice (DPDP Act, 2023)', 'गोपनीयता सूचना (DPDP अधिनियम, 2023)', 'गोपनीयता सूचना (DPDP अधिनियम, २०२३)')}
                </h3>
              </div>

              <div className="space-y-4 text-sm text-ink-muted leading-relaxed">
                <p>
                  <strong className="text-ink font-medium">
                    {tr(lang, 'Data Fiduciary: ', 'डेटा न्यासी: ', 'डेटा विश्वस्त (Data Fiduciary): ')}
                  </strong>
                  {HOSPITAL_META.name[lang]}, {HOSPITAL_META.address[lang]}.
                </p>
                <p>
                  {tr(
                    lang,
                    'Personal and health data collected via appointment, inquiry, grievance, or admission forms is processed solely for delivering clinical care, statutory record-keeping, billing, and consented reminders. We do not sell patient data or use hidden pre-checked consent boxes.',
                    'नियुक्ति, शिकायत या भर्ती फॉर्म के माध्यम से एकत्रित व्यक्तिगत और स्वास्थ्य डेटा का उपयोग केवल चिकित्सा देखभाल, वैधानिक रिकॉर्ड, बिलिंग और सहमति-आधारित अनुस्मारक के लिए किया जाता है।',
                    'भेट, चौकशी, तक्रार किंवा प्रवेश अर्जांद्वारे गोळा केलेला वैयक्तिक व आरोग्य डेटा केवळ वैद्यकीय सेवा, वैधानिक नोंदी, बिलिंग आणि संमतीवर आधारित स्मरणपत्रांसाठी वापरला जातो. आम्ही रुग्णांचा डेटा विकत नाही किंवा पूर्व-निवडलेले संमती बॉक्स वापरत नाही.'
                  )}
                </p>
                <p>
                  <strong className="text-ink font-medium">
                    {tr(lang, 'Retention & Security: ', 'सुरक्षा एवं संग्रहण: ', 'सुरक्षितता व जतन: ')}
                  </strong>
                  {tr(
                    lang,
                    'Data is protected with SSL/TLS encryption, role-based access, and audit logging aligned with CERT-In directions and NABH EHR guidelines.',
                    'डेटा SSL/TLS एन्क्रिप्शन, भूमिका-आधारित पहुंच और CERT-In सुरक्षा मानकों द्वारा संरक्षित है।',
                    'डेटा SSL/TLS एन्क्रिप्शन, भूमिका-आधारित प्रवेश आणि CERT-In व NABH EHR मार्गदर्शक तत्त्वांनुसार सुरक्षित ठेवला जातो.'
                  )}
                </p>
              </div>

              <div className="pt-4 border-t border-border-hairline space-y-1 text-xs sm:text-sm">
                <p className="font-medium text-ink">{HOSPITAL_META.dpo.designation[lang]}</p>
                <p className="text-ink-muted">{HOSPITAL_META.dpo.name}</p>
                <p className="font-mono text-xs text-ink">
                  {HOSPITAL_META.dpo.email} · {HOSPITAL_META.dpo.phone}
                </p>
                <p className="text-xs text-ink-muted">{HOSPITAL_META.dpo.hours[lang]}</p>
              </div>
            </div>

            <div className="lg:col-span-6 bg-surface border border-border-hairline rounded-lg p-6">
              <h3 className="font-serif text-xl font-normal text-ink">
                {tr(lang, 'Exercise Data Principal Rights', 'डेटा प्रिंसिपल अधिकार अनुरोध', 'डेटा प्रिन्सिपल हक्क विनंती')}
              </h3>
              <p className="mt-1 text-xs text-ink-muted">
                {tr(
                  lang,
                  'Submit an access, correction, consent withdrawal, or erasure request. Statutory response window: 7 working days.',
                  'डेटा पहुंच, सुधार, सहमति वापसी या हटाने का अनुरोध दर्ज करें।',
                  'डेटा पाहणे, दुरुस्ती, संमती मागे घेणे किंवा हटविण्यासाठी विनंती करा. वैधानिक प्रतिसाद कालावधी: ७ कार्यदिवस.'
                )}
              </p>

              {dReceipt && (
                <div className="mt-4 p-4 rounded-md bg-forest-tint border border-forest/30 text-sm">
                  <p className="font-medium text-forest flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                    {tr(lang, 'Request logged: ', 'अनुरोध दर्ज: ', 'विनंती नोंदवली गेली: ')}
                    <span className="font-mono">{dReceipt.requestNo}</span>
                  </p>
                  <button
                    type="button"
                    onClick={onOpenRequestsDrawer}
                    className="mt-2 text-xs font-medium text-ink underline cursor-pointer"
                  >
                    {tr(
                      lang,
                      `View all saved requests (${dpdpRequests.length} DPDP)`,
                      `सहेजे गए अनुरोध देखें (${dpdpRequests.length})`,
                      `जतन केलेल्या विनंत्या पहा (${dpdpRequests.length} DPDP)`
                    )}
                  </button>
                </div>
              )}

              <form onSubmit={handleDpdpSubmit} className="mt-5 space-y-4" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="dpdp-name" className="block text-xs font-medium text-ink mb-1">
                      {tr(lang, 'Full Name *', 'पूरा नाम *', 'पूर्ण नाव *')}
                    </label>
                    <input
                      id="dpdp-name"
                      type="text"
                      value={dName}
                      onChange={(e) => setDName(e.target.value)}
                      className="w-full px-3 py-2 text-sm bg-canvas border border-border-hairline rounded-md text-ink"
                    />
                    {dErrors.fullName && <p className="mt-1 text-xs text-emergency">{dErrors.fullName}</p>}
                  </div>
                  <div>
                    <label htmlFor="dpdp-mobile" className="block text-xs font-medium text-ink mb-1">
                      {tr(lang, 'Registered Mobile (+91) *', 'पंजीकृत मोबाइल (+91) *', 'नोंदणीकृत मोबाइल (+91) *')}
                    </label>
                    <input
                      id="dpdp-mobile"
                      type="tel"
                      value={dMobile}
                      onChange={(e) => setDMobile(e.target.value)}
                      placeholder="98XXXXXXXX"
                      className="w-full px-3 py-2 text-sm bg-canvas border border-border-hairline rounded-md text-ink"
                    />
                    {dErrors.mobile && <p className="mt-1 text-xs text-emergency">{dErrors.mobile}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="dpdp-email" className="block text-xs font-medium text-ink mb-1">
                      {tr(lang, 'Email Address *', 'ईमेल पता *', 'ईमेल पत्ता *')}
                    </label>
                    <input
                      id="dpdp-email"
                      type="email"
                      value={dEmail}
                      onChange={(e) => setDEmail(e.target.value)}
                      className="w-full px-3 py-2 text-sm bg-canvas border border-border-hairline rounded-md text-ink"
                    />
                    {dErrors.email && <p className="mt-1 text-xs text-emergency">{dErrors.email}</p>}
                  </div>
                  <div>
                    <label htmlFor="dpdp-type" className="block text-xs font-medium text-ink mb-1">
                      {tr(lang, 'Request Type', 'अनुरोध प्रकार', 'विनंतीचा प्रकार')}
                    </label>
                    <select
                      id="dpdp-type"
                      value={dType}
                      onChange={(e) => setDType(e.target.value as DpdpRequestRecord['requestType'])}
                      className="w-full px-3 py-2 text-sm bg-canvas border border-border-hairline rounded-md text-ink"
                    >
                      <option value="Access Personal Data">{tr(lang, 'Access Personal Data', 'व्यक्तिगत डेटा देखें', 'वैयक्तिक डेटा पहा')}</option>
                      <option value="Correct Data">{tr(lang, 'Correct Data', 'डेटा सुधार', 'डेटा दुरुस्ती')}</option>
                      <option value="Withdraw Consent">{tr(lang, 'Withdraw Consent', 'सहमति वापस लें', 'संमती मागे घ्या')}</option>
                      <option value="Erase Data">{tr(lang, 'Erase Data', 'डेटा हटाएं', 'डेटा हटवा')}</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="dpdp-details" className="block text-xs font-medium text-ink mb-1">
                    {tr(lang, 'Details of Request *', 'अनुरोध विवरण *', 'विनंतीचा तपशील *')}
                  </label>
                  <textarea
                    id="dpdp-details"
                    rows={3}
                    value={dDetails}
                    onChange={(e) => setDDetails(e.target.value)}
                    placeholder={tr(
                      lang,
                      'Specify OPD ID, date, or personal record you wish to access, correct, or erase.',
                      'OPD ID या संबंधित रिकॉर्ड का विवरण लिखें।',
                      'OPD ID, दिनांक किंवा संबंधित नोंदीचा तपशील नमूद करा.'
                    )}
                    className="w-full px-3 py-2 text-sm bg-canvas border border-border-hairline rounded-md text-ink"
                  />
                  {dErrors.details && <p className="mt-1 text-xs text-emergency">{dErrors.details}</p>}
                </div>

                <label className="flex items-start gap-2.5 text-xs text-ink-muted cursor-pointer">
                  <input
                    type="checkbox"
                    checked={dConsent}
                    onChange={(e) => setDConsent(e.target.checked)}
                    className="mt-0.5 w-4 h-4 accent-forest shrink-0"
                  />
                  <span>
                    {tr(
                      lang,
                      'I explicitly consent to the Data Protection Officer processing these details solely to verify my identity and fulfill this DPDP Act 2023 request.',
                      'मैं अपनी पहचान सत्यापित करने और इस DPDP अनुरोध को पूर्ण करने हेतु सहमति देता/देती हूँ।',
                      'माझी ओळख पडताळण्यासाठी आणि ही DPDP अधिनियम २०२३ विनंती पूर्ण करण्यासाठी डेटा संरक्षण अधिकाऱ्याला या तपशिलांवर प्रक्रिया करण्यास मी स्पष्ट संमती देतो/देते.'
                    )}
                  </span>
                </label>
                {dErrors.consentGiven && (
                  <p className="text-xs text-emergency">{dErrors.consentGiven}</p>
                )}

                <button
                  type="submit"
                  className="px-5 py-2.5 text-sm font-medium text-white bg-forest rounded-md hover:bg-forest-hover transition-colors cursor-pointer"
                >
                  {tr(lang, 'Submit DPDP Request', 'DPDP अनुरोध जमा करें', 'DPDP विनंती सादर करा')}
                </button>
              </form>
            </div>
          </div>
        )}

        {/* Panel 5: Grievance Redressal Mechanism */}
        {activeTab === 'grievance' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 space-y-6 bg-surface border border-border-hairline rounded-lg p-6">
              <div className="flex items-center gap-2 text-forest">
                <Scale className="w-5 h-5" aria-hidden="true" />
                <h3 className="font-serif text-2xl font-normal text-ink">
                  {HOSPITAL_META.gro.designation[lang]}
                </h3>
              </div>

              <div className="space-y-1 text-sm">
                <p className="font-medium text-ink">{HOSPITAL_META.gro.name}</p>
                <p className="text-ink-muted">{HOSPITAL_META.gro.hours[lang]}</p>
                <p className="font-mono text-xs sm:text-sm text-ink pt-1">
                  {HOSPITAL_META.gro.phone}
                </p>
                <p className="font-mono text-xs sm:text-sm text-forest">
                  {HOSPITAL_META.gro.email}
                </p>
              </div>

              <div className="pt-4 border-t border-border-hairline space-y-3">
                <p className="text-xs font-medium text-ink">
                  {tr(lang, '3-Tier Statutory Escalation Pathway', 'त्रि-स्तरीय शिकायत निवारण प्रक्रिया', 'त्रि-स्तरीय वैधानिक तक्रार निवारण प्रणाली')}
                </p>
                <ol className="space-y-3 text-xs text-ink-muted leading-relaxed">
                  <li>
                    <strong className="text-ink">{tr(lang, 'Tier 1 (0–7 days):', 'स्तर 1 (0–7 दिन):', 'स्तर १ (०–७ दिवस):')}</strong>{' '}
                    {tr(
                      lang,
                      'Hospital Grievance Redressal Officer (written acknowledgement within 24 hours).',
                      'अस्पताल शिकायत निवारण अधिकारी (24 घंटे में लिखित पावती)।',
                      'रुग्णालय तक्रार निवारण अधिकारी (२४ तासांत लेखी पोचपावती).'
                    )}
                  </li>
                  <li>
                    <strong className="text-ink">{tr(lang, 'Tier 2 (8–30 days):', 'स्तर 2 (8–30 दिन):', 'स्तर २ (८–३० दिवस):')}</strong>{' '}
                    {tr(
                      lang,
                      'Medical Director Review Committee or District Registering Authority (Pune).',
                      'चिकित्सा निदेशक समीक्षा समिति / जिला पंजीकरण प्राधिकरण।',
                      'वैद्यकीय संचालक आढावा समिती किंवा जिल्हा नोंदणी प्राधिकरण (पुणे).'
                    )}
                  </li>
                  <li>
                    <strong className="text-ink">{tr(lang, 'Tier 3 (Statutory):', 'स्तर 3 (वैधानिक):', 'स्तर ३ (वैधानिक):')}</strong>{' '}
                    {tr(
                      lang,
                      'Maharashtra Medical Council (MMC), NMC Grievance Portal, or District Consumer Disputes Redressal Commission.',
                      'महाराष्ट्र मेडिकल काउंसिल (MMC), NMC पोर्टल या उपभोक्ता विवाद निवारण आयोग।',
                      'महाराष्ट्र मेडिकल कौन्सिल (MMC), NMC तक्रार पोर्टल किंवा जिल्हा ग्राहक तक्रार निवारण आयोग.'
                    )}
                  </li>
                </ol>
              </div>
            </div>

            <div className="lg:col-span-7 bg-surface border border-border-hairline rounded-lg p-6">
              <h3 className="font-serif text-xl font-normal text-ink">
                {tr(lang, 'File a Formal Grievance', 'औपचारिक शिकायत दर्ज करें', 'औपचारिक तक्रार नोंदवा')}
              </h3>
              <p className="mt-1 text-xs text-ink-muted">
                {tr(
                  lang,
                  'Receive a tracking ticket immediately saved to this browser for quick reference.',
                  'तत्काल ट्रैकिंग टिकट प्राप्त करें जो इस ब्राउज़र में सहेजा जाएगा।',
                  'त्वरीत संदर्भासाठी या ब्राउझरमध्ये जतन केलेले ट्रॅकिंग तिकीट तात्काळ मिळवा.'
                )}
              </p>

              {gReceipt && (
                <div className="mt-4 p-4 rounded-md bg-forest-tint border border-forest/30 text-sm">
                  <p className="font-medium text-forest flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                    {tr(lang, 'Grievance registered: ', 'शिकायत दर्ज हुई: ', 'तक्रार नोंदवली गेली: ')}
                    <span className="font-mono">{gReceipt.ticketNo}</span>
                  </p>
                  <p className="mt-1 text-xs text-ink-muted">
                    {tr(
                      lang,
                      `Target resolution window: ${gReceipt.slaTargetDays} working days.`,
                      `समाधान समय सीमा: ${gReceipt.slaTargetDays} कार्य दिवस।`,
                      `निवारण कालावधी: ${gReceipt.slaTargetDays} कार्यदिवस.`
                    )}
                  </p>
                  <button
                    type="button"
                    onClick={onOpenRequestsDrawer}
                    className="mt-2 text-xs font-medium text-ink underline cursor-pointer"
                  >
                    {tr(
                      lang,
                      `Track saved grievances (${grievances.length})`,
                      `शिकायत स्थिति देखें (${grievances.length})`,
                      `जतन केलेल्या तक्रारी पहा (${grievances.length})`
                    )}
                  </button>
                </div>
              )}

              <form onSubmit={handleGrievanceSubmit} className="mt-5 space-y-4" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="grv-name" className="block text-xs font-medium text-ink mb-1">
                      {tr(lang, 'Your Full Name *', 'आपका पूरा नाम *', 'तुमचे पूर्ण नाव *')}
                    </label>
                    <input
                      id="grv-name"
                      type="text"
                      value={gName}
                      onChange={(e) => setGName(e.target.value)}
                      className="w-full px-3 py-2 text-sm bg-canvas border border-border-hairline rounded-md text-ink"
                    />
                    {gErrors.complainantName && (
                      <p className="mt-1 text-xs text-emergency">{gErrors.complainantName}</p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="grv-mobile" className="block text-xs font-medium text-ink mb-1">
                      {tr(lang, 'Mobile Number (+91) *', 'मोबाइल नंबर (+91) *', 'मोबाइल नंबर (+91) *')}
                    </label>
                    <input
                      id="grv-mobile"
                      type="tel"
                      value={gMobile}
                      onChange={(e) => setGMobile(e.target.value)}
                      placeholder="98XXXXXXXX"
                      className="w-full px-3 py-2 text-sm bg-canvas border border-border-hairline rounded-md text-ink"
                    />
                    {gErrors.mobile && <p className="mt-1 text-xs text-emergency">{gErrors.mobile}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="grv-email" className="block text-xs font-medium text-ink mb-1">
                      {tr(lang, 'Email (Optional)', 'ईमेल (वैकल्पिक)', 'ईमेल (ऐच्छिक)')}
                    </label>
                    <input
                      id="grv-email"
                      type="email"
                      value={gEmail}
                      onChange={(e) => setGEmail(e.target.value)}
                      className="w-full px-3 py-2 text-sm bg-canvas border border-border-hairline rounded-md text-ink"
                    />
                    {gErrors.email && <p className="mt-1 text-xs text-emergency">{gErrors.email}</p>}
                  </div>
                  <div>
                    <label htmlFor="grv-cat" className="block text-xs font-medium text-ink mb-1">
                      {tr(lang, 'Grievance Category', 'शिकायत श्रेणी', 'तक्रारीचा प्रकार')}
                    </label>
                    <select
                      id="grv-cat"
                      value={gCategory}
                      onChange={(e) => setGCategory(e.target.value as GrievanceRecord['category'])}
                      className="w-full px-3 py-2 text-sm bg-canvas border border-border-hairline rounded-md text-ink"
                    >
                      <option value="Billing & Tariff">{tr(lang, 'Billing & Tariff', 'बिलिंग व दर', 'बिलिंग व दरपत्रक')}</option>
                      <option value="Clinical Care">{tr(lang, 'Clinical Care', 'चिकित्सा सेवा', 'वैद्यकीय सेवा')}</option>
                      <option value="Staff Conduct">{tr(lang, 'Staff Conduct', 'कर्मचारी व्यवहार', 'कर्मचारी वर्तणूक')}</option>
                      <option value="Records Access">{tr(lang, 'Records Access', 'रिकॉर्ड प्राप्ति', 'कागदपत्रे मिळवणे')}</option>
                      <option value="Facility & Safety">{tr(lang, 'Facility & Safety', 'सुविधा व सुरक्षा', 'सुविधा व सुरक्षितता')}</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="grv-desc" className="block text-xs font-medium text-ink mb-1">
                    {tr(lang, 'Description of Concern *', 'शिकायत का विवरण *', 'तक्रारीचा तपशील *')}
                  </label>
                  <textarea
                    id="grv-desc"
                    rows={3}
                    value={gDesc}
                    onChange={(e) => setGDesc(e.target.value)}
                    placeholder={tr(
                      lang,
                      'Include date, ward/department, and bill or OPD reference if available.',
                      'दिनांक, विभाग व संदर्भ संख्या (यदि हो) शामिल करें।',
                      'दिनांक, विभाग किंवा वॉर्ड आणि बिल/OPD संदर्भ क्रमांक (असल्यास) नमूद करा.'
                    )}
                    className="w-full px-3 py-2 text-sm bg-canvas border border-border-hairline rounded-md text-ink"
                  />
                  {gErrors.description && (
                    <p className="mt-1 text-xs text-emergency">{gErrors.description}</p>
                  )}
                </div>

                <label className="flex items-start gap-2.5 text-xs text-ink-muted cursor-pointer">
                  <input
                    type="checkbox"
                    checked={gConsent}
                    onChange={(e) => setGConsent(e.target.checked)}
                    className="mt-0.5 w-4 h-4 accent-forest shrink-0"
                  />
                  <span>
                    {tr(
                      lang,
                      'I give explicit consent under the DPDP Act 2023 for the Grievance Redressal Officer to review this complaint and contact me regarding its resolution.',
                      'मैं इस शिकायत की जांच व समाधान हेतु संपर्क करने के लिए DPDP अधिनियम 2023 के अंतर्गत स्पष्ट सहमति देता/देती हूँ।',
                      'या तक्रारीचा आढावा घेण्यासाठी आणि निवारणाबाबत माझ्याशी संपर्क साधण्यासाठी DPDP अधिनियम २०२३ अंतर्गत मी स्पष्ट संमती देतो/देते.'
                    )}
                  </span>
                </label>
                {gErrors.consentGiven && (
                  <p className="text-xs text-emergency">{gErrors.consentGiven}</p>
                )}

                <button
                  type="submit"
                  className="px-5 py-2.5 text-sm font-medium text-white bg-forest rounded-md hover:bg-forest-hover transition-colors cursor-pointer"
                >
                  {tr(lang, 'Submit Grievance', 'शिकायत दर्ज करें', 'तक्रार नोंदवा')}
                </button>
              </form>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
