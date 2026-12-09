import React, { useState } from 'react';
import { Send, ChevronDown } from 'lucide-react';
import { TELEGRAM_AYO_URL } from '../data';

export const SoundHireAndFaq: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const faqs = [
    {
      q: 'Who will own SUBrina?',
      a: 'SUBrina will be owned and looked after by us, Ayo & Burcu. That keeps responsibility clear and makes it easier to get things done. We’re building her to be used at events across our community.',
    },
    {
      q: 'Can I use SUBrina for an event?',
      a: 'That’s part of the idea. We want to co-organise open airs and events with Berlin artists and collectives, and also help out with friends’ parties, weddings, or retreats. If you’re putting something together and need good sound, message us and we’ll talk about what’s possible.',
    },
    {
      q: 'When will she be ready?',
      a: 'We’re aiming to build over winter and have SUBrina ready by spring, in time for outdoor events. The exact timing depends on fundraising and how the build goes.',
    },
    {
      q: 'What if you don’t raise the full amount?',
      a: 'We’re building in two clear phases. Phase 1 gets our two SAWMOD tops, 4-channel tops amp, DSP 408, and rack running for €3,296–€3,625—that’s the minimum to get started, and we’ve already raised €2,300 toward it. Then Phase 2 adds our four 12-inch ported horn subs and sub amp (€2,575–€3,320). In the meantime we can rent or borrow subs for events while we finish raising funds for Phase 2.',
    },
    {
      q: 'How will the soundsystem be transported?',
      a: 'Each SAWMOD top weighs around 17.5–18.5 kg and each 12-inch ported horn sub is around 27 kg, so the whole 6-cabinet rig fits easily in a standard van or larger car (like a Kangoo, estate, or Miles L) without needing a commercial truck.',
    },
    {
      q: 'How are the speakers actually being built?',
      a: 'We’re building from proven SAWMOD (JW Audio) and 12-inch ported horn plans using CNC-cut BB/BB and BFU-100 birch multiplex, assembling the enclosures, waveguides, crossovers, and wiring ourselves in a Berlin workshop.',
    },
    {
      q: 'Can I donate anonymously or leave a note?',
      a: 'Yes! In the PayPal pool you can leave any message or choose to donate anonymously if you prefer.',
    },
  ];

  return (
    <section
      id="faq"
      className="py-14 sm:py-20 px-4 sm:px-6 md:px-10 bg-[#0D0B14] text-[#FAFAFA] border-b border-white/[0.07]"
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* FAQ Accordion List */}
          <div className="lg:col-span-8">
            <span className="editorial-kicker">05 · Questions &amp; answers</span>

            <h2
              className="text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold tracking-[-0.03em] leading-[1.08] mb-8 text-[#FAFAFA]"
              style={{ fontFamily: 'var(--display)' }}
            >
              Practical FAQ
            </h2>

            <div className="divide-y divide-white/[0.07] border-y border-white/[0.07]">
              {faqs.map((faq, idx) => (
                <div key={idx}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                    className="w-full min-h-[52px] py-4 text-left flex items-center justify-between gap-4 font-semibold text-base text-[#FAFAFA] hover:text-[#A78BFA] transition-colors cursor-pointer"
                    aria-expanded={openFaq === idx}
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`w-4 h-4 shrink-0 transition-transform duration-200 text-[#A78BFA] ${
                        openFaq === idx ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {openFaq === idx && (
                    <div className="pb-5 pr-6 text-sm text-[#A8A2B8] font-normal leading-relaxed">
                      {faq.a}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Telegram Direct Connection Panel */}
          <div className="lg:col-span-4 bento-panel p-7 sm:p-8 lg:sticky lg:top-24">
            <span className="editorial-kicker mb-1">
              Have a question or idea?
            </span>
            <h3
              className="text-2xl font-bold tracking-tight mb-2.5 text-[#FAFAFA]"
              style={{ fontFamily: 'var(--display)' }}
            >
              Message Ayo
            </h3>

            <p className="text-sm text-[#A8A2B8] leading-relaxed font-normal mb-6">
              Got a question about the build, want to talk about co-organising an event, or just want to say hi? Send Ayo a message directly on Telegram.
            </p>

            <a
              href={TELEGRAM_AYO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full btn-clean btn-clean-primary py-3 px-5 text-xs sm:text-sm text-center"
            >
              <Send className="w-4 h-4" />
              <span>Message @ayodrab on Telegram ↗</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
