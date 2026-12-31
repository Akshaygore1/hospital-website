import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { HOSPITAL_META, UI_COPY } from '../data/hospitalData';
import type { Language } from '../types/hospital';

interface HeaderProps {
  lang: Language;
  onLanguageChange: (lang: Language) => void;
  onBookClick: () => void;
}

const LANGUAGE_OPTIONS: ReadonlyArray<{ id: Language; label: string; ariaLabel: string }> = [
  { id: 'en', label: 'EN', ariaLabel: 'English' },
  { id: 'hi', label: 'हिन्दी', ariaLabel: 'हिन्दी' },
  { id: 'mr', label: 'मराठी', ariaLabel: 'मराठी' },
];

export function Header({ lang, onLanguageChange, onBookClick }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { href: '#departments', label: UI_COPY.nav.departments[lang] },
    { href: '#doctors', label: UI_COPY.nav.doctors[lang] },
    { href: '#tariffs', label: UI_COPY.nav.tariffs[lang] },
    { href: '#compliance', label: UI_COPY.nav.compliance[lang] },
    { href: '#patient-rights', label: UI_COPY.nav.rights[lang] },
  ];

  return (
    <header className="sticky top-0 z-40 bg-canvas/95 backdrop-blur-sm border-b border-border-hairline">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-3 sm:gap-6">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#top"
          className="font-serif text-lg sm:text-xl font-medium tracking-tight text-ink whitespace-nowrap shrink-0"
        >
          {HOSPITAL_META.shortBrand}
        </a>

        {/* Zone 2: 5 concise single-line text nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-6 text-sm font-medium text-ink-muted"
        >
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="hover:text-ink underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Language selector + primary action (+ mobile/tablet menu trigger) */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <div
            role="group"
            aria-label="Select display language"
            className="inline-flex items-center p-0.5 sm:p-1 bg-surface-subtle rounded-md border border-border-hairline shrink-0"
          >
            {LANGUAGE_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                aria-label={opt.ariaLabel}
                aria-pressed={lang === opt.id}
                onClick={() => onLanguageChange(opt.id)}
                className={`px-1.5 sm:px-2 py-1 text-[11px] sm:text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  lang === opt.id ? 'bg-surface text-ink shadow-xs' : 'text-ink-muted hover:text-ink'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={onBookClick}
            className="hidden md:inline-flex items-center justify-center px-4 py-2 text-sm font-medium text-white bg-forest rounded-md hover:bg-forest-hover transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {UI_COPY.nav.bookOpd[lang]}
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-md border border-border-hairline text-ink hover:bg-surface-subtle transition-colors shrink-0 cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-t border-border-hairline bg-surface px-5 py-4">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="py-2.5 text-base font-medium text-ink hover:text-forest border-b border-border-hairline/60 last:border-b-0"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onBookClick();
            }}
            className="md:hidden mt-4 w-full py-3 px-4 text-sm font-medium text-white bg-forest rounded-md hover:bg-forest-hover transition-colors cursor-pointer"
          >
            {UI_COPY.nav.bookOpd[lang]}
          </button>
        </div>
      )}
    </header>
  );
}
