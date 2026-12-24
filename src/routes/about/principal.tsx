import { createFileRoute } from "@tanstack/react-router";

import { NextStep } from "@/components/pages/Blocks";
import { PortraitFrame } from "@/components/home/SectionsC";
import { EditorialHeader, Pending } from "@/components/site/PageHeader";
import { Reveal } from "@/components/site/Reveal";
import { principal } from "@/content/school";
import { site } from "@/content/site";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/about/principal")({
  head: () => seo("Principal's message", `A message to families from the Principal of ${site.name}.`),
  component: Principal,
});

function Principal() {
  return (
    <>
      <EditorialHeader eyebrow="About / Principal's Message" title="A word of welcome." />
      <section className="shell grid-12 gap-y-12 pb-24 lg:pb-36">
        <Reveal className="col-span-9 md:col-span-5 lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <PortraitFrame src={principal.portrait} name={principal.name} />
            <p className="mt-5 font-semibold text-navy">{principal.name ?? <Pending>Name to be confirmed</Pending>}</p>
            <p className="text-sm text-muted-foreground">
              {principal.designation}, {site.name}
            </p>
          </div>
        </Reveal>
        <article className="col-span-12 lg:col-span-7 lg:col-start-6">
          {principal.video ? (
            <video controls preload="none" className="mb-12 aspect-video w-full bg-navy" src={principal.video} />
          ) : null}
          {principal.message.length > 0 ? (
            <div className="space-y-6 text-lg leading-relaxed text-foreground/85 first-letter:float-left first-letter:mr-3 first-letter:font-serif first-letter:text-7xl first-letter:leading-[0.8] first-letter:text-navy">
              {principal.message.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          ) : (
            <Reveal>
              <p className="font-serif text-[clamp(1.75rem,3vw,2.75rem)] italic leading-snug text-navy">
                <Pending>The Principal's message will be published here in their own words.</Pending>
              </p>
              <p className="mt-8 max-w-xl text-muted-foreground">
                A letter of welcome reads best when it is genuinely written by the person who signs it. This page is
                ready for that letter, a portrait and, if the school wishes, a short filmed message.
              </p>
            </Reveal>
          )}
          <div className="mt-16 border-t border-line pt-8">
            <p className="eyebrow text-muted-foreground">Signature</p>
            <p className="mt-6 h-14 w-64 border-b border-navy/40 font-serif text-4xl italic text-navy">{principal.name ?? ""}</p>
          </div>
        </article>
      </section>
      <NextStep eyebrow="Continue" title="The people who teach here." to="/about/faculty" label="Faculty & Leadership" />
    </>
  );
}
