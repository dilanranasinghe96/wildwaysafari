"use client";

import { useEffect, type RefObject } from "react";

/**
 * Calls `onProgress` (0 to 1) as the element scrolls through the viewport.
 * Uses GSAP ScrollTrigger, loaded on demand so it stays out of the first bundle.
 * Writes go straight to the DOM in the callback, so React never re-renders on scroll.
 */
export function useScrollProgress(
  ref: RefObject<HTMLElement | null>,
  onProgress: (progress: number) => void,
  enabled = true,
) {
  useEffect(() => {
    const el = ref.current;
    if (!el || !enabled) return;
    let cancelled = false;
    let cleanup: (() => void) | undefined;

    Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(
      ([{ gsap }, { ScrollTrigger }]) => {
        if (cancelled) return;
        gsap.registerPlugin(ScrollTrigger);
        const trigger = ScrollTrigger.create({
          trigger: el,
          start: "top center",
          end: "bottom center",
          onUpdate: (self) => onProgress(self.progress),
          onRefresh: (self) => onProgress(self.progress),
        });
        const observer = new ResizeObserver(() => ScrollTrigger.refresh());
        observer.observe(el);
        onProgress(trigger.progress);
        cleanup = () => {
          observer.disconnect();
          trigger.kill();
        };
      },
    );

    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, [ref, onProgress, enabled]);
}
