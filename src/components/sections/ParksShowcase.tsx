"use client";

import { SectionBackground } from "@/components/ui/SectionBackground";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { ArrowRight } from "lucide-react";
import { TiltCard } from "@/components/animations/TiltCard";
import { WhatsAppButton } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/Container";
import { SeasonBar } from "@/components/ui/SeasonBar";
import { parks } from "@/data/parks";

/**
 * Mobile: native swipe with scroll snapping. Large screens: the section pins and the
 * cards travel sideways as you scroll (GSAP, loaded only when this is near the viewport).
 */
export function ParksShowcase() {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = section.current;
    const row = track.current;
    if (!el || !row) return;
    let cleanup: (() => void) | undefined;
    let cancelled = false;

    const setup = async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px) and (min-height: 700px) and (prefers-reduced-motion: no-preference)", () => {
        const distance = () => Math.max(row.scrollWidth - row.clientWidth, 0);
        if (distance() === 0) return;
        row.style.overflowX = "clip";
        const tween = gsap.to(row.children, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: el,
            pin: true,
            scrub: 0.6,
            start: "top top",
            end: () => `+=${distance()}`,
            invalidateOnRefresh: true,
          },
        });
        // Keep keyboard users in sync: bring a focused card into view.
        const onFocus = (e: FocusEvent) => {
          const card = (e.target as HTMLElement).closest<HTMLElement>("[data-card]");
          const st = tween.scrollTrigger;
          if (!card || !st || !(e.target as HTMLElement).matches(":focus-visible")) return;
          window.scrollTo({ top: st.start + Math.min(card.offsetLeft - 32, distance()) });
        };
        row.addEventListener("focusin", onFocus);
        return () => {
          row.removeEventListener("focusin", onFocus);
          row.style.overflowX = "";
        };
      });
      cleanup = () => mm.revert();
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          observer.disconnect();
          void setup();
        }
      },
      { rootMargin: "800px" },
    );
    observer.observe(el);
    return () => {
      cancelled = true;
      observer.disconnect();
      cleanup?.();
    };
  }, []);

  return (
    <section
      id="parks"
      ref={section}
      aria-label="Safari parks"
      className="flex flex-col justify-center relative isolate overflow-hidden py-16 lg:min-h-svh lg:py-10"
    >
      <SectionBackground name="lake" tone="light" />
      <div
        ref={track}
        className="flex snap-x snap-mandatory scroll-px-6 items-stretch gap-5 overflow-x-auto px-6 py-2 lg:snap-none lg:gap-8 lg:px-24"
      >
        <div className="hidden w-[24rem] shrink-0 flex-col justify-center lg:flex">
          <SectionHeading
            title="Three places to find elephants"
            intro="A Minneriya safari, a Kaudulla safari or a Hurulu Eco Park safari: each has its own landscape and rhythm."
          />
          <WhatsAppButton topic="which park to visit" location="parks" className="mt-8 self-start">
            Help me choose
          </WhatsAppButton>
        </div>
        {parks.map((park) => (
          <div key={park.id} data-card className="w-[82vw] max-w-[26rem] shrink-0 snap-start lg:w-[34rem] lg:max-w-none">
            <TiltCard className="group flex h-full flex-col overflow-hidden rounded-2xl bg-straw-light">
              <div className="relative h-56 overflow-hidden sm:h-64 lg:h-[34svh]">
                <Image
                  src={park.image}
                  alt={park.imageAlt}
                  fill
                  sizes="(min-width: 1024px) 34rem, 82vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              <div className="flex flex-1 flex-col gap-4 p-6">
                <div>
                  <h3 className="text-2xl font-semibold">{park.name}</h3>
                  <p className="mt-1 font-semibold text-clay-deep">{park.tagline}</p>
                </div>
                <p className="leading-relaxed text-ink-soft">{park.summary}</p>
                <SeasonBar months={park.bestMonths} note={park.seasonNote} />
                <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-2">
                  <WhatsAppButton topic={`${park.name} safari`} location={`park-${park.id}`} />
                  <Link
                    href={`/safaris/${park.slug}`}
                    className="link-underline inline-flex min-h-11 items-center gap-1 font-bold"
                  >
                    {park.shortName} guide <ArrowRight aria-hidden className="size-4" />
                  </Link>
                </div>
              </div>
            </TiltCard>
          </div>
        ))}
      </div>
      <div className="mt-6 px-6 lg:hidden">
        <p className="font-display text-2xl font-semibold">Not sure which park?</p>
        <WhatsAppButton topic="which park to visit" location="parks-mobile" className="mt-3">
          Help me choose
        </WhatsAppButton>
      </div>
    </section>
  );
}
