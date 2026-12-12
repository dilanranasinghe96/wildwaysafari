"use client";

import Image from "next/image";
import { useEffect } from "react";

const finish = () => document.documentElement.classList.remove("ww-preload", "ww-skip");

export function Preloader() {
  useEffect(() => {
    const timer = window.setTimeout(finish, 2000);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div className="preloader fixed inset-0 z-[100] place-items-center bg-canopy-deep">
      <div className="flex flex-col items-center gap-4" aria-hidden>
        <Image src="/logo.png" alt="" width={72} height={72} />
        <svg viewBox="0 0 320 200" className="w-72 overflow-hidden">
          <defs>
            <clipPath id="pre-horizon">
              <rect width="320" height="128" />
            </clipPath>
          </defs>
          <g clipPath="url(#pre-horizon)">
            <circle className="preloader-sun fill-amber" cx="160" cy="100" r="42" />
          </g>
          <path d="M0 128q70-28 140 0t180-6v78H0Z" className="fill-canopy" />
          <path
            d="M10 176C60 150 90 148 120 160s50 26 90 14 40-24 100-24"
            className="fill-none stroke-clay"
            strokeWidth="14"
            strokeLinecap="round"
          />
          <g className="preloader-jeep">
            <g transform="translate(-4 -22)">
              <path d="M2 18V9h8l5-9h18l5 9h8v9Z" className="fill-straw" />
              <path d="M17 3h7v6h-11Zm10 0h4l4 6h-8Z" className="fill-canopy" />
              <circle cx="11" cy="19" r="5" className="fill-amber" />
              <circle cx="35" cy="19" r="5" className="fill-amber" />
            </g>
          </g>
        </svg>
        <p className="font-display text-2xl text-straw">Discover the Wild.</p>
      </div>
      <button
        type="button"
        onClick={() => {
          document.documentElement.classList.add("ww-skip");
          finish();
        }}
        className="absolute right-5 bottom-5 min-h-11 rounded-full border border-straw/40 px-5 text-sm font-bold text-straw"
      >
        Skip intro
      </button>
    </div>
  );
}
