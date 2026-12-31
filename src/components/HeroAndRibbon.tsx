import { ArrowRight, Building2, Contrast, FileText, PhoneCall } from 'lucide-react';
import { useState } from 'react';
import { HOSPITAL_META, UI_COPY } from '../data/hospitalData';
import type { FontScale, Language } from '../types/hospital';
import type { BedSummary } from '../utils/hospitalLogic';

interface HeroAndRibbonProps {
  lang: Language;
  onLanguageChange: (lang: Language) => void;
  fontScale: FontScale;
  onFontScaleChange: (scale: FontScale) => void;
  highContrast: boolean;
  onToggleContrast: () => void;
  bedSummary: BedSummary;
  savedCount: number;
  onBookClick: () => void;
  onOpenRequests: () => void;
}

const HERO_IMAGE = '/src/assets/images/hero_indian_hospital_atrium_1798690063110.jpg';

export function HeroAndRibbon({
  lang,
  onLanguageChange,
  fontScale,
  onFontScaleChange,
  highContrast,
  onToggleContrast,
  bedSummary,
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

      {/* Full-width 4-column operational & accessibility utility ribbon */}
      <div className="border-t border-border-hairline bg-surface">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-border-hairline">
          {/* 1. 24x7 Emergency */}
          <div className="py-4 sm:pr-6 flex items-center justify-between gap-3">
            <div>
              <p className="text-xs font-medium text-emergency flex items-center gap-1.5">
                <PhoneCall className="w-3.5 h-3.5" aria-hidden="true" />
                {UI_COPY.ribbon.emergency[lang]}
              </p>
              <a
                href={`tel:${HOSPITAL_META.emergencyPhone.replace(/\s+/g, '')}`}
                className="mt-1 block font-mono text-sm sm:text-base font-medium text-ink tabular-nums hover:text-emergency transition-colors"
              >
                {HOSPITAL_META.emergencyPhone}
              </a>
            </div>
          </div>

          {/* 2. Live Bed Availability */}
          <a
            href="#beds"
            className="py-4 sm:px-6 flex flex-col justify-center hover:bg-surface-subtle/60 transition-colors"
          >
            <p className="text-xs font-medium text-ink-muted">{UI_COPY.ribbon.beds[lang]}</p>
            <p className="mt-1 font-mono text-sm sm:text-base font-medium text-ink tabular-nums">
              {bedSummary.availableBeds} / {bedSummary.totalBeds}
              <span className="ml-2 text-xs font-sans font-normal text-ink-muted">
                · {bedSummary.ventilatorsAvailable}{' '}
                {lang === 'en' ? 'ventilators free' : 'वेंटिलेटर उपलब्ध'}
              </span>
            </p>
          </a>

          {/* 3. Bilingual Switch (EN / हिन्दी) */}
          <div className="py-4 sm:px-6 flex items-center justify-between gap-3">
            <span className="text-xs font-medium text-ink-muted">{UI_COPY.ribbon.language[lang]}</span>
            <div
              role="group"
              aria-label="Select display language"
              className="inline-flex items-center p-1 bg-surface-subtle rounded-md border border-border-hairline"
            >
              <button
                type="button"
                aria-pressed={lang === 'en'}
                onClick={() => onLanguageChange('en')}
                className={`px-2.5 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  lang === 'en' ? 'bg-surface text-ink shadow-xs' : 'text-ink-muted hover:text-ink'
                }`}
              >
                English
              </button>
              <button
                type="button"
                aria-pressed={lang === 'hi'}
                onClick={() => onLanguageChange('hi')}
                className={`px-2.5 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  lang === 'hi' ? 'bg-surface text-ink shadow-xs' : 'text-ink-muted hover:text-ink'
                }`}
              >
                हिन्दी
              </button>
            </div>
          </div>

          {/* 4. RPwD / GIGW Reading Accessibility */}
          <div className="py-4 sm:pl-6 flex items-center justify-between gap-3">
            <span className="text-xs font-medium text-ink-muted">
              {UI_COPY.ribbon.accessibility[lang]}
            </span>
            <div className="flex items-center gap-1.5">
              <div
                role="group"
                aria-label="Text size"
                className="inline-flex items-center p-1 bg-surface-subtle rounded-md border border-border-hairline"
              >
                {(['sm', 'md', 'lg'] as FontScale[]).map((size, idx) => (
                  <button
                    key={size}
                    type="button"
                    aria-label={size === 'sm' ? 'Smaller text' : size === 'md' ? 'Default text' : 'Larger text'}
                    aria-pressed={fontScale === size}
                    onClick={() => onFontScaleChange(size)}
                    className={`px-2 py-1 text-xs font-medium rounded transition-colors cursor-pointer ${
                      fontScale === size ? 'bg-surface text-ink shadow-xs' : 'text-ink-muted hover:text-ink'
                    }`}
                  >
                    {idx === 0 ? 'A-' : idx === 1 ? 'A' : 'A+'}
                  </button>
                ))}
              </div>
              <button
                type="button"
                aria-label="Toggle high contrast mode"
                aria-pressed={highContrast}
                onClick={onToggleContrast}
                className={`inline-flex items-center justify-center w-8 h-8 rounded-md border transition-colors cursor-pointer ${
                  highContrast
                    ? 'bg-ink text-white border-ink'
                    : 'bg-surface-subtle text-ink border-border-hairline hover:bg-surface'
                }`}
                title={lang === 'en' ? 'High contrast mode' : 'उच्च कॉन्ट्रास्ट मोड'}
              >
                <Contrast className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
