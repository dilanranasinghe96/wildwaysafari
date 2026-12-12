"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useScrollProgress } from "@/hooks/useScrollProgress";

const PERIOD = 190; // controls how often the road bends

/**
 * A winding dirt road in the left margin of its children, with a jeep that drives down it
 * as the visitor scrolls. The path is generated to match the content height.
 */
export function JeepRoadScroll({ children }: { children: React.ReactNode }) {
  const wrap = useRef<HTMLDivElement>(null);
  const rail = useRef<HTMLDivElement>(null);
  const jeep = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ w: 0, h: 0 });
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = rail.current;
    if (!el) return;
    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      setSize({ w: Math.round(width), h: Math.round(height) });
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const { w, h } = size;
  const amp = w * 0.22;
  const xAt = useCallback((y: number) => w / 2 + amp * Math.sin(y / PERIOD), [w, amp]);

  let path = "";
  for (let y = 0; y <= h; y += 24) path += `${y ? "L" : "M"}${xAt(y).toFixed(1)} ${y}`;

  const drive = useCallback(
    (progress: number) => {
      const el = jeep.current;
      if (!el || !w) return;
      const y = progress * Math.max(h - el.offsetHeight, 0);
      const mid = y + el.offsetHeight / 2;
      const angle = -Math.atan((amp / PERIOD) * Math.cos(mid / PERIOD)) * (180 / Math.PI);
      el.style.transform = `translate3d(${xAt(mid) - el.offsetWidth / 2}px, ${y}px, 0) rotate(${angle}deg)`;
      el.style.opacity = "1";
    },
    [w, h, amp, xAt],
  );

  useScrollProgress(wrap, drive, !reduced && h > 0);

  return (
    <div ref={wrap} className="relative">
      {children}
      <div
        ref={rail}
        aria-hidden
        className="pointer-events-none absolute inset-y-0 left-0 z-20 w-5 overflow-hidden lg:w-10 xl:w-16"
      >
        {w > 0 && (
          <svg width={w} height={h} className="absolute inset-0 fill-none">
            <path d={path} className="stroke-clay/35" strokeWidth={w * 0.4} strokeLinecap="round" />
            <path d={path} className="stroke-straw-light/70" strokeWidth="1.5" strokeDasharray="8 14" />
          </svg>
        )}
        <div ref={jeep} className="absolute top-0 left-0 w-[70%] opacity-0 will-change-transform">
          {/* Jeep seen from above, bonnet pointing down the road */}
          <svg viewBox="0 0 24 40" className="w-full">
            {[4, 27].map((y) => (
              <g key={y} className="fill-canopy-deep">
                <rect x="0" y={y} width="5" height="10" rx="2" />
                <rect x="19" y={y} width="5" height="10" rx="2" />
              </g>
            ))}
            <rect x="2.5" y="1" width="19" height="38" rx="5" className="fill-canopy" />
            <rect x="5" y="4" width="14" height="19" rx="2" className="fill-amber" />
            <path d="M5 26h14l-1.5 6h-11Z" className="fill-mist" />
            <circle cx="7" cy="37" r="1.6" className="fill-straw" />
            <circle cx="17" cy="37" r="1.6" className="fill-straw" />
          </svg>
        </div>
      </div>
    </div>
  );
}
