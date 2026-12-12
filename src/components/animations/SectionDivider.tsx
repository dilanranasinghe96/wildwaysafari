"use client";

import { m } from "framer-motion";
import { cn } from "@/lib/utils";

const shapes = {
  hills: {
    fill: "M0 90V52C160 18 300 30 450 50S720 78 900 40s380-30 540 6v44Z",
    line: "M0 44C160 10 300 22 450 42S720 70 900 32s380-30 540 6",
  },
  grass: {
    fill:
      "M0 90V60" +
      Array.from({ length: 72 }, (_, i) => {
        const x = i * 20;
        const h = 28 + ((i * 37) % 30);
        return `L${x + 6} 62Q${x + 9} ${h + 14} ${x + 14} ${h}Q${x + 12} ${h + 22} ${x + 17} 62L${x + 20} 62`;
      }).join("") +
      "V90Z",
    line: "",
  },
  acacia: {
    fill: "M0 90V66h180l6-22c-30 2-58-2-70-9 18-16 118-18 150-2-10 9-36 12-68 11l8 22h500l4-14c-18 1-40-1-48-6 14-12 82-13 104-2-8 7-26 9-48 8l5 14h717v24Z",
    line: "",
  },
};

/** Decorative edge placed at the bottom of a section. `className` sets the next section's colour. */
export function SectionDivider({
  variant = "hills",
  className,
}: {
  variant?: keyof typeof shapes;
  className?: string;
}) {
  const shape = shapes[variant];
  return (
    <svg
      aria-hidden
      viewBox="0 0 1440 90"
      preserveAspectRatio="none"
      className={cn("pointer-events-none block h-12 w-full sm:h-20", className)}
    >
      <path d={shape.fill} fill="currentColor" />
      {shape.line && (
        <m.path
          d={shape.line}
          fill="none"
          className="stroke-amber"
          strokeWidth="2"
          vectorEffect="non-scaling-stroke"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.6, ease: "easeInOut" }}
        />
      )}
    </svg>
  );
}
