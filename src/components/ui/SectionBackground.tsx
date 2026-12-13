import Image from "next/image";
import { backgrounds, type BackgroundName } from "@/data/backgrounds";
import { cn } from "@/lib/utils";

/*
 * The tint keeps text readable. The short fades at the top and bottom join neighbouring
 * sections without a hard line.
 */
const tones = {
  /** dark text on top */
  light: { tint: "bg-straw/60", edge: "from-straw" },
  /** light text on top */
  dark: { tint: "bg-canopy-deep/58", edge: "from-canopy-deep" },
};

/**
 * Picture behind a section; the parent needs `relative isolate`. The picture is one screen
 * tall and sticks while the section scrolls, so it is never stretched on long sections.
 */
export function SectionBackground({
  name,
  tone,
  priority = false,
}: {
  name: BackgroundName;
  tone: keyof typeof tones;
  priority?: boolean;
}) {
  const t = tones[tone];
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-clip">
      <div className="sticky top-0 h-lvh max-h-full">
        <Image
          src={backgrounds[name]}
          alt=""
          fill
          priority={priority}
          sizes="(max-aspect-ratio: 1/1) 150vh, 100vw"
          className="object-cover object-bottom"
        />
      </div>
      <div className={cn("absolute inset-0", t.tint)} />
      <div className={cn("absolute inset-x-0 top-0 h-28 bg-linear-to-b to-transparent", t.edge)} />
      <div className={cn("absolute inset-x-0 bottom-0 h-28 bg-linear-to-t to-transparent", t.edge)} />
    </div>
  );
}
