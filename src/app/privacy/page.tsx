import { JsonLd } from "@/components/seo/JsonLd";
import { PageHero } from "@/components/sections/PageHero";
import { WhatsAppButton } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { site } from "@/data/site";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Privacy Policy | WildWay Safari",
  description:
    "How WildWay Safari handles booking details sent by WhatsApp or email, what this website stores and how to contact us.",
  path: "/privacy",
});

const sections = [
  {
    heading: "Booking details",
    body: "This website has no booking database. The details you type into the form stay in your browser until you choose to send them. They then travel to us through WhatsApp or your email provider, whose own privacy policies apply.",
  },
  {
    heading: "How we use your details",
    body: "We use them to answer your enquiry, arrange your safari and pickup, and keep a record of your booking. We do not sell them.",
  },
  {
    heading: "Storage on your device",
    body: "We store one short-lived browser session value so the intro animation plays only once per visit.",
  },
  {
    heading: "Analytics",
    body: "If analytics is switched on, Google Analytics may set cookies and measure page views and button clicks. You can block these in your browser settings.",
  },
  {
    heading: "Your choices",
    body: `To ask what we hold about you, or to have it corrected or deleted, email ${site.contact.email}.`,
  },
];

export default function PrivacyPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Privacy", path: "/privacy" }])} />
      <PageHero title="Privacy policy" intro="A plain summary of what happens to your information." crumbs={[{ name: "Privacy" }]} image="night" />
      <Container className="max-w-3xl space-y-8 py-12">
        {sections.map((s) => (
          <section key={s.heading}>
            <h2 className="text-2xl font-semibold">{s.heading}</h2>
            <p className="mt-2 leading-relaxed text-ink-soft">{s.body}</p>
          </section>
        ))}
        <p className="text-sm text-ink-soft">Last updated: December 2026</p>
        <WhatsAppButton topic="a privacy question" location="privacy">
          Contact us on WhatsApp
        </WhatsAppButton>
      </Container>
    </>
  );
}
