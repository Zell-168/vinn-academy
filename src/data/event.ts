export type Lang = 'en' | 'km' | 'zh';
export type ClassId = 'entry' | 'breakthrough';
export type TierNameKey = 'earlyBird' | 'risingTier' | 'finalCall';
export type TierStatus = 'active' | 'sold_out' | 'expired' | 'next' | 'locked';

export interface PricingTier {
  id: string;
  nameKey: TierNameKey;
  priceUsd: number;
  seatsTotal: number;
  seatsSold: number;
  closesAt: string;
}

export interface ClassProduct {
  id: ClassId;
  totalSeats: number;
  tiers: PricingTier[];
}

export interface ScheduleDayConfig {
  id: string;
  dayNumber: string;
  timeSlot: string;
}

export interface CoachingModuleConfig {
  id: string;
  number: string;
  durationMinutes: number;
}

export interface AgendaSlotConfig {
  id: string;
  time: string;
  isBreak?: boolean;
}

export interface BonusConfig {
  id: string;
  imageUrl?: string;
  value?: string;
}

export interface StudentResult {
  id: string;
  photoUrl?: string;
  name: string;
  business: string;
  quote: string;
  result: string;
}

// Fixed Cambodia (ICT, UTC+7) target timestamps so all countdowns stay
// 100% synced to real wall-clock time across refreshes and devices.
const CLASS_STARTS_AT = '2027-01-16T09:00:00+07:00';
const EARLY_BIRD_CLOSES_AT = '2026-12-13T23:59:59+07:00';
const RISING_TIER_CLOSES_AT = '2026-12-23T23:59:59+07:00';
const FINAL_CALL_CLOSES_AT = '2027-01-15T23:59:59+07:00';

export const EVENT_CONFIG = {
  brand: {
    left: 'VINN',
    separator: 'x',
    right: 'KLTURE.ACADEMY',
    full: 'VINN x KLTURE.ACADEMY',
  },
  classStartsAt: CLASS_STARTS_AT,
  dates: '[[EVENT_DATES]]',
  venue: '[[VENUE, Phnom Penh]]',
  venueShort: '[[VENUE]]',
  verificationDate: '[[VERIFICATION_DATE]]',
  paymentDeadlineHours: '[[48 hours]]',
  links: {
    vinnFacebook: '[[VINN_FB_URL]]',
    vinnTikTok: '[[VINN_TIKTOK_URL]]',
    telegramChannel: '[[TELEGRAM_CHANNEL_URL]]',
  },
  vinnPortraitUrl: '/assets/aistudio/image_f2437c4b.png',
  kltureLogoUrl: '/assets/aistudio/image_5c264c1a.png',
  contact: {
    email: 'zell@klture.media',
    telegramLabel: '(+855) 17686682 + Telegram',
    telegramTel: '+85517686682',
    whatsappLabel: '(+855) 10686682 + Whatsapp',
    whatsappHref: 'https://wa.me/85510686682',
  },
  classes: {
    entry: {
      id: 'entry',
      totalSeats: 100,
      tiers: [
        {
          id: 'entry-early-bird',
          nameKey: 'earlyBird',
          priceUsd: 580,
          seatsTotal: 70,
          seatsSold: 63,
          closesAt: EARLY_BIRD_CLOSES_AT,
        },
        {
          id: 'entry-rising-tier',
          nameKey: 'risingTier',
          priceUsd: 780,
          seatsTotal: 15,
          seatsSold: 0,
          closesAt: RISING_TIER_CLOSES_AT,
        },
        {
          id: 'entry-final-call',
          nameKey: 'finalCall',
          priceUsd: 1180,
          seatsTotal: 15,
          seatsSold: 0,
          closesAt: FINAL_CALL_CLOSES_AT,
        },
      ],
    } as ClassProduct,
    breakthrough: {
      id: 'breakthrough',
      totalSeats: 30,
      tiers: [
        {
          id: 'breakthrough-early-bird',
          nameKey: 'earlyBird',
          priceUsd: 780,
          seatsTotal: 20,
          seatsSold: 14,
          closesAt: EARLY_BIRD_CLOSES_AT,
        },
        {
          id: 'breakthrough-final-call',
          nameKey: 'finalCall',
          priceUsd: 1180,
          seatsTotal: 10,
          seatsSold: 0,
          closesAt: FINAL_CALL_CLOSES_AT,
        },
      ],
    } as ClassProduct,
  },
  scheduleDays: [
    {
      id: 'day1',
      dayNumber: '01',
      timeSlot: '[[09:00–17:00]]',
    },
    {
      id: 'day2',
      dayNumber: '02',
      timeSlot: '[[09:00–17:00]]',
    },
    {
      id: 'day3',
      dayNumber: '03',
      timeSlot: '[[09:00–17:00]]',
    },
  ] as ScheduleDayConfig[],
  coachingModules: [
    { id: 'mod1', number: '01', durationMinutes: 60 },
    { id: 'mod2', number: '02', durationMinutes: 75 },
    { id: 'mod3', number: '03', durationMinutes: 60 },
    { id: 'mod4', number: '04', durationMinutes: 45 },
    { id: 'mod5', number: '05', durationMinutes: 60 },
    { id: 'mod6', number: '06', durationMinutes: 30 },
    { id: 'mod7', number: '07', durationMinutes: 30 },
  ] as CoachingModuleConfig[],
  agendaSlots: [
    { id: 'slot1', time: '09:00–09:30' },
    { id: 'slot2', time: '09:30–10:30' },
    { id: 'slot3', time: '10:30–11:30' },
    { id: 'slot4', time: '11:30–12:00' },
    { id: 'slot5', time: '12:00–01:00', isBreak: true },
    { id: 'slot6', time: '01:00–02:00' },
    { id: 'slot7', time: '02:00–03:00' },
    { id: 'slot8', time: '03:00–04:00' },
    { id: 'slot9', time: '04:00–04:30' },
    { id: 'slot10', time: '04:30–05:00' },
  ] as AgendaSlotConfig[],
  bonuses: [
    {
      id: 'bonus1',
      imageUrl: '/assets/aistudio/image_8bdee410.png',
      // Optional value field — renders only when populated
      value: undefined,
    },
    {
      id: 'bonus2',
      imageUrl: '/assets/aistudio/image_9e69ded6.png',
      // Optional value field — renders only when populated
      value: undefined,
    },
  ] as BonusConfig[],
  // Keep empty for launch; StudentResults component stays hidden while empty
  studentResults: [] as StudentResult[],
};

/**
 * Reusable tier logic:
 * active tier = first tier, in order, where seats_sold < seats_total AND now < closes_at
 */
export function getActiveTier(tiers: PricingTier[], now: Date = new Date()): PricingTier | null {
  const nowTime = now.getTime();
  for (const tier of tiers) {
    const closesTime = new Date(tier.closesAt).getTime();
    if (tier.seatsSold < tier.seatsTotal && nowTime < closesTime) {
      return tier;
    }
  }
  return null;
}

export function getTierStatus(
  tiers: PricingTier[],
  index: number,
  now: Date = new Date()
): TierStatus {
  const tier = tiers[index];
  if (!tier) return 'locked';

  const nowTime = now.getTime();
  const closesTime = new Date(tier.closesAt).getTime();

  if (tier.seatsSold >= tier.seatsTotal) {
    return 'sold_out';
  }
  if (nowTime >= closesTime) {
    return 'expired';
  }

  const activeTier = getActiveTier(tiers, now);
  if (!activeTier) {
    return 'expired';
  }

  if (activeTier.id === tier.id) {
    return 'active';
  }

  const activeIndex = tiers.findIndex((t) => t.id === activeTier.id);
  if (index === activeIndex + 1) {
    return 'next';
  }

  return 'locked';
}

export function getNextTier(
  tiers: PricingTier[],
  activeTier: PricingTier | null
): PricingTier | null {
  if (!activeTier) return null;
  const idx = tiers.findIndex((t) => t.id === activeTier.id);
  if (idx === -1 || idx + 1 >= tiers.length) return null;
  return tiers[idx + 1];
}

export interface ClassSeatSummary {
  totalSeats: number;
  totalSold: number;
  totalRemaining: number;
  activeTier: PricingTier | null;
  activeTierRemaining: number;
  nextTier: PricingTier | null;
  isSoldOut: boolean;
}

export function getClassSeatSummary(
  classProduct: ClassProduct,
  now: Date = new Date()
): ClassSeatSummary {
  const activeTier = getActiveTier(classProduct.tiers, now);
  const nextTier = getNextTier(classProduct.tiers, activeTier);
  const totalSeats = classProduct.tiers.reduce((sum, t) => sum + t.seatsTotal, 0);
  const totalSold = classProduct.tiers.reduce((sum, t) => sum + Math.min(t.seatsSold, t.seatsTotal), 0);
  const totalRemaining = Math.max(0, totalSeats - totalSold);
  const activeTierRemaining = activeTier
    ? Math.max(0, activeTier.seatsTotal - activeTier.seatsSold)
    : 0;

  return {
    totalSeats,
    totalSold,
    totalRemaining,
    activeTier,
    activeTierRemaining,
    nextTier,
    isSoldOut: activeTier === null,
  };
}
