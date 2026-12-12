/**
 * Single source of truth for business details.
 * Change a number, email or link here and the whole site updates.
 */
export const site = {
  name: "WildWay Safari",
  tagline: "Discover the Wild.",
  description:
    "Private and shared jeep safaris from Dambulla to see wild Asian elephants at Minneriya, Kaudulla and Hurulu Eco Park.",
  url: (
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000")
  ).replace(/\/$/, ""),
  locale: "en",
  location: {
    city: "Dambulla",
    region: "Central Province",
    country: "Sri Lanka",
    countryCode: "LK",
  },
  contact: {
    phoneDisplay: "+94 72 250 1357",
    phoneE164: "+94722501357",
    whatsappNumber: "94722501357",
    email: "safariwildway@gmail.com",
  },
  social: {
    facebook: "https://www.facebook.com/61595260206715/",
    tripadvisor:
      "https://www.tripadvisor.com/Attraction_Review-g304133-d34741773-Reviews-WildWay_Safari-Dambulla_Central_Province.html",
  },
  tripadvisor: {
    rating: 5.0,
    reviewCount: 2,
    rank: 32,
    rankTotal: 98,
    category: "Outdoor Activities in Dambulla",
    /** Update whenever you change the numbers above. */
    checked: "December 2026",
  },
  parkCount: 3,
} as const;

export const navLinks = [
  { href: "/safaris", label: "Safaris" },
  { href: "/about", label: "About" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
] as const;
