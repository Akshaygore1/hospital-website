import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { HOSPITAL_META, UI_COPY } from '../data/hospitalData';
import type { Language } from '../types/hospital';

interface HeaderProps {
  lang: Language;
  onBookClick: () => void;
}

export function Header({ lang, onBookClick }: HeaderProps) {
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
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#top"
          className="font-serif text-xl font-medium tracking-tight text-ink whitespace-nowrap shrink-0"
        >
          {HOSPITAL_META.shortBrand}
        </a>

        {/* Zone 2: 5 concise single-line text nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-ink-muted"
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

        {/* Zone 3: 1 primary action (+ mobile menu trigger on narrow screens) */}
        <div className="flex items-center gap-3 shrink-0">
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
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-md border border-border-hairline text-ink hover:bg-surface-subtle transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-border-hairline bg-surface px-5 py-4">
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
            className="mt-4 w-full py-3 px-4 text-sm font-medium text-white bg-forest rounded-md hover:bg-forest-hover transition-colors cursor-pointer"
          >
            {UI_COPY.nav.bookOpd[lang]}
          </button>
        </div>
      )}
    </header>
  );
}
