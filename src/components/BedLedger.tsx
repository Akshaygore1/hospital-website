import { HOSPITAL_META, UI_COPY } from '../data/hospitalData';
import type { BedWard, Language } from '../types/hospital';
import { formatInr, tr, type BedSummary } from '../utils/hospitalLogic';

interface BedLedgerProps {
  lang: Language;
  wards: BedWard[];
  summary: BedSummary;
}

export function BedLedger({ lang, wards, summary }: BedLedgerProps) {
  return (
    <section id="beds" className="scroll-mt-16 py-16 lg:py-20 border-b border-border-hairline bg-canvas">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-forest tracking-wide mb-2">
              {UI_COPY.sections.bedsKicker[lang]}
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-normal text-ink tracking-tight">
              {UI_COPY.sections.bedsTitle[lang]}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-ink-muted leading-relaxed">
              {UI_COPY.sections.bedsSub[lang]}{' '}
              <span className="font-mono text-xs sm:text-sm text-ink tabular-nums">
                {HOSPITAL_META.bedsUpdatedAt}
              </span>
            </p>
          </div>

          <div className="grid grid-cols-3 gap-6 sm:gap-10 pt-4 lg:pt-0 border-t lg:border-t-0 border-border-hairline">
            <div>
              <p className="text-xs text-ink-muted">{tr(lang, 'Total Capacity', 'कुल क्षमता', 'एकूण क्षमता')}</p>
              <p className="mt-1 font-mono text-2xl font-medium text-ink tabular-nums">
                {summary.totalBeds}
              </p>
            </div>
            <div>
              <p className="text-xs text-ink-muted">{tr(lang, 'Available Now', 'वर्तमान उपलब्ध', 'सध्या उपलब्ध')}</p>
              <p className="mt-1 font-mono text-2xl font-medium text-forest tabular-nums">
                {summary.availableBeds}
              </p>
            </div>
            <div>
              <p className="text-xs text-ink-muted">{tr(lang, 'Occupancy', 'ऑक्युपेंसी', 'व्याप्तता')}</p>
              <p className="mt-1 font-mono text-2xl font-medium text-ink tabular-nums">
                {summary.occupancyPct}%
              </p>
            </div>
          </div>
        </div>

        <div className="bg-surface border border-border-hairline rounded-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[680px]">
              <thead>
                <tr className="border-b border-border-hairline bg-surface-subtle/60 text-xs font-medium text-ink-muted">
                  <th className="py-3.5 px-5">{tr(lang, 'Ward / Room Category', 'वार्ड / कक्ष श्रेणी', 'वॉर्ड / खोली प्रकार')}</th>
                  <th className="py-3.5 px-4 text-right">{tr(lang, 'Total', 'कुल', 'एकूण')}</th>
                  <th className="py-3.5 px-4 text-right">{tr(lang, 'Occupied', 'भरे हुए', 'व्याप्त')}</th>
                  <th className="py-3.5 px-4 text-right">{tr(lang, 'Available', 'उपलब्ध', 'उपलब्ध')}</th>
                  <th className="py-3.5 px-4 w-44">{tr(lang, 'Utilisation', 'उपयोग', 'वापर')}</th>
                  <th className="py-3.5 px-5 text-right">{tr(lang, 'Daily Tariff', 'दैनिक शुल्क', 'दैनिक दर')}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-hairline text-sm">
                {wards.map((ward) => {
                  const available = ward.total - ward.occupied;
                  const pct = Math.round((ward.occupied / ward.total) * 100);
                  return (
                    <tr key={ward.id} className="hover:bg-surface-subtle/40 transition-colors">
                      <td className="py-4 px-5">
                        <div className="font-medium text-ink">{ward.name[lang]}</div>
                        <div className="text-xs text-ink-muted mt-0.5">
                          {ward.notes[lang]}
                          {ward.ventilatorsAvailable !== undefined && (
                            <span className="ml-1.5 font-mono text-ink">
                              · {ward.ventilatorsAvailable}{' '}
                              {tr(lang, 'vent. free', 'वेंटि. उपलब्ध', 'व्हेंटि. उपलब्ध')}
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="py-4 px-4 text-right font-mono tabular-nums text-ink-muted">
                        {ward.total}
                      </td>
                      <td className="py-4 px-4 text-right font-mono tabular-nums text-ink-muted">
                        {ward.occupied}
                      </td>
                      <td className="py-4 px-4 text-right font-mono tabular-nums font-medium text-forest">
                        {available}
                      </td>
                      <td className="py-4 px-4">
                        <div className="flex items-center gap-2.5">
                          <div className="flex-1 h-1.5 bg-surface-subtle rounded-full overflow-hidden">
                            <div
                              className="h-full bg-forest rounded-full"
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                          <span className="font-mono text-xs tabular-nums text-ink-muted w-9 text-right">
                            {pct}%
                          </span>
                        </div>
                      </td>
                      <td className="py-4 px-5 text-right font-mono tabular-nums font-medium text-ink">
                        {formatInr(ward.dailyTariffInr)}
                        <span className="block text-[11px] font-sans font-normal text-ink-muted">
                          {tr(lang, 'per day', 'प्रति दिन', 'प्रति दिवस')}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
