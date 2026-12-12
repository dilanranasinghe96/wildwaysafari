export const GA_ID = process.env.NEXT_PUBLIC_GA_ID ?? "";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

/** No-op unless NEXT_PUBLIC_GA_ID is set and gtag has loaded. */
export function trackCta(channel: "whatsapp" | "email", location: string) {
  if (!GA_ID || typeof window === "undefined") return;
  window.gtag?.("event", "cta_click", { channel, location });
}
