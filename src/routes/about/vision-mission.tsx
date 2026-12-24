import { createFileRoute } from "@tanstack/react-router";

import { Ledger, NextStep } from "@/components/pages/Blocks";
import { Picture } from "@/components/site/Media";
import { EditorialHeader } from "@/components/site/PageHeader";
import { Reveal, Words } from "@/components/site/Reveal";
import { media } from "@/content/media";
import { values } from "@/content/school";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/about/vision-mission")({
  head: () => seo("Vision and mission", "What the school hopes for its students, and the daily commitments that follow from it."),
  component: Vision,
});

const mission = [
  { title: "Teach every subject with depth", text: "So that students leave with real knowledge, not a memory of having covered things." },
  { title: "Know every child", text: "So that no student passes through the school unnoticed, unchallenged or unsupported." },
  { title: "Keep school life wide", text: "So that sport, music, making and service sit beside academic work, not beneath it." },
  { title: "Work alongside families", text: "So that home and school say the same things, and say them early." },
];

function Vision() {
  return (
    <>
      <EditorialHeader eyebrow="About / Vision & Mission" title="What we are for." />

      <section className="shell grid-12 gap-y-12 pb-24 lg:pb-36">
        <div className="col-span-12 lg:col-span-2">
          <p className="eyebrow text-gold-deep">Our vision</p>
        </div>
        <Words
          as="p"
          text="Young people who think clearly, act decently and are not afraid of difficult things."
          className="display-xl col-span-12 text-navy lg:col-span-10"
        />
      </section>

      <section className="relative isolate bg-navy py-24 text-ivory lg:py-36">
        <div className="shell grid-12 gap-y-12">
          <Reveal as="figure" kind="mask" className="col-span-12 aspect-[4/3] overflow-hidden lg:col-span-5 lg:aspect-[4/5]">
            <Picture item={media.senior} />
          </Reveal>
          <div className="col-span-12 lg:col-span-6 lg:col-start-7">
            <p className="eyebrow text-gold">Our mission</p>
            <h2 className="display-lg mt-6">Four commitments, kept daily.</h2>
            <div className="mt-12">
              <Ledger items={mission} tone="dark" />
            </div>
          </div>
        </div>
      </section>

      <section className="shell py-24 lg:py-36">
        <p className="eyebrow text-gold-deep">Our values</p>
        <dl className="mt-10 grid border-t border-navy/30 md:grid-cols-2 lg:grid-cols-4">
          {values.map((v, i) => (
            <Reveal key={v.title} delay={i * 90} className="border-b border-line py-8 md:pr-8 lg:border-b-0 lg:border-r lg:px-8 lg:first:pl-0 lg:last:border-r-0">
              <dt className="font-serif text-4xl text-navy">{v.title}</dt>
              <dd className="mt-4 text-[0.9375rem] text-muted-foreground">{v.text}</dd>
            </Reveal>
          ))}
        </dl>
      </section>

      <NextStep eyebrow="Continue" title="A word from the Principal." to="/about/principal" label="Principal's Message" />
    </>
  );
}
