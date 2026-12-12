/** Drifting dust and fireflies. Positions are deterministic so server and client match. */
export function DustParticles({ count = 18 }: { count?: number }) {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {Array.from({ length: count }, (_, i) => (
        <span
          key={i}
          className="dust"
          style={
            {
              left: `${(i * 61) % 100}%`,
              top: `${55 + ((i * 29) % 42)}%`,
              width: `${2 + (i % 3)}px`,
              height: `${2 + (i % 3)}px`,
              "--dur": `${6 + (i % 5)}s`,
              "--wd": `${(i % 7) * 0.9}s`,
              "--dx": `${((i % 5) - 2) * 18}px`,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}
