import { Plus } from "lucide-react";
import type { Faq } from "@/types";

/** Native <details>: keyboard accessible, works without JavaScript, answers stay crawlable. */
export function Accordion({ items }: { items: Faq[] }) {
  return (
    <div className="divide-y divide-canopy/15 rounded-2xl border border-canopy/10 bg-straw-light">
      {items.map((item) => (
        <details key={item.question} className="group px-5 sm:px-7">
          <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 py-4 text-left font-bold [&::-webkit-details-marker]:hidden">
            {item.question}
            <Plus
              aria-hidden
              className="size-5 shrink-0 text-clay transition-transform duration-300 group-open:rotate-45"
            />
          </summary>
          <p className="accordion-body pb-5 leading-relaxed text-ink-soft">{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
