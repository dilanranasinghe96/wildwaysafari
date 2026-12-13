import Link from "next/link";
import { MagneticButton } from "@/components/animations/MagneticButton";
import { ParallaxScene } from "@/components/animations/ParallaxScene";
import { SectionDivider } from "@/components/animations/SectionDivider";
import { buttonClass, WhatsAppButton } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { site } from "@/data/site";

export function Hero() {
  const words = site.tagline.split(" ");
  return (
    <section className="relative isolate flex min-h-[max(100svh,40rem)] flex-col overflow-hidden bg-canopy-deep text-straw">
      <ParallaxScene />
      <Container className="relative z-10 pt-24 text-center sm:pt-32">
        <h1 className="mx-auto max-w-4xl text-[clamp(3rem,13vw,7.5rem)] leading-[0.98] font-semibold">
          {words.map((word, i) => (
            <span key={word}>
              <span className="-mb-[0.14em] inline-block overflow-hidden pb-[0.14em] align-top">
                <span className="hero-word" style={{ "--i": i } as React.CSSProperties}>
                  {word}
                </span>
              </span>{" "}
            </span>
          ))}
        </h1>
        <div className="hero-fade">
          <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-straw-light sm:text-xl">
            Jeep safaris from Dambulla to meet wild Asian elephants at Minneriya, Kaudulla and Hurulu Eco Park.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <MagneticButton className="w-full max-w-xs sm:w-auto">
              <WhatsAppButton topic="a jeep safari (home page)" location="hero" />
            </MagneticButton>
            <MagneticButton className="w-full max-w-xs sm:w-auto">
              <Link href="/#parks" className={buttonClass("outlineLight", "bg-canopy-deep/40")}>
                Explore the parks
              </Link>
            </MagneticButton>
          </div>
        </div>
      </Container>
      <SectionDivider variant="grass" className="absolute inset-x-0 -bottom-px z-10 text-canopy-deep" />
    </section>
  );
}
