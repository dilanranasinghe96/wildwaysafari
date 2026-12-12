import type { Metadata } from "next";
import { ButtonLink, WhatsAppButton } from "@/components/ui/Button";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <section className="flex min-h-svh flex-col items-center justify-center bg-canopy px-6 py-24 text-center text-straw">
      <svg viewBox="0 0 320 120" aria-hidden className="w-full max-w-md overflow-hidden text-mist">
        <circle cx="250" cy="34" r="20" className="fill-amber" />
        <path d="M0 104q80-14 160 0t160-4v20H0Z" className="fill-canopy-deep" />
        <g className="lost-elephant" style={{ "--rest": "90px" } as React.CSSProperties}>
          <g transform="translate(0 30)" fill="currentColor">
            <g className="bob">
              <rect x="26" y="46" width="13" height="32" rx="4" className="leg leg-alt" />
              <rect x="78" y="46" width="13" height="32" rx="4" className="leg" />
              <path d="M18 40C16 18 40 8 62 11c14 1 22 5 27 11 7-10 21-9 27 1 5 8 3 17 1 23 0 10 2 18 8 21 2 3-1 5-4 4-11-3-14-15-16-24-4 2-9 2-13 0l-3 9-30 3-37-2c-3-5-4-11-4-17Z" />
              <rect x="38" y="48" width="14" height="30" rx="4" className="leg" />
              <rect x="68" y="48" width="14" height="30" rx="4" className="leg leg-alt" />
              <circle cx="108" cy="28" r="2" className="fill-canopy" />
            </g>
          </g>
        </g>
      </svg>
      <h1 className="mt-8 text-4xl font-semibold sm:text-5xl">This trail leads nowhere</h1>
      <p className="mt-3 max-w-md text-mist">
        Error 404: the page you wanted has wandered off. Head back to the main track.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <ButtonLink href="/">Back to the home page</ButtonLink>
        <WhatsAppButton topic="help finding something on your website" location="404" variant="outlineLight" />
      </div>
    </section>
  );
}
