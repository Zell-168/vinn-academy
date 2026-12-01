import React, { useEffect, useState } from 'react';
import { Check, CheckCircle2, ExternalLink } from 'lucide-react';
import {
  EVENT_CONFIG,
  getClassSeatSummary,
  type ClassId,
  type Lang,
  type TierNameKey,
} from '../data/event';
import type { TranslationDictionary } from '../i18n/translations';
import type { UtmParams } from '../utils/utm';
import { trackLeadEvent } from '../utils/tracking';
import { Reveal } from './Reveal';
import { DigitalClassClock } from './DigitalClassClock';

interface RegisterFormProps {
  t: TranslationDictionary;
  lang: Lang;
  selectedClass: ClassId;
  onChangeClass: (classId: ClassId) => void;
  utm: UtmParams;
  onNavigateLegal: (route: '/terms' | '/privacy') => void;
}

interface FormState {
  fullName: string;
  phone: string;
  telegram: string;
  email: string;
  businessStage: string;
  goal: string;
  preferredLanguage: Lang;
  consent: boolean;
  honeypot: string;
}

type FormErrors = Partial<Record<keyof FormState, string>>;

function getTierDisplayName(t: TranslationDictionary, key: TierNameKey): string {
  if (key === 'earlyBird') return t.common.earlyBird;
  if (key === 'risingTier') return t.common.risingTier;
  return t.common.finalCall;
}

export const RegisterForm: React.FC<RegisterFormProps> = ({
  t,
  lang,
  selectedClass,
  onChangeClass,
  utm,
  onNavigateLegal,
}) => {
  const [form, setForm] = useState<FormState>({
    fullName: '',
    phone: '',
    telegram: '',
    email: '',
    businessStage: '',
    goal: '',
    preferredLanguage: lang,
    consent: false,
    honeypot: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedName, setSubmittedName] = useState<string | null>(null);
  const [submittedWaitlist, setSubmittedWaitlist] = useState(false);

  // Sync default preferred language when UI language changes before user interacts
  useEffect(() => {
    setForm((prev) => ({ ...prev, preferredLanguage: lang }));
  }, [lang]);

  const entrySummary = getClassSeatSummary(EVENT_CONFIG.classes.entry);
  const breakthroughSummary = getClassSeatSummary(EVENT_CONFIG.classes.breakthrough);
  const activeSummary =
    selectedClass === 'entry' ? entrySummary : breakthroughSummary;

  const isWaitlistMode = activeSummary.isSoldOut;
  const activeTier = activeSummary.activeTier;
  const currentPrice = activeTier ? activeTier.priceUsd : 0;
  const currentTierName = activeTier
    ? getTierDisplayName(t, activeTier.nameKey)
    : t.common.soldOut;

  const selectedClassName =
    selectedClass === 'entry'
      ? t.register.fields.entryOptionTitle
      : t.register.fields.breakthroughOptionTitle;

  const liveSummaryLine = isWaitlistMode
    ? t.register.waitlistSummary.replace('{className}', selectedClassName)
    : t.register.liveSummary
        .replace('{className}', selectedClassName)
        .replace('${price}', `$${currentPrice.toLocaleString('en-US')}`)
        .replace('{tierName}', currentTierName)
        .replace('{seats}', String(activeSummary.activeTierRemaining))
        .replace('{seatsLeft}', t.common.seatsLeft);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!form.fullName.trim()) {
      nextErrors.fullName = t.register.errors.fullNameRequired;
    }

    const digitsOnly = form.phone.replace(/\D/g, '');
    if (!form.phone.trim()) {
      nextErrors.phone = t.register.errors.phoneRequired;
    } else if (digitsOnly.length < 7) {
      nextErrors.phone = t.register.errors.phoneInvalid;
    }

    const tg = form.telegram.trim();
    if (!tg) {
      nextErrors.telegram = t.register.errors.telegramRequired;
    } else if (!tg.startsWith('@') || tg.length < 3) {
      nextErrors.telegram = t.register.errors.telegramInvalid;
    }

    if (form.email.trim()) {
      const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim());
      if (!emailOk) {
        nextErrors.email = t.register.errors.emailInvalid;
      }
    }

    if (!form.businessStage) {
      nextErrors.businessStage = t.register.errors.businessStageRequired;
    }

    if (!form.consent) {
      nextErrors.consent = t.register.errors.consentRequired;
    }

    return nextErrors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Honeypot check: silently show mock confirmation without firing tracking
    if (form.honeypot.trim().length > 0) {
      setSubmittedName(form.fullName.trim() || 'Guest');
      setSubmittedWaitlist(isWaitlistMode);
      return;
    }

    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    trackLeadEvent({
      classId: selectedClass,
      tierId: activeTier ? activeTier.id : 'waitlist',
      priceUsd: currentPrice,
      language: lang,
      waitlist: isWaitlistMode,
    });

    setSubmittedName(form.fullName.trim());
    setSubmittedWaitlist(isWaitlistMode);
  };

  return (
    <section id="register" className="bg-[#FFFFFF] py-16 text-[#0A0A0A] sm:py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <p className="text-xs font-bold tracking-widest text-[#E10600] sm:text-sm">
            {t.register.eyebrow}
          </p>
          <h2
            className="display-heading mt-2 text-3xl font-bold text-[#0A0A0A] sm:text-4xl lg:text-5xl"
            style={{ textWrap: 'balance' }}
          >
            {isWaitlistMode ? t.register.waitlistHeading : t.register.heading}
          </h2>
          <p className="mt-3 text-sm font-bold text-[#1A1A1A] tabular-nums sm:text-base">
            {liveSummaryLine}
          </p>

          <div className="mt-6">
            <DigitalClassClock
              targetIso={EVENT_CONFIG.classStartsAt}
              labels={t.countdown}
              theme="light"
            />
          </div>
        </Reveal>

        {submittedName !== null ? (
          <div
            className="mt-8 rounded-[20px] border border-[#2A2A2A]/20 bg-[#FFFFFF] p-6 sm:p-10"
            role="status"
          >
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#E10600] text-[#FFFFFF]">
              <Check className="h-9 w-9" strokeWidth={3} />
            </div>

            <h3 className="mt-6 text-2xl font-bold text-[#0A0A0A] sm:text-3xl">
              {submittedWaitlist
                ? `${t.register.success.waitlistTitlePrefix} ${submittedName}!`
                : `${t.register.success.titlePrefix} ${submittedName}!`}
            </h3>
            <p className="mt-2 text-base text-[#2A2A2A]">
              {submittedWaitlist
                ? t.register.success.waitlistSubtitle
                : t.register.success.subtitle}
            </p>

            <div className="mt-6 rounded-xl border border-[#2A2A2A]/15 bg-[#0A0A0A]/[0.03] p-4">
              <p className="text-xs font-bold tracking-wider text-[#2A2A2A]">
                {t.register.success.selectedSummaryLabel}
              </p>
              <p className="mt-1 text-sm font-bold text-[#0A0A0A] tabular-nums">
                {liveSummaryLine}
              </p>
            </div>

            <div className="mt-6 border-t border-[#2A2A2A]/15 pt-6">
              <p className="text-sm font-bold text-[#0A0A0A]">
                {t.register.success.stepsTitle}
              </p>
              <ul className="mt-3 space-y-2.5 text-sm text-[#1A1A1A] sm:text-base">
                {t.register.success.steps.map((step) => (
                  <li key={step} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#E10600]" />
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8">
              <a
                href={EVENT_CONFIG.links.telegramChannel}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-xl bg-[#E10600] px-6 py-3.5 text-base font-bold text-[#FFFFFF] transition-colors hover:bg-[#c50500]"
              >
                <span>{t.register.success.joinTelegram}</span>
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            noValidate
            className="mt-8 space-y-6 rounded-[20px] border border-[#2A2A2A]/20 bg-[#FFFFFF] p-6 sm:p-8"
          >
            {/* Class selector (Radio) */}
            <fieldset>
              <legend className="text-sm font-bold text-[#0A0A0A]">
                {t.register.fields.classChoice}
              </legend>
              <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {(['entry', 'breakthrough'] as ClassId[]).map((classId) => {
                  const summary =
                    classId === 'entry' ? entrySummary : breakthroughSummary;
                  const checked = selectedClass === classId;
                  const title =
                    classId === 'entry'
                      ? t.register.fields.entryOptionTitle
                      : t.register.fields.breakthroughOptionTitle;
                  const priceLabel = summary.activeTier
                    ? `$${summary.activeTier.priceUsd.toLocaleString('en-US')}`
                    : t.common.soldOut;

                  return (
                    <label
                      key={classId}
                      className={`flex cursor-pointer flex-col justify-between rounded-xl border p-4 transition-colors ${
                        checked
                          ? 'border-[#E10600] bg-[#E10600]/[0.05]'
                          : 'border-[#2A2A2A]/25 bg-[#FFFFFF] hover:border-[#0A0A0A]'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <input
                          type="radio"
                          name="classId"
                          value={classId}
                          checked={checked}
                          onChange={() => onChangeClass(classId)}
                          className="mt-1 h-4 w-4 accent-[#E10600]"
                        />
                        <div>
                          <span className="block text-sm font-bold text-[#0A0A0A]">
                            {title}
                          </span>
                          <span className="mt-1 block text-xs font-bold text-[#E10600] tabular-nums">
                            {priceLabel} ·{' '}
                            {summary.isSoldOut
                              ? t.common.waitlist
                              : `${summary.activeTierRemaining} ${t.common.seatsLeft}`}
                          </span>
                        </div>
                      </div>
                    </label>
                  );
                })}
              </div>
            </fieldset>

            {/* Full Name */}
            <div>
              <label
                htmlFor="reg-full-name"
                className="block text-sm font-bold text-[#0A0A0A]"
              >
                {t.register.fields.fullName} <span className="text-[#E10600]">*</span>
              </label>
              <input
                id="reg-full-name"
                name="fullName"
                type="text"
                required
                value={form.fullName}
                onChange={(e) => {
                  setForm({ ...form, fullName: e.target.value });
                  if (errors.fullName) setErrors({ ...errors, fullName: undefined });
                }}
                placeholder={t.register.fields.fullNamePlaceholder}
                aria-invalid={Boolean(errors.fullName)}
                className="mt-2 block w-full rounded-xl border border-[#2A2A2A]/30 bg-[#FFFFFF] px-4 py-3 text-base text-[#0A0A0A] placeholder:text-[#8A8A8A]"
              />
              {errors.fullName && (
                <p className="mt-1.5 text-xs font-bold text-[#E10600]" role="alert">
                  {errors.fullName}
                </p>
              )}
            </div>

            {/* Phone (+855 prefix) & Telegram */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="reg-phone"
                  className="block text-sm font-bold text-[#0A0A0A]"
                >
                  {t.register.fields.phone} <span className="text-[#E10600]">*</span>
                </label>
                <div className="mt-2 flex overflow-hidden rounded-xl border border-[#2A2A2A]/30 bg-[#FFFFFF] focus-within:ring-2 focus-within:ring-[#E10600]">
                  <span className="flex shrink-0 items-center border-r border-[#2A2A2A]/20 bg-[#0A0A0A]/[0.04] px-3.5 text-sm font-bold text-[#0A0A0A] tabular-nums">
                    +855
                  </span>
                  <input
                    id="reg-phone"
                    name="phone"
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) => {
                      setForm({ ...form, phone: e.target.value });
                      if (errors.phone) setErrors({ ...errors, phone: undefined });
                    }}
                    placeholder={t.register.fields.phonePlaceholder}
                    aria-invalid={Boolean(errors.phone)}
                    className="w-full px-3.5 py-3 text-base text-[#0A0A0A] placeholder:text-[#8A8A8A] focus:outline-none"
                  />
                </div>
                {errors.phone && (
                  <p className="mt-1.5 text-xs font-bold text-[#E10600]" role="alert">
                    {errors.phone}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="reg-telegram"
                  className="block text-sm font-bold text-[#0A0A0A]"
                >
                  {t.register.fields.telegram} <span className="text-[#E10600]">*</span>
                </label>
                <input
                  id="reg-telegram"
                  name="telegram"
                  type="text"
                  required
                  value={form.telegram}
                  onChange={(e) => {
                    setForm({ ...form, telegram: e.target.value });
                    if (errors.telegram) setErrors({ ...errors, telegram: undefined });
                  }}
                  placeholder={t.register.fields.telegramPlaceholder}
                  aria-invalid={Boolean(errors.telegram)}
                  className="mt-2 block w-full rounded-xl border border-[#2A2A2A]/30 bg-[#FFFFFF] px-4 py-3 text-base text-[#0A0A0A] placeholder:text-[#8A8A8A]"
                />
                {errors.telegram && (
                  <p className="mt-1.5 text-xs font-bold text-[#E10600]" role="alert">
                    {errors.telegram}
                  </p>
                )}
              </div>
            </div>

            {/* Email (optional) & Business Stage */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="reg-email"
                  className="block text-sm font-bold text-[#0A0A0A]"
                >
                  {t.register.fields.email}{' '}
                  <span className="text-xs font-medium text-[#2A2A2A]">
                    ({t.register.fields.optionalTag})
                  </span>
                </label>
                <input
                  id="reg-email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={(e) => {
                    setForm({ ...form, email: e.target.value });
                    if (errors.email) setErrors({ ...errors, email: undefined });
                  }}
                  placeholder={t.register.fields.emailPlaceholder}
                  aria-invalid={Boolean(errors.email)}
                  className="mt-2 block w-full rounded-xl border border-[#2A2A2A]/30 bg-[#FFFFFF] px-4 py-3 text-base text-[#0A0A0A] placeholder:text-[#8A8A8A]"
                />
                {errors.email && (
                  <p className="mt-1.5 text-xs font-bold text-[#E10600]" role="alert">
                    {errors.email}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="reg-stage"
                  className="block text-sm font-bold text-[#0A0A0A]"
                >
                  {t.register.fields.businessStage} <span className="text-[#E10600]">*</span>
                </label>
                <select
                  id="reg-stage"
                  name="businessStage"
                  required
                  value={form.businessStage}
                  onChange={(e) => {
                    setForm({ ...form, businessStage: e.target.value });
                    if (errors.businessStage)
                      setErrors({ ...errors, businessStage: undefined });
                  }}
                  aria-invalid={Boolean(errors.businessStage)}
                  className="mt-2 block w-full rounded-xl border border-[#2A2A2A]/30 bg-[#FFFFFF] px-4 py-3 text-base text-[#0A0A0A]"
                >
                  <option value="">{t.register.fields.businessStagePlaceholder}</option>
                  <option value="planning">
                    {t.register.fields.businessStages.planning}
                  </option>
                  <option value="own_business">
                    {t.register.fields.businessStages.ownBusiness}
                  </option>
                  <option value="own_retail">
                    {t.register.fields.businessStages.ownRetail}
                  </option>
                  <option value="want_franchise">
                    {t.register.fields.businessStages.wantFranchise}
                  </option>
                </select>
                {errors.businessStage && (
                  <p className="mt-1.5 text-xs font-bold text-[#E10600]" role="alert">
                    {errors.businessStage}
                  </p>
                )}
              </div>
            </div>

            {/* Preferred Language */}
            <fieldset>
              <legend className="text-sm font-bold text-[#0A0A0A]">
                {t.register.fields.preferredLanguage}
              </legend>
              <div className="mt-2 flex flex-wrap gap-3">
                {(['km', 'en', 'zh'] as Lang[]).map((code) => (
                  <label
                    key={code}
                    className={`inline-flex cursor-pointer items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-bold transition-colors ${
                      form.preferredLanguage === code
                        ? 'border-[#E10600] bg-[#E10600]/[0.06] text-[#0A0A0A]'
                        : 'border-[#2A2A2A]/25 text-[#2A2A2A]'
                    }`}
                  >
                    <input
                      type="radio"
                      name="preferredLanguage"
                      value={code}
                      checked={form.preferredLanguage === code}
                      onChange={() => setForm({ ...form, preferredLanguage: code })}
                      className="h-4 w-4 accent-[#E10600]"
                    />
                    <span>{t.register.fields.languages[code]}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            {/* Optional Goal textarea */}
            <div>
              <label
                htmlFor="reg-goal"
                className="block text-sm font-bold text-[#0A0A0A]"
              >
                {t.register.fields.goal}{' '}
                <span className="text-xs font-medium text-[#2A2A2A]">
                  ({t.register.fields.optionalTag})
                </span>
              </label>
              <textarea
                id="reg-goal"
                name="goal"
                rows={3}
                value={form.goal}
                onChange={(e) => setForm({ ...form, goal: e.target.value })}
                placeholder={t.register.fields.goalPlaceholder}
                className="mt-2 block w-full rounded-xl border border-[#2A2A2A]/30 bg-[#FFFFFF] px-4 py-3 text-base text-[#0A0A0A] placeholder:text-[#8A8A8A]"
              />
            </div>

            {/* Consent Checkbox */}
            <div>
              <label className="flex cursor-pointer items-start gap-3">
                <input
                  id="reg-consent"
                  type="checkbox"
                  checked={form.consent}
                  onChange={(e) => {
                    setForm({ ...form, consent: e.target.checked });
                    if (errors.consent) setErrors({ ...errors, consent: undefined });
                  }}
                  aria-invalid={Boolean(errors.consent)}
                  className="mt-1 h-4 w-4 shrink-0 accent-[#E10600]"
                />
                <span className="text-sm text-[#1A1A1A]">
                  {t.register.fields.consentPrefix}
                  <a
                    href="/terms"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigateLegal('/terms');
                    }}
                    className="font-bold text-[#0A0A0A] underline decoration-[#E10600]"
                  >
                    {t.register.fields.termsLink}
                  </a>
                  {t.register.fields.andWord}
                  <a
                    href="/privacy"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigateLegal('/privacy');
                    }}
                    className="font-bold text-[#0A0A0A] underline decoration-[#E10600]"
                  >
                    {t.register.fields.privacyLink}
                  </a>
                  .
                </span>
              </label>
              {errors.consent && (
                <p className="mt-1.5 text-xs font-bold text-[#E10600]" role="alert">
                  {errors.consent}
                </p>
              )}
            </div>

            {/* Hidden attribution fields */}
            <input type="hidden" name="selected_tier" value={activeTier ? activeTier.id : 'waitlist'} />
            <input type="hidden" name="price_shown" value={String(currentPrice)} />
            <input type="hidden" name="ui_language" value={lang} />
            <input type="hidden" name="utm_source" value={utm.utm_source} />
            <input type="hidden" name="utm_medium" value={utm.utm_medium} />
            <input type="hidden" name="utm_campaign" value={utm.utm_campaign} />
            <input type="hidden" name="utm_content" value={utm.utm_content} />
            <input type="hidden" name="referrer" value={utm.referrer} />

            {/* Honeypot field for spam protection */}
            <div className="sr-only" aria-hidden="true">
              <label htmlFor="reg-website">Website</label>
              <input
                id="reg-website"
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={form.honeypot}
                onChange={(e) => setForm({ ...form, honeypot: e.target.value })}
              />
            </div>

            <button
              type="submit"
              className="w-full rounded-xl bg-[#E10600] px-6 py-4 text-center text-base font-bold text-[#FFFFFF] transition-colors hover:bg-[#c50500] sm:text-lg"
            >
              {isWaitlistMode
                ? t.register.submitWaitlist
                : `${t.register.submitPrefix} — $${currentPrice.toLocaleString('en-US')}`}
            </button>

            <p className="text-center text-xs text-[#2A2A2A] sm:text-sm">
              {isWaitlistMode ? t.register.waitlistNote : t.register.noPaymentNote}
            </p>
          </form>
        )}
      </div>
    </section>
  );
};
