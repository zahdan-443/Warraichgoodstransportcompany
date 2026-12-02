export const CONSENT_STORAGE_KEY = 'wg_cookie_consent_v1';
export const OPEN_COOKIE_SETTINGS_EVENT = 'warraich:open-cookie-settings';

export type ConsentChoice = 'granted' | 'denied';

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function getStoredConsent(): ConsentChoice | null {
  if (typeof window === 'undefined') return null;
  try {
    const val = localStorage.getItem(CONSENT_STORAGE_KEY);
    if (val === 'granted' || val === 'denied') {
      return val;
    }
    return null;
  } catch {
    return null;
  }
}

export function applyConsentChoice(choice: ConsentChoice): void {
  if (typeof window === 'undefined') return;

  try {
    localStorage.setItem(CONSENT_STORAGE_KEY, choice);
  } catch {
    // Ignore storage access restriction errors
  }

  window.dataLayer = window.dataLayer || [];
  const gtagFn =
    typeof window.gtag === 'function'
      ? window.gtag
      : (...args: unknown[]) => {
          window.dataLayer?.push(args as unknown as Record<string, unknown>);
        };

  gtagFn('consent', 'update', {
    analytics_storage: choice,
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
    functionality_storage: 'granted',
    security_storage: 'granted',
  });

  window.dataLayer.push({
    event: 'cookie_consent_update',
    consent_analytics: choice,
  });
}

export function openCookieSettingsModal(): void {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new CustomEvent(OPEN_COOKIE_SETTINGS_EVENT));
}

export function trackPageView(pagePath: string, pageTitle: string): void {
  if (typeof window === 'undefined') return;
  if (getStoredConsent() !== 'granted') return;

  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: 'virtual_page_view',
    page_path: pagePath,
    page_title: pageTitle,
    page_location: window.location.href,
  });
}

export function trackEvent(
  eventName: string,
  params: Record<string, string | number | boolean> = {}
): void {
  if (typeof window === 'undefined') return;
  if (getStoredConsent() !== 'granted') return;

  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: eventName,
    ...params,
  });
}
