/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  EVENT_CONFIG,
  getClassSeatSummary,
  type ClassId,
  type Lang,
} from './data/event';
import { translations } from './i18n/translations';
import { captureAndGetUtmParams, type UtmParams } from './utils/utm';
import { initTrackingPixels } from './utils/tracking';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Proof } from './components/Proof';
import { Features } from './components/Features';
import { Schedule } from './components/Schedule';
import { Audience } from './components/Audience';
import { Pricing } from './components/Pricing';
import { Bonuses } from './components/Bonuses';
import { About } from './components/About';
import { RegisterForm } from './components/RegisterForm';
import { FAQ } from './components/FAQ';
import { FinalCTA } from './components/FinalCTA';
import { Footer } from './components/Footer';
import { StickyMobileBar } from './components/StickyMobileBar';
import { VideoModal } from './components/VideoModal';
import { LegalPage, type LegalRoute } from './components/LegalPage';

const LANG_STORAGE_KEY = 'vinn_klture_lang';

function isValidLang(val: string | null): val is Lang {
  return val === 'en' || val === 'km' || val === 'zh';
}

function getInitialLang(): Lang {
  if (typeof window === 'undefined') return 'km';
  const params = new URLSearchParams(window.location.search);
  const urlLang = params.get('lang');
  if (isValidLang(urlLang)) {
    return urlLang;
  }
  try {
    const stored = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (isValidLang(stored)) {
      return stored;
    }
  } catch {
    // Ignore storage access errors
  }
  return 'km';
}

function getLegalRouteFromPath(pathname: string): LegalRoute | null {
  if (pathname === '/terms' || pathname === '/privacy' || pathname === '/disclaimer') {
    return pathname;
  }
  return null;
}

export default function App() {
  const [lang, setLang] = useState<Lang>(() => getInitialLang());
  const [selectedClass, setSelectedClass] = useState<ClassId>('entry');
  const [storyModalOpen, setStoryModalOpen] = useState(false);
  const [legalRoute, setLegalRoute] = useState<LegalRoute | null>(() =>
    typeof window !== 'undefined' ? getLegalRouteFromPath(window.location.pathname) : null
  );
  const [utm] = useState<UtmParams>(() => captureAndGetUtmParams());

  const t = translations[lang];

  const entrySummary = useMemo(
    () => getClassSeatSummary(EVENT_CONFIG.classes.entry),
    []
  );

  // Sync <html lang="...">, title, meta description, and localStorage
  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = t.meta.title;
    const descMeta = document.querySelector('meta[name="description"]');
    if (descMeta) {
      descMeta.setAttribute('content', t.meta.description);
    }
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // Ignore storage access errors
    }
  }, [lang, t.meta.description, t.meta.title]);

  // Initialize Meta & TikTok pixel placeholders and hreflang alternate links on mount
  useEffect(() => {
    initTrackingPixels();

    const baseUrl = window.location.origin + window.location.pathname;
    const alternates: Array<{ hreflang: string; href: string }> = [
      { hreflang: 'en', href: `${baseUrl}?lang=en` },
      { hreflang: 'km', href: `${baseUrl}?lang=km` },
      { hreflang: 'zh', href: `${baseUrl}?lang=zh` },
      { hreflang: 'x-default', href: `${baseUrl}?lang=km` },
    ];
    for (const item of alternates) {
      let link = document.querySelector<HTMLLinkElement>(
        `link[rel="alternate"][hreflang="${item.hreflang}"]`
      );
      if (!link) {
        link = document.createElement('link');
        link.rel = 'alternate';
        link.hreflang = item.hreflang;
        document.head.appendChild(link);
      }
      link.href = item.href;
    }
  }, []);

  // Listen to browser back/forward for /terms, /privacy, /disclaimer
  useEffect(() => {
    const handlePopState = () => {
      setLegalRoute(getLegalRouteFromPath(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleChangeLang = useCallback((nextLang: Lang) => {
    setLang(nextLang);
    try {
      const url = new URL(window.location.href);
      url.searchParams.set('lang', nextLang);
      window.history.replaceState({}, '', url.toString());
    } catch {
      // Ignore history errors
    }
  }, []);

  const scrollToRegister = useCallback(
    (classId?: ClassId) => {
      if (classId) {
        setSelectedClass(classId);
      }
      if (legalRoute !== null) {
        setLegalRoute(null);
        try {
          const url = new URL(window.location.href);
          url.pathname = '/';
          window.history.pushState({}, '', url.toString());
        } catch {
          // Ignore history errors
        }
        window.setTimeout(() => {
          document.getElementById('register')?.scrollIntoView({ behavior: 'smooth' });
        }, 60);
        return;
      }
      document.getElementById('register')?.scrollIntoView({ behavior: 'smooth' });
    },
    [legalRoute]
  );

  const handleNavigateLegal = useCallback((route: LegalRoute) => {
    setLegalRoute(route);
    try {
      const url = new URL(window.location.href);
      url.pathname = route;
      window.history.pushState({}, '', url.toString());
    } catch {
      // Ignore history errors
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleBackHome = useCallback(() => {
    setLegalRoute(null);
    try {
      const url = new URL(window.location.href);
      url.pathname = '/';
      window.history.pushState({}, '', url.toString());
    } catch {
      // Ignore history errors
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-[#FFFFFF]">
      <Header
        t={t}
        lang={lang}
        onChangeLang={handleChangeLang}
        onReserveClick={() => scrollToRegister()}
        isSoldOut={entrySummary.isSoldOut}
        onLogoClick={handleBackHome}
        isLegalPage={legalRoute !== null}
      />

      {legalRoute ? (
        <LegalPage route={legalRoute} t={t} onBack={handleBackHome} />
      ) : (
        <main>
          <Hero
            t={t}
            lang={lang}
            entrySummary={entrySummary}
            onReserveClick={() => scrollToRegister('entry')}
            onWatchStory={() => setStoryModalOpen(true)}
          />

          <Proof t={t} />

          <Features
            t={t}
            onReserveClick={() => scrollToRegister()}
            isSoldOut={entrySummary.isSoldOut}
          />

          <Schedule
            t={t}
            lang={lang}
            onReserveClick={() => scrollToRegister()}
            isSoldOut={entrySummary.isSoldOut}
          />

          <Audience t={t} />

          <Pricing t={t} onSelectClass={(classId) => scrollToRegister(classId)} />

          <Bonuses t={t} />

          <About t={t} />

          <RegisterForm
            t={t}
            lang={lang}
            selectedClass={selectedClass}
            onChangeClass={setSelectedClass}
            utm={utm}
            onNavigateLegal={(route) => handleNavigateLegal(route)}
          />

          <FAQ t={t} />

          <FinalCTA
            t={t}
            lang={lang}
            entrySummary={entrySummary}
            onReserveClick={() => scrollToRegister()}
          />
        </main>
      )}

      <Footer t={t} onNavigateLegal={handleNavigateLegal} />

      {!legalRoute && (
        <StickyMobileBar
          t={t}
          entrySummary={entrySummary}
          onReserveClick={() => scrollToRegister()}
        />
      )}

      <VideoModal
        isOpen={storyModalOpen}
        onClose={() => setStoryModalOpen(false)}
        title={t.hero.storyModalTitle}
        subtitle={t.hero.storyModalSubtitle}
        placeholderLabel={t.hero.storyVideoPlaceholder}
        closeLabel={t.common.close}
      />
    </div>
  );
}
