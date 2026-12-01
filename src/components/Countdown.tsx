import React from 'react';
import { pad2, useSyncedCountdown } from '../utils/countdown';

interface CountdownProps {
  targetIso: string;
  label?: string;
  labels: {
    days: string;
    hours: string;
    minutes: string;
    seconds: string;
    ended: string;
  };
  compact?: boolean;
}

export const Countdown: React.FC<CountdownProps> = ({
  targetIso,
  label,
  labels,
  compact = false,
}) => {
  const time = useSyncedCountdown(targetIso);

  if (time.ended) {
    return (
      <div aria-live="off" className="text-sm text-[#8A8A8A]">
        {labels.ended}
      </div>
    );
  }

  const units = [
    { value: pad2(time.days), unit: labels.days },
    { value: pad2(time.hours), unit: labels.hours },
    { value: pad2(time.minutes), unit: labels.minutes },
    { value: pad2(time.seconds), unit: labels.seconds },
  ];

  return (
    <div aria-live="off" className="w-full">
      {label && <p className="mb-2.5 text-xs font-medium text-[#8A8A8A]">{label}</p>}
      <div className={`grid grid-cols-4 ${compact ? 'gap-2' : 'gap-2.5 sm:gap-3'}`}>
        {units.map((item) => (
          <div
            key={item.unit}
            className="flex flex-col items-center justify-center rounded-xl border border-[#2A2A2A] bg-[#1A1A1A] px-2 py-2.5 text-center"
          >
            <span
              className={`tabular-nums font-bold text-[#FFFFFF] ${
                compact ? 'text-lg sm:text-xl' : 'text-xl sm:text-2xl'
              }`}
            >
              {item.value}
            </span>
            <span className="mt-0.5 text-[11px] font-medium text-[#8A8A8A]">{item.unit}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
