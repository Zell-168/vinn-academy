import React from 'react';

interface LiveSeatsProps {
  label: string;
  seatsLeft: number;
  totalSeats: number;
  seatsLeftWord: string;
  subNote?: string;
  isSoldOut?: boolean;
  soldOutLabel?: string;
  compact?: boolean;
}

export const LiveSeats: React.FC<LiveSeatsProps> = ({
  label,
  seatsLeft,
  totalSeats,
  seatsLeftWord,
  subNote,
  isSoldOut = false,
  soldOutLabel = 'Sold Out',
  compact = false,
}) => {
  const filledRatio =
    totalSeats > 0 ? Math.min(100, Math.max(0, ((totalSeats - seatsLeft) / totalSeats) * 100)) : 100;

  return (
    <div className={compact ? 'w-full' : 'w-full space-y-2.5'}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <span className="relative flex h-2.5 w-2.5 shrink-0" aria-hidden="true">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#E10600] opacity-75" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#E10600]" />
          </span>
          <span className="text-xs font-bold tracking-wider text-[#FFFFFF]">
            {label}:{' '}
            {isSoldOut ? (
              <span className="text-[#FFFFFF]">{soldOutLabel}</span>
            ) : (
              <span className="tabular-nums text-[#FFFFFF]">
                {seatsLeft} / {totalSeats} {seatsLeftWord}
              </span>
            )}
          </span>
        </div>
        {subNote && !isSoldOut && (
          <span className="text-xs text-[#8A8A8A] tabular-nums">{subNote}</span>
        )}
      </div>

      <div
        className="h-2 w-full overflow-hidden rounded-full bg-[#2A2A2A]"
        role="progressbar"
        aria-valuenow={totalSeats - seatsLeft}
        aria-valuemin={0}
        aria-valuemax={totalSeats}
        aria-label={`${label}: ${seatsLeft} / ${totalSeats} ${seatsLeftWord}`}
      >
        <div
          className="h-full rounded-full bg-[#E10600] transition-all duration-500"
          style={{ width: `${filledRatio}%` }}
        />
      </div>
    </div>
  );
};
