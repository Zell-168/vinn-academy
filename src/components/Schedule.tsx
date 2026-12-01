import React from 'react';
import { Clock } from 'lucide-react';
import { EVENT_CONFIG, type Lang } from '../data/event';
import type { TranslationDictionary } from '../i18n/translations';
import { Reveal } from './Reveal';

interface ScheduleProps {
  t: TranslationDictionary;
  lang: Lang;
  onReserveClick: () => void;
  isSoldOut: boolean;
}

export const Schedule: React.FC<ScheduleProps> = ({
  t,
  lang,
  onReserveClick,
  isSoldOut,
}) => {
  const days = EVENT_CONFIG.scheduleDays;

  return (
    <section id="schedule" className="border-t border-white/10 bg-[#0A0A0A] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <p className="text-xs font-bold tracking-widest text-[#8A8A8A] sm:text-sm">
            {t.schedule.eyebrow}
          </p>
          <h2
            className="display-heading mt-2 text-3xl font-bold text-[#FFFFFF] sm:text-4xl lg:text-5xl"
            style={{ textWrap: 'balance' }}
          >
            {t.schedule.heading}
          </h2>
        </Reveal>

        {/* Vertical Timeline */}
        <div className="relative mt-12 space-y-8 pl-6 sm:pl-10">
          {/* Connecting red line */}
          <div
            className="absolute bottom-4 left-[11px] top-4 w-[2px] bg-[#E10600] sm:left-[15px]"
            aria-hidden="true"
          />

          {days.map((day, idx) => {
            const copy = t.schedule.days[day.id];
            if (!copy) return null;

            const dayHeading =
              lang === 'zh'
                ? `${t.schedule.dayPrefix} ${idx + 1} 天`
                : `${t.schedule.dayPrefix} ${idx + 1}`;

            return (
              <Reveal key={day.id} delay={idx * 0.06}>
                <div className="relative">
                  {/* Timeline node */}
                  <span
                    className="absolute -left-[22px] top-8 flex h-5 w-5 items-center justify-center rounded-full border-2 border-[#E10600] bg-[#0A0A0A] sm:-left-[34px] sm:h-6 sm:w-6"
                    aria-hidden="true"
                  >
                    <span className="h-2 w-2 rounded-full bg-[#E10600]" />
                  </span>

                  <article className="glass-card p-6 sm:p-8">
                    <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
                      <div className="flex items-start gap-5">
                        <span className="tabular-nums text-4xl font-bold leading-none text-[#E10600] sm:text-6xl">
                          {day.dayNumber}
                        </span>
                        <div>
                          <div className="flex flex-wrap items-center gap-3 text-xs font-bold tracking-wider text-[#8A8A8A]">
                            <span>{dayHeading}</span>
                            <span aria-hidden="true">·</span>
                            <span className="text-[#FFFFFF]">{copy.theme}</span>
                          </div>
                          <h3 className="mt-1.5 text-xl font-bold text-[#FFFFFF] sm:text-2xl">
                            {copy.title}
                          </h3>
                        </div>
                      </div>

                      <div className="inline-flex shrink-0 items-center gap-2 self-start rounded-lg border border-[#2A2A2A] bg-[#1A1A1A] px-3 py-1.5 text-xs font-medium text-[#FFFFFF]">
                        <Clock className="h-3.5 w-3.5 text-[#E10600]" />
                        <span className="tabular-nums">{day.timeSlot}</span>
                      </div>
                    </div>

                    <ul className="mt-5 space-y-2.5 border-t border-white/10 pt-5 text-sm text-[#FFFFFF]/85 sm:text-base">
                      {copy.bullets.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-3">
                          <span
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#E10600]"
                            aria-hidden="true"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.15}>
          <div className="mt-10 pl-6 sm:pl-10">
            <button
              type="button"
              onClick={onReserveClick}
              className="inline-flex min-h-[50px] items-center justify-center rounded-xl bg-[#E10600] px-7 py-3.5 text-base font-bold text-[#FFFFFF] transition-colors hover:bg-[#c50500]"
            >
              {isSoldOut ? t.common.waitlist : t.schedule.ctaBook}
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
