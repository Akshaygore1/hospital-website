import { ArrowUpRight, Stethoscope } from 'lucide-react';
import { useState } from 'react';
import { UI_COPY } from '../data/hospitalData';
import type { ClinicalDepartment, Language } from '../types/hospital';
import { formatInr, tr } from '../utils/hospitalLogic';

interface DepartmentsSectionProps {
  lang: Language;
  departments: ClinicalDepartment[];
  onSelectDepartmentForDoctors: (deptId: string) => void;
  onSelectDepartmentForTariffs: (deptId: string) => void;
}

export function DepartmentsSection({
  lang,
  departments,
  onSelectDepartmentForDoctors,
  onSelectDepartmentForTariffs,
}: DepartmentsSectionProps) {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const featured = departments.filter((d) => d.featuredSpan === 'wide');
  const secondary = departments.filter((d) => d.featuredSpan !== 'wide');

  return (
    <section id="departments" className="scroll-mt-16 py-16 lg:py-24 border-b border-border-hairline bg-surface">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-medium text-forest tracking-wide mb-2">
            {UI_COPY.sections.deptsKicker[lang]}
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-normal text-ink tracking-tight">
            {UI_COPY.sections.deptsTitle[lang]}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-ink-muted leading-relaxed">
            {UI_COPY.sections.deptsSub[lang]}
          </p>
        </div>

        {/* Tier 1: Marquee photo-backed clinical suites */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {featured.map((dept) => {
            const imgBroken = !dept.image || failedImages[dept.id];
            return (
              <article
                key={dept.id}
                className="flex flex-col rounded-lg border border-border-hairline bg-canvas overflow-hidden"
              >
                <div className="aspect-[16/10] w-full bg-surface-subtle overflow-hidden relative">
                  {!imgBroken ? (
                    <img
                      src={dept.image}
                      alt={dept.imageAlt || dept.name.en}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [dept.id]: true }))
                      }
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-surface-subtle to-forest-tint text-forest">
                      <Stethoscope className="w-10 h-10 mb-2 opacity-75" aria-hidden="true" />
                      <span className="font-serif text-lg">{dept.name[lang]}</span>
                    </div>
                  )}
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                  <div>
                    <p className="text-xs text-ink-muted font-medium">
                      {dept.index}. {dept.floorWing[lang]} · {dept.opdWindow[lang]}
                    </p>
                    <h3 className="mt-2 font-serif text-2xl font-normal text-ink">
                      {dept.name[lang]}
                    </h3>
                    <p className="mt-2.5 text-sm text-ink-muted leading-relaxed">
                      {dept.summary[lang]}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-border-hairline flex flex-wrap items-center justify-between gap-4 text-xs sm:text-sm">
                    <span className="font-mono tabular-nums text-ink">
                      {tr(lang, 'OPD Fee: ', 'OPD शुल्क: ', 'OPD शुल्क: ')}
                      {formatInr(dept.consultRangeInr[0])} – {formatInr(dept.consultRangeInr[1])}
                    </span>
                    <div className="flex items-center gap-4">
                      <button
                        type="button"
                        onClick={() => onSelectDepartmentForTariffs(dept.id)}
                        className="font-medium text-ink-muted hover:text-ink underline-offset-4 hover:underline cursor-pointer"
                      >
                        {tr(lang, 'Tariffs', 'दरें', 'दरपत्रक')}
                      </button>
                      <button
                        type="button"
                        onClick={() => onSelectDepartmentForDoctors(dept.id)}
                        className="inline-flex items-center gap-1 font-medium text-forest hover:text-forest-hover cursor-pointer"
                      >
                        {tr(lang, 'View Specialists', 'चिकित्सक देखें', 'तज्ज्ञ पहा')}
                        <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Tier 2: Crisp editorial hairline department index */}
        <div className="grid grid-cols-1 md:grid-cols-2 border-t border-border-hairline">
          {secondary.map((dept, index) => (
            <article
              key={dept.id}
              className={`py-7 border-b border-border-hairline flex flex-col justify-between gap-5 ${
                index % 2 === 0 ? 'md:pr-8 md:border-r' : 'md:pl-8'
              }`}
            >
              <div>
                <p className="text-xs text-ink-muted font-medium">
                  {dept.index}. {dept.floorWing[lang]} · {dept.opdWindow[lang]}
                </p>
                <h3 className="mt-2 font-serif text-xl sm:text-2xl font-normal text-ink">
                  {dept.name[lang]}
                </h3>
                <p className="mt-2 text-sm text-ink-muted leading-relaxed">
                  {dept.summary[lang]}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 text-xs sm:text-sm">
                <span className="font-mono tabular-nums text-ink">
                  {formatInr(dept.consultRangeInr[0])} – {formatInr(dept.consultRangeInr[1])}
                </span>
                <div className="flex items-center gap-4">
                  <button
                    type="button"
                    onClick={() => onSelectDepartmentForTariffs(dept.id)}
                    className="font-medium text-ink-muted hover:text-ink underline-offset-4 hover:underline cursor-pointer"
                  >
                    {tr(lang, 'Tariffs', 'दरें', 'दरपत्रक')}
                  </button>
                  <button
                    type="button"
                    onClick={() => onSelectDepartmentForDoctors(dept.id)}
                    className="inline-flex items-center gap-1 font-medium text-forest hover:text-forest-hover cursor-pointer"
                  >
                    {tr(lang, 'View Specialists', 'चिकित्सक देखें', 'तज्ज्ञ पहा')}
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
