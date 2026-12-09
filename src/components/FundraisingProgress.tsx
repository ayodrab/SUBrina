import React from 'react';
import {
  PAYPAL_POOL_URL,
  FUNDRAISING_LAST_UPDATED,
  FUNDRAISING_MILESTONES,
  MINIMUM_START_GOAL,
} from '../data';
import { Check, Target } from 'lucide-react';

interface FundraisingProgressProps {
  totalRaised: number;
  goal: number;
}

export const FundraisingProgress: React.FC<FundraisingProgressProps> = ({
  totalRaised,
  goal,
}) => {
  const remainingFull = Math.max(0, goal - totalRaised);
  const remainingMinStart = Math.max(0, MINIMUM_START_GOAL - totalRaised);
  const fullPercentage = Math.min(100, Math.round((totalRaised / goal) * 100));
  const minStartPercentage = Math.min(100, Math.round((totalRaised / MINIMUM_START_GOAL) * 100));
  const minMarkerLeftPercent = Math.min(92, Math.round((MINIMUM_START_GOAL / goal) * 100));

  return (
    <section
      id="progress"
      className="py-14 sm:py-20 px-4 sm:px-6 md:px-10 bg-[#0D0B14] text-[#FAFAFA] border-b border-white/[0.07]"
    >
      <div className="max-w-6xl mx-auto">
        {/* Top Metrics Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-white/[0.08]">
          <div>
            <span className="editorial-kicker mb-1">01 · Fundraising</span>
            <div className="flex items-baseline gap-3 flex-wrap tabular-nums">
              <span
                className="text-4xl sm:text-5xl font-extrabold text-[#FAFAFA] tracking-tight"
                style={{ fontFamily: 'var(--display)' }}
              >
                €{totalRaised.toLocaleString()}
              </span>
              <span className="text-base sm:text-lg font-medium text-[#A8A2B8]">
                raised toward €5,871–€6,945 full rig
              </span>
            </div>
          </div>

          <div className="flex flex-wrap gap-6 sm:gap-10 text-left md:text-right tabular-nums">
            <div>
              <span
                className="text-xl sm:text-2xl font-bold text-[#A78BFA] block"
                style={{ fontFamily: 'var(--display)' }}
              >
                {remainingMinStart > 0
                  ? `€${remainingMinStart.toLocaleString()} to start`
                  : 'Minimum start reached'}
              </span>
              <span className="text-xs sm:text-sm text-[#726C84]">
                {minStartPercentage}% of €{MINIMUM_START_GOAL.toLocaleString()} minimum Phase 1
              </span>
            </div>

            <div>
              <span
                className="text-xl sm:text-2xl font-bold text-[#FAFAFA] block"
                style={{ fontFamily: 'var(--display)' }}
              >
                {fullPercentage}% full rig
              </span>
              <span className="text-xs sm:text-sm text-[#726C84]">
                €{remainingFull.toLocaleString()} left to €{goal.toLocaleString()} upper spec
              </span>
            </div>
          </div>
        </div>

        {/* Sleek Violet Progress Track */}
        <div className="my-8">
          <div className="relative w-full h-2.5 bg-[#191625] rounded-full border border-white/[0.08]">
            <div
              className="h-full bg-gradient-to-r from-[#7C3AED] to-[#C084FC] rounded-full transition-all duration-500 ease-out"
              style={{ width: `${Math.max(4, fullPercentage)}%` }}
            />
            {/* Minimum-to-start tick mark */}
            <div
              className="absolute -top-1.5 -bottom-1.5 w-0.5 bg-[#FAFAFA]/80 rounded-full"
              style={{ left: `${minMarkerLeftPercent}%` }}
              aria-hidden="true"
            />
          </div>

          <div className="flex justify-between items-center text-xs font-mono text-[#726C84] mt-3 tabular-nums flex-wrap gap-2">
            <span>€0</span>
            <span className="text-[#34D399] font-medium">
              Tops cabinets · €2,370 (97%)
            </span>
            <span className="text-[#A78BFA] font-medium">
              Minimum to start · €3,296
            </span>
            <span>Full rig · €5,871–€6,945</span>
          </div>
        </div>

        {/* Unified 4-Card Bento Stage Grid */}
        <div className="pt-6 border-t border-white/[0.08]">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
            <h2
              className="text-lg font-bold text-[#FAFAFA]"
              style={{ fontFamily: 'var(--display)' }}
            >
              Build stages
            </h2>
            <span className="text-xs sm:text-sm font-mono text-[#A78BFA] tabular-nums">
              {remainingMinStart > 0
                ? `Build started! Ordering all SAWMOD tops parts now — €${remainingMinStart.toLocaleString()} left for amps & DSP (€3,296)`
                : 'Minimum playable Phase 1 rig funded'}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {FUNDRAISING_MILESTONES.map((m, idx) => {
              const prevTarget = idx === 0 ? 0 : FUNDRAISING_MILESTONES[idx - 1].targetAmount;
              const isCompleted = totalRaised >= m.targetAmount;
              const isCurrent =
                !m.isNiceToHave && !isCompleted && (idx === 0 || totalRaised >= prevTarget);

              return (
                <div
                  key={m.id}
                  className={`bento-panel p-5 flex flex-col justify-between transition-colors ${
                    isCurrent
                      ? 'border-[#8B5CF6]/55 bg-[#151221]'
                      : m.isNiceToHave
                      ? 'border-dashed border-white/[0.12] bg-[#0D0B14]'
                      : ''
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3 text-xs font-mono">
                      <span className="text-[#726C84]">{m.tag}</span>
                      {isCompleted ? (
                        <span className="inline-flex items-center gap-1 text-[#34D399] font-medium">
                          <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                          Funded
                        </span>
                      ) : isCurrent ? (
                        <span className="inline-flex items-center gap-1 text-[#A78BFA] font-medium tabular-nums">
                          <Target className="w-3.5 h-3.5" />
                          €{(m.targetAmount - totalRaised).toLocaleString()} left
                        </span>
                      ) : m.isNiceToHave ? (
                        <span className="text-[#A8A2B8]">Stretch</span>
                      ) : (
                        <span className="text-[#726C84]">Upcoming</span>
                      )}
                    </div>

                    <div className="text-base font-bold text-[#FAFAFA] leading-snug mb-1.5">
                      {m.title}
                    </div>

                    <div className="text-xs font-mono text-[#A78BFA] tabular-nums mb-2.5">
                      {m.targetLabel || `€${m.targetAmount.toLocaleString()}`}{' '}
                      {m.isNiceToHave ? 'all-in' : 'cumulative'}
                    </div>
                  </div>

                  <p className="text-xs sm:text-[0.8125rem] text-[#A8A2B8] leading-relaxed">
                    {m.summary}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Footer Strip */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-6 mt-7 border-t border-white/[0.08] text-sm text-[#A8A2B8]">
          <p>
            Fundraising happens through our community fundraiser events and direct donations.
            {FUNDRAISING_LAST_UPDATED && (
              <span className="block sm:inline sm:ml-1 text-[#726C84] text-xs">
                (Updated {FUNDRAISING_LAST_UPDATED})
              </span>
            )}
          </p>

          <a
            href={PAYPAL_POOL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-clean btn-clean-primary py-2.5 px-5 text-xs self-start sm:self-auto"
          >
            Chip in via PayPal ↗
          </a>
        </div>
      </div>
    </section>
  );
};
