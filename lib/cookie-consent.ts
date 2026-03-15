export const COOKIE_CONSENT_KEY = "smart_home_cookie_consent";

export type CookieConsentStatus = "accepted" | "rejected" | null;

export function getStoredConsent(): CookieConsentStatus {
  if (typeof window === "undefined") return null;
  try {
    const v = localStorage.getItem(COOKIE_CONSENT_KEY);
    if (v === "accepted" || v === "rejected") return v;
  } catch {
    // ignore
  }
  return null;
}

export function setStoredConsent(value: CookieConsentStatus) {
  if (typeof window === "undefined") return;
  try {
    if (value) {
      localStorage.setItem(COOKIE_CONSENT_KEY, value);
    } else {
      localStorage.removeItem(COOKIE_CONSENT_KEY);
    }
  } catch {
    // ignore
  }
}
