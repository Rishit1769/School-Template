import { Link } from "@tanstack/react-router";

import { Picture } from "@/components/site/Media";
import { Parallax } from "@/components/site/motion";
import { CinematicHeader } from "@/components/site/PageHeader";
import { Reveal, Words } from "@/components/site/Reveal";
import { media } from "@/content/media";
import { divisions, type DivisionSlug } from "@/content/school";

import { Ledger, NextStep } from "./Blocks";

export function divisionBySlug(slug: DivisionSlug) {
  const d = divisions.find((x) => x.slug === slug);
  if (!d) throw new Error(`Unknown division: ${slug}`);
  return d;
}

/** One academic division. The four pages share this composition and differ in content. */
export function DivisionPage({ slug }: { slug: DivisionSlug }) {
  const d = divisionBySlug(slug);
  const index = divisions.indexOf(d);
  const next = divisions[(index + 1) % divisions.length];

  return (
    <>
      <CinematicHeader eyebrow={`Academics / ${d.stage}`} title={d.name} lede={d.headline} item={media[d.media]} />

      <section className="shell grid-12 gap-y-12 py-24 lg:py-36">
        <div className="col-span-12 lg:col-span-5">
          <p className="eyebrow text-gold-deep">Our approach</p>
          <Words as="h2" text={d.philosophy.split(". ")[0] + "."} className="display-md mt-6 text-navy" />
          <p className="mt-10 border-l border-gold pl-6 font-serif text-3xl italic leading-snug text-navy">“{d.question}”</p>
          <p className="eyebrow mt-4 pl-6 text-muted-foreground">The question of these years</p>
        </div>
        <Reveal className="col-span-12 space-y-6 text-lg leading-relaxed text-foreground/85 lg:col-span-6 lg:col-start-7">
          <p>{d.philosophy}</p>
          <p>{d.experience}</p>
        </Reveal>
      </section>

      <section className="bg-paper py-24 lg:py-32">
        <div className="shell grid-12 gap-y-12">
          <Reveal as="figure" kind="mask" className="col-span-12 aspect-[4/3] overflow-hidden lg:col-span-6 lg:aspect-[4/5]">
            <Parallax>
              <Picture item={media[d.secondaryMedia]} />
            </Parallax>
          </Reveal>
          <div className="col-span-12 lg:col-span-5 lg:col-start-8">
            <p className="eyebrow text-gold-deep">The shape of the day</p>
            <h2 className="display-md mt-6 text-navy">How the time is spent.</h2>
            <div className="mt-10">
              <Ledger items={d.rhythm} />
            </div>
          </div>
        </div>
      </section>

      <section className="shell grid-12 gap-y-10 py-24 lg:py-32">
        <div className="col-span-12 lg:col-span-4">
          <p className="eyebrow text-gold-deep">In brief</p>
          <h2 className="display-md mt-6 text-navy">What families can expect.</h2>
        </div>
        <ul className="col-span-12 border-t border-navy/30 lg:col-span-7 lg:col-start-6">
          {d.features.map((f, i) => (
            <Reveal as="li" key={f} delay={i * 70} className="flex items-baseline gap-6 border-b border-line py-5 font-serif text-2xl text-navy lg:text-3xl">
              <span className="eyebrow font-sans tabular-nums text-gold-deep">{String(i + 1).padStart(2, "0")}</span>
              {f}
            </Reveal>
          ))}
        </ul>
        {next ? (
          <div className="col-span-12 mt-8 flex flex-wrap items-center justify-between gap-6 border-t border-line pt-8">
            <Link to="/academics" className="link-arrow text-navy">
              The curriculum
            </Link>
            <Link to={next.to} className="link-arrow text-navy">
              Next: {next.name}
            </Link>
          </div>
        ) : null}
      </section>

      <NextStep eyebrow="Admissions" title={`Considering ${d.name.toLowerCase()} for your child?`} to="/admissions" hash="enquire" label="Begin an Enquiry" />
    </>
  );
}
