import { useEffect, useState } from 'react';

export interface CountdownParts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  ended: boolean;
}

export function computeCountdownParts(targetIso: string): CountdownParts {
  const targetMs = new Date(targetIso).getTime();
  const diff = targetMs - Date.now();
  if (Number.isNaN(diff) || diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, ended: true };
  }

  const totalSec = Math.floor(diff / 1000);
  const days = Math.floor(totalSec / 86400);
  const hours = Math.floor((totalSec % 86400) / 3600);
  const minutes = Math.floor((totalSec % 3600) / 60);
  const seconds = totalSec % 60;

  return { days, hours, minutes, seconds, ended: false };
}

export function pad2(n: number): string {
  return String(n).padStart(2, '0');
}

/**
 * Tracks remaining time against the actual UTC/wall-clock target timestamp.
 * Aligns ticks to exact second boundaries and immediately resyncs when the
 * browser tab becomes visible or regains focus.
 */
export function useSyncedCountdown(targetIso: string): CountdownParts {
  const [parts, setParts] = useState<CountdownParts>(() => computeCountdownParts(targetIso));

  useEffect(() => {
    let timeoutId: number | undefined;
    let cancelled = false;

    const syncAndSchedule = () => {
      if (cancelled) return;
      const next = computeCountdownParts(targetIso);
      setParts(next);

      if (next.ended) return;

      const msUntilNextSecond = 1000 - (Date.now() % 1000);
      timeoutId = window.setTimeout(syncAndSchedule, msUntilNextSecond + 10);
    };

    const handleVisibilityOrFocus = () => {
      if (document.visibilityState === 'visible') {
        if (timeoutId !== undefined) {
          window.clearTimeout(timeoutId);
        }
        syncAndSchedule();
      }
    };

    syncAndSchedule();
    document.addEventListener('visibilitychange', handleVisibilityOrFocus);
    window.addEventListener('focus', handleVisibilityOrFocus);

    return () => {
      cancelled = true;
      if (timeoutId !== undefined) {
        window.clearTimeout(timeoutId);
      }
      document.removeEventListener('visibilitychange', handleVisibilityOrFocus);
      window.removeEventListener('focus', handleVisibilityOrFocus);
    };
  }, [targetIso]);

  return parts;
}
