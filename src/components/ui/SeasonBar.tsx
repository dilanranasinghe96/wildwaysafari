"use client";

import { m } from "framer-motion";

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

export function SeasonBar({ months, note }: { months: number[]; note: string }) {
  const names = months.map((n) => MONTHS[n - 1]).join(", ");
  return (
    <div>
      <p className="text-sm font-bold">Best season</p>
      <div role="img" aria-label={`Suggested months: ${names}`} className="mt-2 flex gap-0.5">
        {MONTHS.map((month, i) => (
          <span key={month} className="flex-1 text-center">
            <span className="block h-2 overflow-hidden rounded-full bg-canopy/10">
              {months.includes(i + 1) && (
                <m.span
                  data-reveal
                  className="block h-full origin-left rounded-full bg-clay"
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                />
              )}
            </span>
            <span aria-hidden className="mt-1 block text-[11px] text-ink-soft">
              {month[0]}
            </span>
          </span>
        ))}
      </div>
      <p className="mt-1 text-xs text-ink-soft">{note}</p>
    </div>
  );
}
