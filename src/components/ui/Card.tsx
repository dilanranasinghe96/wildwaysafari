import { cn } from "@/lib/utils";

export function Card({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("rounded-2xl border border-canopy/10 bg-straw-light p-6 sm:p-8", className)}
      {...props}
    />
  );
}
