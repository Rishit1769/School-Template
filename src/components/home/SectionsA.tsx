import { Link } from "@tanstack/react-router";
import { useState } from "react";

import { Emblem } from "@/components/site/Emblem";
import { Film, Picture } from "@/components/site/Media";
import { Parallax, useActiveStep } from "@/components/site/motion";
import { Counter, Reveal, Words } from "@/components/site/Reveal";
import { media } from "@/content/media";
import { divisions, figures } from "@/content/school";
import { site } from "@/content/site";
import { cn } from "@/lib/utils";

/** Section 03: institutional introduction, set like a brochure spread. */
export function Introduction() {
  return (
    <section className="bg-background pb-24 lg:pb-40" aria-labelledby="intro-title">
      <div className="shell grid-12 items-end gap-y-12">
        <Reveal as="figure" kind="mask" className="col-span-10 aspect-[4/5] overflow-hidden lg:col-span-5">
          <Parallax>
            <Picture item={media.architecture} />
          </Parallax>
        </Reveal>

        <div className="col-span-12 lg:col-span-6 lg:col-start-7 lg:pb-10">
          <Reveal as="p" kind="fade" className="eyebrow flex items-center gap-4 text-gold-deep">
            <span className="h-px w-10 bg-gold" aria-hidden="true" />
            The School
          </Reveal>
          <Words
            as="h2"
            text="A place built for the long work of growing up."
            className="display-lg mt-7 text-navy"
          />
          <Reveal delay={150} className="mt-9 grid gap-6 text-muted-foreground md:grid-cols-2 md:gap-10">
            <p>
              {site.name} takes children at the very start of their schooling and sees them through to its end. That
              continuity matters: teachers here watch a child become a young adult, and plan accordingly.
            </p>
            <p>
              We teach subjects properly, ask students to finish what they begin, and give them a school life wide
              enough to find out what they are good at, and what they are for.
            </p>
          </Reveal>
          <Reveal delay={250} className="mt-12 flex flex-wrap items-center justify-between gap-6 border-t border-line pt-7">
            <Link to="/about" className="link-arrow text-navy">
              Discover Our Story
            </Link>
            <Emblem className="h-12 w-10 text-navy" />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/** Section 04: the school in numbers. Figures stay blank until verified. */
export function Numbers() {
  const verified = figures.some((f) => f.value !== null);
  return (
    <section className="bg-paper py-24 lg:py-36" aria-labelledby="numbers-title">
      <div className="shell grid-12 gap-y-14">
        <div className="col-span-12 lg:col-span-3">
          <Reveal as="p" kind="fade" className="eyebrow text-gold-deep">
            In numbers
          </Reveal>
          <Words as="h2" text="The measure of a school." className="display-md mt-6 text-navy" />
          {!verified ? (
            <Reveal as="p" delay={150} className="mt-6 max-w-xs text-sm text-muted-foreground">
              These figures will be published once the school has verified them.
            </Reveal>
          ) : null}
        </div>
        <dl className="col-span-12 grid grid-cols-2 lg:col-span-8 lg:col-start-5 lg:grid-cols-3">
          {figures.map((f, i) => (
            <Reveal
              key={f.label}
              delay={(i % 3) * 110}
              className={cn(
                "flex flex-col-reverse border-t border-line py-8 pr-4 lg:py-10",
                i % 2 === 1 && "pl-5 lg:pl-0",
                i % 3 !== 0 && "lg:pl-10",
              )}
            >
              <dt>
                <span className="block text-sm font-semibold text-navy">{f.label}</span>
                <span className="mt-1 block text-xs text-muted-foreground">{f.note}</span>
              </dt>
              <dd className="mb-5 font-serif text-[clamp(3.25rem,7vw,6.5rem)] leading-none tracking-[-0.03em] text-navy">
                <Counter value={f.value} {...(f.suffix ? { suffix: f.suffix } : {})} />
              </dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}

/** Section 05: four academic divisions. The image holds still while the text moves past it. */
export function Academics() {
  const [active, setActive] = useState(0);
  const steps = useActiveStep(divisions.length, setActive);

  return (
    <section className="bg-navy text-ivory" aria-labelledby="academics-title">
      <div className="shell pt-24 lg:pt-36">
        <div className="grid-12 items-end gap-y-6 border-b border-line-dark pb-12">
          <div className="col-span-12 lg:col-span-7">
            <p className="eyebrow text-gold">Academic life</p>
            <Words as="h2" text="One education, in four movements." className="display-lg mt-6" />
          </div>
          <Reveal as="p" delay={150} className="col-span-12 max-w-md text-ivory/75 lg:col-span-4 lg:col-start-9">
            Each stage has its own character and its own teachers, and each is planned with the next in mind.
          </Reveal>
        </div>
      </div>

      <div className="shell grid-12">
        <div className="col-span-7 hidden lg:block">
          <div className="sticky top-0 flex h-svh items-center py-28">
            <div className="relative size-full overflow-hidden">
              {divisions.map((d, i) => (
                <div
                  key={d.slug}
                  aria-hidden={i !== active}
                  className={cn(
                    "absolute inset-0 transition-opacity duration-[1100ms] ease-film motion-reduce:transition-none",
                    i === active ? "opacity-100" : "opacity-0",
                  )}
                >
                  <Film item={media[d.media]} drift={i === active} className="size-full" />
                </div>
              ))}
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between bg-linear-to-t from-navy/80 to-transparent p-7">
                <p className="font-serif text-2xl italic">“{divisions[active]?.question}”</p>
                <p className="eyebrow tabular-nums">
                  {String(active + 1).padStart(2, "0")} / {String(divisions.length).padStart(2, "0")}
                </p>
              </div>
            </div>
          </div>
        </div>

        <ol className="col-span-12 lg:col-span-4 lg:col-start-9">
          {divisions.map((d, i) => (
            <li
              key={d.slug}
              ref={(el) => {
                steps.current[i] = el;
              }}
              className="flex flex-col justify-center border-b border-line-dark py-14 last:border-b-0 lg:min-h-[88svh] lg:py-20"
            >
              <div className="mb-8 aspect-[4/3] overflow-hidden lg:hidden">
                <Picture item={media[d.media]} />
              </div>
              <p className="eyebrow flex items-center gap-4 text-gold">
                <span className="tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                <span className="h-px w-8 bg-gold/60" aria-hidden="true" />
                {d.stage}
              </p>
              <h3 className="display-md mt-5">{d.name}</h3>
              <p className="mt-4 font-serif text-xl italic leading-snug text-ivory/90">{d.headline}</p>
              <p className="mt-6 text-[0.9375rem] text-ivory/75">{d.philosophy}</p>
              <p className="mt-4 text-[0.9375rem] text-ivory/75">{d.experience}</p>
              <ul className="mt-7 border-t border-line-dark text-sm">
                {d.features.map((f) => (
                  <li key={f} className="border-b border-line-dark py-3 text-ivory/90">
                    {f}
                  </li>
                ))}
              </ul>
              <Link to={d.to} className="link-arrow mt-9 self-start text-gold">
                {d.name}
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
