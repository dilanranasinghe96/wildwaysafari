import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import { FootprintTrail } from "@/components/animations/FootprintTrail";
import { Reveal } from "@/components/animations/TextReveal";
import { JsonLd } from "@/components/seo/JsonLd";
import { BookingForm } from "@/components/sections/BookingForm";
import { CTABanner } from "@/components/sections/CTABanner";
import { FAQ } from "@/components/sections/FAQ";
import { PageHero } from "@/components/sections/PageHero";
import { ButtonLink, WhatsAppButton } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { SectionBackground } from "@/components/ui/SectionBackground";
import { SeasonBar } from "@/components/ui/SeasonBar";
import { parkBackgrounds } from "@/data/backgrounds";
import { getParkBySlug, parks } from "@/data/parks";
import { getSafari } from "@/data/safaris";
import { breadcrumbJsonLd, faqJsonLd, pageMetadata, tripJsonLd } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return parks.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const park = getParkBySlug(slug);
  const safari = park && getSafari(park.id);
  if (!park || !safari) return {};
  return pageMetadata({
    title: safari.metaTitle,
    description: safari.metaDescription,
    path: `/safaris/${park.slug}`,
  });
}

export default async function SafariPage({ params }: Props) {
  const { slug } = await params;
  const park = getParkBySlug(slug);
  const safari = park && getSafari(park.id);
  if (!park || !safari) notFound();
  const topic = `${park.name} safari`;

  return (
    <>
      <JsonLd
        data={[
          tripJsonLd(park, safari),
          faqJsonLd(safari.faqs),
          breadcrumbJsonLd([
            { name: "Safaris", path: "/safaris" },
            { name: park.name, path: `/safaris/${park.slug}` },
          ]),
        ]}
      />
      <PageHero
        image={parkBackgrounds[park.id]}
        title={safari.h1}
        intro={safari.intro}
        crumbs={[{ name: "Safaris", href: "/safaris" }, { name: park.shortName }]}
      >
        <WhatsAppButton topic={topic} location={`${park.id}-hero`} />
        <ButtonLink href="#book" variant="outlineLight">
          Use the booking form
        </ButtonLink>
      </PageHero>

      <div className="relative isolate">
      <SectionBackground name="savanna" tone="light" />
      <Container className="grid gap-10 py-12 lg:grid-cols-[3fr_2fr]">
        <div className="space-y-10">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
            <Image
              src={park.image}
              alt={park.imageAlt}
              fill
              priority
              sizes="(min-width: 1024px) 42rem, 100vw"
              className="object-cover"
            />
          </div>
          {safari.sections.map((s) => (
            <Reveal key={s.heading} className="rounded-2xl bg-straw-light/90 p-6 backdrop-blur-sm">
              <h2 className="text-3xl font-semibold">{s.heading}</h2>
              <p className="mt-3 text-lg leading-relaxed text-ink-soft">{s.body}</p>
            </Reveal>
          ))}
        </div>
        <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
          <Card>
            <h2 className="text-2xl font-semibold">Highlights</h2>
            <ul className="mt-4 space-y-2">
              {safari.highlights.map((h) => (
                <li key={h} className="flex gap-2">
                  <Check aria-hidden className="mt-0.5 size-5 shrink-0 text-clay" />
                  {h}
                </li>
              ))}
            </ul>
            <p className="mt-5 text-sm font-bold">Good for</p>
            <ul className="mt-2 flex flex-wrap gap-2">
              {safari.goodFor.map((g) => (
                <li key={g}>
                  <Badge>{g}</Badge>
                </li>
              ))}
            </ul>
            <div className="mt-5">
              <SeasonBar months={park.bestMonths} note={park.seasonNote} />
            </div>
            <WhatsAppButton topic={topic} location={`${park.id}-sidebar`} className="mt-6 w-full" />
          </Card>
          <Card>
            <h2 className="text-xl font-semibold">Other parks</h2>
            <ul className="mt-2">
              {parks
                .filter((p) => p.id !== park.id)
                .map((p) => (
                  <li key={p.id}>
                    <Link href={`/safaris/${p.slug}`} className="link-underline inline-flex min-h-11 items-center font-bold">
                      {p.shortName} safari
                    </Link>
                  </li>
                ))}
            </ul>
          </Card>
        </aside>
      </Container>
      </div>

      <FootprintTrail />
      <FAQ items={safari.faqs} title={`${park.shortName} safari questions`} topic={`a question about ${topic}`} moreLink />
      <BookingForm defaultPark={park.name} />
      <CTABanner title={`See elephants at ${park.shortName}`} topic={topic} />
    </>
  );
}
