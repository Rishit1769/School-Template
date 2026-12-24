import { Link } from "@tanstack/react-router";
import gsap from "gsap";
import { useRef } from "react";

import { Emblem } from "@/components/site/Emblem";
import { Film } from "@/components/site/Media";
import { MOTION_OK, useScrollMotion } from "@/components/site/motion";
import { Pending } from "@/components/site/PageHeader";
import { Letters, Reveal } from "@/components/site/Reveal";
import { btn } from "@/components/site/ui";
import { media } from "@/content/media";
import { site } from "@/content/site";

/**
 * Sections 01 and 02: the film hero, and the ivory page that rises over it.
 * The hero stays fixed while the next section scrolls across it; nothing is locked,
 * and the visitor can scroll straight through.
 */
export function Hero() {
  const wrap = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const copy = useRef<HTMLDivElement>(null);
  const next = useRef<HTMLElement>(null);

  useScrollMotion((mm) => {
    mm.add(MOTION_OK, () => {
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: next.current, start: "top bottom", end: "top top", scrub: true },
      });
      tl.to(frame.current, { scale: 1.12 }, 0)
        .to(frame.current, { opacity: 0.35 }, 0.25)
        .to(copy.current, { yPercent: -18, opacity: 0 }, 0);
    });
  });

  return (
    <div ref={wrap} className="relative">
      <section className="sticky top-0 isolate flex h-svh min-h-[34rem] flex-col justify-end overflow-hidden bg-navy text-ivory" aria-label="Introduction">
        <div ref={frame} className="absolute inset-0 -z-10 will-change-transform">
          <Film
            item={media.hero}
            priority
            drift
            controls
            alt=""
            className="size-full"
            mediaClassName="object-[50%_60%]"
            controlsClassName="bottom-6 right-[clamp(1.25rem,4.2vw,4.5rem)] lg:bottom-10"
          />
          <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-navy/90 via-navy/25 to-navy/55" />
        </div>

        <div ref={copy} className="shell grid-12 pointer-events-none pb-24 lg:pb-28 [&_a]:pointer-events-auto">
          <h1 className="col-span-12 font-serif text-[clamp(2.7rem,min(8.6vw,13.5svh),8.5rem)] leading-[0.96] tracking-[-0.022em] duration-1000 ease-film animate-in fade-in-0 slide-in-from-bottom-6 fill-mode-both [animation-delay:900ms]">
            Where Curiosity
            <br />
            <em className="font-normal italic text-ivory/95">Becomes Possibility.</em>
          </h1>
          <div className="col-span-12 mt-7 flex flex-col gap-7 duration-1000 ease-film animate-in fade-in-0 fill-mode-both [animation-delay:1250ms] lg:col-span-10 lg:mt-9 lg:flex-row lg:items-end lg:gap-14">
            <p className="max-w-md text-[0.9375rem] leading-relaxed text-ivory/85 lg:text-base">
              An education that inspires discovery, develops character, and prepares students for a changing world.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link to="/about" className={btn.gold}>
                Discover Our School
              </Link>
              <Link to="/admissions" className={btn.light}>
                Explore Admissions
              </Link>
            </div>
          </div>
        </div>

        <div className="pointer-events-none absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 md:flex lg:bottom-9" aria-hidden="true">
          <span className="eyebrow text-ivory/70">Scroll</span>
          <span className="relative block h-10 w-px overflow-hidden bg-ivory/25">
            <span className="absolute inset-0 bg-ivory motion-safe:animate-[scroll-cue_2.4s_var(--ease-film)_infinite]" />
          </span>
        </div>
      </section>

      <section ref={next} className="relative z-10 bg-background" aria-label={site.name}>
        <div className="shell pb-16 pt-24 lg:pb-24 lg:pt-36">
          <Reveal kind="fade" className="flex items-center gap-5 text-navy">
            <Emblem className="h-12 w-10" />
            <span className="eyebrow text-gold-deep">
              {site.name}
              <span className="mx-3 text-gold">/</span>
              Est. {site.established ?? <Pending>year to be confirmed</Pending>}
            </span>
          </Reveal>
          <Letters
            text={site.shortName}
            className="mt-8 font-serif text-[clamp(4.25rem,19.5vw,21rem)] leading-[0.82] tracking-[-0.04em] text-navy"
          />
          <div className="mt-12 grid gap-8 border-t border-line pt-8 md:grid-cols-3 lg:mt-16">
            {[
              ["Four divisions", "Pre-primary, primary, secondary and senior secondary, on one campus."],
              ["One education", "A single, connected course from a child's first day to their last."],
              ["Every child known", "By name, by temperament and by what they find difficult."],
            ].map(([t, d], i) => (
              <Reveal key={t} delay={i * 120}>
                <p className="font-serif text-2xl text-navy">{t}</p>
                <p className="mt-2 max-w-xs text-sm text-muted-foreground">{d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
