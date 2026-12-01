import React, { useState } from 'react';
import { Calendar, MapPin, MessageSquare, Users, Play } from 'lucide-react';
import { EVENT_CONFIG, type ClassSeatSummary, type Lang } from '../data/event';
import type { TranslationDictionary } from '../i18n/translations';
import { LiveSeats } from './LiveSeats';
import { Countdown } from './Countdown';
import { DigitalClassClock } from './DigitalClassClock';
import { NetworkNodesLineArt, UpwardArrowLineArt } from './DecorativeSvg';

interface HeroProps {
  t: TranslationDictionary;
  lang: Lang;
  entrySummary: ClassSeatSummary;
  onReserveClick: () => void;
  onWatchStory: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  t,
  lang,
  entrySummary,
  onReserveClick,
  onWatchStory,
}) => {
  const [imgError, setImgError] = useState(false);
  const activeTier = entrySummary.activeTier;
  const activePrice = activeTier ? activeTier.priceUsd : null;

  const tierLabel = activeTier
    ? activeTier.nameKey === 'earlyBird'
      ? t.common.earlyBird
      : activeTier.nameKey === 'risingTier'
      ? t.common.risingTier
      : t.common.finalCall
    : t.common.soldOut;

  const countdownLabel =
    activeTier?.nameKey === 'earlyBird'
      ? t.hero.earlyBirdEndsIn
      : `${tierLabel} ${t.hero.priceEndsInPrefix}`;

  const facts = [
    { icon: Calendar, text: t.hero.facts.datesLabel },
    { icon: MapPin, text: t.hero.facts.venueLabel },
    { icon: MessageSquare, text: t.hero.facts.language },
    { icon: Users, text: t.hero.facts.capacity },
  ];

  const primaryCtaText = entrySummary.isSoldOut
    ? t.common.waitlist
    : `${t.common.ctaMain} — $${activePrice}`;

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#0A0A0A] pb-16 pt-6 sm:pb-24 sm:pt-12 lg:pb-28 lg:pt-20"
    >
      {/* Subtle decorative red line art backgrounds */}
      <div className="pointer-events-none absolute -right-16 top-8 opacity-15 lg:right-8 lg:top-12">
        <NetworkNodesLineArt className="h-56 w-80 sm:h-72 sm:w-[420px]" />
      </div>
      <div className="pointer-events-none absolute -left-16 bottom-6 opacity-10">
        <UpwardArrowLineArt className="h-52 w-52 sm:h-64 sm:w-64" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Copy, Facts, Live Block, Actions (second on mobile, left on desktop) */}
          <div className="order-2 min-w-0 lg:order-1 lg:col-span-7">
            <p className="mb-3 text-xs font-bold tracking-widest text-[#8A8A8A] sm:text-sm">
              {t.hero.kicker}
            </p>

            <h1
              className={`display-heading text-[#FFFFFF] ${
                lang === 'en'
                  ? 'text-[42px] sm:text-[58px] lg:text-[74px] xl:text-[84px]'
                  : lang === 'km'
                  ? 'text-[34px] sm:text-[48px] lg:text-[56px]'
                  : 'text-[40px] sm:text-[56px] lg:text-[68px]'
              }`}
              style={{ textWrap: 'balance' }}
            >
              <span>{t.hero.headlinePrefix}</span>
              <span className="text-[#E10600]">{t.hero.headlineAccent}</span>
            </h1>

            <p className="mt-5 max-w-2xl text-base text-[#FFFFFF]/85 sm:text-lg">
              {t.hero.subheadline}
            </p>

            {/* Event facts row (glass chips) */}
            <div className="mt-7 flex flex-wrap gap-2.5">
              {facts.map((fact) => {
                const Icon = fact.icon;
                return (
                  <div
                    key={fact.text}
                    className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-2 text-xs font-medium text-[#FFFFFF] backdrop-blur-md sm:text-sm"
                  >
                    <Icon className="h-4 w-4 shrink-0 text-[#E10600]" strokeWidth={1.75} />
                    <span>{fact.text}</span>
                  </div>
                );
              })}
            </div>

            {/* Live seats + Countdown glass block */}
            <div className="glass-card mt-8 p-5 sm:p-6">
              <LiveSeats
                label={t.hero.liveSeatsLabel}
                seatsLeft={entrySummary.totalRemaining}
                totalSeats={entrySummary.totalSeats}
                seatsLeftWord={t.common.seatsLeft}
                subNote={
                  activeTier
                    ? `${entrySummary.activeTierRemaining} / ${activeTier.seatsTotal} ${tierLabel}`
                    : undefined
                }
                isSoldOut={entrySummary.isSoldOut}
                soldOutLabel={t.common.soldOut}
              />

              {activeTier && (
                <div className="mt-5 border-t border-white/10 pt-5">
                  <Countdown
                    targetIso={activeTier.closesAt}
                    label={countdownLabel}
                    labels={t.countdown}
                  />
                </div>
              )}
            </div>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={onReserveClick}
                className="inline-flex min-h-[52px] items-center justify-center rounded-xl bg-[#E10600] px-7 py-3.5 text-center text-base font-bold text-[#FFFFFF] transition-colors hover:bg-[#c50500]"
              >
                {primaryCtaText}
              </button>

              <button
                type="button"
                onClick={onWatchStory}
                className="inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-xl border border-white/30 bg-transparent px-6 py-3.5 text-center text-base font-bold text-[#FFFFFF] transition-colors hover:border-[#FFFFFF] hover:bg-white/[0.06]"
              >
                <Play className="h-4 w-4 text-[#E10600]" />
                <span>{t.hero.watchStory}</span>
              </button>
            </div>
          </div>

          {/* Vinn Portrait & Digital Clock (first/top on mobile, right on desktop) */}
          <div className="order-1 lg:order-2 lg:col-span-5">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div className="relative aspect-square w-full overflow-hidden rounded-[20px] border-[1.5px] border-[#E10600] bg-[#0A0A0A]">
                {!imgError ? (
                  <img
                    src={EVENT_CONFIG.vinnPortraitUrl}
                    alt={`Vinn — ${t.hero.portraitPlaceholderCaption}`}
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="h-full w-full object-cover object-center"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
                    <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full border-[1.5px] border-[#E10600] bg-[#1A1A1A]">
                      <span className="brand-lockup text-xl font-bold text-[#FFFFFF]">V</span>
                    </div>
                    <p className="text-lg font-bold text-[#FFFFFF]">Vinn</p>
                    <p className="mt-1 text-sm text-[#8A8A8A]">
                      {t.hero.portraitPlaceholderCaption}
                    </p>
                  </div>
                )}
              </div>

              {/* Digital Clock Countdown until class starts */}
              <div className="mt-4">
                <DigitalClassClock
                  targetIso={EVENT_CONFIG.classStartsAt}
                  labels={t.countdown}
                  theme="dark"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
