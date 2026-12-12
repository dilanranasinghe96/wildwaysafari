"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { WhatsAppButton } from "@/components/ui/Button";
import { navLinks, site } from "@/data/site";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Hide while scrolling down, show again on the way up.
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      if (Math.abs(y - last) > 6) {
        setHidden(y > last && y > 160);
        last = y;
      }
    };
    const initial = requestAnimationFrame(onScroll);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(initial);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <header
      onFocusCapture={() => setHidden(false)}
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b text-straw transition-transform duration-300",
        scrolled ? "border-straw/10 bg-canopy/85 backdrop-blur-md" : "border-transparent bg-canopy/30",
        hidden && "-translate-y-full",
      )}
    >
      <nav aria-label="Main" className="mx-auto flex h-18 max-w-6xl items-center justify-between gap-4 px-5 lg:px-8">
        <Link href="/" className="flex min-h-11 items-center gap-2.5">
          <Image src="/logo.png" alt="" width={44} height={44} priority />
          <span className="font-display text-xl font-semibold">{site.name}</span>
        </Link>
        <ul className="hidden items-center gap-7 md:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                aria-current={pathname.startsWith(link.href) ? "page" : undefined}
                className="link-underline inline-flex min-h-11 items-center font-semibold"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <WhatsAppButton location="navbar" className="hidden min-h-11 py-2 text-sm lg:inline-flex" />
          <MobileMenu />
        </div>
      </nav>
    </header>
  );
}
