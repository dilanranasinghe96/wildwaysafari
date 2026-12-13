import Image from "next/image";
import Link from "next/link";
import { SectionDivider } from "@/components/animations/SectionDivider";
import { Container } from "@/components/ui/Container";
import { backgrounds, type BackgroundName } from "@/data/backgrounds";

export function PageHero({
  title,
  intro,
  crumbs,
  children,
  image = "dusk",
}: {
  title: string;
  intro: string;
  crumbs: { name: string; href?: string }[];
  children?: React.ReactNode;
  image?: BackgroundName;
}) {
  return (
    <header className="relative isolate bg-canopy-deep pt-24 text-straw sm:pt-32">
      <div aria-hidden className="absolute inset-0 -z-10">
        <Image
          src={backgrounds[image]}
          alt=""
          fill
          priority
          sizes="(max-width: 768px) 250vw, 100vw"
          className="object-cover object-bottom"
        />
        <div className="absolute inset-0 bg-linear-to-r from-canopy-deep/90 via-canopy-deep/75 to-canopy-deep/45 max-md:to-canopy-deep/70" />
      </div>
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
      <SectionDivider className="mt-16 text-straw sm:mt-24" />
    </header>
  );
}
