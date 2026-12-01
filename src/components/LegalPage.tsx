import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { EVENT_CONFIG } from '../data/event';
import type { TranslationDictionary } from '../i18n/translations';

export type LegalRoute = '/terms' | '/privacy' | '/disclaimer';

interface LegalPageProps {
  route: LegalRoute;
  t: TranslationDictionary;
  onBack: () => void;
}

export const LegalPage: React.FC<LegalPageProps> = ({ route, t, onBack }) => {
  const doc =
    route === '/terms'
      ? t.legal.terms
      : route === '/privacy'
      ? t.legal.privacy
      : t.legal.disclaimer;

  return (
    <main className="min-h-[70vh] bg-[#0A0A0A] py-14 sm:py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 rounded-xl border border-[#2A2A2A] bg-[#1A1A1A] px-4 py-2 text-sm font-bold text-[#FFFFFF] transition-colors hover:border-[#E10600]"
        >
          <ArrowLeft className="h-4 w-4 text-[#E10600]" />
          <span>{t.common.backToHome}</span>
        </button>

        <h1 className="display-heading mt-8 text-3xl font-bold text-[#FFFFFF] sm:text-4xl">
          {doc.title}
        </h1>
        <p className="mt-2 text-xs text-[#8A8A8A]">{doc.updated}</p>

        <div className="glass-card mt-8 space-y-6 p-6 sm:p-8">
          <div className="grid grid-cols-1 gap-4 border-b border-white/10 pb-6 text-sm sm:grid-cols-2">
            <div>
              <p className="text-xs font-bold text-[#8A8A8A]">{t.legal.operatorLabel}</p>
              <p className="mt-1 font-medium text-[#FFFFFF]">{t.legal.operatorValue}</p>
            </div>
            <div>
              <p className="text-xs font-bold text-[#8A8A8A]">
                {t.legal.governingLawLabel}
              </p>
              <p className="mt-1 font-medium text-[#FFFFFF]">
                {t.legal.governingLawValue}
              </p>
            </div>
          </div>

          {doc.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="text-lg font-bold text-[#FFFFFF]">{section.heading}</h2>
              <p className="mt-2 text-sm text-[#FFFFFF]/85 sm:text-base">{section.body}</p>
            </section>
          ))}

          <div className="border-t border-white/10 pt-5 text-xs text-[#8A8A8A]">
            {EVENT_CONFIG.contact.email} · {EVENT_CONFIG.contact.telegramLabel} ·{' '}
            {EVENT_CONFIG.contact.whatsappLabel}
          </div>
        </div>
      </div>
    </main>
  );
};
