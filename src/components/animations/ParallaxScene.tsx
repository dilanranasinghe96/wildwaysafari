"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { DustParticles } from "@/components/animations/DustParticles";
import { backgrounds } from "@/data/backgrounds";

const layer = (depth: number, drift: number) =>
  ({ "--depth": depth, "--drift": drift }) as React.CSSProperties;

const frame = { viewBox: "0 0 1440 900", preserveAspectRatio: "xMidYMax slice" } as const;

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
      {/* Painted sky, hills and lake */}
      <div className="scene-layer" style={layer(10, 0.3)}>
        <Image
          src={backgrounds.hero}
          alt=""
          fill
          priority
          sizes="(max-width: 768px) 260vw, 105vw"
          className="object-cover object-bottom"
        />
      </div>
      {/* Sunrise: a cool shade that lifts to golden hour */}
      <div className="sky-dawn absolute inset-0 bg-canopy-deep opacity-0" />
      {/* Keeps the headline readable */}
      <div className="absolute inset-x-0 top-0 h-4/5 bg-linear-to-b from-canopy-deep/90 via-canopy-deep/70 via-60% to-transparent" />

      {/* Sun rays */}
      <div className="scene-layer" style={layer(10, 0.3)}>
        <svg {...frame}>
          <g transform="translate(845 576)">
            <g className="spin-slow fill-amber" opacity=".13">
              {Array.from({ length: 18 }, (_, i) => (
                <path key={i} d="M-9 0 0-330 9 0Z" transform={`rotate(${i * 20})`} />
              ))}
              <circle r="330" fill="none" />
            </g>
          </g>
          {Array.from({ length: 12 }, (_, i) => (
            <rect
              key={i}
              x={790 + ((i * 47) % 110)}
              y={690 + ((i * 19) % 110)}
              width={16 + ((i * 13) % 34)}
              height="2.5"
              rx="1"
              className="ripple fill-straw-light"
              style={{ animationDelay: `${(i % 8) * -0.5}s` }}
            />
          ))}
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
        </svg>
      </div>

      <DustParticles />
    </div>
  );
}
