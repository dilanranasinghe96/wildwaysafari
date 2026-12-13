"use client";

import { SectionBackground } from "@/components/ui/SectionBackground";
import Image from "next/image";
import { useState } from "react";
import { Reveal } from "@/components/animations/TextReveal";
import { WhatsAppButton } from "@/components/ui/Button";
import { Container, SectionHeading } from "@/components/ui/Container";
import { Lightbox } from "@/components/ui/Lightbox";
import { gallery } from "@/data/gallery";

export function Gallery() {
  const [index, setIndex] = useState<number | null>(null);
  return (
    <section id="gallery" className="relative isolate py-16 sm:py-24">
      <SectionBackground name="night" tone="dark" />
      <Container>
        <SectionHeading dark title="Elephant country in pictures" intro="Tap any picture to see it larger." />
        <ul className="mt-10 columns-2 gap-3 sm:gap-4 lg:columns-3">
          {gallery.map((item, i) => (
            <li key={item.src} className="mb-3 break-inside-avoid sm:mb-4">
              <Reveal delay={(i % 3) * 0.08}>
                <button
                  type="button"
                  onClick={() => setIndex(i)}
                  className="group block w-full overflow-hidden rounded-2xl"
                  aria-label={`Open photo: ${item.alt}`}
                >
                  <Image
                    src={item.src}
                    alt={item.alt}
                    width={item.width}
                    height={item.height}
                    sizes="(min-width: 1024px) 33vw, 50vw"
                    className="h-auto w-full transition-transform duration-500 group-hover:scale-105"
                  />
                </button>
              </Reveal>
            </li>
          ))}
        </ul>
        <WhatsAppButton topic="a safari (I saw your gallery)" location="gallery" className="mt-8" />
      </Container>
      <Lightbox items={gallery} index={index} onChange={setIndex} />
    </section>
  );
}
