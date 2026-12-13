import { SectionBackground } from "@/components/ui/SectionBackground";
import { Star } from "lucide-react";
import { Reveal } from "@/components/animations/TextReveal";
import { WhatsAppButton } from "@/components/ui/Button";
import { Container, SectionHeading } from "@/components/ui/Container";
import { reviews } from "@/data/reviews";
import { site } from "@/data/site";

export function Reviews() {
  return (
    <section id="reviews" className="relative isolate py-16 sm:py-24">
      <SectionBackground name="morning" tone="light" />
      <Container>
        <SectionHeading
          title="What guests wrote"
          intro={`Rated ${site.tripadvisor.rating.toFixed(1)} on TripAdvisor from ${site.tripadvisor.reviewCount} reviews.`}
        />
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {reviews.map((r, i) => (
            <Reveal key={r.author} delay={i * 0.12}>
              <figure className="flex h-full flex-col rounded-2xl border border-white/60 bg-straw-light/90 p-7 shadow-xl shadow-canopy/10 backdrop-blur-sm">
                <div role="img" aria-label={`${r.rating} out of 5 stars`} className="flex gap-1 text-clay">
                  {Array.from({ length: r.rating }, (_, n) => (
                    <Star key={n} aria-hidden className="size-5 fill-current" />
                  ))}
                </div>
                <h3 className="mt-4 text-2xl font-semibold">{r.title}</h3>
                {r.excerpt && (
                  <blockquote cite={site.social.tripadvisor} className="mt-3 text-lg text-ink-soft">
                    “{r.excerpt}”
                  </blockquote>
                )}
                <figcaption className="mt-auto pt-5 text-sm">
                  <span className="font-bold">{r.author}</span>, TripAdvisor, {r.date}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3">
          <WhatsAppButton topic="a safari (I read your reviews)" location="reviews" />
          <a
            href={site.social.tripadvisor}
            target="_blank"
            rel="noopener noreferrer"
            className="link-underline inline-flex min-h-11 items-center font-bold"
          >
            Read the full reviews on TripAdvisor
          </a>
        </div>
      </Container>
    </section>
  );
}
