import { Download, Minus, Plus, Printer, Search, Trash2 } from 'lucide-react';
import { useMemo, useState } from 'react';
import { CLINICAL_DEPARTMENTS, HOSPITAL_META, UI_COPY } from '../data/hospitalData';
import type { EstimateLineItem, Language, TariffCategory, TariffItem } from '../types/hospital';
import {
  buildTariffCsv,
  calculateEstimate,
  filterTariffItems,
  formatInr,
  tr,
} from '../utils/hospitalLogic';

interface TariffAndEstimatorProps {
  lang: Language;
  tariffs: TariffItem[];
  selectedDeptFilter: string;
  onChangeDeptFilter: (deptId: string) => void;
}

const CATEGORY_TABS: Array<{ id: TariffCategory; en: string; hi: string; mr: string }> = [
  { id: 'all', en: 'All Services', hi: 'सभी सेवाएं', mr: 'सर्व सेवा' },
  { id: 'opd', en: 'OPD', hi: 'OPD', mr: 'बाह्यरुग्ण (OPD)' },
  { id: 'rooms', en: 'Rooms', hi: 'कक्ष शुल्क', mr: 'खोली शुल्क' },
  { id: 'packages', en: 'Surgical Packages', hi: 'पैकेज', mr: 'शस्त्रक्रिया पॅकेजेस' },
  { id: 'diagnostics', en: 'Diagnostics', hi: 'जांच व स्कैन', mr: 'तपासणी व स्कॅन' },
  { id: 'critical', en: 'Critical Care', hi: 'आईसीयू', mr: 'अतिदक्षता (ICU)' },
];

export function TariffAndEstimator({
  lang,
  tariffs,
  selectedDeptFilter,
  onChangeDeptFilter,
}: TariffAndEstimatorProps) {
  const [category, setCategory] = useState<TariffCategory>('all');
  const [query, setQuery] = useState('');
  const [estimateTier, setEstimateTier] = useState<'general' | 'semiPrivate' | 'private'>('general');
  const [estimateLines, setEstimateLines] = useState<EstimateLineItem[]>([
    { tariffId: 'room-gen', tier: 'general', quantity: 2 },
    { tariffId: 'diag-cbc', tier: 'general', quantity: 1 },
  ]);

  const filteredTariffs = useMemo(
    () => filterTariffItems(tariffs, category, query, selectedDeptFilter),
    [tariffs, category, query, selectedDeptFilter]
  );

  const syncedLines = useMemo(
    () => estimateLines.map((line) => ({ ...line, tier: estimateTier })),
    [estimateLines, estimateTier]
  );

  const estimate = useMemo(
    () => calculateEstimate(syncedLines, tariffs),
    [syncedLines, tariffs]
  );

  const handleAddToEstimate = (tariffId: string) => {
    setEstimateLines((prev) => {
      const existing = prev.find((l) => l.tariffId === tariffId);
      if (existing) {
        return prev.map((l) =>
          l.tariffId === tariffId ? { ...l, quantity: l.quantity + 1 } : l
        );
      }
      return [...prev, { tariffId, tier: estimateTier, quantity: 1 }];
    });
  };

  const handleUpdateQty = (tariffId: string, delta: number) => {
    setEstimateLines((prev) =>
      prev
        .map((l) =>
          l.tariffId === tariffId ? { ...l, quantity: l.quantity + delta } : l
        )
        .filter((l) => l.quantity > 0)
    );
  };

  const handleRemoveLine = (tariffId: string) => {
    setEstimateLines((prev) => prev.filter((l) => l.tariffId !== tariffId));
  };

  const handleDownloadCsv = () => {
    const csv = buildTariffCsv(filteredTariffs);
    const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'kaveri-medical-statutory-rate-card-2026.csv';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const pmjayLabel = (status: TariffItem['pmjayStatus']) => {
    if (status === 'covered') return tr(lang, 'PM-JAY Eligible', 'PM-JAY पात्र', 'PM-JAY पात्र');
    if (status === 'partial') return tr(lang, 'Conditional / Partial', 'आंशिक पात्र', 'अटींसह / आंशिक पात्र');
    return tr(lang, 'Self / Insurance', 'स्वयं / बीमा', 'स्वखर्च / विमा');
  };

  return (
    <section id="tariffs" className="scroll-mt-16 py-16 lg:py-24 border-b border-border-hairline bg-canvas">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-forest tracking-wide mb-2">
              {UI_COPY.sections.tariffKicker[lang]}
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-normal text-ink tracking-tight">
              {UI_COPY.sections.tariffTitle[lang]}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-ink-muted leading-relaxed">
              {UI_COPY.sections.tariffSub[lang]}{' '}
              <span className="text-xs font-mono text-ink">
                ({tr(lang, 'Effective', 'लागू', 'लागू दिनांक')}: {HOSPITAL_META.tariffEffectiveFrom})
              </span>
            </p>
          </div>

          <div className="flex items-center gap-2.5 no-print">
            <button
              type="button"
              onClick={handleDownloadCsv}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-medium text-ink bg-surface border border-border-hairline rounded-md hover:bg-surface-subtle transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              {tr(lang, 'Export CSV', 'CSV डाउनलोड', 'CSV डाउनलोड करा')}
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-medium text-ink bg-surface border border-border-hairline rounded-md hover:bg-surface-subtle transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Printer className="w-4 h-4" aria-hidden="true" />
              {tr(lang, 'Print Rate Card', 'प्रिंट करें', 'दरपत्रक प्रिंट करा')}
            </button>
          </div>
        </div>

        {/* Category Filter Tabs + Search & Dept Select */}
        <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4 mb-6 no-print">
          <div
            role="tablist"
            aria-label="Tariff categories"
            className="flex items-center gap-1 p-1 bg-surface-subtle rounded-lg overflow-x-auto"
          >
            {CATEGORY_TABS.map((tab) => (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={category === tab.id}
                onClick={() => setCategory(tab.id)}
                className={`px-3 py-1.5 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  category === tab.id
                    ? 'bg-surface text-ink shadow-xs'
                    : 'text-ink-muted hover:text-ink'
                }`}
              >
                {tab[lang]}
              </button>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="relative">
              <Search
                className="w-4 h-4 text-ink-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <label htmlFor="tariff-search" className="sr-only">
                Search procedures or tariff codes
              </label>
              <input
                id="tariff-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={tr(
                  lang,
                  'Search procedure or code',
                  'सेवा या कोड खोजें',
                  'उपचार किंवा कोड शोधा'
                )}
                className="w-full sm:w-64 xl:w-72 pl-9 pr-3 py-2 text-sm bg-surface border border-border-hairline rounded-md text-ink placeholder:text-ink-muted/70 focus:border-forest outline-none"
              />
            </div>

            <label htmlFor="tariff-dept-filter" className="sr-only">
              Filter tariffs by department
            </label>
            <select
              id="tariff-dept-filter"
              value={selectedDeptFilter}
              onChange={(e) => onChangeDeptFilter(e.target.value)}
              className="py-2 px-3 text-sm bg-surface border border-border-hairline rounded-md text-ink focus:border-forest outline-none cursor-pointer"
            >
              <option value="all">{tr(lang, 'All Departments', 'सभी विभाग', 'सर्व विभाग')}</option>
              {CLINICAL_DEPARTMENTS.map((dept) => (
                <option key={dept.id} value={dept.id}>
                  {dept.name[lang]}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Rate Card Table */}
          <div className="lg:col-span-8 bg-surface border border-border-hairline rounded-lg overflow-hidden">
            {filteredTariffs.length === 0 ? (
              <div className="p-12 text-center">
                <p className="font-serif text-xl text-ink">
                  {tr(lang, 'No matching tariff entries found', 'कोई मेल खाती दर नहीं मिली', 'जुळणारा दर आढळला नाही')}
                </p>
                <p className="mt-2 text-sm text-ink-muted">
                  {tr(
                    lang,
                    'Try clearing your search term or selecting a different category.',
                    'कृपया अन्य श्रेणी चुनें या खोज शब्द साफ़ करें।',
                    'कृपया वेगळी श्रेणी निवडा किंवा शोध शब्द काढा.'
                  )}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setCategory('all');
                    setQuery('');
                    onChangeDeptFilter('all');
                  }}
                  className="mt-4 px-4 py-2 text-xs font-medium text-forest border border-forest rounded-md hover:bg-forest-tint transition-colors cursor-pointer"
                >
                  {tr(lang, 'Reset filters', 'फ़िल्टर रीसेट करें', 'फिल्टर रीसेट करा')}
                </button>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[640px]">
                  <thead>
                    <tr className="border-b border-border-hairline bg-surface-subtle/60 text-xs font-medium text-ink-muted">
                      <th className="py-3.5 px-4">{tr(lang, 'Code & Service', 'कोड व सेवा', 'कोड व सेवा')}</th>
                      <th className="py-3.5 px-3 text-right">{tr(lang, 'General', 'सामान्य', 'सामान्य')}</th>
                      <th className="py-3.5 px-3 text-right">{tr(lang, 'Semi-Pvt', 'अर्ध-निजी', 'अर्ध-खाजगी')}</th>
                      <th className="py-3.5 px-3 text-right">{tr(lang, 'Private', 'निजी', 'खाजगी')}</th>
                      <th className="py-3.5 px-4 text-right no-print">
                        {tr(lang, 'Estimate', 'अनुमान', 'अंदाज')}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border-hairline text-sm">
                    {filteredTariffs.map((item) => {
                      const inEstimate = estimateLines.find((l) => l.tariffId === item.id);
                      return (
                        <tr key={item.id} className="hover:bg-surface-subtle/40 transition-colors">
                          <td className="py-3.5 px-4">
                            <div className="flex items-center gap-2 text-xs text-ink-muted">
                              <span className="font-mono">{item.code}</span>
                              <span aria-hidden="true">·</span>
                              <span>{item.unit[lang]}</span>
                              <span aria-hidden="true">·</span>
                              <span className={item.pmjayStatus === 'covered' ? 'text-forest font-medium' : ''}>
                                {pmjayLabel(item.pmjayStatus)}
                              </span>
                            </div>
                            <div className="mt-0.5 font-medium text-ink">{item.name[lang]}</div>
                            <div className="mt-0.5 text-xs text-ink-muted">
                              {lang === 'en' ? item.name.mr : item.name.en} — {item.inclusions[lang]}
                            </div>
                          </td>
                          <td className="py-3.5 px-3 text-right font-mono tabular-nums text-ink whitespace-nowrap">
                            {formatInr(item.generalInr)}
                          </td>
                          <td className="py-3.5 px-3 text-right font-mono tabular-nums text-ink-muted whitespace-nowrap">
                            {formatInr(item.semiPrivateInr)}
                          </td>
                          <td className="py-3.5 px-3 text-right font-mono tabular-nums text-ink-muted whitespace-nowrap">
                            {formatInr(item.privateInr)}
                          </td>
                          <td className="py-3.5 px-4 text-right no-print">
                            <button
                              type="button"
                              aria-label={`Add ${item.name.en} to estimate`}
                              onClick={() => handleAddToEstimate(item.id)}
                              className={`inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                                inEstimate
                                  ? 'bg-forest text-white border-forest hover:bg-forest-hover'
                                  : 'bg-surface text-forest border-border-hairline hover:border-forest hover:bg-forest-tint'
                              }`}
                            >
                              <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                              {inEstimate
                                ? `${tr(lang, 'Added', 'जोड़ा', 'जोडले')} (${inEstimate.quantity})`
                                : tr(lang, 'Add', 'जोड़ें', 'जोडा')}
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* Interactive Itemised Estimate Builder */}
          <aside
            aria-label="Indicative treatment cost estimator"
            className="lg:col-span-4 bg-surface border border-border-hairline rounded-lg p-6 lg:sticky lg:top-24"
          >
            <h3 className="font-serif text-xl font-normal text-ink">
              {tr(lang, 'Itemised Cost Estimate', 'मदवार अनुमानित बिल', 'तपशीलवार अंदाजित खर्च')}
            </h3>
            <p className="mt-1 text-xs text-ink-muted leading-relaxed">
              {tr(
                lang,
                'Select room tier to preview transparent indicative charges before admission.',
                'भर्ती से पूर्व अनुमानित शुल्क देखने के लिए कक्ष श्रेणी चुनें।',
                'प्रवेशापूर्वी पारदर्शक अंदाजित शुल्क पाहण्यासाठी खोली श्रेणी निवडा.'
              )}
            </p>

            {/* Tier switcher */}
            <div
              role="group"
              aria-label="Room tariff tier"
              className="mt-4 grid grid-cols-3 gap-1 p-1 bg-surface-subtle rounded-md border border-border-hairline"
            >
              {(
                [
                  { id: 'general', en: 'General', hi: 'सामान्य', mr: 'सामान्य' },
                  { id: 'semiPrivate', en: 'Semi-Pvt', hi: 'अर्ध-निजी', mr: 'अर्ध-खाजगी' },
                  { id: 'private', en: 'Private', hi: 'निजी', mr: 'खाजगी' },
                ] as const
              ).map((tier) => (
                <button
                  key={tier.id}
                  type="button"
                  aria-pressed={estimateTier === tier.id}
                  onClick={() => setEstimateTier(tier.id)}
                  className={`py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap cursor-pointer ${
                    estimateTier === tier.id
                      ? 'bg-surface text-ink shadow-xs'
                      : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  {tier[lang]}
                </button>
              ))}
            </div>

            {/* Line items */}
            <div className="mt-5 divide-y divide-border-hairline border-t border-b border-border-hairline min-h-[120px]">
              {estimate.items.length === 0 ? (
                <p className="py-8 text-sm text-center text-ink-muted">
                  {tr(
                    lang,
                    'Add any service from the rate card to estimate your bill.',
                    'अनुमान देखने के लिए दर सूची से कोई सेवा जोड़ें।',
                    'बिलाचा अंदाज पाहण्यासाठी दरपत्रकातून कोणतीही सेवा जोडा.'
                  )}
                </p>
              ) : (
                estimate.items.map(({ tariff, quantity, unitPriceInr, lineTotalInr }) => (
                  <div key={tariff.id} className="py-3 flex flex-col gap-2">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-ink leading-snug">
                          {tariff.name[lang]}
                        </p>
                        <p className="text-xs font-mono text-ink-muted tabular-nums mt-0.5">
                          {formatInr(unitPriceInr)} × {quantity} {tariff.unit[lang]}
                        </p>
                      </div>
                      <span className="font-mono text-sm font-medium text-ink tabular-nums shrink-0">
                        {formatInr(lineTotalInr)}
                      </span>
                    </div>

                    <div className="flex items-center justify-between no-print">
                      <div className="inline-flex items-center gap-1 border border-border-hairline rounded">
                        <button
                          type="button"
                          aria-label={`Decrease quantity for ${tariff.name.en}`}
                          onClick={() => handleUpdateQty(tariff.id, -1)}
                          className="w-7 h-7 flex items-center justify-center text-ink hover:bg-surface-subtle cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                        <span className="w-7 text-center font-mono text-xs tabular-nums">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          aria-label={`Increase quantity for ${tariff.name.en}`}
                          onClick={() => handleUpdateQty(tariff.id, 1)}
                          className="w-7 h-7 flex items-center justify-center text-ink hover:bg-surface-subtle cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </div>

                      <button
                        type="button"
                        aria-label={`Remove ${tariff.name.en} from estimate`}
                        onClick={() => handleRemoveLine(tariff.id)}
                        className="p-1.5 text-ink-muted hover:text-emergency transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="mt-4 flex items-baseline justify-between">
              <span className="text-sm font-medium text-ink-muted">
                {tr(lang, 'Indicative Total', 'अनुमानित कुल योग', 'अंदाजित एकूण रक्कम')}
              </span>
              <span
                data-testid="estimate-total"
                className="font-mono text-2xl font-medium tracking-tight text-ink tabular-nums"
              >
                {formatInr(estimate.totalInr)}
              </span>
            </div>

            {estimate.hasPmjayCovered && (
              <p className="mt-3 text-xs text-forest leading-relaxed">
                {tr(
                  lang,
                  'One or more selected services are eligible under Ayushman Bharat PM-JAY / MJPJAY subject to verification at the Arogya Mitra desk.',
                  'चयनित सेवाओं में से कुछ आयुष्मान भारत PM-JAY / MJPJAY के अंतर्गत पात्र हैं (सत्यापन अधीन)।',
                  'निवडलेल्या काही सेवा आयुष्मान भारत PM-JAY / MJPJAY अंतर्गत पात्र आहेत (आरोग्य मित्र डेस्कवरील पडताळणीच्या अधीन).'
                )}
              </p>
            )}

            <p className="mt-4 pt-4 border-t border-border-hairline text-xs text-ink-muted leading-relaxed">
              {tr(
                lang,
                'Statutory notice: Final bills are itemised at discharge. Actual charges may vary with clinical complexity, ICU duration, medicines, or additional investigations.',
                'वैधानिक सूचना: अंतिम बिल डिस्चार्ज पर मदवार दिया जाता है। वास्तविक राशि चिकित्सकीय जटिलता व दवाओं के अनुसार भिन्न हो सकती है।',
                'वैधानिक सूचना: अंतिम बिल डिस्चार्जच्या वेळी तपशीलवार दिले जाते. वैद्यकीय गुंतागुंत, ICU कालावधी, औषधे किंवा अतिरिक्त तपासण्यांनुसार प्रत्यक्ष खर्च बदलू शकतो.'
              )}
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
}
