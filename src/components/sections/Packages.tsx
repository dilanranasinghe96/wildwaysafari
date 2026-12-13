import { SectionBackground } from "@/components/ui/SectionBackground";
import { Check } from "lucide-react";
import { Reveal } from "@/components/animations/TextReveal";
import { WhatsAppButton } from "@/components/ui/Button";
import { Container, SectionHeading } from "@/components/ui/Container";
import { packages } from "@/data/safaris";
import { cn } from "@/lib/utils";

export function Packages() {
  return (
    <section id="packages" className="relative isolate py-16 sm:py-24">
      <SectionBackground name="savanna" tone="light" />
      <Container>
        <SectionHeading
          title="Choose your jeep"
          intro="Prices depend on park, date and group size. Message us for a clear quote before you commit."
        />
        <ul className="mt-12 grid gap-6 lg:grid-cols-3">
          {packages.map((p, i) => (
            <li key={p.name}>
              <Reveal delay={i * 0.1} className="h-full">
                <article
                  className={cn(
                    "flex h-full flex-col rounded-2xl border p-7 shadow-xl shadow-canopy/15",
                    p.featured
                      ? "border-canopy bg-canopy/95 text-straw"
                      : "border-white/60 bg-straw-light/90 backdrop-blur-sm",
                  )}
                >
                  <h3 className="text-2xl font-semibold">{p.name}</h3>
                  <p className={cn("mt-2", p.featured ? "text-mist" : "text-ink-soft")}>{p.summary}</p>
                  <p className={cn("mt-5 font-display text-2xl", p.featured ? "text-amber" : "text-clay-deep")}>
                    {p.price}
                  </p>
                  <p className="text-sm">{p.duration}</p>
                  <ul className="my-6 space-y-2">
                    {p.inclusions.map((item) => (
                      <li key={item} className="flex gap-2">
                        <Check aria-hidden className="mt-0.5 size-5 shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <WhatsAppButton
                    topic={`${p.name} (please send price)`}
                    location="packages"
                    variant={p.featured ? "primary" : "outlineDark"}
                    className="mt-auto"
                  />
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
