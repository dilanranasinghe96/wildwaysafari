import Link from "next/link";
import { Mail, MessageCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { enquiryText, whatsappUrl } from "@/lib/whatsapp";

type Variant = "primary" | "outlineLight" | "outlineDark";

const variants: Record<Variant, string> = {
  primary: "bg-amber text-canopy hover:bg-straw-light",
  outlineLight: "border border-straw/50 text-straw hover:bg-straw hover:text-canopy",
  outlineDark: "border border-canopy/40 text-canopy hover:bg-canopy hover:text-straw",
};

export function buttonClass(variant: Variant = "primary", className?: string) {
  return cn(
    "relative inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 py-3 text-center text-base font-bold transition-colors duration-200 disabled:opacity-60",
    variants[variant],
    className,
  );
}

export function ButtonLink({
  href,
  variant,
  className,
  children,
}: {
  href: string;
  variant?: Variant;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <Link href={href} className={buttonClass(variant, className)}>
      {children}
    </Link>
  );
}

/** Primary call to action. `topic` is prefilled into the message; `location` is for analytics. */
export function WhatsAppButton({
  topic,
  location,
  variant = "primary",
  className,
  children = "Book on WhatsApp",
}: {
  topic?: string;
  location: string;
  variant?: Variant;
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <a
      href={whatsappUrl(enquiryText(topic))}
      target="_blank"
      rel="noopener noreferrer"
      data-cta="whatsapp"
      data-cta-location={location}
      className={buttonClass(variant, className)}
    >
      <MessageCircle aria-hidden className="size-5 shrink-0" />
      {children}
      <span className="sr-only"> (opens WhatsApp)</span>
    </a>
  );
}

export function EmailLink({
  href,
  location,
  variant = "outlineDark",
  className,
  children = "Send an email",
}: {
  href: string;
  location: string;
  variant?: Variant;
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <a
      href={href}
      data-cta="email"
      data-cta-location={location}
      className={buttonClass(variant, className)}
    >
      <Mail aria-hidden className="size-5 shrink-0" />
      {children}
    </a>
  );
}
