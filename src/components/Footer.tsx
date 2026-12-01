import React, { useState } from 'react';
import { EVENT_CONFIG } from '../data/event';
import type { TranslationDictionary } from '../i18n/translations';

interface FooterProps {
  t: TranslationDictionary;
  onNavigateLegal: (route: '/terms' | '/privacy' | '/disclaimer') => void;
}

export const Footer: React.FC<FooterProps> = ({ t, onNavigateLegal }) => {
  const [logoError, setLogoError] = useState(false);
  const legalLinks: Array<{ route: '/terms' | '/privacy' | '/disclaimer'; label: string }> = [
    { route: '/terms', label: t.footer.terms },
    { route: '/privacy', label: t.footer.privacy },
    { route: '/disclaimer', label: t.footer.disclaimer },
  ];

  return (
    <footer className="border-t border-white/10 bg-[#0A0A0A] pb-24 pt-12 text-[#8A8A8A] md:pb-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-4">
              {!logoError && (
                <div className="flex h-11 items-center justify-center overflow-hidden rounded-lg bg-[#FFFFFF] px-2.5 py-1">
                  <img
                    src={EVENT_CONFIG.kltureLogoUrl}
                    alt="KLTURE.ACADEMY"
                    referrerPolicy="no-referrer"
                    onError={() => setLogoError(true)}
                    className="h-8 w-auto object-contain"
                  />
                </div>
              )}
              <p className="brand-lockup text-lg font-bold text-[#FFFFFF]">
                <span>{EVENT_CONFIG.brand.left}</span>{' '}
                <span className="text-[#E10600]">{EVENT_CONFIG.brand.separator}</span>{' '}
                <span>{EVENT_CONFIG.brand.right}</span>
              </p>
            </div>
            <p className="mt-3 text-sm text-[#FFFFFF]/80">{t.footer.organizedBy}</p>
          </div>

          <div className="text-sm">
            <p className="font-bold text-[#FFFFFF]">{t.footer.contactLabel}</p>
            <div className="mt-1.5 flex flex-col gap-1 text-[#8A8A8A]">
              <a
                href={`mailto:${EVENT_CONFIG.contact.email}`}
                className="transition-colors hover:text-[#FFFFFF]"
              >
                {EVENT_CONFIG.contact.email}
              </a>
              <a
                href={`tel:${EVENT_CONFIG.contact.telegramTel}`}
                className="tabular-nums transition-colors hover:text-[#FFFFFF]"
              >
                {EVENT_CONFIG.contact.telegramLabel}
              </a>
              <a
                href={EVENT_CONFIG.contact.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="tabular-nums transition-colors hover:text-[#FFFFFF]"
              >
                {EVENT_CONFIG.contact.whatsappLabel}
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-4 text-xs font-medium sm:text-sm">
            {legalLinks.map((link) => (
              <a
                key={link.route}
                href={link.route}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateLegal(link.route);
                }}
                className="text-[#FFFFFF]/80 transition-colors hover:text-[#FFFFFF] hover:underline hover:decoration-[#E10600]"
              >
                {link.label}
              </a>
            ))}
          </div>

          <p className="text-xs text-[#8A8A8A]">{t.footer.copyright}</p>
        </div>

        <p className="mt-4 text-xs text-[#8A8A8A]">{t.footer.smallPrint}</p>
      </div>
    </footer>
  );
};
