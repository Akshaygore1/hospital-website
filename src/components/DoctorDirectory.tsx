import { Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { CLINICAL_DEPARTMENTS, UI_COPY } from '../data/hospitalData';
import type { Doctor, Language } from '../types/hospital';
import { filterDoctors, formatInr, tr } from '../utils/hospitalLogic';

interface DoctorDirectoryProps {
  lang: Language;
  doctors: Doctor[];
  selectedDeptFilter: string;
  onChangeDeptFilter: (deptId: string) => void;
  onBookDoctor: (doctorId: string) => void;
}

const PLATE_STYLES: Record<Doctor['plateTone'], string> = {
  forest: 'bg-[#1a3c32] text-[#e8efe9]',
  slate: 'bg-[#2a3840] text-[#e6edf0]',
  stone: 'bg-[#423f38] text-[#f2efe8]',
  moss: 'bg-[#2f4534] text-[#eaf0ea]',
};

export function DoctorDirectory({
  lang,
  doctors,
  selectedDeptFilter,
  onChangeDeptFilter,
  onBookDoctor,
}: DoctorDirectoryProps) {
  const [query, setQuery] = useState('');
  const [brokenPortraits, setBrokenPortraits] = useState<Record<string, boolean>>({});

  const deptMap = useMemo(
    () => new Map(CLINICAL_DEPARTMENTS.map((d) => [d.id, d.name])),
    []
  );

  const filtered = useMemo(
    () => filterDoctors(doctors, selectedDeptFilter, query),
    [doctors, selectedDeptFilter, query]
  );

  return (
    <section id="doctors" className="scroll-mt-16 py-16 lg:py-24 border-b border-border-hairline bg-surface">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-forest tracking-wide mb-2">
              {UI_COPY.sections.doctorsKicker[lang]}
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-normal text-ink tracking-tight">
              {UI_COPY.sections.doctorsTitle[lang]}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-ink-muted leading-relaxed">
              {UI_COPY.sections.doctorsSub[lang]}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="relative">
              <Search
                className="w-4 h-4 text-ink-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <label htmlFor="doctor-search" className="sr-only">
                Search doctors by name, qualification, or MMC registration number
              </label>
              <input
                id="doctor-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={tr(
                  lang,
                  'Search doctor or MMC ID',
                  'नाम या MMC ID खोजें',
                  'डॉक्टर नाव किंवा MMC ID शोधा'
                )}
                className="w-full sm:w-64 xl:w-72 pl-9 pr-3 py-2 text-sm bg-canvas border border-border-hairline rounded-md text-ink placeholder:text-ink-muted/70 focus:border-forest outline-none"
              />
            </div>

            <label htmlFor="doctor-dept-filter" className="sr-only">
              Filter doctors by department
            </label>
            <select
              id="doctor-dept-filter"
              value={selectedDeptFilter}
              onChange={(e) => onChangeDeptFilter(e.target.value)}
              className="py-2 px-3 text-sm bg-canvas border border-border-hairline rounded-md text-ink focus:border-forest outline-none cursor-pointer"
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

        {filtered.length === 0 ? (
          <div className="p-12 text-center border border-border-hairline rounded-lg bg-canvas">
            <p className="font-serif text-xl text-ink">
              {tr(lang, 'No clinicians match your filter', 'कोई चिकित्सक नहीं मिला', 'तुमच्या फिल्टरशी जुळणारे डॉक्टर नाहीत')}
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                onChangeDeptFilter('all');
              }}
              className="mt-4 px-4 py-2 text-xs font-medium text-forest border border-forest rounded-md hover:bg-forest-tint transition-colors cursor-pointer"
            >
              {tr(lang, 'Show all doctors', 'सभी चिकित्सक देखें', 'सर्व डॉक्टर पहा')}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filtered.map((doc) => {
              const deptName = deptMap.get(doc.departmentId)?.[lang] ?? '';
              const showPhoto = Boolean(doc.portrait) && !brokenPortraits[doc.id];

              return (
                <article
                  key={doc.id}
                  className="flex flex-col rounded-lg border border-border-hairline bg-canvas overflow-hidden"
                >
                  {/* Editorial portrait or dignified monogram registration plate */}
                  <div className="aspect-[4/3] w-full overflow-hidden relative bg-surface-subtle">
                    {showPhoto ? (
                      <img
                        src={doc.portrait}
                        alt={doc.portraitAlt || doc.name}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setBrokenPortraits((prev) => ({ ...prev, [doc.id]: true }))
                        }
                        className="w-full h-full object-cover object-top"
                      />
                    ) : (
                      <div
                        className={`w-full h-full flex flex-col justify-between p-5 ${PLATE_STYLES[doc.plateTone]}`}
                      >
                        <span className="font-mono text-[11px] tracking-wide opacity-80">
                          {doc.council === 'Maharashtra Medical Council'
                            ? tr(lang, 'MMC Registered', 'MMC पंजीकृत', 'MMC नोंदणीकृत')
                            : doc.council}
                        </span>
                        <span className="font-serif text-5xl font-normal tracking-tight opacity-95">
                          {doc.initials}
                        </span>
                        <span className="font-mono text-[11px] tabular-nums opacity-80">
                          {doc.registrationNumber}
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="p-5 flex-1 flex flex-col gap-4">
                    <div>
                      <p className="text-xs text-ink-muted font-medium truncate">{deptName}</p>
                      <h3 className="mt-1 font-serif text-lg font-medium text-ink leading-snug">
                        {doc.name}
                      </h3>
                      <p className="mt-1 text-xs font-medium text-forest">{doc.qualifications}</p>
                      <p className="mt-1 text-xs text-ink-muted leading-relaxed">
                        {doc.designation[lang]}
                      </p>
                    </div>

                    <div className="mt-auto space-y-4">
                      <dl className="pt-3 border-t border-border-hairline space-y-1.5 text-xs">
                        <div className="flex items-center justify-between gap-2">
                          <dt className="text-ink-muted">{tr(lang, 'Reg. No.', 'पंजीकरण', 'नोंदणी क्र.')}</dt>
                          <dd className="font-mono text-ink tabular-nums">
                            {doc.registrationNumber}
                          </dd>
                        </div>
                        <div className="flex items-center justify-between gap-2">
                          <dt className="text-ink-muted">{tr(lang, 'OPD', 'समय', 'वेळ')}</dt>
                          <dd className="font-mono text-ink tabular-nums">{doc.opdHours}</dd>
                        </div>
                        <div className="flex items-center justify-between gap-2">
                          <dt className="text-ink-muted">{tr(lang, 'Days', 'दिन', 'दिवस')}</dt>
                          <dd className="text-ink text-right">{doc.opdDays[lang]}</dd>
                        </div>
                        <div className="flex items-center justify-between gap-2">
                          <dt className="text-ink-muted">{tr(lang, 'Fee', 'शुल्क', 'शुल्क')}</dt>
                          <dd className="font-mono font-medium text-ink tabular-nums">
                            {formatInr(doc.consultationFeeInr)}
                          </dd>
                        </div>
                      </dl>

                      <button
                        type="button"
                        onClick={() => onBookDoctor(doc.id)}
                        className="w-full py-2.5 px-3 text-xs font-medium text-forest bg-surface border border-border-hairline rounded-md hover:border-forest hover:bg-forest-tint transition-colors whitespace-nowrap cursor-pointer"
                      >
                        {tr(lang, 'Book OPD Slot', 'OPD समय बुक करें', 'OPD वेळ बुक करा')}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        <p className="mt-8 pt-6 border-t border-border-hairline text-xs text-ink-muted leading-relaxed max-w-3xl">
          {UI_COPY.sections.nmcFootnote[lang]}
        </p>
      </div>
    </section>
  );
}
