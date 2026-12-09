import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PAYPAL_POOL_URL } from '../data';

interface NavbarProps {
  totalRaised?: number;
  goal?: number;
}

export const Navbar: React.FC<NavbarProps> = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { label: 'Events', href: '#events' },
    { label: 'The Build', href: '#the-build' },
    { label: 'Budget', href: '#budget' },
    { label: 'FAQ', href: '#faq' },
    { label: 'Supporters', href: '#supporters' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#09080E]/80 backdrop-blur-xl border-b border-white/[0.07] text-[#FAFAFA]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-10 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#"
          className="text-lg sm:text-xl font-bold tracking-tight text-[#FAFAFA] whitespace-nowrap shrink-0 hover:opacity-90 transition-opacity"
          style={{ fontFamily: 'var(--display)' }}
        >
          SUB<span className="text-[#A78BFA]">rina</span>
        </a>

        {/* Zone 2: 5 Clean Single-Line Nav Links */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#A8A2B8]"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 hover:text-[#FAFAFA] transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Drawer Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={PAYPAL_POOL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex btn-clean btn-clean-primary text-xs py-2 px-4 min-h-[38px]"
          >
            Chip in ↗
          </a>

          <button
            type="button"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="w-11 h-11 rounded-lg bg-white/[0.04] border border-white/[0.1] text-[#FAFAFA] grid place-items-center hover:border-white/25 transition-colors cursor-pointer md:hidden"
            aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isMenuOpen && (
        <div className="md:hidden bg-[#110F18] border-t border-white/[0.08] border-b border-white/[0.08] px-4 sm:px-6 py-5">
          <div className="max-w-6xl mx-auto flex flex-col gap-3">
            <div className="grid grid-cols-2 gap-2">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsMenuOpen(false)}
                  className="min-h-[44px] px-3.5 py-2.5 rounded-lg bg-white/[0.03] border border-white/[0.08] text-sm font-medium text-[#FAFAFA]/90 hover:text-white hover:border-white/20 transition-colors flex items-center"
                >
                  {link.label}
                </a>
              ))}
            </div>

            <a
              href={PAYPAL_POOL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full btn-clean btn-clean-primary py-3 px-5 text-sm text-center"
            >
              Chip in via PayPal ↗
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
