import React from 'react';
import { PAYPAL_POOL_URL, FUNDRAISING_LAST_UPDATED, FUNDRAISING_MILESTONES } from '../data';
import { Check, Target, Sparkles, Volume2, ArrowRight } from 'lucide-react';

interface FundraisingProgressProps {
  totalRaised: number;
  goal: number;
}

export const FundraisingProgress: React.FC<FundraisingProgressProps> = ({
  totalRaised,
  goal,
}) => {
  const remaining = Math.max(0, goal - totalRaised);
  const percentage = Math.min(100, Math.round((totalRaised / goal) * 100));

  // Stage 1 target is 2090, but at 2088 it's virtually 100% (just 2 euros shy)
  const isStage1BasicallyReached = totalRaised >= 2088;

  return (
    <section id="progress" className="py-12 sm:py-16 px-4 sm:px-6 md:px-10 bg-[#1f0b35] text-[#fdf4ff] border-b border-white/10">
      <div className="max-w-5xl mx-auto">
        {/* Main Progress Card */}
        <div className="p-6 sm:p-9 rounded-[2rem] bg-[#25123d] border-3 border-[#1e0538] shadow-[8px_10px_0_#f43f5e]">
          
          {/* Milestone 1 Celebration Callout */}
          {isStage1BasicallyReached && (
            <div className="mb-6 p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-[#0d3b24] via-[#104e30] to-[#155b38] border-2 border-[#10b981] shadow-[4px_4px_0_#052e16] flex flex-col sm:flex-row sm:items-center justify-between gap-4 animate-fade-in">
              <div className="flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-xl bg-[#10b981] text-black font-black grid place-items-center text-xl shrink-0 shadow-[2px_2px_0_#052e16]">
                  <Check className="w-6 h-6 stroke-[3]" />
                </div>
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-xs font-black uppercase tracking-wider text-[#34d399]">
                      ✦ Stage 1 Milestone Achieved!
                    </span>
                    <span className="sticker bg-[#FFB400] text-[#1e0538] text-[10px] py-0.5 px-2 font-black">
                      99.9% Funded (€2,088 / €2,090)
                    </span>
                  </div>
                  <h3 className="text-base sm:text-lg font-black text-white mt-0.5 leading-snug" style={{ fontFamily: 'var(--display)' }}>
                    The SAWMOD Horn Tops are funded!
                  </h3>
                  <p className="text-xs text-white/80 mt-0.5">
                    Huge thank you to everyone at Lark and our backers. The CNC flatpacks and 10 drivers can now be ordered!
                  </p>
                </div>
              </div>

              <div className="shrink-0 flex items-center gap-2">
                <span className="text-xs font-bold text-white/70 hidden sm:inline">Next up:</span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#1e0538] text-[#FFB400] text-xs font-black border border-white/10">
                  <Target className="w-3.5 h-3.5" />
                  <span>Stage 2: Amps & DSP</span>
                </span>
              </div>
            </div>
          )}

          {/* Numbers Header */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-white/10">
            <div>
              <span className="text-xs font-black uppercase tracking-wider text-[#FFB400] block mb-1">
                Fundraising Progress
              </span>
              <div className="flex items-baseline gap-3 flex-wrap">
                <span
                  className="text-4xl sm:text-5xl font-black text-[#fdf4ff] tracking-tight"
                  style={{ fontFamily: 'var(--display)' }}
                >
                  €{totalRaised.toLocaleString()}
                </span>
                <span className="text-lg sm:text-xl font-bold text-white/60">
                  of €{goal.toLocaleString()} target
                </span>
              </div>
            </div>

            <div className="text-left sm:text-right">
              <span className="text-2xl sm:text-3xl font-black text-[#ec4899] block" style={{ fontFamily: 'var(--display)' }}>
                {percentage}%
              </span>
              <span className="text-xs font-bold text-white/60">
                €{remaining.toLocaleString()} remaining to raise
              </span>
            </div>
          </div>

          {/* Tactile Progress Bar with Milestone Pins */}
          <div className="my-6">
            <div className="relative w-full h-7 bg-[#19092b] rounded-full border-2 border-[#1e0538] p-1 shadow-inner">
              {/* Active Fill */}
              <div
                className="h-full bg-gradient-to-r from-[#f43f5e] via-[#ec4899] to-[#FFB400] rounded-full transition-all duration-700 ease-out relative"
                style={{ width: `${Math.max(4, percentage)}%` }}
              >
                {/* Glow pill at the leading edge */}
                <span className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full shadow-[0_0_8px_#fff]" />
              </div>

              {/* Stage Milestone Markers along the bar */}
              {FUNDRAISING_MILESTONES.map((m) => {
                const markPct = Math.min(99, Math.max(1, (m.targetAmount / goal) * 100));
                const isPassed = totalRaised >= (m.id === 'milestone-1' ? 2088 : m.targetAmount);

                return (
                  <div
                    key={m.id}
                    className="absolute top-0 bottom-0 pointer-events-none -translate-x-1/2 flex flex-col items-center justify-center"
                    style={{ left: `${markPct}%` }}
                  >
                    <div
                      className={`w-2.5 h-2.5 rounded-full border-2 ${
                        isPassed
                          ? 'bg-[#10b981] border-white shadow-[0_0_6px_#10b981]'
                          : 'bg-[#25123d] border-white/40'
                      }`}
                    />
                  </div>
                );
              })}
            </div>

            {/* Labels under progress bar */}
            <div className="flex justify-between items-center text-[11px] sm:text-xs font-mono font-bold text-white/60 mt-2 px-1">
              <span>€0</span>
              <span className="text-[#10b981]">
                ✓ Stage 1: €2,090
              </span>
              <span className="hidden sm:inline text-white/50">
                Stage 2: €4,990
              </span>
              <span className="hidden sm:inline text-white/50">
                Stage 3: €8,590
              </span>
              <span>Target: €{goal.toLocaleString()}</span>
            </div>
          </div>

          {/* Staged Build Milestones Tracker Grid */}
          <div className="mt-8 pt-6 border-t border-white/10">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
              <div>
                <span className="text-xs font-black uppercase tracking-wider text-[#FFB400] block">
                  Build Milestones & What’s Unlocked
                </span>
                <p className="text-xs text-white/70 mt-0.5">
                  We fund and build in stages so we can assemble, test, and start dancing early.
                </p>
              </div>

              <span className="self-start sm:self-auto inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black bg-[#19092b] border border-white/15 text-white/90">
                <Sparkles className="w-3 h-3 text-[#FFB400]" />
                <span>1 of 4 Stages Reached</span>
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {FUNDRAISING_MILESTONES.map((m, idx) => {
                // Determine cumulative range and status
                const prevTarget = idx === 0 ? 0 : FUNDRAISING_MILESTONES[idx - 1].targetAmount;
                const stageCost = m.targetAmount - prevTarget;
                const isCompleted = idx === 0 ? totalRaised >= 2088 : totalRaised >= m.targetAmount;
                const isCurrent = !isCompleted && (idx === 0 || totalRaised >= (idx === 1 ? 2088 : prevTarget));

                // Calculate progress within this specific stage
                let stageProgress = 0;
                if (isCompleted) {
                  stageProgress = 100;
                } else if (isCurrent) {
                  const stageRaised = Math.max(0, totalRaised - (idx === 0 ? 0 : 2088));
                  stageProgress = Math.min(100, Math.round((stageRaised / stageCost) * 100));
                }

                return (
                  <div
                    key={m.id}
                    className={`p-4 sm:p-5 rounded-2xl border-2 transition-all flex flex-col justify-between ${
                      isCompleted
                        ? 'bg-[#122b1c] border-[#10b981] shadow-[4px_4px_0_#064e3b]'
                        : isCurrent
                        ? 'bg-[#2a1347] border-[#FFB400] shadow-[4px_4px_0_#f43f5e]'
                        : 'bg-[#1d0c30] border-white/10 opacity-75'
                    }`}
                  >
                    <div>
                      {/* Top Tag & Status */}
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="text-[11px] font-black uppercase tracking-wider px-2 py-0.5 rounded-md bg-black/30 text-white/80">
                          {m.tag}
                        </span>

                        {isCompleted ? (
                          <span className="inline-flex items-center gap-1 text-[11px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#10b981] text-black">
                            <Check className="w-3 h-3 stroke-[3]" />
                            <span>Reached / Funded!</span>
                          </span>
                        ) : isCurrent ? (
                          <span className="inline-flex items-center gap-1 text-[11px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#FFB400] text-[#1e0538]">
                            <Target className="w-3 h-3" />
                            <span>Current Goal</span>
                          </span>
                        ) : (
                          <span className="text-[11px] font-bold uppercase tracking-wider text-white/40">
                            Upcoming
                          </span>
                        )}
                      </div>

                      {/* Title & Cumulative Target */}
                      <div className="flex items-baseline justify-between gap-2 mb-1">
                        <h4 className="text-base font-black text-white leading-snug" style={{ fontFamily: 'var(--display)' }}>
                          {m.title}
                        </h4>
                        <span className="text-xs font-mono font-bold text-[#FFB400] shrink-0">
                          €{m.targetAmount.toLocaleString()}
                        </span>
                      </div>

                      <p className="text-xs font-semibold text-white/90 mb-2">
                        {m.summary}
                      </p>

                      <p className="text-xs text-white/70 leading-relaxed mb-3">
                        {m.details}
                      </p>
                    </div>

                    {/* Progress within stage */}
                    <div className="pt-2 border-t border-white/10">
                      <div className="flex justify-between items-center text-[10px] font-mono font-bold mb-1.5">
                        <span className="text-white/60">Stage Funding</span>
                        <span className={isCompleted ? 'text-[#10b981]' : isCurrent ? 'text-[#FFB400]' : 'text-white/40'}>
                          {isCompleted ? '100% (€2,088 / €2,090)' : isCurrent ? `€${Math.max(0, totalRaised - 2088)} / €${stageCost} (${stageProgress}%)` : `€${stageCost} to unlock`}
                        </span>
                      </div>
                      <div className="h-2 w-full bg-[#19092b] rounded-full overflow-hidden border border-white/10">
                        <div
                          className={`h-full rounded-full transition-all duration-500 ${
                            isCompleted
                              ? 'bg-[#10b981]'
                              : isCurrent
                              ? 'bg-gradient-to-r from-[#f43f5e] to-[#FFB400]'
                              : 'bg-white/10'
                          }`}
                          style={{ width: `${stageProgress}%` }}
                        />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Context Explainer & Direct Contribution */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-6 mt-6 border-t border-white/10 text-xs sm:text-sm text-white/80">
            <p>
              Fundraising happens through our community events and direct contributions.
              {FUNDRAISING_LAST_UPDATED && (
                <span className="block sm:inline sm:ml-1 text-white/50 text-xs">
                  (Total updated {FUNDRAISING_LAST_UPDATED})
                </span>
              )}
            </p>

            <a
              href={PAYPAL_POOL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="button-pop button-pop-primary py-2.5 px-5 text-xs font-black shrink-0 self-start sm:self-auto text-center"
            >
              <span>Chip in via PayPal ↗</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
