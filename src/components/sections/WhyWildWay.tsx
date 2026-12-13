import { SectionBackground } from "@/components/ui/SectionBackground";
import { Camera, Compass, MessageCircle, Users } from "lucide-react";
import { Reveal } from "@/components/animations/TextReveal";
import { WhatsAppButton } from "@/components/ui/Button";
import { Container, SectionHeading } from "@/components/ui/Container";

const reasons = [
  {
    icon: Compass,
    title: "The right park for your date",
    body: "Elephants move. We suggest Minneriya, Kaudulla or Hurulu based on what is being seen, not on habit.",
  },
  {
    icon: Users,
    title: "Private or shared",
    body: "Take the whole jeep for your family, or share one and meet other travellers.",
  },
  {
    icon: Camera,
    title: "Time to watch",
    body: "Tell your driver you are here for photographs, and ask for patient, quiet stops.",
  },
  {
    icon: MessageCircle,
    title: "Simple booking",
    body: "No account and no online checkout. Send one message and we confirm the details with you.",
  },
];

export function WhyWildWay() {
  return (
    <section id="why" className="relative isolate py-16 sm:py-24">
      <SectionBackground name="morning" tone="light" />
      <Container>
        <SectionHeading
          title="A safari planned around the elephants"
          intro="We run Dambulla jeep safaris for travellers who want a Sri Lanka elephant safari without the guesswork: a private jeep or a shared one, from your Dambulla or Sigiriya stay."
        />
        <ul className="mt-12 grid gap-5 sm:grid-cols-2">
          {reasons.map(({ icon: Icon, title, body }, i) => (
            <li key={title}>
              <Reveal delay={(i % 2) * 0.12} className="flex h-full gap-4 rounded-2xl border border-white/60 bg-straw-light/85 p-6 shadow-lg shadow-canopy/10 backdrop-blur-sm">
                <Icon aria-hidden className="size-8 shrink-0 text-clay" strokeWidth={1.5} />
                <div>
                  <h3 className="text-xl font-semibold">{title}</h3>
                  <p className="mt-2 leading-relaxed text-ink-soft">{body}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
        <WhatsAppButton topic="choosing the right park" location="why" className="mt-10">
          Ask which park is best
        </WhatsAppButton>
      </Container>
    </section>
  );
}
