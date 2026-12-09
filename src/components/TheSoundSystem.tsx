import React, { useState } from 'react';
import { ChevronDown, X } from 'lucide-react';
import litUpSawmodImg from '../assets/images/lit_up_sawmod.jpg';
import subLightImg from '../assets/images/sub_light.jpeg';
import subrinaMockupImg from '../assets/images/subrina_mockup.jpeg';
import { BuildGallery } from './BuildGallery';

export const TheSoundSystem: React.FC = () => {
  const [isSoundNerdsOpen, setIsSoundNerdsOpen] = useState(false);
  const [activeModalImage, setActiveModalImage] = useState<{
    src: string;
    title: string;
    description: string;
  } | null>(null);

  return (
    <section
      id="the-build"
      className="py-14 sm:py-20 px-4 sm:px-6 md:px-10 bg-[#0D0B14] text-[#FAFAFA] border-b border-white/[0.07]"
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Narrative + Phased Build */}
          <div className="lg:col-span-7 max-w-2xl">
            <span className="editorial-kicker">03 · The Build</span>

            <h2
              className="text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold tracking-[-0.03em] leading-[1.08] text-[#FAFAFA]"
              style={{ fontFamily: 'var(--display)' }}
            >
              What we’re building
            </h2>

            <div className="mt-5 space-y-4 text-base sm:text-[1.0625rem] text-[#A8A2B8] leading-relaxed font-normal">
              <p>
                We’re taking inspiration from the exciting developments in open-source speaker design to build a rig with genuinely next-level clarity, warmth, and punch.
              </p>
              <p>
                Two high-output SAWMOD multiple-entry horn tops, four 12-inch ported horn subs, and carefully tuned amplification and processing. Five drivers in each top share a single horn, designed to work together as one coherent sound source. Serious clarity, physical bass, and the kind of sound you’d organise a party just to hear.
              </p>
              <p className="text-[#FAFAFA]/90">
                We are indeed getting a bit carried away. But we’re building something we want to enjoy together for the next 15 years or so. Might as well do it properly.
              </p>
              <p className="text-[#726C84] text-sm sm:text-base">
                We’re CNC-cutting the birch multiplex panels and assembling everything ourselves in a Berlin workshop.
              </p>
            </div>

            {/* Phased Build Narrative */}
            <div className="mt-8 pt-8 border-t border-white/[0.08]">
              <span className="editorial-kicker">Phased construction plan</span>
              <h3
                className="text-2xl sm:text-[1.6rem] font-bold tracking-tight text-[#FAFAFA] mb-3.5 leading-snug"
                style={{ fontFamily: 'var(--display)' }}
              >
                We don’t have to build everything at once
              </h3>

              <div className="space-y-3 text-sm sm:text-base text-[#A8A2B8] leading-relaxed font-normal">
                <p>
                  <strong className="text-[#FAFAFA] font-semibold">
                    Phase 1 (<span className="font-mono text-[#A78BFA]">€3,296–€3,625</span>)
                  </strong>{' '}
                  is the minimum to get playing: our two SAWMOD tops, 4-channel tops amp, DSP 408, and rack. We’ve already started building and are ordering all the parts for the tops right now before we even have the amp money—once the amps and DSP are funded, we can play events right away while finishing Phase 2.
                </p>
                <p>
                  <strong className="text-[#FAFAFA] font-semibold">
                    Phase 2 (<span className="font-mono text-[#A78BFA]">€2,575–€3,320</span>)
                  </strong>{' '}
                  adds our own four 12-inch ported horn subs (~27 kg each) plus a dedicated sub amp and cabling for a full 6-cabinet rig.
                </p>
                <p className="text-xs sm:text-sm text-[#726C84] pt-1">
                  Spring is our target launch, not an absolute guarantee—the timeline will follow fundraising progress and workshop building hours.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Framed Workshop Stack Render */}
          <figure className="lg:col-span-5 m-0">
            <div className="bento-panel p-2">
              <div className="relative overflow-hidden rounded-xl bg-[#09080E]">
                <button
                  type="button"
                  onClick={() =>
                    setActiveModalImage({
                      src: subrinaMockupImg,
                      title: 'SUBrina Soundsystem (3D Concept Mockup)',
                      description:
                        'Visual 3D design concept showing two SAWMOD tops stacked above four subwoofers.',
                    })
                  }
                  className="w-full block cursor-pointer group focus-visible:outline-none"
                  aria-label="Enlarge SUBrina soundsystem 3D concept mockup"
                >
                  <img
                    src={subrinaMockupImg}
                    alt="SUBrina soundsystem 3D concept mockup in workshop setting — two SAWMOD tops above four subwoofers"
                    referrerPolicy="no-referrer"
                    className="w-full h-auto object-cover group-hover:scale-[1.015] transition-transform duration-300"
                  />
                </button>
              </div>
            </div>
            <figcaption className="mt-3 flex items-center justify-between text-xs font-mono text-[#726C84] flex-wrap gap-2 px-1">
              <span className="text-[#A78BFA]">3D design concept mockup</span>
              <span>JW Audio tops · 4× 12&quot; ported horn subs</span>
            </figcaption>
          </figure>
        </div>

        {/* Expandable Bento Dossier: For the sound nerds */}
        <div className="mt-12 bento-panel overflow-hidden">
          <button
            type="button"
            onClick={() => setIsSoundNerdsOpen(!isSoundNerdsOpen)}
            className="w-full min-h-[48px] p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-left hover:bg-white/[0.02] transition-colors cursor-pointer group"
            aria-expanded={isSoundNerdsOpen}
          >
            <div>
              <span className="text-xs font-mono text-[#A78BFA] block mb-1">
                Technical specifications &amp; acoustical details
              </span>
              <h3
                className="text-xl sm:text-2xl font-bold tracking-tight text-[#FAFAFA] leading-tight"
                style={{ fontFamily: 'var(--display)' }}
              >
                For the sound nerds: the full setup
              </h3>
            </div>

            <div className="inline-flex items-center gap-2 min-h-[40px] text-xs font-semibold text-[#FAFAFA] shrink-0 self-start sm:self-center bg-white/[0.05] px-4 py-2 rounded-lg border border-white/[0.1] group-hover:border-white/25 transition-colors whitespace-nowrap">
              <span>{isSoundNerdsOpen ? 'Hide technical details' : 'Explore technical specs'}</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-200 ${
                  isSoundNerdsOpen ? 'rotate-180' : ''
                }`}
              />
            </div>
          </button>

          {isSoundNerdsOpen && (
            <div className="px-6 pb-8 sm:px-8 sm:pb-10 pt-6 border-t border-white/[0.08] space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {/* SAWMOD Horn Tops */}
                <div className="p-5 sm:p-6 rounded-xl bg-[#09080E] border border-white/[0.08] flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-3 gap-2 text-xs font-mono">
                      <span className="text-[#A78BFA]">High-output point-source tops</span>
                      <span className="text-[#726C84]">JW Audio</span>
                    </div>

                    <h4
                      className="text-lg sm:text-xl font-bold text-[#FAFAFA] mb-2"
                      style={{ fontFamily: 'var(--display)' }}
                    >
                      2 × High-Output SAWMOD Horns
                    </h4>

                    <p className="text-sm text-[#A8A2B8] leading-relaxed">
                      Instead of separate boxes for highs, mids, and lows (which cause phase smearing), each SAWMOD mounts five drivers into a single horn flare so highs, mids, and low-mids exit as one coherent wavefront. Bi-amped per box (4 Ω LF parallel pair + 4 Ω nominal MF/HF passive network), ~17.5–18.5 kg each.
                    </p>

                    <div className="mt-4 pt-3.5 border-t border-white/[0.08] text-xs font-mono text-[#FAFAFA]/85 space-y-1.5 tabular-nums">
                      <div>· LF: 4× B&amp;C 10NDL88 (10&quot; neodymium, 700 W AES, 96 dB)</div>
                      <div>· MF: 4× Ciare HM130 (5&quot; midrange)</div>
                      <div>· HF: 2× B&amp;C DH450 (1&quot; compression driver)</div>
                      <div>· Crossover: 2× JW Sound MF/HF passive (1.4 kHz split)</div>
                      <div>· Cabinet: 12 mm BFU-100 birch ply, laser-cut trim &amp; 3D waveguide</div>
                    </div>
                  </div>

                  <div className="mt-5 pt-4 border-t border-white/[0.08]">
                    <img
                      src={litUpSawmodImg}
                      alt="Illuminated prototype of the SAWMOD horn flare showing driver entry ports"
                      referrerPolicy="no-referrer"
                      className="w-full h-40 object-cover rounded-lg border border-white/[0.08] cursor-pointer hover:opacity-90 transition-opacity"
                      onClick={() =>
                        setActiveModalImage({
                          src: litUpSawmodImg,
                          title: 'SAWMOD Multiple Entry Horn Throat',
                          description:
                            'Looking inside the horn flare prototype: acoustic ports allow midrange and low-mid drivers to enter the chamber seamlessly.',
                        })
                      }
                    />
                    <span className="text-xs font-mono text-[#726C84] block mt-2 text-center">
                      Workshop prototype throat &amp; entry ports
                    </span>
                  </div>
                </div>

                {/* 4 × 12" Ported Horn Subwoofers */}
                <div className="p-5 sm:p-6 rounded-xl bg-[#09080E] border border-white/[0.08] flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-3 gap-2 text-xs font-mono">
                      <span className="text-[#A78BFA]">Compact horn low end</span>
                      <span className="text-[#726C84]">4 cabinets</span>
                    </div>

                    <h4
                      className="text-lg sm:text-xl font-bold text-[#FAFAFA] mb-2"
                      style={{ fontFamily: 'var(--display)' }}
                    >
                      4 × 12&quot; Ported Horn Subwoofers
                    </h4>

                    <p className="text-sm text-[#A8A2B8] leading-relaxed">
                      Four compact ported horn subwoofers built from 15 mm BB/BB birch multiplex and loaded with lightweight 12-inch neodymium drivers. At roughly 27 kg per loaded cabinet, they pack punchy physical bass while staying light enough to load into a standard car or van without hurting backs.
                    </p>

                    <div className="mt-4 pt-3.5 border-t border-white/[0.08] text-xs font-mono text-[#FAFAFA]/85 space-y-1.5 tabular-nums">
                      <div>· Drivers: 4× B&amp;C 12NDL88 or B&amp;C 12NW100 (12&quot; neo)</div>
                      <div>· Enclosure: 15 mm CNC BB/BB birch multiplex (~27 kg each)</div>
                      <div>· Connectors: 8× Neutrik NL4MPRXX sockets &amp; 4 mm² wiring</div>
                      <div>· Mounting: M20 pole mounts, rubber feet &amp; Warnex finish</div>
                    </div>
                  </div>

                  <div className="mt-5 pt-4 border-t border-white/[0.08]">
                    <img
                      src={subLightImg}
                      alt="Ported horn subwoofer enclosure build"
                      referrerPolicy="no-referrer"
                      className="w-full h-40 object-cover rounded-lg border border-white/[0.08] cursor-pointer hover:opacity-90 transition-opacity"
                      onClick={() =>
                        setActiveModalImage({
                          src: subLightImg,
                          title: 'Subwoofer Enclosure Build',
                          description:
                            'Birch plywood subwoofer cabinet construction with internal bracing for tight, resonance-free bass.',
                        })
                      }
                    />
                    <span className="text-xs font-mono text-[#726C84] block mt-2 text-center">
                      Subwoofer enclosure build reference
                    </span>
                  </div>
                </div>
              </div>

              {/* Amplification, DSP & Portability */}
              <div className="pt-6 border-t border-white/[0.08]">
                <h4
                  className="text-base sm:text-lg font-bold text-[#FAFAFA] mb-4"
                  style={{ fontFamily: 'var(--display)' }}
                >
                  Power, processing &amp; portability
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-sm text-[#A8A2B8] leading-relaxed">
                  <div>
                    <strong className="text-[#FAFAFA] font-semibold block mb-1">
                      Amplification &amp; DSP
                    </strong>
                    the t.racks DSP 408 (4-in / 8-out) driving a 4-ch tops amp (CVR D-604 or TSA 4-700) and a dedicated sub amp (CVR D-2004 or D-3002) in a 3U/4U rack.
                  </div>
                  <div>
                    <strong className="text-[#FAFAFA] font-semibold block mb-1">
                      Light, car-friendly weight
                    </strong>
                    Tops weigh ~17.5–18.5 kg and each 12-inch horn sub weighs ~27 kg—easy to lift and fits cleanly in a regular van or estate car.
                  </div>
                  <div>
                    <strong className="text-[#FAFAFA] font-semibold block mb-1">
                      High-passed at 80–100 Hz
                    </strong>
                    SAWMODs cross cleanly over the four ported horn subs for effortless headroom outdoors and in unique Berlin spaces.
                  </div>
                </div>
              </div>

              <BuildGallery />
            </div>
          )}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activeModalImage && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setActiveModalImage(null)}
        >
          <div
            className="relative max-w-3xl w-full bento-panel p-5 sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 border-b border-white/[0.08] mb-4">
              <h4
                className="text-base sm:text-lg font-bold text-[#FAFAFA]"
                style={{ fontFamily: 'var(--display)' }}
              >
                {activeModalImage.title}
              </h4>
              <button
                type="button"
                onClick={() => setActiveModalImage(null)}
                className="w-11 h-11 rounded-lg bg-white/[0.06] border border-white/[0.12] hover:bg-white/[0.14] text-white flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <img
              src={activeModalImage.src}
              alt={activeModalImage.title}
              referrerPolicy="no-referrer"
              className="w-full h-auto max-h-[60vh] object-contain rounded-xl mx-auto mb-3 bg-[#09080E]"
            />

            <p className="text-xs sm:text-sm text-[#A8A2B8] leading-relaxed">
              {activeModalImage.description}
            </p>
          </div>
        </div>
      )}
    </section>
  );
};
