"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { WhatsAppButton } from "@/components/ui/Button";
import { navLinks } from "@/data/site";

export function MobileMenu() {
  const ref = useRef<HTMLDialogElement>(null);
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    ref.current?.close();
  }, [pathname]);

  return (
    <div className="md:hidden">
      <button
        type="button"
        className="grid size-11 place-items-center rounded-full border border-straw/40"
        aria-label="Open menu"
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => {
          ref.current?.showModal();
          setOpen(true);
        }}
      >
        <Menu aria-hidden />
      </button>
      <dialog
        ref={ref}
        aria-label="Menu"
        data-lenis-prevent
        onClose={() => setOpen(false)}
        className="m-0 h-dvh w-full overflow-y-auto bg-canopy-deep p-5 text-straw"
      >
        <div className="flex justify-end">
          <button
            type="button"
            className="grid size-11 place-items-center rounded-full border border-straw/40"
            aria-label="Close menu"
            onClick={() => ref.current?.close()}
          >
            <X aria-hidden />
          </button>
        </div>
        <ul className="mt-6 space-y-2">
          {[{ href: "/", label: "Home" }, ...navLinks].map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                onClick={() => ref.current?.close()}
                aria-current={pathname === link.href ? "page" : undefined}
                className="flex min-h-14 items-center border-b border-straw/10 font-display text-3xl aria-[current=page]:text-amber"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
        <WhatsAppButton location="mobile-menu" className="mt-8 w-full" />
      </dialog>
    </div>
  );
}
