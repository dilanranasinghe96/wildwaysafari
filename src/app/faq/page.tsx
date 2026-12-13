import { JsonLd } from "@/components/seo/JsonLd";
import { CTABanner } from "@/components/sections/CTABanner";
import { FAQ } from "@/components/sections/FAQ";
import { PageHero } from "@/components/sections/PageHero";
import { WhatsAppButton } from "@/components/ui/Button";
import { faqs } from "@/data/faqs";
import { breadcrumbJsonLd, faqJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Safari FAQ | Dambulla & Sigiriya",
  description:
    "Answers about booking a Sigiriya elephant safari: which park, private or shared jeeps, pickup, what to bring and sightings.",
  path: "/faq",
});

export default function FaqPage() {
  return (
    <>
      <JsonLd data={[faqJsonLd(faqs), breadcrumbJsonLd([{ name: "FAQ", path: "/faq" }])]} />
      <PageHero
        title="Safari questions, answered"
        intro="The things travellers usually ask before their first elephant safari."
        crumbs={[{ name: "FAQ" }]}
        image="forest"
      >
        <WhatsAppButton topic="a safari question" location="faq-hero" />
      </PageHero>
      <FAQ items={faqs} title="All questions" />
      <CTABanner />
    </>
  );
}
