import { MagneticButton } from "@/components/animations/MagneticButton";
import { TextReveal } from "@/components/animations/TextReveal";
import { EmailLink, WhatsAppButton } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { mailtoUrl } from "@/lib/mailto";

export function CTABanner({
  title = "Ready to see the elephants?",
  topic = "a jeep safari",
}: {
  title?: string;
  topic?: string;
}) {
  return (
    <section className="py-16 sm:py-24">
      <Container>
        <div className="rounded-2xl bg-clay px-6 py-12 text-center text-white sm:px-12">
          <TextReveal as="h2" text={title} className="text-3xl font-semibold sm:text-4xl" />
          <p className="mx-auto mt-3 max-w-md">Send us your date and hotel area. We will take it from there.</p>
          <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <MagneticButton>
              <WhatsAppButton topic={topic} location="cta-banner" />
            </MagneticButton>
            <EmailLink href={mailtoUrl(`Safari enquiry: ${topic}`)} location="cta-banner" variant="outlineLight" className="border-white text-white" />
          </div>
        </div>
      </Container>
    </section>
  );
}
