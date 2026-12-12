"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { GalleryItem } from "@/types";

const control =
  "grid size-12 place-items-center rounded-full bg-straw text-canopy hover:bg-amber";

export function Lightbox({
  items,
  index,
  onChange,
}: {
  items: GalleryItem[];
  index: number | null;
  onChange: (index: number | null) => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const open = index !== null;

  // showModal() traps focus, handles Esc and returns focus to the opener on close.
  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  const step = (delta: number) => {
    if (index !== null) onChange((index + delta + items.length) % items.length);
  };
  const item = index === null ? null : items[index];

  return (
    <dialog
      ref={ref}
      aria-label="Photo viewer"
      data-lenis-prevent
      onClose={() => onChange(null)}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") step(1);
        if (e.key === "ArrowLeft") step(-1);
      }}
      onClick={(e) => e.target === e.currentTarget && onChange(null)}
      className="m-auto w-[min(94vw,64rem)] bg-transparent p-0 text-straw"
    >
      {item && (
        <figure>
          <Image
            key={item.src}
            src={item.src}
            alt={item.alt}
            width={item.width}
            height={item.height}
            sizes="94vw"
            className="mx-auto max-h-[72svh] w-auto rounded-2xl object-contain"
          />
          <figcaption className="mt-3 text-center text-sm" aria-live="polite">
            {item.alt} ({index! + 1} of {items.length})
          </figcaption>
          <div className="mt-4 flex justify-center gap-4">
            <button type="button" className={control} onClick={() => step(-1)} aria-label="Previous photo">
              <ChevronLeft aria-hidden />
            </button>
            <button type="button" className={control} onClick={() => onChange(null)} aria-label="Close viewer">
              <X aria-hidden />
            </button>
            <button type="button" className={control} onClick={() => step(1)} aria-label="Next photo">
              <ChevronRight aria-hidden />
            </button>
          </div>
        </figure>
      )}
    </dialog>
  );
}
