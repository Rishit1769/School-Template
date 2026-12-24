import { createFileRoute } from "@tanstack/react-router";

import { NextStep } from "@/components/pages/Blocks";
import { Picture } from "@/components/site/Media";
import { EditorialHeader, Pending } from "@/components/site/PageHeader";
import { Reveal } from "@/components/site/Reveal";
import { media, type MediaKey } from "@/content/media";
import { site } from "@/content/site";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/about/history")({
  head: () => seo("School history", `The story of ${site.name}, from its foundation to the present day.`),
  component: History,
});

/**
 * Chapters of the school's story. `year` and `text` are supplied by the school;
 * until then each chapter shows what belongs there.
 */
const chapters: { year: string | null; title: string; text: string | null; brief: string; media?: MediaKey }[] = [
  { year: null, title: "Foundation", text: null, brief: "Who founded the school, when, and what they hoped it would be.", media: "architecture" },
  { year: null, title: "The first buildings", text: null, brief: "How the campus began and which parts of it survive from the early years." },
  { year: null, title: "Growth", text: null, brief: "The addition of new divisions, facilities and year groups.", media: "library" },
  { year: null, title: "The school today", text: null, brief: "Recent developments and what the school is working towards.", media: "hero" },
];

function History() {
  return (
    <>
      <EditorialHeader
        eyebrow="About / History"
        title="How the school began."
        lede="Every school is the sum of the people who built it. This page will tell that story in the school's own words."
      />
      <section className="shell pb-24 lg:pb-36">
        <ol>
          {chapters.map((c, i) => (
            <li key={c.title} className="grid-12 gap-y-6 border-b border-line py-12 first:pt-0 lg:py-16">
              <Reveal as="p" className="col-span-12 font-serif text-[clamp(3.5rem,9vw,8rem)] leading-[0.85] tracking-[-0.03em] text-navy/25 lg:col-span-4">
                {c.year ?? <span aria-label="Year to be confirmed">——</span>}
              </Reveal>
              <Reveal delay={100} className="col-span-12 lg:col-span-4">
                <p className="eyebrow text-gold-deep">Chapter {String(i + 1).padStart(2, "0")}</p>
                <h2 className="display-md mt-4 text-navy">{c.title}</h2>
                <p className="mt-5 max-w-md text-lg leading-relaxed">{c.text ?? <Pending>{c.brief}</Pending>}</p>
              </Reveal>
              {c.media ? (
                <Reveal kind="mask" delay={150} className="col-span-8 aspect-[4/3] overflow-hidden lg:col-span-3 lg:col-start-10">
                  <Picture item={media[c.media]} />
                </Reveal>
              ) : null}
            </li>
          ))}
        </ol>
        <p className="mt-10 max-w-xl text-sm text-muted-foreground">
          Dates, names and archive photographs will be added once the school supplies them. Nothing on this page has been
          invented in their place.
        </p>
      </section>
      <NextStep eyebrow="Continue" title="What the school is for." to="/about/vision-mission" label="Vision & Mission" />
    </>
  );
}
