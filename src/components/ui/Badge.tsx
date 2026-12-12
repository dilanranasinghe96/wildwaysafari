import { cn } from "@/lib/utils";

export function Badge({ className, ...props }: React.HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full bg-mist px-3 py-1 text-sm font-semibold text-canopy",
        className,
      )}
      {...props}
    />
  );
}
