import Link from "next/link";
import { SectionDivider } from "@/components/animations/SectionDivider";
import { Container } from "@/components/ui/Container";

export function PageHero({
  title,
  intro,
  crumbs,
  children,
}: {
  title: string;
  intro: string;
  crumbs: { name: string; href?: string }[];
  children?: React.ReactNode;
}) {
  return (
    <header className="bg-linear-to-b from-canopy-deep to-canopy pt-24 text-straw sm:pt-32">
      <Container>
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-x-2 text-sm text-mist">
            <li>
              <Link href="/" className="link-underline inline-flex min-h-11 items-center">
                Home
              </Link>
            </li>
            {crumbs.map((c) => (
              <li key={c.name} className="flex items-center gap-2">
                <span aria-hidden>/</span>
                {c.href ? (
                  <Link href={c.href} className="link-underline inline-flex min-h-11 items-center">
                    {c.name}
                  </Link>
                ) : (
                  <span aria-current="page">{c.name}</span>
                )}
              </li>
            ))}
          </ol>
        </nav>
        <h1 className="mt-4 max-w-3xl text-4xl leading-tight font-semibold sm:text-6xl">{title}</h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-mist">{intro}</p>
        {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
      </Container>
      <SectionDivider className="mt-10 text-straw" />
    </header>
  );
}
