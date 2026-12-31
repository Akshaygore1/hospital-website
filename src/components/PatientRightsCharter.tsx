import { useState } from 'react';
import { PATIENT_RIGHTS, UI_COPY } from '../data/hospitalData';
import type { Language, RightsCategory } from '../types/hospital';

interface PatientRightsCharterProps {
  lang: Language;
}

const RIGHT_TABS: Array<{ id: RightsCategory; en: string; hi: string; mr: string }> = [
  { id: 'all', en: 'All 17 Rights', hi: 'सभी 17 अधिकार', mr: 'सर्व १७ हक्क' },
  { id: 'emergency', en: 'Emergency & Dignity', hi: 'आपातकाल व गरिमा', mr: 'आपत्कालीन व सन्मान' },
  { id: 'billing', en: 'Billing & Records', hi: 'बिलिंग व रिकॉर्ड', mr: 'बिलिंग व कागदपत्रे' },
  { id: 'consent', en: 'Consent & Privacy', hi: 'सहमति व गोपनीयता', mr: 'संमती व गोपनीयता' },
];

export function PatientRightsCharter({ lang }: PatientRightsCharterProps) {
  const [filter, setFilter] = useState<RightsCategory>('all');
  const visibleRights =
    filter === 'all' ? PATIENT_RIGHTS : PATIENT_RIGHTS.filter((r) => r.category === filter);

  return (
    <section id="patient-rights" className="scroll-mt-16 py-16 lg:py-24 border-b border-border-hairline bg-surface">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-forest tracking-wide mb-2">
              {UI_COPY.sections.rightsKicker[lang]}
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-normal text-ink tracking-tight">
              {UI_COPY.sections.rightsTitle[lang]}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-ink-muted leading-relaxed">
              {UI_COPY.sections.rightsSub[lang]}
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter patient rights"
            className="flex items-center gap-1 p-1 bg-surface-subtle rounded-lg overflow-x-auto"
          >
            {RIGHT_TABS.map((tab) => (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={filter === tab.id}
                onClick={() => setFilter(tab.id)}
                className={`px-3 py-1.5 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  filter === tab.id
                    ? 'bg-surface text-ink shadow-xs'
                    : 'text-ink-muted hover:text-ink'
                }`}
              >
                {tab[lang]}
              </button>
            ))}
          </div>
        </div>

        <ol className="grid grid-cols-1 md:grid-cols-2 border-t border-border-hairline">
          {visibleRights.map((right, idx) => (
            <li
              key={right.number}
              className={`py-6 border-b border-border-hairline flex gap-5 ${
                idx % 2 === 0 ? 'md:pr-8 md:border-r' : 'md:pl-8'
              } ${right.highlighted ? 'bg-forest-tint/35 px-4 md:px-6' : ''}`}
            >
              <span className="font-mono text-sm font-medium text-forest tabular-nums shrink-0 pt-0.5">
                {right.number}
              </span>
              <div>
                <h3 className="font-serif text-lg font-medium text-ink">
                  {right.title[lang]}
                </h3>
                <p className="mt-1.5 text-sm text-ink-muted leading-relaxed">
                  {right.description[lang]}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
