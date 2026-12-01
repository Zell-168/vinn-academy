import React from 'react';
import { MessageSquareCode, Store, Settings2, Network } from 'lucide-react';
import type { TranslationDictionary } from '../i18n/translations';
import { Reveal } from './Reveal';
import { StorefrontLineArt } from './DecorativeSvg';

interface FeaturesProps {
  t: TranslationDictionary;
  onReserveClick: () => void;
  isSoldOut: boolean;
}

export const Features: React.FC<FeaturesProps> = ({ t, onReserveClick, isSoldOut }) => {
  const cards = [
    {
      key: 'vinnFormula',
      icon: MessageSquareCode,
      title: t.features.items.vinnFormula.title,
      description: t.features.items.vinnFormula.description,
    },
    {
      key: 'learnToOwn',
      icon: Store,
      title: t.features.items.learnToOwn.title,
      description: t.features.items.learnToOwn.description,
    },
    {
      key: 'learnToOperate',
      icon: Settings2,
      title: t.features.items.learnToOperate.title,
      description: t.features.items.learnToOperate.description,
    },
    {
      key: 'followersToFranchise',
      icon: Network,
      title: t.features.items.followersToFranchise.title,
      description: t.features.items.followersToFranchise.description,
    },
  ];

  return (
    <section id="program" className="relative overflow-hidden bg-[#0A0A0A] py-16 sm:py-24">
      <div className="pointer-events-none absolute -right-12 bottom-6 opacity-10">
        <StorefrontLineArt className="h-56 w-72 sm:h-72 sm:w-96" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <p className="text-xs font-bold tracking-widest text-[#8A8A8A] sm:text-sm">
            {t.features.eyebrow}
          </p>
          <h2
            className="display-heading mt-2 text-3xl font-bold text-[#FFFFFF] sm:text-4xl lg:text-5xl"
            style={{ textWrap: 'balance' }}
          >
            {t.features.heading}
          </h2>
          <p className="mt-4 max-w-3xl text-base text-[#FFFFFF]/85 sm:text-lg">
            {t.features.intro}
          </p>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {cards.map((card, idx) => {
            const Icon = card.icon;
            return (
              <Reveal key={card.key} delay={idx * 0.06}>
                <div className="glass-card flex h-full flex-col justify-between p-6 sm:p-8">
                  <div>
                    <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl border border-[#E10600]/60 bg-[#0A0A0A]">
                      <Icon className="h-6 w-6 text-[#E10600]" strokeWidth={1.5} />
                    </div>
                    <h3 className="text-xl font-bold text-[#FFFFFF] sm:text-2xl">
                      {card.title}
                    </h3>
                    <p className="mt-3 text-sm text-[#FFFFFF]/80 sm:text-base">
                      {card.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.15}>
          <div className="mt-10">
            <button
              type="button"
              onClick={onReserveClick}
              className="inline-flex min-h-[50px] items-center justify-center rounded-xl bg-[#E10600] px-7 py-3.5 text-base font-bold text-[#FFFFFF] transition-colors hover:bg-[#c50500]"
            >
              {isSoldOut ? t.common.waitlist : t.common.ctaMain}
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
