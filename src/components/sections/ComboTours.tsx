import { Reveal } from "@/components/animations/TextReveal";
import { WhatsAppButton } from "@/components/ui/Button";
import { Container, SectionHeading } from "@/components/ui/Container";
import { combos } from "@/data/safaris";

export function ComboTours() {
  return (
    <section id="combos" className="bg-canopy py-16 text-straw sm:py-24">
      <Container>
        <SectionHeading
          dark
          title="Make a day of it"
          intro="Pair your elephant safari with Sigiriya or the Dambulla cave temple."
        />
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {combos.map((c, i) => (
            <Reveal key={c.name} delay={i * 0.12}>
              <article className="flex h-full flex-col rounded-2xl border border-straw/20 bg-canopy-deep p-7">
                <h3 className="text-2xl font-semibold">{c.name}</h3>
                <p className="mt-2 text-mist">{c.summary}</p>
                <ol className="my-6 space-y-0">
                  {c.stops.map((stop, n) => (
                    <li key={stop} className="relative flex items-center gap-4 pb-5 last:pb-0">
                      {n < c.stops.length - 1 && (
                        <span aria-hidden className="absolute top-4 left-[7px] h-full w-0.5 bg-clay" />
                      )}
                      <span aria-hidden className="relative size-4 rounded-full border-2 border-amber bg-canopy-deep" />
                      <span className="font-semibold">{stop}</span>
                    </li>
                  ))}
                </ol>
                <p className="mt-auto mb-4 font-display text-xl text-amber">{c.price}</p>
                <WhatsAppButton topic={`${c.name} combo tour`} location="combos" />
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
