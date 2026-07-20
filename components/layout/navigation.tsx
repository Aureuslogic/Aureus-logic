'use client';

import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-line bg-navy/90 backdrop-blur">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-4 flex justify-between items-center">
        <div>
          <Image src="/assets/logo.png" width={180} height={90} alt="Aureus Logic logo" priority />
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-8 items-center text-sm font-medium tracking-wide text-ink">
          <button
            onClick={() => scrollToSection('philosophy')}
            className="hover:text-gold-light transition-colors"
          >
            The Code
          </button>
          <button
            onClick={() => scrollToSection('framework')}
            className="hover:text-gold-light transition-colors"
          >
            The Framework
          </button>
          <button
            onClick={() => scrollToSection('author')}
            className="hover:text-gold-light transition-colors"
          >
            Inventor
          </button>
          <Link
            href="/game"
            className="hover:text-gold-light transition-colors"
          >
            The War Room
          </Link>
          <a
            href="https://aureus-logic.vercel.app/login"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-md bg-gold px-5 py-2.5 font-bold text-navy transition-colors hover:bg-gold-light"
          >
            Login
          </a>
        </div>

        {/* Mobile Menu Icon */}
        <button
          className="md:hidden text-ink"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full border-b border-line bg-navy p-6 shadow-xl z-50">
          <div className="flex flex-col gap-4 text-center text-ink">
            <button onClick={() => scrollToSection('philosophy')} className="block py-2">
              The Code
            </button>
            <button onClick={() => scrollToSection('framework')} className="block py-2">
              The Framework
            </button>
            <button onClick={() => scrollToSection('author')} className="block py-2">
              Inventor
            </button>
            <Link
              href="/game"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 hover:text-gold-light transition-colors"
            >
              The War Room
            </Link>
            <a
              href="https://aureus-logic.vercel.app/login"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 rounded-md bg-gold px-4 py-2.5 font-bold text-navy transition-colors"
            >
              Login
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}