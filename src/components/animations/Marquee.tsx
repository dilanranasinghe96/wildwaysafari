export function Marquee({ items }: { items: string[] }) {
  const row = [...items, ...items];
  return (
    <div className="marquee overflow-hidden bg-clay py-4 text-straw-light">
      <p className="sr-only">{items.join(", ")}</p>
      <div className="marquee-track" aria-hidden>
        {[0, 1].map((half) => (
          <ul key={half} className="flex shrink-0">
            {row.map((item, i) => (
              <li key={i} className="flex items-center gap-8 pr-8 font-display text-xl whitespace-nowrap sm:text-2xl">
                {item}
                <span className="size-2 rounded-full bg-amber" />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
