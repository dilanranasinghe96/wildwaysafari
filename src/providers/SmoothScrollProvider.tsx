"use client";

import { useEffect } from "react";
import { LazyMotion, domAnimation, MotionConfig } from "framer-motion";
import "lenis/dist/lenis.css";

/**
 * Smooth scrolling (Lenis) for mouse and trackpad users only. Touch devices keep native
 * scrolling, and reduced-motion users get no smoothing. Also provides the small
 * Framer Motion feature bundle used by every `m.*` component.
 */
export function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;

    let destroy: (() => void) | undefined;
    let cancelled = false;
    import("lenis").then(({ default: Lenis }) => {
      if (cancelled) return;
      const lenis = new Lenis({ autoRaf: true, anchors: { offset: -80 }, lerp: 0.11 });
      destroy = () => lenis.destroy();
    });
    return () => {
      cancelled = true;
      destroy?.();
    };
  }, []);

  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}
