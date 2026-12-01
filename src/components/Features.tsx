import React, { useState } from 'react';
import {
  MessageSquareCode,
  Store,
  Settings2,
  Network,
  ChevronDown,
  Clock,
  FileCheck2,
} from 'lucide-react';
import { EVENT_CONFIG } from '../data/event';
import type { TranslationDictionary } from '../i18n/translations';
import { Reveal } from './Reveal';
import { StorefrontLineArt } from './DecorativeSvg';

interface FeaturesProps {
  t: TranslationDictionary;
  onReserveClick: () => void;
  isSoldOut: boolean;
}

export const Features: React.FC<FeaturesProps> = ({ t, onReserveClick, isSoldOut }) => {
  const [openModuleId, setOpenModuleId] = useState<string | null>('mod1');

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

        {/* 7 Practical Coaching Modules from updated syllabus */}
        <div className="mt-16 border-t border-white/10 pt-14">
          <Reveal>
            <p className="text-xs font-bold tracking-widest text-[#8A8A8A] sm:text-sm">
              {t.features.modulesEyebrow}
            </p>
            <h3
              className="display-heading mt-2 text-2xl font-bold text-[#FFFFFF] sm:text-3xl lg:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              {t.features.modulesHeading}
            </h3>
            <p className="mt-3 max-w-3xl text-sm text-[#FFFFFF]/80 sm:text-base">
              {t.features.modulesSubtitle}
            </p>
          </Reveal>

          <div className="mt-8 space-y-3">
            {EVENT_CONFIG.coachingModules.map((mod, idx) => {
              const copy = t.features.modules[mod.id];
              if (!copy) return null;
              const isOpen = openModuleId === mod.id;
              const panelId = `module-panel-${mod.id}`;
              const btnId = `module-btn-${mod.id}`;

              return (
                <Reveal key={mod.id} delay={idx * 0.03}>
                  <article
                    className={`glass-card overflow-hidden transition-colors ${
                      isOpen ? 'border-[#E10600]/60' : ''
                    }`}
                  >
                    <button
                      id={btnId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenModuleId(isOpen ? null : mod.id)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
                    >
                      <div className="flex min-w-0 items-center gap-4">
                        <span className="shrink-0 tabular-nums text-xl font-bold text-[#E10600] sm:text-2xl">
                          {mod.number}
                        </span>
                        <div className="min-w-0">
                          <h4 className="text-base font-bold text-[#FFFFFF] sm:text-lg">
                            {copy.title}
                          </h4>
                          <span className="mt-1 inline-flex items-center gap-1.5 text-xs text-[#8A8A8A] tabular-nums">
                            <Clock className="h-3.5 w-3.5 text-[#E10600]" />
                            {mod.durationMinutes} {t.features.durationUnit}
                          </span>
                        </div>
                      </div>

                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-[#E10600] transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>

                    {isOpen && (
                      <div
                        id={panelId}
                        role="region"
                        aria-labelledby={btnId}
                        className="space-y-4 border-t border-white/10 px-5 pb-6 pt-5 sm:px-6"
                      >
                        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                          <div>
                            <p className="text-xs font-bold tracking-wider text-[#8A8A8A]">
                              {t.features.coreLessonsLabel}
                            </p>
                            <p className="mt-1.5 text-sm text-[#FFFFFF]/90 sm:text-base">
                              {copy.coreLessons}
                            </p>
                          </div>

                          <div>
                            <p className="text-xs font-bold tracking-wider text-[#8A8A8A]">
                              {t.features.activityLabel}
                            </p>
                            <p className="mt-1.5 text-sm text-[#FFFFFF]/90 sm:text-base">
                              {copy.activity}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-start gap-2.5 rounded-xl border border-[#2A2A2A] bg-[#1A1A1A] px-4 py-3">
                          <FileCheck2 className="mt-0.5 h-4 w-4 shrink-0 text-[#E10600]" />
                          <div className="text-sm text-[#FFFFFF]">
                            <span className="font-bold">{t.features.deliverableLabel}: </span>
                            <span className="text-[#FFFFFF]/85">{copy.deliverable}</span>
                          </div>
                        </div>

                        {copy.note && (
                          <p className="text-xs text-[#8A8A8A]">{copy.note}</p>
                        )}
                      </div>
                    )}
                  </article>
                </Reveal>
              );
            })}
          </div>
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
