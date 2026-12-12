"use client";

import Script from "next/script";
import { useEffect } from "react";
import { GA_ID, trackCta } from "@/lib/analytics";

/** Loads GA4 and records CTA clicks, only when NEXT_PUBLIC_GA_ID is set. */
export function Analytics() {
  useEffect(() => {
    if (!GA_ID) return;
    const onClick = (e: MouseEvent) => {
      const el = (e.target as Element).closest<HTMLElement>("[data-cta]");
      if (el) trackCta(el.dataset.cta as "whatsapp" | "email", el.dataset.ctaLocation ?? "unknown");
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  if (!GA_ID) return null;
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="lazyOnload" />
      <Script id="ga4" strategy="lazyOnload">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_ID}');`}
      </Script>
    </>
  );
}
