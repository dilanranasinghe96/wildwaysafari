/**
 * Background images used behind sections. To use your own photography, replace the file in
 * /public/images/backgrounds (same name, landscape, about 2400 px wide) or change the path here.
 */
export const backgrounds = {
  hero: "/images/backgrounds/hero.jpg",
  dusk: "/images/backgrounds/dusk.jpg",
  morning: "/images/backgrounds/morning.jpg",
  lake: "/images/backgrounds/lake.jpg",
  savanna: "/images/backgrounds/savanna.jpg",
  sigiriya: "/images/backgrounds/sigiriya.jpg",
  forest: "/images/backgrounds/forest.jpg",
  night: "/images/backgrounds/night.jpg",
  sunsetJeep: "/images/backgrounds/sunset-jeep.jpg",
} as const;

export type BackgroundName = keyof typeof backgrounds;

export const parkBackgrounds = {
  minneriya: "lake",
  kaudulla: "dusk",
  hurulu: "forest",
} as const satisfies Record<string, BackgroundName>;
