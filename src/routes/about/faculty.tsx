import { createFileRoute } from "@tanstack/react-router";

import { Ledger, NextStep } from "@/components/pages/Blocks";
import { Picture } from "@/components/site/Media";
import { EditorialHeader, Pending } from "@/components/site/PageHeader";
import { Reveal, Words } from "@/components/site/Reveal";
import { media } from "@/content/media";
import { leadership } from "@/content/school";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/about/faculty")({
  head: () => seo("Faculty and leadership", "The teachers and leaders of the school, and how we choose and support them."),
  component: Faculty,
});

const how = [
  { title: "Appointed for their subject", text: "We look first for people who know and love what they teach." },
  { title: "Observed and supported", text: "Teachers watch one another teach and are given time to improve their craft." },
  { title: "Available to families", text: "Parents can expect a prompt, direct answer from the teacher who knows their child." },
];

function Faculty() {
  return (
    <>
      <EditorialHeader
        eyebrow="About / Faculty & Leadership"
        title="A school is its teachers."
        lede="Buildings and timetables matter, but what a child remembers is the adult who took them seriously."
      />

      <section className="shell grid-12 gap-y-12 pb-24 lg:pb-36">
        <Reveal as="figure" kind="mask" className="col-span-12 aspect-[4/3] overflow-hidden lg:col-span-7">
          <Picture item={media.primary} />
        </Reveal>
        <div className="col-span-12 lg:col-span-4 lg:col-start-9 lg:self-end">
          <Ledger items={how} />
        </div>
      </section>

      <section className="bg-paper py-24 lg:py-36">
        <div className="shell">
          <p className="eyebrow text-gold-deep">Leadership</p>
          <Words as="h2" text="The senior team." className="display-lg mt-6 text-navy" />
          <ul className="mt-14 border-t border-navy/30">
            {leadership.map((p, i) => (
              <Reveal as="li" key={p.role} delay={(i % 3) * 80} className="grid-12 items-baseline gap-y-2 border-b border-line py-7">
                <p className="eyebrow col-span-12 text-gold-deep md:col-span-3">{p.role}</p>
                <p className="col-span-12 font-serif text-3xl text-navy md:col-span-4">
                  {p.name ?? <Pending>Name to be confirmed</Pending>}
                </p>
                <p className="col-span-12 text-[0.9375rem] text-muted-foreground md:col-span-5">{p.note}</p>
              </Reveal>
            ))}
          </ul>
          <p className="mt-8 max-w-xl text-sm text-muted-foreground">
            Names, portraits and short biographies of the leadership team and faculty will be added by the school.
          </p>
        </div>
      </section>

      <NextStep eyebrow="Academics" title="See what they teach, and how." to="/academics" label="The Curriculum" />
    </>
  );
}
