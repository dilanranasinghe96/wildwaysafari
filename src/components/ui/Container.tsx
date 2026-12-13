import { TextReveal } from "@/components/animations/TextReveal";
import { cn } from "@/lib/utils";

export function Container({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return <div className={cn("mx-auto w-full max-w-6xl px-6 lg:px-8", className)}>{children}</div>;
}

export function SectionHeading({
  title,
  intro,
  dark = false,
  as = "h2",
  className,
}: {
  title: string;
  intro?: string;
  dark?: boolean;
  as?: "h1" | "h2";
  className?: string;
}) {
  return (
    <div className={cn("max-w-2xl", className)}>
      <TextReveal
        as={as}
        text={title}
        className={cn(
          "text-3xl leading-tight font-semibold sm:text-4xl lg:text-5xl",
          dark ? "text-straw text-shadow-lg" : "text-canopy",
        )}
      />
      {intro && (
        <p className={cn("mt-4 text-lg leading-relaxed", dark ? "text-straw-light text-shadow-lg" : "text-canopy")}>
          {intro}
        </p>
      )}
    </div>
  );
}
