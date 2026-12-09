import React from 'react';
import { Donor } from '../types';
import { Send } from 'lucide-react';
import {
  PAYPAL_POOL_URL,
  TELEGRAM_AYO_URL,
  DONATION_TIERS,
  SUPPORTER_CLOUD_NAMES,
} from '../data';

interface SupportersWallProps {
  donors: Donor[];
}

export const SupportersWall: React.FC<SupportersWallProps> = ({ donors }) => {
  return (
    <section
      id="supporters"
      className="py-14 sm:py-20 px-4 sm:px-6 md:px-10 bg-[#09080E] text-[#FAFAFA]"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-xl mx-auto mb-10">
          <span className="editorial-kicker">06 · Community Supporters</span>

          <h2
            className="text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold tracking-[-0.03em] leading-[1.08] text-[#FAFAFA]"
            style={{ fontFamily: 'var(--display)' }}
          >
            Our supporters
          </h2>
          <p className="text-base text-[#A8A2B8] mt-3 font-normal leading-relaxed">
            Huge thanks to everyone who has backed the build so far. Every bit of support gets us closer to dancing in front of her.
          </p>
        </div>

        {/* Clean Monochrome & Violet Bento Backer Roster */}
        <div className="mb-6 bento-panel p-6 sm:p-8 text-center">
          <div className="flex flex-wrap items-center justify-center gap-2.5 py-1">
            <span className="inline-flex items-center gap-2.5 px-4 py-2 rounded-lg text-sm sm:text-base font-bold bg-[#8B5CF6]/20 text-[#FAFAFA] border border-[#8B5CF6]/45 cursor-default select-none">
              <span>Julia P</span>
              <span className="text-xs font-mono font-medium text-[#C4B5FD] tabular-nums">
                €1,250
              </span>
            </span>

            {SUPPORTER_CLOUD_NAMES.map((name, idx) => (
              <span
                key={`${name}-${idx}`}
                className="inline-flex items-center px-3.5 py-2 rounded-lg text-sm font-medium bg-[#171421] text-[#FAFAFA]/90 border border-white/[0.08] hover:border-white/20 transition-colors cursor-default select-none"
              >
                {name}
              </span>
            ))}

            <a
              href={PAYPAL_POOL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 rounded-lg text-xs sm:text-sm font-medium text-[#A78BFA] hover:text-[#09080E] hover:bg-[#FAFAFA] border border-dashed border-[#8B5CF6]/50 transition-colors"
            >
              <span>+ Add your name? ↗</span>
            </a>
          </div>
        </div>

        {/* Supporter Spotlight Panel */}
        <div className="space-y-4 mb-12">
          {donors.map((donor) => (
            <div
              key={donor.id}
              className="bento-panel p-6 sm:p-7 text-left flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div>
                <div className="flex items-center gap-2.5 flex-wrap">
                  <span
                    className="text-lg sm:text-xl font-bold text-[#FAFAFA]"
                    style={{ fontFamily: 'var(--display)' }}
                  >
                    {donor.name}
                  </span>
                  <span className="text-xs font-mono text-[#726C84]">
                    · {donor.badge || 'Supporter'}
                  </span>
                </div>
                {donor.message && (
                  <p className="text-sm sm:text-base text-[#A8A2B8] italic mt-2 leading-relaxed max-w-2xl">
                    “{donor.message}”
                  </p>
                )}
              </div>

              <div className="text-left sm:text-right sm:border-l sm:border-white/[0.08] sm:pl-6 shrink-0 tabular-nums">
                <div className="text-2xl sm:text-3xl font-bold font-mono text-[#A78BFA]">
                  €{donor.amount.toLocaleString()}
                </div>
                <div className="text-xs font-mono text-[#726C84]">{donor.date}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Suggested Contribution Amounts */}
        <div className="pt-8 border-t border-white/[0.07] mb-12">
          <div className="text-center max-w-xl mx-auto mb-7">
            <span className="editorial-kicker mb-1">Suggested contribution amounts</span>
            <p className="text-sm sm:text-base text-[#A8A2B8] leading-relaxed">
              You can chip in any amount you’d like on the PayPal pool! Here are some playful ways to think about your support:
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {DONATION_TIERS.map((tier) => (
              <div
                key={tier.id}
                className="bento-panel p-5 sm:p-6 flex flex-col justify-between"
              >
                <div>
                  <div
                    className="text-base font-bold text-[#FAFAFA] mb-1.5 tabular-nums"
                    style={{ fontFamily: 'var(--display)' }}
                  >
                    <span className="text-[#A78BFA] font-mono">€{tier.minAmount}</span> · {tier.name}
                  </div>
                  <p className="text-sm text-[#A8A2B8] leading-relaxed">{tier.perk}</p>
                </div>
                {tier.id === 'tier-4' && (
                  <p className="text-xs text-[#726C84] italic mt-3 pt-2.5 border-t border-white/[0.07]">
                    *Valid for an event organised as a SUBrina event. Message Ayo to arrange your guestlist.
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Final Invitation */}
        <div className="pt-12 border-t border-white/[0.07] text-center max-w-2xl mx-auto">
          <h3
            className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-[#FAFAFA] mb-3 leading-snug"
            style={{ fontFamily: 'var(--display)' }}
          >
            Want to help get SUBrina built?
          </h3>

          <p className="text-base sm:text-lg text-[#A8A2B8] mb-7 font-normal leading-relaxed">
            Chip in, follow the build, or send this to a friend who’d like to dance with us.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3.5">
            <a
              href={PAYPAL_POOL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-clean btn-clean-primary py-3 px-6 text-sm"
            >
              <span>Chip in via PayPal Pool ↗</span>
            </a>

            <a
              href={TELEGRAM_AYO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-clean btn-clean-secondary py-3 px-5 text-sm"
            >
              <Send className="w-4 h-4 text-[#A78BFA]" />
              <span>Message Ayo on Telegram ↗</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
