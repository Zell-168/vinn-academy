import React, { useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { EVENT_CONFIG } from '../data/event';
import type { TranslationDictionary } from '../i18n/translations';
import { Reveal } from './Reveal';

interface AboutProps {
  t: TranslationDictionary;
}

export const About: React.FC<AboutProps> = ({ t }) => {
  const [imgError, setImgError] = useState(false);
  const [logoError, setLogoError] = useState(false);

  return (
    <section className="border-t border-white/10 bg-[#0A0A0A] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <p className="text-xs font-bold tracking-widest text-[#8A8A8A] sm:text-sm">
            {t.about.eyebrow}
          </p>
          <h2
            className="display-heading mt-2 text-3xl font-bold text-[#FFFFFF] sm:text-4xl lg:text-5xl"
            style={{ textWrap: 'balance' }}
          >
            {t.about.heading}
          </h2>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Vinn Card */}
          <Reveal delay={0.05} className="lg:col-span-8">
            <div className="glass-card flex h-full flex-col gap-6 p-6 sm:flex-row sm:items-center sm:p-8">
              {/* Vinn portrait */}
              <div className="aspect-square w-full shrink-0 overflow-hidden rounded-2xl border-[1.5px] border-[#E10600] bg-[#0A0A0A] sm:w-56">
                {!imgError ? (
                  <img
                    src={EVENT_CONFIG.vinnPortraitUrl}
                    alt={`Vinn — ${t.about.vinnRole}`}
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="h-full w-full object-cover object-center"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center p-4 text-center">
                    <span className="brand-lockup mb-2 text-2xl font-bold text-[#FFFFFF]">V</span>
                    <span className="text-xs font-bold text-[#8A8A8A]">{t.about.vinnRole}</span>
                  </div>
                )}
              </div>

              <div className="min-w-0 flex-1">
                <h3 className="text-2xl font-bold text-[#FFFFFF] sm:text-3xl">Vinn</h3>
                <p className="mt-1 text-sm font-medium text-[#8A8A8A]">{t.about.vinnRole}</p>
                <p className="mt-4 text-sm text-[#FFFFFF]/85 sm:text-base">{t.about.vinnBio}</p>

                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href={EVENT_CONFIG.links.vinnFacebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-[#2A2A2A] bg-[#1A1A1A] px-4 py-2.5 text-sm font-bold text-[#FFFFFF] transition-colors hover:border-[#E10600]"
                  >
                    <span>{t.about.followFacebook}</span>
                    <ExternalLink className="h-4 w-4 text-[#E10600]" />
                  </a>
                  <a
                    href={EVENT_CONFIG.links.vinnTikTok}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-[#2A2A2A] bg-[#1A1A1A] px-4 py-2.5 text-sm font-bold text-[#FFFFFF] transition-colors hover:border-[#E10600]"
                  >
                    <span>{t.about.followTikTok}</span>
                    <ExternalLink className="h-4 w-4 text-[#E10600]" />
                  </a>
                </div>
              </div>
            </div>
          </Reveal>

          {/* KLTURE.ACADEMY Card */}
          <Reveal delay={0.1} className="lg:col-span-4">
            <div className="glass-card flex h-full flex-col justify-between p-6 sm:p-8">
              <div>
                <p className="text-xs font-bold tracking-wider text-[#8A8A8A]">
                  {t.about.presentedBy}
                </p>

                <div className="mt-5 flex h-28 w-full items-center justify-center overflow-hidden rounded-xl border border-white/15 bg-[#FFFFFF] p-3">
                  {!logoError ? (
                    <img
                      src={EVENT_CONFIG.kltureLogoUrl}
                      alt="KLTURE.ACADEMY"
                      referrerPolicy="no-referrer"
                      onError={() => setLogoError(true)}
                      className="max-h-full max-w-full object-contain"
                    />
                  ) : (
                    <span className="brand-lockup text-sm font-bold text-[#0A0A0A]">
                      KLTURE.ACADEMY
                    </span>
                  )}
                </div>

                <p className="mt-5 text-sm text-[#FFFFFF]/85 sm:text-base">
                  {t.about.kltureDescription}
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
