import React from 'react';
import { EventItem } from '../types';
import { Calendar, MapPin, ExternalLink } from 'lucide-react';

interface EventsSectionProps {
  events: EventItem[];
}

export const EventsSection: React.FC<EventsSectionProps> = ({ events }) => {
  return (
    <section
      id="events"
      className="py-14 sm:py-20 px-4 sm:px-6 md:px-10 bg-[#09080E] text-[#FAFAFA] border-b border-white/[0.07]"
    >
      <div className="max-w-6xl mx-auto">
        <div className="max-w-2xl mb-10">
          <span className="editorial-kicker">02 · Past Nights</span>

          <h2
            className="text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold tracking-[-0.03em] leading-[1.08] text-[#FAFAFA]"
            style={{ fontFamily: 'var(--display)' }}
          >
            Past fundraisers
          </h2>

          <p className="text-base text-[#A8A2B8] mt-3 leading-relaxed">
            These two Berlin nights helped kick-start the SUBrina build. Huge thanks to everyone who played, danced, and chipped in.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {events.map((ev) => (
            <article
              key={ev.id}
              className="bento-panel p-6 sm:p-8 flex flex-col justify-between"
            >
              <div>
                <div className="mb-3 inline-flex items-center gap-2 text-xs font-mono text-[#A78BFA] tabular-nums">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>{ev.formattedDate} · Past event</span>
                </div>

                <h3
                  className="text-2xl font-bold tracking-tight mb-3 leading-snug text-[#FAFAFA]"
                  style={{ fontFamily: 'var(--display)' }}
                >
                  {ev.title}
                </h3>

                <p className="text-sm sm:text-[0.9375rem] leading-relaxed mb-6 text-[#A8A2B8]">
                  {ev.description}
                </p>

                {ev.lineup && ev.lineup.length > 0 && (
                  <div className="mb-6 pt-4 border-t border-white/[0.08]">
                    <span className="text-xs font-mono text-[#726C84] block mb-2.5">
                      Lineup &amp; program
                    </span>
                    <ul className="space-y-1.5 text-sm text-[#FAFAFA]/90">
                      {ev.lineup.map((act, i) => (
                        <li key={i} className="flex items-start gap-2.5">
                          <span className="text-[#A78BFA] shrink-0" aria-hidden="true">
                            ·
                          </span>
                          <span>{act}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              <div className="pt-4 border-t border-white/[0.08] space-y-4">
                <p className="text-xs text-[#726C84]">
                  {ev.ticketPrice}
                </p>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-2 text-sm font-medium text-[#FAFAFA]/85">
                    <MapPin className="w-4 h-4 shrink-0 text-[#A78BFA]" />
                    <span>{ev.venue}</span>
                  </div>

                  {ev.ticketLink && (
                    <a
                      href={ev.ticketLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-clean btn-clean-secondary py-2 px-4 text-xs min-h-[38px]"
                    >
                      <span>RA event archive</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
