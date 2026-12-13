import { SectionBackground } from "@/components/ui/SectionBackground";
import Link from "next/link";
import { Accordion } from "@/components/ui/Accordion";
import { WhatsAppButton } from "@/components/ui/Button";
import { Container, SectionHeading } from "@/components/ui/Container";
import type { Faq } from "@/types";

export function FAQ({
  items,
  title = "Questions before you book",
  topic = "a question before booking",
  moreLink = false,
}: {
  items: Faq[];
  title?: string;
  topic?: string;
  moreLink?: boolean;
}) {
  return (
    <section id="faqs" className="relative isolate py-16 sm:py-24">
      <SectionBackground name="savanna" tone="light" />
      <Container className="max-w-3xl">
        <SectionHeading title={title} />
        <div className="mt-8">
          <Accordion items={items} />
        </div>
        <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3">
          <WhatsAppButton topic={topic} location="faq">
            Ask on WhatsApp
          </WhatsAppButton>
          {moreLink && (
            <Link href="/faq" className="link-underline inline-flex min-h-11 items-center font-bold">
              See all questions
            </Link>
          )}
        </div>
      </Container>
    </section>
  );
}
