'use client';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';

const links = ['Home', 'About', 'Skills', 'Projects', 'Experience', 'Contact'];

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-surface/80 backdrop-blur-md border-b border-outline-variant/30">
      <div className="w-full max-w-[1720px] mx-auto px-6 md:px-12 lg:px-16 h-20 flex items-center justify-between gap-6">
        <a href="#home" className="font-headline-sm text-headline-sm text-on-surface tracking-tight hover:text-primary transition-colors">
          aymen<span className="text-primary">.</span>
        </a>
        <nav className="hidden xl:flex items-center gap-8">
          {links.map((l) => (
            <a key={l} href={`#${l.toLowerCase()}`} className="py-2 font-label-technical text-label-technical uppercase tracking-wider text-on-surface-variant hover:text-primary transition-colors">{l}</a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <a href="#contact" className="hidden sm:inline-flex px-5 py-2.5 rounded bg-primary-container text-on-primary font-label-technical text-label-technical uppercase tracking-wider hover:bg-primary transition-colors">Let&apos;s Talk</a>
          <button aria-label="Toggle menu" onClick={() => setOpen(!open)} className="xl:hidden w-10 h-10 rounded bg-surface-container-low flex items-center justify-center text-inverse-surface">
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
      {open && (
        <nav className="xl:hidden border-t border-outline-variant/30 bg-surface px-6 py-4 font-label-technical text-label-technical uppercase tracking-wider">
          {links.map((l) => (
            <a key={l} onClick={() => setOpen(false)} href={`#${l.toLowerCase()}`} className="block py-2 text-on-surface-variant hover:text-primary">{l}</a>
          ))}
        </nav>
      )}
    </header>
  );
}
