"use client";

import { usePathname } from "next/navigation";
import { MessageCircle } from "lucide-react";
import { parks } from "@/data/parks";
import { enquiryText, whatsappUrl } from "@/lib/whatsapp";

export function FloatingWhatsApp() {
  const pathname = usePathname();
  const park = parks.find((p) => pathname.endsWith(p.slug));
  const topic = park ? `${park.name} safari` : pathname === "/" ? undefined : `${pathname.slice(1)} page enquiry`;

  return (
    <a
      href={whatsappUrl(enquiryText(topic))}
      target="_blank"
      rel="noopener noreferrer"
      data-cta="whatsapp"
      data-cta-location="floating"
      aria-label="Book on WhatsApp"
      className="fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 grid size-14 place-items-center rounded-full bg-amber text-canopy shadow-lg shadow-black/30"
    >
      <span aria-hidden className="pulse-ring" />
      <MessageCircle aria-hidden className="size-7" />
    </a>
  );
}
