"use client";

import { m } from "framer-motion";
import { cn } from "@/lib/utils";

/** A short line of elephant footprints that "walk" in as the visitor reaches a section. */
export function FootprintTrail({ flip = false, className }: { flip?: boolean; className?: string }) {
  return (
    <div aria-hidden className={cn("relative z-10 flex h-0 items-center justify-center gap-5 sm:gap-9", className)}>
      {[0, 1, 2, 3, 4].map((i) => (
        <m.svg
          key={i}
          data-reveal
          viewBox="0 0 40 40"
          className={cn("size-6 text-clay/55 sm:size-7", i % 2 ? "translate-y-2" : "-translate-y-1")}
          style={{ rotate: flip ? -90 : 90 }}
          initial={{ opacity: 0, scale: 0.4 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: (flip ? 4 - i : i) * 0.18, duration: 0.3 }}
        >
          <ellipse cx="20" cy="23" rx="13" ry="14" fill="currentColor" />
          {[9, 16, 24, 31].map((x, t) => (
            <ellipse key={x} cx={x} cy={t === 1 || t === 2 ? 5 : 8} rx="3.2" ry="3.6" fill="currentColor" />
          ))}
        </m.svg>
      ))}
    </div>
  );
}
