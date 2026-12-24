const base =
  "inline-flex min-h-12 items-center justify-center px-7 text-[0.6875rem] font-semibold uppercase tracking-[0.22em] transition-colors duration-500 ease-film disabled:pointer-events-none disabled:opacity-60";

/** Shared button treatments: square, typographic, no shadows. */
export const btn = {
  gold: `${base} bg-gold text-navy hover:bg-ivory`,
  light: `${base} border border-ivory/50 text-ivory hover:border-ivory hover:bg-ivory hover:text-navy`,
  navy: `${base} bg-navy text-ivory hover:bg-navy-soft`,
  dark: `${base} border border-navy/40 text-navy hover:bg-navy hover:text-ivory`,
};
