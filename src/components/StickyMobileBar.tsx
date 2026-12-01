import React, { useEffect, useState } from 'react';
import type { ClassSeatSummary } from '../data/event';
import type { TranslationDictionary } from '../i18n/translations';

interface StickyMobileBarProps {
  t: TranslationDictionary;
  entrySummary: ClassSeatSummary;
  onReserveClick: () => void;
}

export const StickyMobileBar: React.FC<StickyMobileBarProps> = ({
  t,
  entrySummary,
  onReserveClick,
}) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const checkScroll = () => {
      const heroEl = document.getElementById('top');
      if (!heroEl) {
        setVisible(window.scrollY > 520);
        return;
      }
      const rect = heroEl.getBoundingClientRect();
      setVisible(rect.bottom <= 80);
    };

    checkScroll();
    window.addEventListener('scroll', checkScroll, { passive: true });
    window.addEventListener('resize', checkScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', checkScroll);
      window.removeEventListener('resize', checkScroll);
    };
  }, []);

  if (!visible) return null;

  const activePrice = entrySummary.activeTier
    ? `$${entrySummary.activeTier.priceUsd}`
    : t.common.soldOut;

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/15 bg-[#0A0A0A]/95 px-4 py-2.5 backdrop-blur-md md:hidden">
      <div className="mx-auto flex max-w-lg items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="truncate text-sm font-bold text-[#FFFFFF] tabular-nums">
            {activePrice}
            {!entrySummary.isSoldOut && (
              <span className="ml-2 text-xs font-medium text-[#8A8A8A]">
                · {entrySummary.totalRemaining} {t.common.seatsLeft}
              </span>
            )}
          </p>
        </div>

        <button
          type="button"
          onClick={onReserveClick}
          className="shrink-0 whitespace-nowrap rounded-xl bg-[#E10600] px-5 py-2.5 text-sm font-bold text-[#FFFFFF]"
        >
          {entrySummary.isSoldOut
            ? t.stickyMobile.waitlistShort
            : t.stickyMobile.reserveShort}
        </button>
      </div>
    </div>
  );
};
