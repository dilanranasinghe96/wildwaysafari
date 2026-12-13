import { SectionBackground } from "@/components/ui/SectionBackground";
import { Reveal } from "@/components/animations/TextReveal";
import { WhatsAppButton } from "@/components/ui/Button";
import { Container, SectionHeading } from "@/components/ui/Container";

const steps = [
  { title: "Message us", body: "Send your date, group size and hotel area on WhatsApp or by email." },
  { title: "Confirm date and time", body: "We suggest a park, confirm the price and agree your pickup." },
  { title: "Enjoy the safari", body: "Your jeep collects you, and you head out to find the elephants." },
];

export function HowItWorks() {
  return (
    <section id="how" className="relative isolate py-16 text-straw sm:py-24">
      <SectionBackground name="dusk" tone="dark" />
      <Container>
        <SectionHeading dark title="Booked in three steps" />
        {/* A real sequence, so the numbers carry meaning. */}
        <ol className="mt-12 grid gap-8 md:grid-cols-3">
          {steps.map((s, i) => (
            <li key={s.title}>
              <Reveal delay={i * 0.15} className="h-full rounded-2xl border border-straw/20 bg-canopy-deep/65 p-6 backdrop-blur-md">
                <span className="grid size-14 place-items-center rounded-full bg-amber font-display text-2xl text-canopy">
                  {i + 1}
                </span>
                <h3 className="mt-5 text-xl font-semibold">{s.title}</h3>
                <p className="mt-2 leading-relaxed text-straw-light">{s.body}</p>
              </Reveal>
            </li>
          ))}
        </ol>
        <WhatsAppButton topic="booking a safari" location="how-it-works" className="mt-10">
          Message us now
        </WhatsAppButton>
      </Container>
    </section>
  );
}
