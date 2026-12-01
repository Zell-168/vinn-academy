import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { EVENT_CONFIG, type Lang } from '../data/event';
import type { TranslationDictionary } from '../i18n/translations';

interface HeaderProps {
  t: TranslationDictionary;
  lang: Lang;
  onChangeLang: (lang: Lang) => void;
  onReserveClick: () => void;
  isSoldOut: boolean;
  onLogoClick: () => void;
  isLegalPage: boolean;
}

const LANG_OPTIONS: Array<{ code: Lang; label: string }> = [
  { code: 'en', label: 'EN' },
  { code: 'km', label: 'ខ្មែរ' },
  { code: 'zh', label: '中文' },
];

export const Header: React.FC<HeaderProps> = ({
  t,
  lang,
  onChangeLang,
  onReserveClick,
  isSoldOut,
  onLogoClick,
  isLegalPage,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { href: '#program', label: t.nav.program },
    { href: '#schedule', label: t.nav.schedule },
    { href: '#pricing', label: t.nav.pricing },
    { href: '#faq', label: t.nav.faq },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    setMobileOpen(false);
    if (isLegalPage) {
      e.preventDefault();
      onLogoClick();
      window.setTimeout(() => {
        const el = document.querySelector(href);
        el?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    }
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
        scrolled || mobileOpen
          ? 'border-b border-white/10 bg-[#0A0A0A]/85 backdrop-blur-md'
          : 'border-b border-transparent bg-[#0A0A0A]/70 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Wordmark */}
        <a
          href="#top"
          onClick={(e) => {
            if (isLegalPage) {
              e.preventDefault();
              onLogoClick();
            }
          }}
          className="brand-lockup shrink-0 whitespace-nowrap text-sm font-bold text-[#FFFFFF] sm:text-base lg:text-lg"
        >
          <span>{EVENT_CONFIG.brand.left}</span>{' '}
          <span className="text-[#E10600]">{EVENT_CONFIG.brand.separator}</span>{' '}
          <span>{EVENT_CONFIG.brand.right}</span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary navigation">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => handleNavClick(e, item.href)}
              className="shrink-0 whitespace-nowrap text-sm font-medium text-[#FFFFFF]/80 transition-colors hover:text-[#FFFFFF] hover:underline hover:decoration-[#E10600] hover:underline-offset-4"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right Controls */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          {/* Language Switcher */}
          <div
            className="hidden items-center rounded-lg border border-[#2A2A2A] bg-[#1A1A1A] p-0.5 sm:flex"
            role="group"
            aria-label="Language switcher"
          >
            {LANG_OPTIONS.map((opt) => {
              const active = lang === opt.code;
              return (
                <button
                  key={opt.code}
                  type="button"
                  onClick={() => onChangeLang(opt.code)}
                  aria-pressed={active}
                  className={`shrink-0 whitespace-nowrap rounded-md px-2.5 py-1 text-xs font-bold transition-colors ${
                    active
                      ? 'bg-[#E10600] text-[#FFFFFF]'
                      : 'text-[#8A8A8A] hover:text-[#FFFFFF]'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          {/* Primary Header CTA */}
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onReserveClick();
            }}
            className="hidden shrink-0 whitespace-nowrap rounded-xl bg-[#E10600] px-4 py-2 text-xs font-bold text-[#FFFFFF] transition-colors hover:bg-[#c50500] sm:inline-flex sm:text-sm"
          >
            {isSoldOut ? t.common.waitlist : t.common.ctaMain}
          </button>

          {/* Compact Mobile Language Switcher + Hamburger */}
          <div className="flex items-center gap-1.5 sm:hidden">
            {LANG_OPTIONS.map((opt) => {
              const active = lang === opt.code;
              return (
                <button
                  key={opt.code}
                  type="button"
                  onClick={() => onChangeLang(opt.code)}
                  aria-pressed={active}
                  className={`min-h-[36px] shrink-0 whitespace-nowrap rounded-md px-2 py-1 text-xs font-bold transition-colors ${
                    active
                      ? 'bg-[#E10600] text-[#FFFFFF]'
                      : 'border border-[#2A2A2A] bg-[#1A1A1A] text-[#8A8A8A]'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? t.nav.menuClose : t.nav.menuOpen}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#2A2A2A] bg-[#1A1A1A] text-[#FFFFFF] lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-white/10 bg-[#0A0A0A] px-4 pb-5 pt-3 lg:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className="rounded-xl px-3 py-3 text-base font-medium text-[#FFFFFF] hover:bg-[#1A1A1A]"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="mt-4">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onReserveClick();
              }}
              className="w-full rounded-xl bg-[#E10600] px-5 py-3 text-center text-sm font-bold text-[#FFFFFF]"
            >
              {isSoldOut ? t.common.waitlist : t.common.ctaMain}
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
