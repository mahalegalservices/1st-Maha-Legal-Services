import { BUSINESS_CONFIG } from '../config/business';

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

/**
 * Fires custom events to Google Analytics 4 & Google Ads if configured.
 * Logs cleanly in console for verification.
 */
export function trackEvent(
  eventName: 'whatsapp_click' | 'phone_click' | 'enquiry_form_submit' | 'service_page_view',
  params?: Record<string, unknown>
) {
  const payload = {
    ...params,
    timestamp: new Date().toISOString(),
    page_path: window.location.pathname,
  };

  // Log for local diagnostics
  if (import.meta.env.DEV) {
    console.debug(`[Analytics Event: ${eventName}]`, payload);
  }

  // GA4 dispatch
  if (typeof window !== 'undefined' && typeof window.gtag === 'function' && BUSINESS_CONFIG.analytics.gaMeasurementId) {
    window.gtag('event', eventName, payload);
  }

  // Google Ads conversion tracking trigger (if configured)
  if (typeof window !== 'undefined' && typeof window.gtag === 'function' && BUSINESS_CONFIG.analytics.googleAdsId) {
    if (eventName === 'enquiry_form_submit') {
      window.gtag('event', 'conversion', {
        send_to: `${BUSINESS_CONFIG.analytics.googleAdsId}/enquiry_submission`,
        ...payload
      });
    }
  }
}
