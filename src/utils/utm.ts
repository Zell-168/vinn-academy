export interface UtmParams {
  utm_source: string;
  utm_medium: string;
  utm_campaign: string;
  utm_content: string;
  referrer: string;
}

const UTM_STORAGE_KEY = 'vinn_klture_utm_v1';

const EMPTY_UTM: UtmParams = {
  utm_source: '',
  utm_medium: '',
  utm_campaign: '',
  utm_content: '',
  referrer: '',
};

export function captureAndGetUtmParams(): UtmParams {
  if (typeof window === 'undefined') {
    return EMPTY_UTM;
  }

  let stored: Partial<UtmParams> = {};
  try {
    const raw = window.sessionStorage.getItem(UTM_STORAGE_KEY);
    if (raw) {
      stored = JSON.parse(raw) as Partial<UtmParams>;
    }
  } catch {
    // Ignore storage errors in restricted contexts
  }

  const search = new URLSearchParams(window.location.search);
  const urlSource = search.get('utm_source') || '';
  const urlMedium = search.get('utm_medium') || '';
  const urlCampaign = search.get('utm_campaign') || '';
  const urlContent = search.get('utm_content') || '';
  const docReferrer = typeof document !== 'undefined' ? document.referrer || '' : '';

  const merged: UtmParams = {
    utm_source: urlSource || stored.utm_source || '',
    utm_medium: urlMedium || stored.utm_medium || '',
    utm_campaign: urlCampaign || stored.utm_campaign || '',
    utm_content: urlContent || stored.utm_content || '',
    referrer: stored.referrer || docReferrer || '',
  };

  try {
    window.sessionStorage.setItem(UTM_STORAGE_KEY, JSON.stringify(merged));
  } catch {
    // Ignore storage errors in restricted contexts
  }

  return merged;
}
