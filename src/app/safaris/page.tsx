import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/animations/TextReveal";
import { JsonLd } from "@/components/seo/JsonLd";
import { ComboTours } from "@/components/sections/ComboTours";
import { CTABanner } from "@/components/sections/CTABanner";
import { PageHero } from "@/components/sections/PageHero";
import { ButtonLink, WhatsAppButton } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SeasonBar } from "@/components/ui/SeasonBar";
import { parks } from "@/data/parks";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Elephant Jeep Safaris near Sigiriya | WildWay",
  description:
    "Compare Minneriya, Kaudulla and Hurulu Eco Park jeep safaris from Dambulla and Sigiriya. Private or shared. Enquire on WhatsApp.",
  path: "/safaris",
});

export default function SafarisPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Safaris", path: "/safaris" }])} />
      <PageHero
        title="Jeep safaris to see wild elephants"
        intro="Three parks within reach of Dambulla and Sigiriya. Compare them here, then let us recommend one for your date."
        crumbs={[{ name: "Safaris" }]}
        image="lake"
      >
        <WhatsAppButton topic="comparing the three parks" location="safaris-hero" />
      </PageHero>
      <Container className="space-y-10 py-12">
        {parks.map((park) => (
          <Reveal key={park.id}>
            <article className="grid overflow-hidden rounded-2xl border border-canopy/10 bg-straw-light md:grid-cols-2">
              <div className="relative min-h-64">
                <Image src={park.image} alt={park.imageAlt} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
              </div>
              <div className="space-y-4 p-6 sm:p-8">
                <h2 className="text-3xl font-semibold">{park.name}</h2>
                <p className="leading-relaxed text-ink-soft">{park.summary}</p>
                <SeasonBar months={park.bestMonths} note={park.seasonNote} />
                <div className="flex flex-wrap gap-3">
                  <WhatsAppButton topic={`${park.name} safari`} location={`safaris-${park.id}`} />
                  <ButtonLink href={`/safaris/${park.slug}`} variant="outlineDark">
                    {park.shortName} safari guide
                  </ButtonLink>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
        <p className="text-ink-soft">
          Still deciding? Read our{" "}
          <Link href="/faq" className="font-bold text-clay-deep underline">
            safari questions and answers
          </Link>
          .
        </p>
      </Container>
      <ComboTours />
      <CTABanner topic="choosing a safari park" />
    </>
  );
}
