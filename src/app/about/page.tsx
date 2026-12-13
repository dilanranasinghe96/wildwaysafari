import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/animations/TextReveal";
import { JsonLd } from "@/components/seo/JsonLd";
import { CTABanner } from "@/components/sections/CTABanner";
import { PageHero } from "@/components/sections/PageHero";
import { WhatsAppButton } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionBackground } from "@/components/ui/SectionBackground";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "About WildWay Safari, Dambulla",
  description:
    "WildWay Safari is a Dambulla jeep safari operator for elephant trips to Minneriya, Kaudulla and Hurulu Eco Park. Meet us.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "About", path: "/about" }])} />
      <PageHero
        title="A Dambulla safari team"
        intro="We take travellers out to see wild Asian elephants, and help them pick the right park for the day."
        crumbs={[{ name: "About" }]}
        image="sunsetJeep"
      >
        <WhatsAppButton topic="learning about your safaris" location="about-hero" />
      </PageHero>
      <div className="relative isolate">
      <SectionBackground name="morning" tone="light" />
      <Container className="grid items-center gap-10 py-14 md:grid-cols-2">
        <Reveal className="rounded-2xl bg-straw-light/90 p-6 shadow-lg shadow-canopy/10 backdrop-blur-sm sm:p-8">
          <h2 className="text-3xl font-semibold">How we like to run a safari</h2>
          <p className="mt-4 text-lg leading-relaxed text-ink-soft">
            Good elephant watching is patient. We aim to give animals room, keep the noise down and let
            you enjoy the moment without rushing to the next one.
          </p>
          <p className="mt-4 text-lg leading-relaxed text-ink-soft">
            Because herds move between Minneriya, Kaudulla and Hurulu, we would rather tell you where
            they have been seen lately than sell you a fixed route.
          </p>
          <p className="mt-4">
            <Link href="/safaris" className="font-bold text-clay-deep underline">
              Compare our three safari parks
            </Link>
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <Image
            src="/images/jeep/jeep-guests.jpg"
            alt="TODO: the WildWay team with their safari jeep"
            width={900}
            height={1200}
            sizes="(min-width: 768px) 50vw, 100vw"
            className="h-auto w-full rounded-2xl"
          />
        </Reveal>
      </Container>
      </div>
      <CTABanner topic="a safari (I read your About page)" />
    </>
  );
}
