import type { GalleryItem } from "@/types";

/** Replace the files in /public/images with real photos, then rewrite each alt text. */
export const gallery: GalleryItem[] = [
  { src: "/images/elephants/herd.jpg", alt: "Elephant in green grass", width: 2400, height: 1371 },
  { src: "/images/jeep/jeep-guests.jpg", alt: "Safari jeep out on a jungle track", width: 2400, height: 1594 },
  { src: "/images/gallery/calf.jpg", alt: "Mother elephant with her calf", width: 2400, height: 1626 },
  { src: "/images/gallery/lake-sunset.jpg", alt: "Lake at sunset with trees reflected", width: 2400, height: 1597 },
  { src: "/images/gallery/birds.jpg", alt: "Flock of birds at sunset", width: 2400, height: 1600 },
  { src: "/images/gallery/track.jpg", alt: "Elephant near a safari vehicle", width: 2400, height: 1600 },
  { src: "/images/elephants/tusker.jpg", alt: "Elephant walking on a dirt road", width: 2400, height: 1600 },
  { src: "/images/gallery/sigiriya.jpg", alt: "Sigiriya rock fortress above the forest", width: 2400, height: 1800 },
];
