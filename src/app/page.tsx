import { FootprintTrail } from "@/components/animations/FootprintTrail";
import { JeepRoadScroll } from "@/components/animations/JeepRoadScroll";
import { Marquee } from "@/components/animations/Marquee";
import { BookingForm } from "@/components/sections/BookingForm";
import { ComboTours } from "@/components/sections/ComboTours";
import { CTABanner } from "@/components/sections/CTABanner";
import { FAQ } from "@/components/sections/FAQ";
import { Gallery } from "@/components/sections/Gallery";
import { Hero } from "@/components/sections/Hero";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { Packages } from "@/components/sections/Packages";
import { ParksShowcase } from "@/components/sections/ParksShowcase";
import { Reviews } from "@/components/sections/Reviews";
import { TipsExpect } from "@/components/sections/TipsExpect";
import { TrustStrip } from "@/components/sections/TrustStrip";
import { WhyWildWay } from "@/components/sections/WhyWildWay";
import { faqs } from "@/data/faqs";
import { parks } from "@/data/parks";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Sri Lanka Elephant Safari from Dambulla | WildWay",
  description:
    "Private and shared Dambulla jeep safaris to Minneriya, Kaudulla and Hurulu. See wild elephants near Sigiriya. Book on WhatsApp.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <Hero />
      <JeepRoadScroll>
        <TrustStrip />
        <Marquee items={[...parks.map((p) => p.name), "Discover the Wild"]} />
        <WhyWildWay />
        <FootprintTrail />
        <ParksShowcase />
        <FootprintTrail flip />
        <Packages />
        <ComboTours />
        <HowItWorks />
        <FootprintTrail />
        <Gallery />
        <Reviews />
        <FootprintTrail flip />
        <TipsExpect />
        <FAQ items={faqs.slice(0, 5)} moreLink />
        <BookingForm />
        <CTABanner />
      </JeepRoadScroll>
    </>
  );
}
