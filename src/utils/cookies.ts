type CookiePreferences = {
  necessary: true;
  analytics: boolean;
  personalization: boolean;
};

const STORAGE_KEY = "exospace-cookie-preferences";

const defaultPreferences: CookiePreferences = {
  necessary: true,
  analytics: false,
  personalization: false,
};

export function readStoredPreferences(): CookiePreferences | null {
  try {
    const value = window.localStorage.getItem(STORAGE_KEY);

    if (!value) {
      return null;
    }

    return JSON.parse(value) as CookiePreferences;
  } catch {
    return null;
  }
}

export function savePreferences(preferences: CookiePreferences): void {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(preferences));

  // TODO: When analytics are implemented, call the appropriate tracking
  // initialization based on preferences.analytics and preferences.personalization
  // Example: window.gtag('consent', 'update', { analytics_storage: preferences.analytics ? 'granted' : 'denied' })
}

export function getDefaultPreferences(): CookiePreferences {
  return { ...defaultPreferences };
}

/**
 * Utility function to check cookie consent status.
 * Can be used before initializing analytics or other tracking scripts.
 * Returns null if no consent decision has been made yet.
 */
export function getCookiePreferences(): CookiePreferences | null {
  return readStoredPreferences();
}

/**
 * Check if analytics cookies are allowed.
 * Use this before initializing any analytics tracking.
 */
export function hasAnalyticsConsent(): boolean {
  const prefs = readStoredPreferences();
  return prefs?.analytics ?? false;
}