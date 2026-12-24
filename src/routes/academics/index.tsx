import { createFileRoute, Link } from "@tanstack/react-router";

import { Ledger, NextStep } from "@/components/pages/Blocks";
import { Picture } from "@/components/site/Media";
import { EditorialHeader } from "@/components/site/PageHeader";
import { Reveal } from "@/components/site/Reveal";
import { media } from "@/content/media";
import { divisions } from "@/content/school";
import { seo } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/academics/")({
  head: () =>
    seo(
      "Academic curriculum",
      "How the curriculum is built across pre-primary, primary, secondary and senior secondary: what is taught, how, and why.",
    ),
  component: Academics,
});

const principles = [
  { title: "Knowledge first", text: "Students think well about what they know well. We teach content carefully and return to it often." },
  { title: "Taught by specialists", text: "From the primary years onward, subjects are taught by people who studied them and still love them." },
  { title: "Practice, then independence", text: "Guidance is generous at the start of a topic and withdrawn as students grow sure of themselves." },
  { title: "Honest feedback", text: "Marking tells students exactly what to do next. Reports tell parents the truth, kindly." },
];

function Academics() {
  return (
    <>
      <EditorialHeader
        eyebrow="Academics"
        title="A curriculum with a memory."
        lede="What a child learns at five should still be useful at seventeen. The curriculum is planned as one course, so that each year builds on the last."
      />

      <section className="shell pb-24 lg:pb-36">
        <ol>
          {divisions.map((d, i) => (
            <li key={d.slug} className="grid-12 items-center gap-y-8 border-b border-line py-12 first:pt-0 lg:py-20">
              <Reveal kind="mask" className={cn("col-span-12 aspect-[3/2] overflow-hidden lg:col-span-6", i % 2 === 1 && "lg:col-start-7 lg:row-start-1")}>
                <Picture item={media[d.media]} />
              </Reveal>
              <Reveal className={cn("col-span-12 lg:col-span-5", i % 2 === 1 ? "lg:col-start-1 lg:row-start-1" : "lg:col-start-8")}>
                <p className="eyebrow flex items-center gap-4 text-gold-deep">
                  <span className="tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                  <span className="h-px w-8 bg-gold" aria-hidden="true" />
                  {d.stage}
                </p>
                <h2 className="display-lg mt-5 text-navy">{d.name}</h2>
                <p className="mt-5 font-serif text-2xl italic leading-snug text-navy/85">{d.headline}</p>
                <p className="mt-5 max-w-lg text-muted-foreground">{d.philosophy}</p>
                <Link to={d.to} className="link-arrow mt-8 text-navy">
                  {d.name}
                </Link>
              </Reveal>
            </li>
          ))}
        </ol>
      </section>

      <section className="bg-navy py-24 text-ivory lg:py-36">
        <div className="shell grid-12 gap-y-12">
          <div className="col-span-12 lg:col-span-4">
            <p className="eyebrow text-gold">How we teach</p>
            <h2 className="display-lg mt-6">Four habits of the classroom.</h2>
          </div>
          <div className="col-span-12 lg:col-span-7 lg:col-start-6">
            <Ledger items={principles} tone="dark" />
          </div>
        </div>
      </section>

      <NextStep eyebrow="See it for yourself" title="The best account of our teaching is a lesson in progress." to="/admissions" hash="visit" label="Schedule a Campus Visit" />
    </>
  );
}
