import React from 'react';
import { Check, X } from 'lucide-react';
import type { TranslationDictionary } from '../i18n/translations';
import { Reveal } from './Reveal';

interface AudienceProps {
  t: TranslationDictionary;
}

export const Audience: React.FC<AudienceProps> = ({ t }) => {
  return (
    <section className="border-t border-white/10 bg-[#0A0A0A] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <p className="text-xs font-bold tracking-widest text-[#8A8A8A] sm:text-sm">
            {t.audience.eyebrow}
          </p>
          <h2
            className="display-heading mt-2 text-3xl font-bold text-[#FFFFFF] sm:text-4xl lg:text-5xl"
            style={{ textWrap: 'balance' }}
          >
            {t.audience.heading}
          </h2>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* For you */}
          <Reveal delay={0.05}>
            <div className="glass-card h-full p-6 sm:p-8">
              <h3 className="text-xl font-bold text-[#FFFFFF] sm:text-2xl">
                {t.audience.forYouTitle}
              </h3>
              <ul className="mt-6 space-y-4">
                {t.audience.forYouItems.map((item) => (
                  <li key={item} className="flex items-start gap-3.5 text-sm text-[#FFFFFF]/90 sm:text-base">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[#E10600] bg-[#E10600]/15 text-[#E10600]">
                      <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          {/* Not for you */}
          <Reveal delay={0.1}>
            <div className="glass-card h-full p-6 sm:p-8">
              <h3 className="text-xl font-bold text-[#FFFFFF] sm:text-2xl">
                {t.audience.notForYouTitle}
              </h3>
              <ul className="mt-6 space-y-4">
                {t.audience.notForYouItems.map((item) => (
                  <li key={item} className="flex items-start gap-3.5 text-sm text-[#8A8A8A] sm:text-base">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[#8A8A8A]/40 bg-[#1A1A1A] text-[#8A8A8A]">
                      <X className="h-3.5 w-3.5" strokeWidth={2.5} />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
