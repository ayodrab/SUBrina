import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { MASTER_PROJECT_BUDGET, CURRENT_TOTAL_RAISED } from '../data';

export const BudgetSection: React.FC = () => {
  const [isDetailOpen, setIsDetailOpen] = useState(false);

  const {
    minimumStartRange,
    minimumStartAmount,
    fullSystemRange,
    cabinetsOnlyRange,
    vatNote,
    summaryRows,
    phases,
  } = MASTER_PROJECT_BUDGET;

  const remainingToStart = Math.max(0, minimumStartAmount - CURRENT_TOTAL_RAISED);

  return (
    <section
      id="budget"
      className="py-14 sm:py-20 px-4 sm:px-6 md:px-10 bg-[#09080E] text-[#FAFAFA] border-b border-white/[0.07]"
    >
      <div className="max-w-6xl mx-auto">
        <div className="max-w-3xl mb-10">
          <span className="editorial-kicker">04 · Transparent Budget · High-Output Spec</span>

          <h2
            className="text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold tracking-[-0.03em] leading-[1.08] text-[#FAFAFA]"
            style={{ fontFamily: 'var(--display)' }}
          >
            What the money pays for
          </h2>

          <p className="text-base sm:text-[1.0625rem] text-[#A8A2B8] leading-relaxed font-normal mt-3">
            We’ve switched to a tighter, lighter high-output build: 2× SAWMOD tops plus 4× 12-inch ported horn subs. You don’t have to fund the whole thing at once—{' '}
            <strong className="font-mono text-[#A78BFA] font-medium tabular-nums">
              {minimumStartRange}
            </strong>{' '}
            is the absolute minimum to get started with a playable Phase 1 rig (and at{' '}
            <span className="font-mono text-[#FAFAFA] tabular-nums">
              €{CURRENT_TOTAL_RAISED.toLocaleString()}
            </span>{' '}
            raised, we’re only{' '}
            <strong className="font-mono text-[#FAFAFA] font-medium tabular-nums">
              €{remainingToStart.toLocaleString()}
            </strong>{' '}
            away from{' '}
            <span className="font-mono tabular-nums">€{minimumStartAmount.toLocaleString()}</span>).
          </p>
        </div>

        {/* 3-Card Bento KPI Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10 tabular-nums">
          <div className="bento-panel p-6 border-[#8B5CF6]/40 bg-[#13101D]">
            <span className="text-xs font-mono text-[#A78BFA] block mb-2">
              Minimum to get started (Phase 1)
            </span>
            <div
              className="text-3xl sm:text-[2.15rem] font-extrabold text-[#FAFAFA]"
              style={{ fontFamily: 'var(--display)' }}
            >
              {minimumStartRange}
            </div>
            <span className="text-xs text-[#A8A2B8] mt-2 block">
              2× loaded SAWMOD tops (€2,370) + 10 m SpeakONs + DSP + tops amp + rack
            </span>
          </div>

          <div className="bento-panel p-6">
            <span className="text-xs font-mono text-[#726C84] block mb-2">
              Core 6-cabinet rig (Phases 1 + 2)
            </span>
            <div
              className="text-3xl sm:text-[2.15rem] font-extrabold text-[#FAFAFA]"
              style={{ fontFamily: 'var(--display)' }}
            >
              {fullSystemRange}
            </div>
            <span className="text-xs text-[#A8A2B8] mt-2 block">
              {vatNote} · Cabinets alone: {cabinetsOnlyRange}
            </span>
          </div>

          <div className="bento-panel p-6">
            <span className="text-xs font-mono text-[#726C84] block mb-2">
              With Phase 4 finishing (nice to have)
            </span>
            <div
              className="text-3xl sm:text-[2.15rem] font-extrabold text-[#A8A2B8]"
              style={{ fontFamily: 'var(--display)' }}
            >
              ~€7,820–€9,445
            </div>
            <span className="text-xs text-[#726C84] mt-2 block">
              Adds epoxy &amp; metallic paint, covers, poles &amp; buffer (+€1,950–€2,500)
            </span>
          </div>
        </div>

        {/* Master Project Cost Summary Table */}
        <div className="mb-8">
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-4">
            <h3
              className="text-lg font-bold text-[#FAFAFA]"
              style={{ fontFamily: 'var(--display)' }}
            >
              Master project cost summary
            </h3>
            <span className="text-xs font-mono text-[#726C84]">{vatNote}</span>
          </div>

          <div className="bento-panel overflow-x-auto">
            <table className="w-full text-left border-collapse tabular-nums">
              <thead>
                <tr className="border-b border-white/[0.08] bg-white/[0.02] text-xs font-mono text-[#726C84]">
                  <th className="py-3.5 px-5">Phase</th>
                  <th className="py-3.5 px-4">System scope</th>
                  <th className="py-3.5 px-4 text-right whitespace-nowrap">Cabinets only</th>
                  <th className="py-3.5 px-5 text-right whitespace-nowrap">
                    Complete w/ amps, DSP &amp; cables
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06] text-sm">
                {summaryRows.map((row) => (
                  <tr
                    key={row.phase}
                    className={
                      row.isTotal ? 'bg-white/[0.03] font-bold text-[#FAFAFA]' : 'text-[#A8A2B8]'
                    }
                  >
                    <td className="py-3.5 px-5 whitespace-nowrap font-mono text-xs font-semibold text-[#A78BFA]">
                      {row.phase}
                    </td>
                    <td className="py-3.5 px-4 min-w-[240px] text-[#FAFAFA]/90">{row.scope}</td>
                    <td className="py-3.5 px-4 text-right font-mono whitespace-nowrap text-[#A8A2B8]">
                      {row.cabinetsOnly}
                    </td>
                    <td className="py-3.5 px-5 text-right font-mono font-semibold whitespace-nowrap text-[#FAFAFA]">
                      {row.completeWithAmps}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="mt-4 text-xs sm:text-sm text-[#726C84] leading-relaxed max-w-3xl">
            Warnex finish and the 3U/4U amp rack are included in Phases 1 &amp; 2. Phase 4 covers the nice-to-have epoxy/metallic finish, speaker poles, padded covers, patch/power distro, and contingency buffer.
          </p>
        </div>

        {/* Expandable Itemised Specification */}
        <div className="bento-panel overflow-hidden">
          <button
            type="button"
            onClick={() => setIsDetailOpen(!isDetailOpen)}
            className="w-full min-h-[48px] py-4 px-6 flex items-center justify-between gap-3 text-left hover:bg-white/[0.02] transition-colors cursor-pointer"
            aria-expanded={isDetailOpen}
          >
            <span className="text-sm font-semibold text-[#FAFAFA]">
              {isDetailOpen
                ? 'Hide full itemised specification'
                : 'View full itemised specification (Phases 1, 2 & Phase 4 extras)'}
            </span>
            <div className="flex items-center gap-2 text-xs font-mono text-[#A78BFA] shrink-0">
              <span>{isDetailOpen ? 'Collapse' : 'Expand'}</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-200 ${
                  isDetailOpen ? 'rotate-180' : ''
                }`}
              />
            </div>
          </button>

          {isDetailOpen && (
            <div className="px-6 pb-8 pt-6 border-t border-white/[0.08] space-y-10 tabular-nums">
              {phases.map((phase) => (
                <div key={phase.id} className="space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-3 border-b border-white/[0.08]">
                    <h4
                      className="text-lg sm:text-xl font-bold text-[#FAFAFA]"
                      style={{ fontFamily: 'var(--display)' }}
                    >
                      {phase.title}
                    </h4>
                    <span className="font-mono font-semibold text-base text-[#A78BFA] shrink-0">
                      {phase.totalDisplay}
                    </span>
                  </div>

                  <div className="space-y-1 text-xs sm:text-sm text-[#726C84]">
                    {phase.meta.map((line, i) => (
                      <p key={i}>{line}</p>
                    ))}
                  </div>

                  <div className="overflow-x-auto rounded-xl border border-white/[0.08] bg-[#09080E]">
                    <table className="w-full text-left border-collapse text-xs sm:text-sm">
                      <thead>
                        <tr className="border-b border-white/[0.08] bg-white/[0.02] text-xs font-mono text-[#726C84]">
                          <th className="py-2.5 px-4 whitespace-nowrap">Category</th>
                          <th className="py-2.5 px-4">Itemized specification</th>
                          <th className="py-2.5 px-4 text-right whitespace-nowrap">
                            Est. cost (EUR)
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/[0.06]">
                        {phase.items.map((item, idx) => (
                          <tr key={idx} className="text-[#A8A2B8]">
                            <td className="py-3 px-4 font-semibold text-[#FAFAFA] whitespace-nowrap align-top">
                              {item.category}
                            </td>
                            <td className="py-3 px-4 min-w-[260px] leading-relaxed">
                              {item.spec}
                            </td>
                            <td className="py-3 px-4 text-right font-mono font-medium text-[#FAFAFA] whitespace-nowrap align-top">
                              {item.costDisplay}
                            </td>
                          </tr>
                        ))}
                        <tr className="bg-white/[0.03] font-bold text-[#FAFAFA]">
                          <td className="py-3 px-4 whitespace-nowrap font-mono text-xs text-[#A78BFA]">
                            {phase.totalLabel || (phase.id === 'phase-1' ? 'Phase 1 total' : 'Phase 2 total')}
                          </td>
                          <td className="py-3 px-4 text-[#A8A2B8] font-medium">
                            {phase.cabinetsOnlyNote}
                          </td>
                          <td className="py-3 px-4 text-right font-mono text-[#FAFAFA] whitespace-nowrap">
                            {phase.totalDisplay}
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
