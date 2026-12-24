import { createFileRoute, Link } from "@tanstack/react-router";

import { Ledger, NextStep } from "@/components/pages/Blocks";
import { Picture } from "@/components/site/Media";
import { CinematicHeader } from "@/components/site/PageHeader";
import { Reveal, Words } from "@/components/site/Reveal";
import { media } from "@/content/media";
import { day, dayNote } from "@/content/school";
import { seo } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/student-life")({
  head: () => seo("Student life", "What a school day feels like: arrival, assembly, lessons, lunch, clubs and the care that surrounds them."),
  component: StudentLife,
});

const care = [
  { title: "A tutor for every student", text: "One adult who knows the whole picture and is the first call for families." },
  { title: "Older students look after younger", text: "Mentoring across year groups, so that no new student eats lunch alone." },
  { title: "Small things noticed early", text: "Attendance, mood and effort are watched weekly, and acted on quietly." },
];

function StudentLife() {
  return (
    <>
      <CinematicHeader
        eyebrow="Campus Life / Student Life"
        title={"An ordinary day,\nwell spent."}
        lede="School is mostly made of ordinary days. We try to make each of them worth having."
        item={media.courtyard}
      />

      <section className="shell py-24 lg:py-36">
        <div className="grid-12 gap-y-6">
          <p className="eyebrow col-span-12 text-gold-deep lg:col-span-3">From morning to evening</p>
          <Words as="h2" text="Seven moments in a school day." className="display-lg col-span-12 text-navy lg:col-span-9" />
        </div>
        <ol className="mt-16 lg:mt-24">
          {day.map((d, i) => (
            <li key={d.time} className="grid-12 items-center gap-y-6 border-t border-line py-10 lg:py-14">
              <Reveal as="p" className={cn("col-span-12 font-serif text-[clamp(4rem,11vw,10rem)] leading-[0.85] tracking-[-0.04em] tabular-nums text-navy lg:col-span-4", i % 2 === 1 && "lg:col-start-9 lg:row-start-1 lg:text-right")}>
                {d.time}
              </Reveal>
              <Reveal kind="mask" className={cn("col-span-12 aspect-[3/2] overflow-hidden md:col-span-7 lg:col-span-4", i % 2 === 1 ? "lg:col-start-1 lg:row-start-1" : "lg:col-start-5")}>
                <Picture item={media[d.media]} />
              </Reveal>
              <Reveal delay={120} className={cn("col-span-12 md:col-span-5 lg:col-span-3", i % 2 === 1 ? "lg:col-start-5 lg:row-start-1" : "lg:col-start-10")}>
                <h3 className="font-serif text-4xl text-navy">{d.title}</h3>
                <p className="mt-3 text-muted-foreground">{d.text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
        <p className="mt-6 text-xs text-muted-foreground">{dayNote}</p>
      </section>

      <section className="bg-navy py-24 text-ivory lg:py-36">
        <div className="shell grid-12 gap-y-12">
          <div className="col-span-12 lg:col-span-4">
            <p className="eyebrow text-gold">Pastoral care</p>
            <h2 className="display-lg mt-6">Nobody goes unnoticed.</h2>
            <Link to="/sports-activities" className="link-arrow mt-10 text-gold">
              Sports & Activities
            </Link>
          </div>
          <div className="col-span-12 lg:col-span-7 lg:col-start-6">
            <Ledger items={care} tone="dark" />
          </div>
        </div>
      </section>

      <NextStep eyebrow="In pictures" title="Photographs and film from around the school." to="/gallery" label="Open the Gallery" />
    </>
  );
}
