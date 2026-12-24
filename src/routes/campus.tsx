import { createFileRoute } from "@tanstack/react-router";

import { NextStep } from "@/components/pages/Blocks";
import { Picture } from "@/components/site/Media";
import { Parallax } from "@/components/site/motion";
import { CinematicHeader } from "@/components/site/PageHeader";
import { Reveal, Words } from "@/components/site/Reveal";
import { media } from "@/content/media";
import { spaces } from "@/content/school";
import { seo } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/campus")({
  head: () => seo("Campus facilities", "Classrooms, laboratories, the library, auditorium, studios and sports grounds: the places where school life happens."),
  component: Campus,
});

function Campus() {
  const [first, ...rest] = spaces;
  return (
    <>
      <CinematicHeader
        eyebrow="Campus Life / Facilities"
        title={"Rooms that ask\nsomething of you."}
        lede="A good building teaches quietly. Ours were made for concentration, for conversation and for making things."
        item={media.library}
      />

      {first ? (
        <section className="shell grid-12 items-end gap-y-10 py-24 lg:py-36">
          <div className="col-span-12 lg:col-span-5">
            <p className="eyebrow text-gold-deep">01 / {String(spaces.length).padStart(2, "0")}</p>
            <Words as="h2" text={first.name} className="display-lg mt-6 text-navy" />
            <p className="lede mt-6 max-w-md text-muted-foreground">{first.text}</p>
            <p className="eyebrow mt-8 text-navy/70">{first.details.join("  ·  ")}</p>
          </div>
          <Reveal as="figure" kind="mask" className="col-span-12 aspect-[4/5] overflow-hidden md:col-span-8 lg:col-span-5 lg:col-start-8">
            <Parallax>
              <Picture item={media[first.media]} />
            </Parallax>
          </Reveal>
        </section>
      ) : null}

      <section className="bg-paper">
        {rest.map((s, i) => {
          const wide = i % 3 === 0;
          const flip = i % 2 === 1;
          return (
            <article key={s.name} className="border-b border-line">
              <div className={cn("shell grid-12 items-center gap-y-8 py-16 lg:py-24")}>
                <Reveal
                  as="figure"
                  kind="mask"
                  className={cn(
                    "col-span-12 overflow-hidden",
                    wide ? "aspect-[16/9] lg:col-span-8" : "aspect-[4/3] lg:col-span-6",
                    flip && (wide ? "lg:col-start-5 lg:row-start-1" : "lg:col-start-7 lg:row-start-1"),
                  )}
                >
                  <Picture item={media[s.media]} />
                </Reveal>
                <Reveal
                  delay={120}
                  className={cn(
                    "col-span-12",
                    wide ? "lg:col-span-3" : "lg:col-span-4",
                    flip ? "lg:col-start-1 lg:row-start-1" : wide ? "lg:col-start-10" : "lg:col-start-8",
                  )}
                >
                  <p className="eyebrow tabular-nums text-gold-deep">
                    {String(i + 2).padStart(2, "0")} / {String(spaces.length).padStart(2, "0")}
                  </p>
                  <h2 className="display-md mt-5 text-navy">{s.name}</h2>
                  <p className="mt-4 text-muted-foreground">{s.text}</p>
                  <ul className="mt-6 border-t border-line text-sm">
                    {s.details.map((d) => (
                      <li key={d} className="border-b border-line py-2.5 text-navy">
                        {d}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              </div>
            </article>
          );
        })}
      </section>

      <NextStep eyebrow="Visit" title="The campus is best understood on foot." to="/admissions" hash="visit" label="Schedule a Campus Visit" />
    </>
  );
}
