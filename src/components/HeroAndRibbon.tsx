import { ArrowRight, Building2, FileText, PhoneCall } from 'lucide-react';
import { useState } from 'react';
import { HOSPITAL_META, UI_COPY } from '../data/hospitalData';
import type { Language } from '../types/hospital';

interface HeroAndRibbonProps {
  lang: Language;
  savedCount: number;
  onBookClick: () => void;
  onOpenRequests: () => void;
}

const HERO_IMAGE = '/src/assets/images/hero_indian_hospital_atrium_1798690063110.jpg';

export function HeroAndRibbon({
  lang,
  savedCount,
  onBookClick,
  onOpenRequests,
}: HeroAndRibbonProps) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section id="top" className="border-b border-border-hairline bg-canvas">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-10 pb-12 lg:pt-14 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Editorial copy column */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-8">
            <div className="space-y-6">
              <p className="text-xs sm:text-sm font-medium text-ink-muted tracking-wide">
                {UI_COPY.hero.kicker[lang]}
              </p>

              <h1 className="font-serif font-normal text-ink tracking-tight leading-[1.08] text-[clamp(2.35rem,4.4vw,3.9rem)] max-w-xl">
                {UI_COPY.hero.title[lang]}
              </h1>

              <p className="text-base sm:text-lg text-ink-muted leading-relaxed max-w-xl">
                {UI_COPY.hero.subtitle[lang]}
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={onBookClick}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-white bg-forest rounded-md hover:bg-forest-hover transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {UI_COPY.hero.primaryCta[lang]}
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>

                <a
                  href="#tariffs"
                  className="inline-flex items-center gap-2 px-2 py-2 text-sm font-medium text-ink underline decoration-border-hairline underline-offset-4 hover:decoration-forest transition-colors whitespace-nowrap shrink-0"
                >
                  {UI_COPY.hero.secondaryCta[lang]}
                </a>
              </div>
            </div>

            <div className="pt-6 border-t border-border-hairline flex flex-wrap items-center justify-between gap-4 text-xs sm:text-sm text-ink-muted">
              <span>{HOSPITAL_META.address[lang]}</span>
              <button
                type="button"
                onClick={onOpenRequests}
                className="inline-flex items-center gap-1.5 font-medium text-forest hover:text-forest-hover underline-offset-4 hover:underline whitespace-nowrap cursor-pointer"
              >
                <FileText className="w-4 h-4" aria-hidden="true" />
                {UI_COPY.ribbon.myRequests[lang]}
                <span className="font-mono tabular-nums">({savedCount})</span>
              </button>
            </div>
          </div>

          {/* Architectural hero photography */}
          <div className="lg:col-span-6 flex flex-col">
            <div className="relative flex-1 min-h-[280px] sm:min-h-[380px] lg:min-h-0 overflow-hidden rounded-lg border border-border-hairline bg-surface-subtle">
              {!imgFailed ? (
                <img
                  src={HERO_IMAGE}
                  alt="Sunlit travertine courtyard atrium inside Kaveri Medical Institute, Pune"
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="w-full h-full object-cover lg:absolute lg:inset-0"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-10 text-center bg-gradient-to-br from-surface-subtle to-forest-tint text-forest">
                  <Building2 className="w-12 h-12 mb-3 opacity-80" aria-hidden="true" />
                  <p className="font-serif text-xl">{HOSPITAL_META.name[lang]}</p>
                  <p className="text-sm text-ink-muted mt-1">{HOSPITAL_META.registrationNo}</p>
                </div>
              )}
            </div>
            <p className="mt-2.5 text-xs font-serif italic text-ink-muted">
              {UI_COPY.hero.figureCaption[lang]}
            </p>
          </div>
        </div>
      </div>

      {/* Left-aligned 24x7 Emergency & Trauma strip directly below the hero */}
      <div className="border-t border-border-hairline bg-surface">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-4 flex items-center justify-start">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <p className="text-xs sm:text-sm font-medium text-emergency flex items-center gap-1.5">
              <PhoneCall className="w-4 h-4 shrink-0" aria-hidden="true" />
              {UI_COPY.ribbon.emergency[lang]}
            </p>
            <a
              href={`tel:${HOSPITAL_META.emergencyPhone.replace(/\s+/g, '')}`}
              className="font-mono text-sm sm:text-base font-medium text-ink tabular-nums hover:text-emergency transition-colors whitespace-nowrap"
            >
              {HOSPITAL_META.emergencyPhone}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
