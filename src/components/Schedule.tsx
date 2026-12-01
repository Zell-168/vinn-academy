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
  onReserveClick,
  isSoldOut,
}) => {
  const slots = EVENT_CONFIG.agendaSlots;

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
          <p className="mt-4 max-w-3xl text-base text-[#FFFFFF]/80 sm:text-lg">
            {t.schedule.subtitle}
          </p>
        </Reveal>

        {/* Desktop & Tablet Timed Agenda Table */}
        <Reveal delay={0.05}>
          <div className="glass-card mt-10 hidden overflow-hidden md:block">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-white/15 bg-[#0A0A0A]">
                  <th className="w-40 px-6 py-4 text-xs font-bold tracking-wider text-[#FFFFFF]">
                    {t.schedule.timeColumnLabel}
                  </th>
                  <th className="px-6 py-4 text-xs font-bold tracking-wider text-[#FFFFFF]">
                    {t.schedule.moduleColumnLabel}
                  </th>
                  <th className="px-6 py-4 text-xs font-bold tracking-wider text-[#FFFFFF]">
                    {t.schedule.activityColumnLabel}
                  </th>
                </tr>
              </thead>
              <tbody>
                {slots.map((slot) => {
                  const copy = t.schedule.agenda[slot.id];
                  if (!copy) return null;

                  return (
                    <tr
                      key={slot.id}
                      className={`border-b border-white/10 last:border-b-0 ${
                        slot.isBreak ? 'bg-white/[0.03]' : ''
                      }`}
                    >
                      <td className="bg-[#E10600] px-6 py-4 align-middle text-sm font-bold text-[#FFFFFF] tabular-nums">
                        {slot.time}
                      </td>
                      <td className="px-6 py-4 align-middle text-sm font-bold text-[#FFFFFF] sm:text-base">
                        {copy.module}
                      </td>
                      <td className="px-6 py-4 align-middle text-sm text-[#FFFFFF]/85 sm:text-base">
                        {copy.activity}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </Reveal>

        {/* Mobile Timed Agenda Cards */}
        <div className="mt-8 space-y-3 md:hidden">
          {slots.map((slot, idx) => {
            const copy = t.schedule.agenda[slot.id];
            if (!copy) return null;

            return (
              <Reveal key={slot.id} delay={idx * 0.02}>
                <article className="glass-card overflow-hidden">
                  <div className="flex items-center gap-2 bg-[#E10600] px-4 py-2 text-xs font-bold text-[#FFFFFF] tabular-nums">
                    <Clock className="h-3.5 w-3.5 shrink-0" />
                    <span>{slot.time}</span>
                  </div>
                  <div className="p-4">
                    <h3 className="text-base font-bold text-[#FFFFFF]">{copy.module}</h3>
                    <p className="mt-1.5 text-sm text-[#FFFFFF]/80">
                      <span className="font-bold text-[#8A8A8A]">
                        {t.schedule.activityColumnLabel}:{' '}
                      </span>
                      {copy.activity}
                    </p>
                  </div>
                </article>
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
              {isSoldOut ? t.common.waitlist : t.schedule.ctaBook}
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
