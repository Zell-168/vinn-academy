import React from 'react';
import type { ClassSeatSummary, Lang } from '../data/event';
import type { TranslationDictionary } from '../i18n/translations';
import { LiveSeats } from './LiveSeats';
import { Countdown } from './Countdown';
import { UpwardArrowLineArt } from './DecorativeSvg';
import { Reveal } from './Reveal';

interface FinalCTAProps {
  t: TranslationDictionary;
  lang: Lang;
  entrySummary: ClassSeatSummary;
  onReserveClick: () => void;
}

export const FinalCTA: React.FC<FinalCTAProps> = ({
  t,
  lang,
  entrySummary,
  onReserveClick,
}) => {
  const activeTier = entrySummary.activeTier;

  return (
    <section className="relative overflow-hidden border-t border-white/10 bg-[#0A0A0A] py-20 sm:py-28">
      <div className="pointer-events-none absolute right-6 top-8 opacity-10">
        <UpwardArrowLineArt className="h-60 w-60" />
      </div>

      <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <Reveal>
          <h2
            className={`display-heading text-[#FFFFFF] ${
              lang === 'en'
                ? 'text-4xl sm:text-5xl lg:text-6xl'
                : lang === 'km'
                ? 'text-3xl sm:text-4xl lg:text-5xl'
                : 'text-3xl sm:text-5xl lg:text-6xl'
            }`}
            style={{ textWrap: 'balance' }}
          >
            <span>{t.finalCta.headlineBefore}</span>
            <span className="underline decoration-[#E10600] decoration-4 underline-offset-8">
              {t.finalCta.headlineAccent}
            </span>
            <span>{t.finalCta.headlineAfter}</span>
          </h2>

          <div className="glass-card mx-auto mt-10 max-w-xl p-6 text-left">
            <LiveSeats
              label={t.hero.liveSeatsLabel}
              seatsLeft={entrySummary.totalRemaining}
              totalSeats={entrySummary.totalSeats}
              seatsLeftWord={t.common.seatsLeft}
              isSoldOut={entrySummary.isSoldOut}
              soldOutLabel={t.common.soldOut}
            />

            {activeTier && (
              <div className="mt-5 border-t border-white/10 pt-5">
                <Countdown
                  targetIso={activeTier.closesAt}
                  label={t.common.priceRises}
                  labels={t.countdown}
                  compact
                />
              </div>
            )}
          </div>

          <div className="mt-9">
            <button
              type="button"
              onClick={onReserveClick}
              className="inline-flex min-h-[54px] items-center justify-center rounded-xl bg-[#E10600] px-9 py-4 text-base font-bold text-[#FFFFFF] transition-colors hover:bg-[#c50500] sm:text-lg"
            >
              {entrySummary.isSoldOut ? t.common.waitlist : t.common.ctaMain}
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
