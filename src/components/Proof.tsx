import React, { useEffect, useRef, useState } from 'react';
import { Play } from 'lucide-react';
import { EVENT_CONFIG } from '../data/event';
import type { TranslationDictionary } from '../i18n/translations';
import { Reveal } from './Reveal';
import { StudentResults } from './StudentResults';

interface ProofProps {
  t: TranslationDictionary;
}

function useCountUp(target: number, decimals: number, active: boolean): string {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!active) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setValue(target);
      return;
    }

    let rafId = 0;
    const duration = 1100;
    const start = performance.now();

    const tick = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(1, elapsed / duration);
      // easeOutCubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(target * eased);
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setValue(target);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [target, active]);

  if (decimals > 0) {
    return value.toFixed(decimals);
  }
  return Math.round(value).toLocaleString('en-US');
}

export const Proof: React.FC<ProofProps> = ({ t }) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const videoSlotRef = useRef<HTMLDivElement | null>(null);
  const [statsVisible, setStatsVisible] = useState(false);
  const [videoMounted, setVideoMounted] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setStatsVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setStatsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const el = videoSlotRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setVideoMounted(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVideoMounted(true);
          observer.disconnect();
        }
      },
      { rootMargin: '160px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const audienceCount = useCountUp(2.06, 2, statsVisible);
  const viewsCount = useCountUp(1.8, 1, statsVisible);
  const sharesCount = useCountUp(8361, 0, statsVisible);

  const stats = [
    {
      display: `${audienceCount}M`,
      label: t.proof.stats.audienceLabel,
    },
    {
      display: `${viewsCount}M`,
      label: t.proof.stats.viewsLabel,
    },
    {
      display: sharesCount,
      label: t.proof.stats.sharesLabel,
    },
    {
      display: t.proof.stats.branchesValue,
      label: t.proof.stats.branchesLabel,
    },
  ];

  return (
    <section ref={sectionRef} className="bg-[#FFFFFF] py-16 text-[#0A0A0A] sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <p className="text-xs font-bold tracking-widest text-[#E10600] sm:text-sm">
            {t.proof.eyebrow}
          </p>
          <h2
            className="display-heading mt-2 text-3xl font-bold text-[#0A0A0A] sm:text-4xl lg:text-5xl"
            style={{ textWrap: 'balance' }}
          >
            {t.proof.heading}
          </h2>
        </Reveal>

        {/* Four big count-up stats */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, idx) => (
            <Reveal key={stat.label} delay={idx * 0.05}>
              <div className="flex h-full flex-col justify-between rounded-[20px] border border-[#2A2A2A]/15 bg-[#FFFFFF] p-6">
                <p className="tabular-nums text-3xl font-bold text-[#E10600] sm:text-4xl">
                  {stat.display}
                </p>
                <p className="mt-4 text-sm font-medium text-[#1A1A1A] sm:text-base">
                  {stat.label}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Lazy-loaded embedded video slot */}
        <Reveal delay={0.12}>
          <div ref={videoSlotRef} className="mt-12">
            <div className="relative overflow-hidden rounded-[20px] border border-[#2A2A2A]/20 bg-[#0A0A0A] p-6 text-[#FFFFFF] sm:p-10">
              {videoMounted ? (
                <div className="flex aspect-video w-full flex-col items-center justify-center rounded-xl border border-white/10 bg-[#1A1A1A] p-6 text-center">
                  <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full border-[1.5px] border-[#E10600] bg-[#0A0A0A] text-[#E10600]">
                    <Play className="ml-1 h-7 w-7" />
                  </div>
                  <p className="text-base font-bold text-[#FFFFFF] sm:text-xl">
                    {t.proof.videoEmbedLabel}
                  </p>
                  <p className="mt-2 max-w-xl text-sm text-[#8A8A8A]">
                    {t.proof.videoEmbedNote}
                  </p>
                </div>
              ) : (
                <div className="aspect-video w-full rounded-xl bg-[#1A1A1A]" />
              )}
            </div>
            <p className="mt-3 text-xs font-medium text-[#2A2A2A] sm:text-sm">
              {t.proof.verifiedCaption}
            </p>
          </div>
        </Reveal>

        {/* Hidden until EVENT_CONFIG.studentResults has items */}
        <StudentResults
          heading={t.proof.studentResultsHeading}
          items={EVENT_CONFIG.studentResults}
        />
      </div>
    </section>
  );
};
