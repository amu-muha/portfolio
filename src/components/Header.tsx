'use client';

import { useEffect, useState } from 'react';

const links = ['Home', 'About', 'Skills', 'Projects', 'Experience', 'Contact'];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('home');
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('portfolio-theme');
    if (saved === 'dark') {
      document.documentElement.classList.add('dark');
      setDark(true);
    }
  }, []);

  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle('dark', next);
    localStorage.setItem('portfolio-theme', next ? 'dark' : 'light');
  };

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      const scrollPos = window.scrollY + 120;
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 60) {
        setActive('contact');
        return;
      }
      for (const l of links) {
        const id = l.toLowerCase();
        const el = document.getElementById(id);
        if (el && scrollPos >= el.offsetTop && scrollPos < el.offsetTop + el.offsetHeight) {
          setActive(id);
          break;
        }
      }
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      id="main-header"
      className={`fixed top-0 left-0 w-full z-50 backdrop-blur-md border-b transition-all duration-300 ${
        scrolled
          ? 'bg-surface/95 shadow-sm border-primary/15'
          : 'bg-surface/80 border-outline-variant/30'
      }`}
    >
      <div className="w-full max-w-[1720px] mx-auto px-6 md:px-12 lg:px-16 h-20 flex items-center justify-between gap-6">
        <div className="flex items-center gap-3.5 shrink-0">
          <div className="w-9 h-9 rounded-full bg-primary flex items-center justify-center text-on-primary font-headline-sm text-sm font-bold tracking-tight select-none shadow-sm">
            AM
          </div>
          <a href="#home" className="flex flex-col text-left group">
            <span className="font-headline-sm text-headline-sm text-on-surface tracking-tight leading-none group-hover:text-primary transition-colors">
              Aymen Muhammed
            </span>
            <span className="font-label-technical text-label-code text-on-surface-variant uppercase tracking-widest mt-1">
              Backend · Security · DevOps
            </span>
          </a>
        </div>

        <nav className="hidden xl:flex items-center gap-8 relative" aria-label="Primary">
          {links.map((l) => {
            const id = l.toLowerCase();
            const isActive = active === id;
            return (
              <a
                key={l}
                href={`#${id}`}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-2 font-label-technical text-label-technical uppercase tracking-wider transition-all duration-200 ${
                  isActive
                    ? 'text-primary font-bold'
                    : 'text-on-surface-variant hover:text-on-surface font-medium'
                }`}
              >
                {l}
                <span
                  className={`absolute -bottom-1 left-0 w-full h-[2px] bg-primary rounded-full transition-all duration-300 ${
                    isActive ? 'opacity-100 scale-x-100' : 'opacity-0 scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}
            title={dark ? 'Switch to light theme' : 'Switch to dark theme'}
            className="w-10 h-10 rounded-full bg-surface-container-low border border-outline-variant/40 text-inverse-surface hover:border-primary hover:text-primary hover:-translate-y-0.5 active:scale-95 transition-all duration-200 flex items-center justify-center"
          >
            <span className="material-symbols-outlined text-[20px]">
              {dark ? 'light_mode' : 'dark_mode'}
            </span>
          </button>
          <a
            href="#contact"
            className="hidden sm:inline-flex items-center justify-center px-6 py-2.5 rounded-full bg-primary-container text-on-primary font-label-technical text-label-technical tracking-wide uppercase transition-all duration-200 hover:bg-primary hover:-translate-y-0.5 hover:shadow-lg hover:shadow-primary/25 active:scale-95"
          >
            Let&apos;s Talk
          </a>
          <button
            type="button"
            aria-label="Toggle menu"
            onClick={() => setOpen(!open)}
            className="xl:hidden w-10 h-10 rounded-full bg-surface-container-low flex items-center justify-center text-inverse-surface hover:text-primary active:scale-95 transition-all"
          >
            <span className="material-symbols-outlined">{open ? 'close' : 'menu'}</span>
          </button>
        </div>
      </div>

      {open && (
        <nav
          aria-label="Mobile"
          className="xl:hidden border-t border-outline-variant/30 bg-surface px-6 py-4 font-label-technical text-label-technical uppercase tracking-wider"
        >
          {links.map((l) => (
            <a
              key={l}
              onClick={() => setOpen(false)}
              href={`#${l.toLowerCase()}`}
              className="block py-2 text-on-surface-variant hover:text-primary"
            >
              {l}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
