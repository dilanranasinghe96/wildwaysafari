export const GA_ID = process.env.NEXT_PUBLIC_GA_ID ?? "";
export const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID ?? "";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

/** No-op unless GTM or GA is configured. */
export function trackCta(channel: "whatsapp" | "email", location: string) {
  if (typeof window === "undefined") return;
  if (GTM_ID) {
    (window.dataLayer ??= []).push({ event: "cta_click", channel, location });
  } else if (GA_ID) {
    window.gtag?.("event", "cta_click", { channel, location });
  }
}