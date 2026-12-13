import { JsonLd } from "@/components/seo/JsonLd";
import { BookingForm } from "@/components/sections/BookingForm";
import { PageHero } from "@/components/sections/PageHero";
import { EmailLink, WhatsAppButton } from "@/components/ui/Button";
import { site } from "@/data/site";
import { mailtoUrl } from "@/lib/mailto";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contact WildWay Safari | Book a Jeep",
  description:
    "Contact WildWay Safari in Dambulla on WhatsApp +94 72 250 1357 or by email to book a private or shared elephant jeep safari.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Contact", path: "/contact" }])} />
      <PageHero
        title="Talk to us"
        intro={`WhatsApp ${site.contact.phoneDisplay} or email ${site.contact.email}. We are based in ${site.location.city}, ${site.location.country}.`}
        crumbs={[{ name: "Contact" }]}
        image="morning"
      >
        <WhatsAppButton topic="contacting you" location="contact-hero" />
        <EmailLink href={mailtoUrl("Safari enquiry")} location="contact-hero" variant="outlineLight" />
      </PageHero>
      <BookingForm />
    </>
  );
}
