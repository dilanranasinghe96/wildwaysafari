"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { DustParticles } from "@/components/animations/DustParticles";
import { backgrounds } from "@/data/backgrounds";

/** Hero photograph with mouse and scroll parallax, a sunrise tint and drifting dust. */
export function ParallaxScene() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const fine = window.matchMedia("(pointer: fine)").matches;
    let frameId = 0;
    let mx = 0;
    let my = 0;
    let visible = true;

    const paint = () => {
      frameId = 0;
      el.style.setProperty("--mx", mx.toFixed(3));
      el.style.setProperty("--my", my.toFixed(3));
      el.style.setProperty("--sy", String(Math.min(window.scrollY, el.offsetHeight)));
    };
    const schedule = () => {
      if (visible && !frameId) frameId = requestAnimationFrame(paint);
    };
    const onMove = (e: PointerEvent) => {
      mx = e.clientX / window.innerWidth - 0.5;
      my = e.clientY / window.innerHeight - 0.5;
      schedule();
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      el.dataset.paused = String(!visible);
    });
    observer.observe(el);
    window.addEventListener("scroll", schedule, { passive: true });
    if (fine) window.addEventListener("pointermove", onMove, { passive: true });

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frameId);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <div ref={ref} aria-hidden className="scene absolute inset-0 overflow-hidden">
      <div
        className="scene-layer"
        style={{ "--depth": 14, "--drift": 0.3 } as React.CSSProperties}
      >
        <Image
          src={backgrounds.hero}
          alt=""
          fill
          priority
          sizes="(max-aspect-ratio: 1/1) 150vh, 105vw"
          className="object-cover"
        />
      </div>
      {/* Sunrise: a cool shade that lifts */}
      <div className="sky-dawn absolute inset-0 bg-canopy-deep opacity-0" />
      {/* Keeps the headline readable over any photo */}
      <div className="absolute inset-0 bg-canopy-deep/30" />
      <div className="absolute inset-x-0 top-0 h-4/5 bg-linear-to-b from-canopy-deep/85 via-canopy-deep/60 via-60% to-transparent" />
      <DustParticles />
    </div>
  );
}
