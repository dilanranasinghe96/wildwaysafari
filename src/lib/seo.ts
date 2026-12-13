import type { Metadata } from "next";
import logo from "@/assets/logo.png";
import { site } from "@/data/site";
import type { Faq, Park, SafariContent } from "@/types";

export const absoluteUrl = (path = "/") => `${site.url}${path === "/" ? "" : path}`;

interface PageMeta {
  title: string;
  description: string;
  path: string;
}

/** Title under 60 characters and description under 155: keep it that way when editing. */
export function pageMetadata({ title, description, path }: PageMeta): Metadata {
  const url = absoluteUrl(path);
  const images = [{ url: "/og/default-og.jpg", width: 1200, height: 630, alt: site.name }];
  return {
    title: { absolute: title },
    description,
    alternates: {
      canonical: url,
      // hreflang-ready: add "de": ".../de/..." etc. here when translations exist.
      languages: { en: url, "x-default": url },
    },
    openGraph: {
      title,
      description,
      url,
      siteName: site.name,
      type: "website",
      locale: "en_US",
      images,
    },
    twitter: { card: "summary_large_image", title, description, images: ["/og/default-og.jpg"] },
  };
}

export const businessId = `${site.url}/#business`;

export function businessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": ["TravelAgency", "LocalBusiness"],
    "@id": businessId,
    name: site.name,
    slogan: site.tagline,
    description: site.description,
    url: site.url,
    logo: absoluteUrl(logo.src),
    image: absoluteUrl("/og/default-og.jpg"),
    telephone: site.contact.phoneE164,
    email: site.contact.email,
    address: {
      "@type": "PostalAddress",
      addressLocality: site.location.city,
      addressRegion: site.location.region,
      addressCountry: site.location.countryCode,
    },
    areaServed: ["Dambulla", "Sigiriya", "Minneriya", "Kaudulla", "Habarana"],
    sameAs: [site.social.facebook, site.social.tripadvisor],
  };
}

export function tripJsonLd(park: Park, safari: SafariContent) {
  return {
    "@context": "https://schema.org",
    "@type": "TouristTrip",
    name: `${park.name} jeep safari`,
    description: safari.metaDescription,
    url: absoluteUrl(`/safaris/${park.slug}`),
    touristType: safari.goodFor,
    provider: { "@id": businessId },
    itinerary: {
      "@type": "TouristAttraction",
      name: park.name,
      address: { "@type": "PostalAddress", addressCountry: "LK" },
    },
  };
}

export function faqJsonLd(items: Faq[]) {
  // Unfinished [placeholder] answers are never published as structured data.
  const complete = items.filter((f) => !f.answer.includes("["));
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: complete.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
}

export function breadcrumbJsonLd(trail: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "/" }, ...trail].map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: absoluteUrl(c.path),
    })),
  };
}
