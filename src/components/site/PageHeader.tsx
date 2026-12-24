import type { MediaItem } from "@/content/media";

import { Film } from "./Media";
import { Reveal, Words } from "./Reveal";

/** Full-bleed opening for pages that lead with an image. */
export function CinematicHeader({
  eyebrow,
  title,
  lede,
  item,
}: {
  eyebrow: string;
  title: string;
  lede?: string;
  item: MediaItem;
}) {
  return (
    <header className="relative isolate flex min-h-[34rem] items-end bg-navy text-ivory h-[78svh]">
      <Film item={item} priority drift alt="" className="absolute inset-0 -z-10" />
      <div className="absolute inset-0 -z-10 bg-linear-to-t from-navy via-navy/45 to-navy/35" />
      <div className="shell grid-12 pb-14 lg:pb-20">
        <div className="col-span-12 lg:col-span-9">
          <Reveal as="p" kind="fade" className="eyebrow text-gold">
            {eyebrow}
          </Reveal>
          <Words as="h1" text={title} className="display-xl mt-6" />
        </div>
        {lede ? (
          <Reveal as="p" delay={250} className="lede col-span-12 mt-8 max-w-xl text-ivory/85 lg:col-span-5 lg:col-start-8 lg:mt-10">
            {lede}
          </Reveal>
        ) : null}
      </div>
    </header>
  );
}

/** Typographic opening for reading pages, on ivory. */
export function EditorialHeader({
  eyebrow,
  title,
  lede,
  aside,
}: {
  eyebrow: string;
  title: string;
  lede?: string;
  aside?: React.ReactNode;
}) {
  return (
    <header className="shell pb-14 pt-36 lg:pb-20 lg:pt-48">
      <div className="grid-12 items-end gap-y-8">
        <div className="col-span-12 lg:col-span-8">
          <Reveal as="p" kind="fade" className="eyebrow flex items-center gap-4 text-gold-deep">
            <span className="h-px w-10 bg-gold" aria-hidden="true" />
            {eyebrow}
          </Reveal>
          <Words as="h1" text={title} className="display-xl mt-7 text-navy" />
        </div>
        <div className="col-span-12 lg:col-span-4 lg:pb-3">
          {lede ? (
            <Reveal as="p" delay={200} className="lede max-w-md text-muted-foreground">
              {lede}
            </Reveal>
          ) : null}
          {aside}
        </div>
      </div>
      <div className="mt-14 h-px bg-line lg:mt-20" />
    </header>
  );
}

/** A marked gap where the school's own material belongs. */
export function Pending({ children, tone = "light" }: { children: React.ReactNode; tone?: "light" | "dark" }) {
  return (
    <span
      className={
        tone === "light"
          ? "border-b border-dashed border-gold-deep/60 text-muted-foreground"
          : "border-b border-dashed border-gold/60 text-ivory/70"
      }
    >
      {children}
    </span>
  );
}

export function SampleTag({ tone = "light" }: { tone?: "light" | "dark" }) {
  return (
    <span className={tone === "light" ? "eyebrow text-gold-deep" : "eyebrow text-gold"} title="Layout placeholder">
      Sample
    </span>
  );
}
