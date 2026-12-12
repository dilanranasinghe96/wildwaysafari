export type ParkId = "minneriya" | "kaudulla" | "hurulu";

export interface Park {
  id: ParkId;
  slug: string;
  name: string;
  shortName: string;
  tagline: string;
  summary: string;
  image: string;
  imageAlt: string;
  /** Months 1-12 shown on the season bar. Placeholder until verified. */
  bestMonths: number[];
  seasonNote: string;
}

export interface SafariContent {
  parkId: ParkId;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  intro: string;
  sections: { heading: string; body: string }[];
  highlights: string[];
  goodFor: string[];
  faqs: Faq[];
}

export interface Faq {
  question: string;
  answer: string;
}

export interface Review {
  author: string;
  date: string;
  title: string;
  /** Only verbatim words from the real review. Leave undefined if unsure. */
  excerpt?: string;
  rating: 1 | 2 | 3 | 4 | 5;
}

export interface GalleryItem {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface Package {
  name: string;
  summary: string;
  price: string;
  duration: string;
  inclusions: string[];
  featured?: boolean;
}

export interface Combo {
  name: string;
  summary: string;
  stops: string[];
  price: string;
}
