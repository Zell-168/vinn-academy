declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
    _fbq?: unknown;
    ttq?: {
      track?: (event: string, data?: Record<string, unknown>) => void;
      page?: () => void;
      load?: (id: string) => void;
    };
  }
}

let pixelsInitialized = false;

export function initTrackingPixels(): void {
  if (typeof window === 'undefined' || pixelsInitialized) return;
  pixelsInitialized = true;

  const metaPixelId = import.meta.env.VITE_META_PIXEL_ID as string | undefined;
  const tiktokPixelId = import.meta.env.VITE_TIKTOK_PIXEL_ID as string | undefined;

  // Meta Pixel placeholder slot (activates when VITE_META_PIXEL_ID is configured)
  if (metaPixelId && metaPixelId.trim().length > 0 && !window.fbq) {
    type FbqFn = ((...args: unknown[]) => void) & { queue?: unknown[][] };
    const fbqFn: FbqFn = (...args: unknown[]) => {
      fbqFn.queue = fbqFn.queue || [];
      fbqFn.queue.push(args);
    };
    window.fbq = fbqFn;
    window._fbq = fbqFn;

    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://connect.facebook.net/en_US/fbevents.js';
    document.head.appendChild(script);

    window.fbq('init', metaPixelId.trim());
    window.fbq('track', 'PageView');
  }

  // TikTok Pixel placeholder slot (activates when VITE_TIKTOK_PIXEL_ID is configured)
  if (tiktokPixelId && tiktokPixelId.trim().length > 0 && !window.ttq) {
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://analytics.tiktok.com/i18n/pixel/events.js?sdkid=${encodeURIComponent(
      tiktokPixelId.trim()
    )}&lib=ttq`;
    document.head.appendChild(script);
  }
}

export function trackLeadEvent(payload: {
  classId: string;
  tierId: string;
  priceUsd: number;
  language: string;
  waitlist: boolean;
}): void {
  if (typeof window === 'undefined') return;

  try {
    if (typeof window.fbq === 'function') {
      window.fbq('track', 'Lead', {
        content_name: payload.classId,
        content_category: payload.tierId,
        value: payload.priceUsd,
        currency: 'USD',
        language: payload.language,
        waitlist: payload.waitlist,
      });
    }
  } catch {
    // Ignore pixel errors
  }

  try {
    if (window.ttq && typeof window.ttq.track === 'function') {
      window.ttq.track('Lead', {
        content_name: payload.classId,
        value: payload.priceUsd,
        currency: 'USD',
      });
    }
  } catch {
    // Ignore pixel errors
  }
}
