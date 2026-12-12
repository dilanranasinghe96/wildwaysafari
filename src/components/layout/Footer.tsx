import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { SectionDivider } from "@/components/animations/SectionDivider";
import { WhatsAppButton } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { parks } from "@/data/parks";
import { navLinks, site } from "@/data/site";
import { mailtoUrl } from "@/lib/mailto";

const link = "link-underline inline-flex min-h-11 items-center";

export function Footer() {
  return (
    <footer className="bg-canopy-deep text-mist">
      <div className="bg-straw">
        <SectionDivider variant="acacia" className="text-canopy-deep" />
      </div>
      <Container className="grid gap-10 pt-12 pb-28 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Image src="/logo.png" alt={`${site.name} logo`} width={72} height={72} />
          <p className="mt-3 font-display text-2xl text-straw">{site.tagline}</p>
          <p className="mt-2 text-sm leading-relaxed">{site.description}</p>
          <WhatsAppButton location="footer" className="mt-5" />
        </div>
        <nav aria-label="Safaris">
          <p className="font-bold text-straw">Safaris</p>
          <ul className="mt-2">
            {parks.map((p) => (
              <li key={p.id}>
                <Link href={`/safaris/${p.slug}`} className={link}>
                  {p.shortName} safari
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Company">
          <p className="font-bold text-straw">Company</p>
          <ul className="mt-2">
            {[...navLinks, { href: "/privacy", label: "Privacy" }].map((l) => (
              <li key={l.href}>
                <Link href={l.href} className={link}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="font-bold text-straw">Contact</p>
          <ul className="mt-2 text-sm">
            <li>
              <a href={`tel:${site.contact.phoneE164}`} className={`${link} gap-2`}>
                <Phone aria-hidden className="size-4" /> {site.contact.phoneDisplay}
              </a>
            </li>
            <li>
              <a
                href={mailtoUrl("Safari enquiry")}
                data-cta="email"
                data-cta-location="footer"
                className={`${link} gap-2 break-all`}
              >
                <Mail aria-hidden className="size-4 shrink-0" /> {site.contact.email}
              </a>
            </li>
            <li className="flex min-h-11 items-center gap-2">
              <MapPin aria-hidden className="size-4" /> {site.location.city}, {site.location.country}
            </li>
            <li className="flex gap-6">
              <a href={site.social.facebook} target="_blank" rel="noopener noreferrer" className={link}>
                Facebook
              </a>
              <a href={site.social.tripadvisor} target="_blank" rel="noopener noreferrer" className={link}>
                TripAdvisor
              </a>
            </li>
          </ul>
        </div>
      </Container>
      <p className="border-t border-straw/10 px-6 py-5 pr-24 text-center text-sm">
        © {new Date().getFullYear()} {site.name}. All rights reserved.
      </p>
    </footer>
  );
}
