"use client";

import { useEffect, useRef } from "react";
import { DustParticles } from "@/components/animations/DustParticles";

const layer = (depth: number, drift: number) =>
  ({ "--depth": depth, "--drift": drift }) as React.CSSProperties;

const frame = { viewBox: "0 0 1440 900", preserveAspectRatio: "xMidYMax slice" } as const;

function Acacia({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-4 0 0-42-30-70h8L2-50 6-82h6L9-48 34-68h8L10-36 6 0Z" />
      <ellipse cx="-24" cy="-76" rx="40" ry="10" />
      <ellipse cx="14" cy="-88" rx="58" ry="13" />
      <ellipse cx="46" cy="-70" rx="30" ry="8" />
    </g>
  );
}

function Elephant({ scale = 1 }: { scale?: number }) {
  return (
    <g transform={`scale(${scale})`}>
      <g className="bob">
        <rect x="26" y="46" width="13" height="32" rx="4" className="leg leg-alt" opacity=".75" />
        <rect x="78" y="46" width="13" height="32" rx="4" className="leg" opacity=".75" />
        <path d="M18 40C16 18 40 8 62 11c14 1 22 5 27 11 7-10 21-9 27 1 5 8 3 17 1 23 0 10 2 18 8 21 2 3-1 5-4 4-11-3-14-15-16-24-4 2-9 2-13 0l-3 9-30 3-37-2c-3-5-4-11-4-17Z" />
        <path d="M19 34C10 40 9 50 11 60" fill="none" stroke="currentColor" strokeWidth="2.5" />
        <path d="M91 24c-10 2-10 25 3 26 10-2 9-22-3-26Z" opacity=".55" className="fill-canopy" />
        <path d="M110 46q8 8 16 4-6 9-17 3Z" className="fill-straw" />
        <rect x="38" y="48" width="14" height="30" rx="4" className="leg" />
        <rect x="68" y="48" width="14" height="30" rx="4" className="leg leg-alt" />
      </g>
    </g>
  );
}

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
      {/* Sky: sunrise, cross-fading to golden hour */}
      <div className="absolute inset-0 bg-linear-to-b from-canopy-deep via-canopy via-45% to-clay to-90%" />
      <div className="sky-golden absolute inset-0 bg-linear-to-b from-canopy-deep from-10% via-canopy via-40% via-60% to-amber to-85%" />

      <div className="scene-layer" style={layer(6, 0.35)}>
        <svg {...frame}>
          <g className="sun-up">
            <g transform="translate(845 600)">
              <g className="spin-slow fill-amber" opacity=".2">
                {Array.from({ length: 18 }, (_, i) => (
                  <path key={i} d="M-9 0 0-330 9 0Z" transform={`rotate(${i * 20})`} />
                ))}
                <circle r="330" fill="none" />
              </g>
              <circle r="92" className="fill-amber" opacity=".35" />
              <circle r="68" className="fill-straw" />
            </g>
          </g>
        </svg>
      </div>

      <div className="scene-layer" style={layer(12, 0.25)}>
        <svg {...frame}>
          <path
            d="M0 640C130 600 220 560 340 590s190 60 320 30 170-80 300-50 180 50 270 20 140-30 210-10V900H0Z"
            className="fill-clay-deep"
          />
        </svg>
      </div>

      <div className="scene-layer text-canopy" style={layer(20, 0.16)}>
        <svg {...frame} fill="currentColor">
          <path d="M0 690c150-60 270-20 420-10s230-45 380-30 250 60 390 30 170-40 250-20V900H0Z" />
          <Acacia x={560} y={668} s={0.8} />
          <Acacia x={1190} y={676} s={1.05} />
          <Acacia x={180} y={655} s={0.95} />
        </svg>
      </div>

      {/* Lake */}
      <div className="scene-layer" style={layer(26, 0.1)}>
        <svg {...frame}>
          <path d="M0 742c240-22 480-6 720-12s480-18 720 6v164H0Z" className="fill-mist" opacity=".55" />
          {Array.from({ length: 26 }, (_, i) => (
            <rect
              key={i}
              x={(i * 173) % 1400}
              y={756 + ((i * 23) % 70)}
              width={30 + ((i * 17) % 50)}
              height="2.5"
              rx="1"
              className="ripple fill-straw-light"
              opacity=".7"
              style={{ animationDelay: `${(i % 8) * -0.5}s` }}
            />
          ))}
          <ellipse cx="845" cy="775" rx="55" ry="6" className="ripple fill-amber" />
          <ellipse cx="845" cy="795" rx="34" ry="4" className="ripple fill-amber" />
        </svg>
      </div>

      {/* Elephants walking the near shore */}
      <div className="scene-layer text-canopy-deep" style={layer(32, 0.06)}>
        <svg {...frame} fill="currentColor">
          <g transform="translate(0 738)">
            <g className="walk" style={{ "--from": "380px", "--to": "1250px", "--dur": "58s", "--wd": "-16s", "--rest": "700px" } as React.CSSProperties}>
              <Elephant scale={1.05} />
            </g>
          </g>
          <g transform="translate(0 761)">
            <g className="walk" style={{ "--from": "300px", "--to": "1170px", "--dur": "58s", "--wd": "-13s", "--rest": "620px" } as React.CSSProperties}>
              <Elephant scale={0.66} />
            </g>
          </g>
        </svg>
      </div>

      <div className="scene-layer text-canopy-deep" style={layer(46, 0)}>
        <svg {...frame} fill="currentColor">
          <path d="M0 845c200-40 380 0 560-6s300-30 500-14 260-10 380-26V900H0Z" />
          {Array.from({ length: 70 }, (_, i) => {
            const x = i * 21;
            const h = 18 + ((i * 41) % 34);
            return <path key={i} d={`M${x} 860q4-${h / 2} -3-${h}q12 ${h / 2} 11 ${h}Z`} />;
          })}
          <Acacia x={40} y={850} s={1.7} />
          <Acacia x={1390} y={840} s={1.9} />
        </svg>
      </div>

      <DustParticles />
    </div>
  );
}
