'use client';

import { useEffect, useState } from 'react';

type Translations = {
  nav: string[];
  [key: string]: string | string[];
};

type NavbarProps = {
  lang: 'ar' | 'en';
  labels: Translations;
  onLanguageToggle: () => void;
  theme: 'dark' | 'light';
  onThemeToggle: () => void;
};

function SunIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="5" />
      <line x1="12" y1="1" x2="12" y2="3" />
      <line x1="12" y1="21" x2="12" y2="23" />
      <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
      <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
      <line x1="1" y1="12" x2="3" y2="12" />
      <line x1="21" y1="12" x2="23" y2="12" />
      <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
      <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  );
}

export default function Navbar({ lang, labels, onLanguageToggle, theme, onThemeToggle }: NavbarProps) {
  const navItems = labels.nav as string[];
  const themeLabel = labels.themeLabel as string;
  const changeLanguage = labels.changeLanguage as string;
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'border-b border-[var(--border)] bg-[var(--bg)]/90 backdrop-blur-2xl'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-5 md:px-12">

        {/* Wordmark */}
        <a href="#" className="group flex items-baseline gap-3">
          <span className="font-display text-[1.35rem] font-semibold tracking-tight text-gold transition-opacity duration-200 group-hover:opacity-70">
            وَاحِد
          </span>
          <span className="hidden text-[10px] uppercase tracking-[0.5em] text-muted md:inline">WĀHID</span>
        </a>

        {/* Nav links */}
        <nav className="hidden items-center gap-8 md:flex" aria-label="Main navigation">
          {navItems.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="relative text-[11px] uppercase tracking-[0.25em] text-muted transition-colors duration-200 hover:text-[var(--text)] after:absolute after:-bottom-0.5 after:left-0 after:h-px after:w-0 after:bg-gold after:transition-all after:duration-300 hover:after:w-full"
            >
              {item}
            </a>
          ))}
        </nav>

        {/* Controls */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onThemeToggle}
            aria-label={themeLabel}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] text-muted transition-all duration-200 hover:border-gold/40 hover:text-[var(--text)]"
          >
            {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
          </button>
          <button
            type="button"
            onClick={onLanguageToggle}
            aria-label={changeLanguage}
            className="h-9 rounded-full border border-[var(--border)] px-4 text-[11px] uppercase tracking-[0.2em] text-muted transition-all duration-200 hover:border-gold/40 hover:text-[var(--text)]"
          >
            {changeLanguage}
          </button>
        </div>
      </div>
    </header>
  );
}
