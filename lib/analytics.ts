// Google Tag Manager container for this site. The GA4 tag itself is configured inside GTM.
export const GTM_ID = "GTM-PSPPJT9X";
export const CONSENT_KEY = "analytics-consent";

type DL = Record<string, unknown>;
declare global { interface Window { dataLayer?: DL[] } }

export const hasConsent = () => {
  try { return localStorage.getItem(CONSENT_KEY) === "granted"; } catch { return false; }
};

// Pushes an event for GTM to read. Does nothing unless the visitor accepted analytics.
export function track(event: string, params: DL = {}) {
  if (typeof window === "undefined" || !hasConsent()) return;
  (window.dataLayer ||= []).push({ event, ...params });
}
