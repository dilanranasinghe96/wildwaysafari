import type { Park } from "@/types";

/**
 * VERIFY: bestMonths and seasonNote are placeholders. Elephant movements change with
 * rainfall and water levels, so confirm them from your own experience before launch.
 */
export const parks: Park[] = [
  {
    id: "minneriya",
    slug: "minneriya-national-park-safari",
    name: "Minneriya National Park",
    shortName: "Minneriya",
    tagline: "Wide lakeshore grasslands",
    summary:
      "An ancient reservoir ringed by grassland. When the water drops, wild elephant herds often come to graze along the shore.",
    image: "/images/parks/minneriya.jpg",
    imageAlt: "TODO: real photo of elephants beside Minneriya tank",
    bestMonths: [6, 7, 8, 9],
    seasonNote: "Usually best in the dry months (verify)",
  },
  {
    id: "kaudulla",
    slug: "kaudulla-national-park-safari",
    name: "Kaudulla National Park",
    shortName: "Kaudulla",
    tagline: "Lake, forest edge and birdlife",
    summary:
      "A reservoir park north of Minneriya with open banks and scrub forest. A good choice when the herds have moved this way.",
    image: "/images/parks/kaudulla.jpg",
    imageAlt: "TODO: real photo of a jeep near Kaudulla tank",
    bestMonths: [9, 10, 11, 12],
    seasonNote: "Often favoured late in the year (verify)",
  },
  {
    id: "hurulu",
    slug: "hurulu-eco-park-safari",
    name: "Hurulu Eco Park",
    shortName: "Hurulu",
    tagline: "Dry-zone forest close to Dambulla",
    summary:
      "Part of the Hurulu forest reserve, with scrub, grass clearings and elephant trails. Handy when you are short on time.",
    image: "/images/parks/hurulu.jpg",
    imageAlt: "TODO: real photo of an elephant in Hurulu Eco Park scrub",
    bestMonths: [11, 12, 1, 2, 3, 4],
    seasonNote: "Often favoured in the wetter months (verify)",
  },
];

export const getParkById = (id: string) => parks.find((p) => p.id === id);
export const getParkBySlug = (slug: string) => parks.find((p) => p.slug === slug);
