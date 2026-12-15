import type { Metadata, Viewport } from "next";
import { Fraunces, Manrope } from "next/font/google";
import logo from "@/assets/logo.png";
import { Preloader } from "@/components/animations/Preloader";
import { Analytics } from "@/components/layout/Analytics";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { JsonLd } from "@/components/seo/JsonLd";
import { site } from "@/data/site";
import { preloaderScript } from "@/lib/preloader";
import { businessJsonLd } from "@/lib/seo";
import { SmoothScrollProvider } from "@/providers/SmoothScrollProvider";
import "./globals.css";

const fraunces = Fraunces({ subsets: ["latin"], variable: "--font-fraunces", display: "swap" });
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} | ${site.tagline}`, template: `%s | ${site.name}` },
  description: site.description,
  applicationName: site.name,
  icons: {
    icon: [{ url: logo.src, sizes: "any" }],
    apple: "/apple-touch-icon.png",
  },
  formatDetection: { telephone: false },
    verification: { google: "DIaGrvWe8PrAVyvaRTms3Lje4e_f--oTOaUirs6XBo0" },
};

export const viewport: Viewport = { themeColor: "#0e2a24" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang={site.locale}
      className={`${fraunces.variable} ${manrope.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: preloaderScript }} />
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
      </head>
      <body>
        <a
          href="#main"
          className="sr-only z-[110] rounded-full bg-amber px-5 py-3 font-bold text-canopy focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Skip to content
        </a>
        <JsonLd data={businessJsonLd()} />
        <Preloader />
        <SmoothScrollProvider>
          <Navbar />
          <main id="main" tabIndex={-1}>
            {children}
          </main>
          <Footer />
          <FloatingWhatsApp />
        </SmoothScrollProvider>
        <Analytics />
      </body>
    </html>
  );
}
