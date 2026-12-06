declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
    gtag?: (...args: unknown[]) => void;
    plausible?: (event: string, options?: { props?: Record<string, unknown> }) => void;
  }
}

export function trackEvent(
  eventName:
    | 'whatsapp_click'
    | 'call_click'
    | 'estimator_change'
    | 'wizard_complete'
    | 'lead_submit'
    | 'language_change'
    | 'certificate_open',
  props: Record<string, unknown> = {}
): void {
  try {
    if (typeof window === 'undefined') return;
    if (window.gtag) {
      window.gtag('event', eventName, props);
    }
    if (window.plausible) {
      window.plausible(eventName, { props });
    }
    if (window.dataLayer) {
      window.dataLayer.push({ event: eventName, ...props });
    }
  } catch {
    // Non-blocking analytics
  }
}
