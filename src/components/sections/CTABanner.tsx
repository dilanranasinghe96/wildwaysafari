import { MagneticButton } from "@/components/animations/MagneticButton";
import { TextReveal } from "@/components/animations/TextReveal";
import { EmailLink, WhatsAppButton } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionBackground } from "@/components/ui/SectionBackground";
import { mailtoUrl } from "@/lib/mailto";

export function CTABanner({
  title = "Ready to see the elephants?",
  topic = "a jeep safari",
}: {
  title?: string;
  topic?: string;
}) {
  return (
    <section className="relative isolate py-24 sm:py-36">
      <SectionBackground name="sunsetJeep" tone="dark" />
      <Container>
        <div className="mx-auto max-w-2xl rounded-2xl border border-straw/20 bg-canopy-deep/70 px-6 py-12 text-center text-straw backdrop-blur-md sm:px-12">
          <TextReveal as="h2" text={title} className="text-3xl font-semibold sm:text-4xl" />
          <p className="mx-auto mt-3 max-w-md">Send us your date and hotel area. We will take it from there.</p>
          <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <MagneticButton>
              <WhatsAppButton topic={topic} location="cta-banner" />
            </MagneticButton>
            <EmailLink href={mailtoUrl(`Safari enquiry: ${topic}`)} location="cta-banner" variant="outlineLight" className="border-straw" />
          </div>
        </div>
      </Container>
    </section>
  );
}
