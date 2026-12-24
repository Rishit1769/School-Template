import { site } from "@/content/site";
import { cn } from "@/lib/utils";

/** Placeholder emblem: an arched doorway carrying the school's initial. */
export function Emblem({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 60" className={cn("h-10 w-8", className)} aria-hidden="true" fill="none">
      <path d="M24 2C13 2 6 10 6 21v37h36V21C42 10 35 2 24 2Z" className="stroke-gold" strokeWidth="1.2" />
      <path d="M16 46 24 20l8 26M18.800 38h10.400" stroke="currentColor" strokeWidth="1.800" strokeLinecap="square" />
    </svg>
  );
}

export function Wordmark({ className, compact = false }: { className?: string; compact?: boolean }) {
  return (
    <span className={cn("flex items-center gap-3.5", className)}>
      <Emblem className={compact ? "h-9 w-7" : "h-11 w-9"} />
      <span className="flex flex-col leading-none">
        <span className="font-serif text-[1.45rem] leading-none tracking-[0.02em]">{site.shortName}</span>
        <span className="mt-1.5 text-[0.5625rem] font-semibold uppercase tracking-[0.34em] opacity-80">School</span>
      </span>
    </span>
  );
}
