import React from 'react';
import { PAYPAL_POOL_URL, TELEGRAM_AYO_URL } from '../data';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#060509] text-[#FAFAFA] border-t border-white/[0.07] py-8 sm:py-10 px-4 sm:px-6 md:px-10">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-[#726C84]">
        <div>
          © {new Date().getFullYear()} <strong className="text-[#FAFAFA] font-medium">SUBrina</strong> · Built with love by{' '}
          <strong className="text-[#FAFAFA] font-medium">Burcu &amp; Ayo</strong>
        </div>

        <div className="flex items-center gap-5">
          <a
            href={PAYPAL_POOL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#FAFAFA] transition-colors"
          >
            PayPal Pool ↗
          </a>
          <a
            href={TELEGRAM_AYO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#FAFAFA] transition-colors"
          >
            Telegram ↗
          </a>
        </div>
      </div>
    </footer>
  );
};
