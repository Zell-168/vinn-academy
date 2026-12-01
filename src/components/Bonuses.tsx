import React, { useState } from 'react';
import { BookOpen, ClipboardCheck } from 'lucide-react';
import { EVENT_CONFIG } from '../data/event';
import type { TranslationDictionary } from '../i18n/translations';
import { Reveal } from './Reveal';

interface BonusesProps {
  t: TranslationDictionary;
}

export const Bonuses: React.FC<BonusesProps> = ({ t }) => {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  return (
    <section className="border-t border-white/10 bg-[#0A0A0A] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <p className="text-xs font-bold tracking-widest text-[#8A8A8A] sm:text-sm">
            {t.bonuses.eyebrow}
          </p>
          <h2
            className="display-heading mt-2 text-3xl font-bold text-[#FFFFFF] sm:text-4xl lg:text-5xl"
            style={{ textWrap: 'balance' }}
          >
            {t.bonuses.heading}
          </h2>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
          {EVENT_CONFIG.bonuses.map((bonus, idx) => {
            const copy = t.bonuses.items[bonus.id];
            if (!copy) return null;
            const Icon = idx === 0 ? BookOpen : ClipboardCheck;
            const showImage = Boolean(bonus.imageUrl) && !failedImages[bonus.id];

            return (
              <Reveal key={bonus.id} delay={idx * 0.06}>
                <article className="glass-card flex h-full flex-col overflow-hidden p-6 sm:p-8">
                  <div className="mb-6 aspect-square w-full overflow-hidden rounded-xl border-[1.5px] border-[#E10600]/60 bg-[#0A0A0A]">
                    {showImage ? (
                      <img
                        src={bonus.imageUrl}
                        alt={copy.title}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [bonus.id]: true }))
                        }
                        className="h-full w-full object-cover object-center"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center bg-[#1A1A1A] p-4 text-center">
                        <Icon className="mb-2 h-8 w-8 text-[#E10600]" strokeWidth={1.5} />
                        <span className="text-xs font-bold text-[#8A8A8A]">
                          {t.bonuses.imagePlaceholderLabel}
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="flex items-center justify-between gap-3">
                    <span className="text-xs font-bold tracking-wider text-[#8A8A8A]">
                      {copy.label}
                    </span>
                    {/* Optional value field renders ONLY if populated in event.ts */}
                    {bonus.value && (
                      <span className="text-xs font-bold text-[#FFFFFF]">{bonus.value}</span>
                    )}
                  </div>

                  <h3 className="mt-2 text-xl font-bold text-[#FFFFFF] sm:text-2xl">
                    {copy.title}
                  </h3>
                  <p className="mt-3 text-sm text-[#FFFFFF]/80 sm:text-base">
                    {copy.description}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};
