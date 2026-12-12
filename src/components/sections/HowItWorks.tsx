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
    <section id="how" className="py-16 sm:py-24">
      <Container>
        <SectionHeading title="Booked in three steps" />
        {/* A real sequence, so the numbers carry meaning. */}
        <ol className="mt-12 grid gap-8 md:grid-cols-3">
          {steps.map((s, i) => (
            <li key={s.title}>
              <Reveal delay={i * 0.15}>
                <span className="grid size-14 place-items-center rounded-full bg-canopy font-display text-2xl text-amber">
                  {i + 1}
                </span>
                <h3 className="mt-5 text-xl font-semibold">{s.title}</h3>
                <p className="mt-2 leading-relaxed text-ink-soft">{s.body}</p>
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
