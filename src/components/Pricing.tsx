import React from 'react';
import { Check, Lock } from 'lucide-react';
import {
  EVENT_CONFIG,
  getClassSeatSummary,
  getTierStatus,
  type ClassId,
  type ClassProduct,
  type TierNameKey,
} from '../data/event';
import type { TranslationDictionary } from '../i18n/translations';
import { LiveSeats } from './LiveSeats';
import { Countdown } from './Countdown';
import { Reveal } from './Reveal';

interface PricingProps {
  t: TranslationDictionary;
  onSelectClass: (classId: ClassId) => void;
}

function getTierDisplayName(t: TranslationDictionary, key: TierNameKey): string {
  if (key === 'earlyBird') return t.common.earlyBird;
  if (key === 'risingTier') return t.common.risingTier;
  return t.common.finalCall;
}

interface ClassCardProps {
  t: TranslationDictionary;
  product: ClassProduct;
  isBreakthrough?: boolean;
  onSelect: () => void;
}

const ClassPricingCard: React.FC<ClassCardProps> = ({
  t,
  product,
  isBreakthrough = false,
  onSelect,
}) => {
  const now = new Date();
  const summary = getClassSeatSummary(product, now);
  const activeTier = summary.activeTier;
  const nextTier = summary.nextTier;

  const copy = isBreakthrough ? t.pricing.breakthroughClass : t.pricing.entryClass;

  const activeTierName = activeTier ? getTierDisplayName(t, activeTier.nameKey) : '';

  const priceRiseText =
    activeTier && nextTier
      ? t.pricing.priceRiseRule
          .replace('${nextPrice}', `$${nextTier.priceUsd.toLocaleString('en-US')}`)
          .replace('{tierName}', activeTierName)
      : t.pricing.priceAtMaxTier;

  const ctaLabel = summary.isSoldOut
    ? t.common.waitlist
    : `${copy.ctaPrefix} — $${activeTier!.priceUsd.toLocaleString('en-US')}`;

  return (
    <article
      className={`glass-card flex h-full flex-col justify-between p-6 sm:p-8 ${
        isBreakthrough ? 'border-[#E10600]/40' : ''
      }`}
    >
      <div>
        {/* Card header */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-bold tracking-widest text-[#8A8A8A]">
            {copy.tag}
          </span>
          {isBreakthrough && (
            <span className="rounded-md border border-[#E10600] bg-[#E10600]/15 px-2.5 py-1 text-[11px] font-bold tracking-wider text-[#FFFFFF]">
              {t.pricing.breakthroughClass.badge}
            </span>
          )}
        </div>

        <h3 className="mt-3 text-2xl font-bold text-[#FFFFFF] sm:text-3xl">{copy.title}</h3>
        <p className="mt-2 text-sm text-[#8A8A8A] sm:text-base">{copy.subtitle}</p>

        {/* Stepped Tier Ladder */}
        <div className="mt-6 space-y-2.5">
          {product.tiers.map((tier, index) => {
            const status = getTierStatus(product.tiers, index, now);
            const isActive = status === 'active';
            const isClosed = status === 'sold_out' || status === 'expired' || status === 'locked';
            const tierName = getTierDisplayName(t, tier.nameKey);
            const statusLabel = t.pricing.statusLabels[status];

            return (
              <div
                key={tier.id}
                className={`flex flex-wrap items-center justify-between gap-3 rounded-xl border px-4 py-3 transition-colors ${
                  isActive
                    ? 'border-[#E10600] bg-[#E10600]/10'
                    : 'border-[#2A2A2A] bg-[#1A1A1A]/70'
                } ${isClosed && !isActive ? 'opacity-70' : ''}`}
              >
                <div className="flex items-center gap-3">
                  {status === 'locked' && (
                    <Lock className="h-4 w-4 shrink-0 text-[#8A8A8A]" />
                  )}
                  <div>
                    <p className="text-sm font-bold text-[#FFFFFF] sm:text-base">
                      {tierName}
                    </p>
                    <p className="text-xs text-[#8A8A8A] tabular-nums">
                      {tier.seatsTotal} {t.pricing.seatsUnit}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span className="tabular-nums text-lg font-bold text-[#FFFFFF] sm:text-xl">
                    ${tier.priceUsd.toLocaleString('en-US')}
                  </span>
                  <span
                    className={`rounded-md px-2 py-0.5 text-[11px] font-bold tracking-wider ${
                      isActive
                        ? 'bg-[#E10600] text-[#FFFFFF]'
                        : 'border border-[#2A2A2A] bg-[#0A0A0A] text-[#8A8A8A]'
                    }`}
                  >
                    {statusLabel}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Active Tier Live Block OR Sold Out Banner */}
        <div className="mt-6 rounded-2xl border border-[#2A2A2A] bg-[#0A0A0A]/80 p-4 sm:p-5">
          {summary.isSoldOut ? (
            <p className="text-sm font-bold text-[#FFFFFF]">{t.pricing.soldOutBanner}</p>
          ) : (
            <>
              <LiveSeats
                label={activeTierName}
                seatsLeft={summary.activeTierRemaining}
                totalSeats={activeTier!.seatsTotal}
                seatsLeftWord={t.common.seatsLeft}
              />

              <div className="mt-4">
                <Countdown
                  targetIso={activeTier!.closesAt}
                  label={t.common.priceRises}
                  labels={t.countdown}
                  compact
                />
              </div>

              <p className="mt-3 text-xs text-[#8A8A8A]">{priceRiseText}</p>
            </>
          )}
        </div>

        {/* Includes */}
        <div className="mt-6 border-t border-white/10 pt-6">
          <p className="text-xs font-bold tracking-wider text-[#8A8A8A]">
            {t.pricing.includesLabel}
          </p>
          <ul className="mt-3 space-y-2.5">
            {copy.includes.map((inc) => (
              <li key={inc} className="flex items-start gap-3 text-sm text-[#FFFFFF]/90">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#E10600]" strokeWidth={2.5} />
                <span>{inc}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-8">
        <button
          type="button"
          onClick={onSelect}
          className="w-full rounded-xl bg-[#E10600] px-6 py-4 text-center text-base font-bold text-[#FFFFFF] transition-colors hover:bg-[#c50500]"
        >
          {ctaLabel}
        </button>
      </div>
    </article>
  );
};

export const Pricing: React.FC<PricingProps> = ({ t, onSelectClass }) => {
  return (
    <section id="pricing" className="border-t border-white/10 bg-[#0A0A0A] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <p className="text-xs font-bold tracking-widest text-[#8A8A8A] sm:text-sm">
            {t.pricing.eyebrow}
          </p>
          <h2
            className="display-heading mt-2 text-3xl font-bold text-[#FFFFFF] sm:text-4xl lg:text-5xl"
            style={{ textWrap: 'balance' }}
          >
            {t.pricing.heading}
          </h2>
          <p className="mt-3 max-w-2xl text-base text-[#FFFFFF]/80 sm:text-lg">
            {t.pricing.subtitle}
          </p>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-2">
          <Reveal delay={0.05}>
            <ClassPricingCard
              t={t}
              product={EVENT_CONFIG.classes.entry}
              onSelect={() => onSelectClass('entry')}
            />
          </Reveal>
          <Reveal delay={0.1}>
            <ClassPricingCard
              t={t}
              product={EVENT_CONFIG.classes.breakthrough}
              isBreakthrough
              onSelect={() => onSelectClass('breakthrough')}
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
};
