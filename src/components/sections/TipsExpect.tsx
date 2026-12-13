import { SectionBackground } from "@/components/ui/SectionBackground";
import { Binoculars, Clock, Shirt, Sun } from "lucide-react";
import { Reveal } from "@/components/animations/TextReveal";
import { WhatsAppButton } from "@/components/ui/Button";
import { Container, SectionHeading } from "@/components/ui/Container";

const tips = [
  { icon: Shirt, title: "Dress for dust", body: "Light, neutral colours and closed shoes. Add a rain layer in wetter months." },
  { icon: Sun, title: "Protect from sun", body: "Bring a hat, sunscreen and plenty of water. Open jeeps offer limited shade." },
  { icon: Binoculars, title: "Bring a long lens", body: "Binoculars or a zoom lens let you see details while keeping a respectful distance." },
  { icon: Clock, title: "Be ready at pickup", body: "Tracks can be bumpy and park timings are fixed, so a prompt start gives you more time inside." },
];

export function TipsExpect() {
  return (
    <section id="tips" className="relative isolate py-16 sm:py-24">
      <SectionBackground name="forest" tone="light" />
      <Container>
        <SectionHeading
          title="What to expect"
          intro="Elephants are wild. Stay seated, keep voices low and never feed or call to them."
        />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {tips.map(({ icon: Icon, title, body }, i) => (
            <Reveal key={title} delay={i * 0.08}>
              <div className="h-full rounded-2xl bg-straw-light/90 p-6 shadow-lg shadow-canopy/10 backdrop-blur-sm">
                <Icon aria-hidden className="size-8 text-clay" strokeWidth={1.5} />
                <h3 className="mt-4 text-lg font-semibold">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{body}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <WhatsAppButton topic="what to bring and expect" location="tips" className="mt-10">
          Ask us a question
        </WhatsAppButton>
      </Container>
    </section>
  );
}
