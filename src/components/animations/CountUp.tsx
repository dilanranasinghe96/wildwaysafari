"use client";

import { animate, useInView } from "framer-motion";
import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

/** Server-renders the real value; counts up from zero the first time it is seen. */
export function CountUp({ value, decimals = 0 }: { value: number; decimals?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || !inView || reduced) return;
    const controls = animate(0, value, {
      duration: 1.2,
      ease: "easeOut",
      onUpdate: (v) => (el.textContent = v.toFixed(decimals)),
    });
    return () => {
      controls.stop();
      el.textContent = value.toFixed(decimals);
    };
  }, [inView, reduced, value, decimals]);

  return <span ref={ref}>{value.toFixed(decimals)}</span>;
}
