import React from 'react';
import { Clock } from 'lucide-react';
import { pad2, useSyncedCountdown } from '../utils/countdown';

interface DigitalClassClockProps {
  targetIso: string;
  labels: {
    days: string;
    hours: string;
    minutes: string;
    seconds: string;
    classStartsIn: string;
    classStarted: string;
    phnomPenhTime: string;
  };
  theme?: 'dark' | 'light';
}

export const DigitalClassClock: React.FC<DigitalClassClockProps> = ({
  targetIso,
  labels,
  theme = 'dark',
}) => {
  const time = useSyncedCountdown(targetIso);

  const isDark = theme === 'dark';

  const containerClass = isDark
    ? 'glass-card border border-white/10 p-4 sm:p-5'
    : 'rounded-[20px] border border-[#2A2A2A]/20 bg-[#0A0A0A] p-4 text-[#FFFFFF] sm:p-6';

  const segments = [
    { value: pad2(time.days), label: labels.days },
    { value: pad2(time.hours), label: labels.hours },
    { value: pad2(time.minutes), label: labels.minutes },
    { value: pad2(time.seconds), label: labels.seconds },
  ];

  return (
    <div aria-live="off" className={containerClass}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Clock className="h-4 w-4 shrink-0 text-[#E10600]" strokeWidth={2} />
          <span className="text-xs font-bold tracking-wider text-[#FFFFFF]">
            {labels.classStartsIn}
          </span>
        </div>
        <span className="text-[11px] font-medium text-[#8A8A8A]">
          {labels.phnomPenhTime}
        </span>
      </div>

      {time.ended ? (
        <p className="mt-3 text-base font-bold text-[#FFFFFF]">{labels.classStarted}</p>
      ) : (
        <div className="mt-3.5 grid grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr] items-center gap-1 sm:gap-2">
          {segments.map((seg, idx) => (
            <React.Fragment key={seg.label}>
              <div className="flex flex-col items-center justify-center rounded-xl border border-[#2A2A2A] bg-[#1A1A1A] px-1.5 py-2.5 text-center sm:px-2 sm:py-3">
                <span className="font-mono text-2xl font-bold leading-none tracking-tight text-[#FFFFFF] tabular-nums sm:text-3xl">
                  {seg.value}
                </span>
                <span className="mt-1.5 text-[10px] font-medium text-[#8A8A8A] sm:text-xs">
                  {seg.label}
                </span>
              </div>
              {idx < segments.length - 1 && (
                <span
                  aria-hidden="true"
                  className="font-mono text-xl font-bold text-[#E10600] sm:text-2xl"
                >
                  :
                </span>
              )}
            </React.Fragment>
          ))}
        </div>
      )}
    </div>
  );
};
