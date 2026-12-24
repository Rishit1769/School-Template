import { createFileRoute, Link } from "@tanstack/react-router";

import { Ledger, NextStep } from "@/components/pages/Blocks";
import { Picture } from "@/components/site/Media";
import { Parallax } from "@/components/site/motion";
import { CinematicHeader } from "@/components/site/PageHeader";
import { Reveal, Words } from "@/components/site/Reveal";
import { nav } from "@/components/site/nav";
import { media } from "@/content/media";
import { values } from "@/content/school";
import { site } from "@/content/site";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/about/")({
  head: () => seo("About the school", `An introduction to ${site.name}: what we value, how we teach and the community that makes the school.`),
  component: About,
});

function About() {
  const pages = nav.find((n) => n.label === "About")?.children?.slice(1) ?? [];
  return (
    <>
      <CinematicHeader
        eyebrow="About the school"
        title={"A school that\nknows its children."}
        lede="We are small enough for every student to be known, and ambitious enough to ask a great deal of each of them."
        item={media.hero}
      />

      <section className="shell grid-12 gap-y-10 py-24 lg:py-40">
        <Words
          as="h2"
          text="We think a good school does three things: it teaches well, it cares well, and it tells the truth."
          className="display-lg col-span-12 text-navy lg:col-span-10"
        />
        <Reveal className="col-span-12 grid gap-8 text-lg leading-relaxed text-foreground/85 md:grid-cols-2 lg:col-span-9 lg:col-start-4 lg:mt-10 lg:gap-14">
          <p>
            Teaching well means knowing a subject deeply and explaining it clearly. It means lessons that begin on time,
            work that is marked properly and a standard that does not move according to mood.
          </p>
          <p>
            Caring well means noticing. A child who has gone quiet, a friendship that has soured, a student coasting
            below what they could do: these are seen here, and acted on, usually before a parent has to ask.
          </p>
        </Reveal>
      </section>

      <section className="grid-12 shell items-end gap-y-8 pb-24 lg:pb-40">
        <Reveal as="figure" kind="mask" className="col-span-12 aspect-[16/10] overflow-hidden lg:col-span-8">
          <Parallax>
            <Picture item={media.courtyard} />
          </Parallax>
        </Reveal>
        <Reveal as="figure" kind="mask" delay={150} className="col-span-7 aspect-[4/5] overflow-hidden lg:col-span-3 lg:col-start-10">
          <Picture item={media.architecture} />
        </Reveal>
      </section>

      <section className="bg-paper py-24 lg:py-36">
        <div className="shell grid-12 gap-y-12">
          <div className="col-span-12 lg:col-span-4">
            <p className="eyebrow text-gold-deep">What we value</p>
            <h2 className="display-lg mt-6 text-navy">Four words we use often.</h2>
          </div>
          <div className="col-span-12 lg:col-span-7 lg:col-start-6">
            <Ledger items={values} />
          </div>
        </div>
      </section>

      <section className="shell py-24 lg:py-36">
        <p className="eyebrow text-gold-deep">Read further</p>
        <ul className="mt-8 border-t border-navy/30">
          {pages.map((p, i) => (
            <Reveal as="li" key={p.label} delay={i * 70} className="border-b border-line">
              <Link to={p.to} className="group grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-6 py-7">
                <span className="font-serif text-[clamp(2rem,4.4vw,4rem)] leading-none text-navy transition-transform duration-700 ease-film group-hover:translate-x-3">
                  {p.label}
                </span>
                <span className="eyebrow text-muted-foreground">{p.note}</span>
              </Link>
            </Reveal>
          ))}
        </ul>
      </section>

      <NextStep eyebrow="Visit" title="Come and see the school at work." to="/admissions" hash="visit" label="Schedule a Campus Visit" />
    </>
  );
}
