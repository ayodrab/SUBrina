import React from 'react';
import { PAYPAL_POOL_URL } from '../data';
import heroSystemImg from '../assets/images/system updated.jpg';

export const Hero: React.FC = () => {
  return (
    <section className="relative overflow-hidden bg-[#09080E] text-[#FAFAFA] pt-12 sm:pt-20 pb-14 sm:pb-24 border-b border-white/[0.07]">
      {/* Subtle atmospheric violet stage light */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 65% 50% at 70% 25%, rgba(139, 92, 246, 0.14), transparent 70%)',
        }}
        aria-hidden="true"
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Clean Editorial Lead */}
          <div className="lg:col-span-6 max-w-xl">
            <span className="editorial-kicker">Berlin community soundsystem · Build underway now</span>

            <h1
              className="text-[2.5rem] sm:text-5xl lg:text-[3.75rem] font-extrabold tracking-[-0.035em] leading-[1.02] text-[#FAFAFA] mb-6"
              style={{ fontFamily: 'var(--display)' }}
            >
              Help us bring{' '}
              <span className="text-[#A78BFA]">SUBrina</span>{' '}
              <em>to life.</em>
            </h1>

            <div className="space-y-4 text-base sm:text-[1.0625rem] text-[#A8A2B8] leading-relaxed">
              <p className="text-lg font-semibold text-[#FAFAFA] leading-snug">
                We’re Ayo &amp; Burcu, and we’re building a mobile community soundsystem.
              </p>

              <p>
                We’re doing this to support artists in the Berlin scene and nurture free culture here. Having SUBrina means we can team up with other collectives to co-organise open airs and gatherings in unique spaces—putting on high-quality events more affordably so artists can hopefully make a living too.
              </p>

              <p className="text-[#FAFAFA]/90 font-medium">
                Big, dirty stinkin’ bass. Crystal clear sound that doesn’t feel too loud.
              </p>

              <p className="pt-4 text-sm sm:text-base text-[#A8A2B8] border-t border-white/[0.08]">
                It’s happening—we’ve already started building and are ordering all the parts for the SAWMOD tops now! We’re raising{' '}
                <strong className="font-mono text-[#FAFAFA] font-medium tabular-nums">
                  €5,871–€6,945
                </strong>{' '}
                for the full system (with{' '}
                <strong className="font-mono text-[#A78BFA] font-medium tabular-nums">
                  €3,296
                </strong>{' '}
                as the minimum to cover the tops amp and DSP so Phase 1 can play first), aiming to finish over winter and have her ready by spring.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3.5 mt-8">
              <a
                href={PAYPAL_POOL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-clean btn-clean-primary px-6 py-3 text-sm"
              >
                Chip in via PayPal ↗
              </a>

              <a
                href="#progress"
                className="btn-clean btn-clean-secondary px-5 py-3 text-sm"
              >
                See build progress ↓
              </a>
            </div>
          </div>

          {/* Right Column: Framed Product Showcase */}
          <figure className="lg:col-span-6 m-0">
            <div className="bento-panel p-2">
              <div className="overflow-hidden rounded-xl bg-[#09080E]">
                <img
                  src={heroSystemImg}
                  alt="SUBrina soundsystem concept render — two metallic purple SAWMOD horn tops pole-mounted above four ported horn subwoofers"
                  referrerPolicy="no-referrer"
                  className="w-full h-auto object-cover aspect-[16/9]"
                  loading="eager"
                />
              </div>
            </div>

            <figcaption className="mt-3 flex items-center justify-between gap-3 text-xs font-mono text-[#726C84] px-1">
              <span>3D design concept mockup</span>
              <span>JW Audio SAWMOD tops · 4× 12&quot; horn subs</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
};
