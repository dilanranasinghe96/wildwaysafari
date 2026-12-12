import { Star } from "lucide-react";
import { CountUp } from "@/components/animations/CountUp";
import { WhatsAppButton } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { site } from "@/data/site";

export function TrustStrip() {
  const t = site.tripadvisor;
  return (
    <section aria-label="Why travellers trust us" className="py-8">
      <Container className="flex flex-col items-center gap-6 md:flex-row md:justify-between">
        <a
          href={site.social.tripadvisor}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-11 items-center gap-4 rounded-2xl border border-canopy/15 bg-straw-light px-5 py-3 hover:border-clay"
        >
          <span className="font-display text-4xl font-semibold">
            <CountUp value={t.rating} decimals={1} />
          </span>
          <span>
            <span className="flex gap-0.5 text-clay" aria-hidden>
              {[1, 2, 3, 4, 5].map((i) => (
                <Star key={i} className="size-4 fill-current" />
              ))}
            </span>
            <span className="block text-sm font-bold">TripAdvisor, {t.reviewCount} reviews</span>
            <span className="block text-xs text-ink-soft">
              #{t.rank} of {t.rankTotal} {t.category} ({t.checked})
            </span>
          </span>
        </a>
        <p className="flex items-center gap-3 font-bold">
          <span className="font-display text-4xl font-semibold text-clay">
            <CountUp value={site.parkCount} />
          </span>
          elephant parks
          <span className="hidden text-ash sm:inline">|</span>
          <span className="hidden sm:inline">Private or shared jeeps</span>
        </p>
        <WhatsAppButton topic="availability for my dates" location="trust-strip">
          Check my date
        </WhatsAppButton>
      </Container>
    </section>
  );
}
