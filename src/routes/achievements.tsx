import { createFileRoute } from "@tanstack/react-router";

import { NextStep } from "@/components/pages/Blocks";
import { Picture } from "@/components/site/Media";
import { EditorialHeader, SampleTag } from "@/components/site/PageHeader";
import { Reveal } from "@/components/site/Reveal";
import { media } from "@/content/media";
import { achievements } from "@/content/news";
import { seo } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/achievements")({
  head: () => seo("Achievements", "Academic results, competitions, sport and the arts: a record of what students have accomplished."),
  component: AchievementsPage,
});

function AchievementsPage() {
  const samples = achievements.some((a) => a.sample);
  return (
    <>
      <EditorialHeader
        eyebrow="Achievements"
        title="Work worth recording."
        lede="We keep a record of what students accomplish, in examinations and well beyond them."
      />
      <section className="shell pb-24 lg:pb-36">
        {samples ? (
          <p className="mb-12 max-w-xl border-l border-gold pl-5 text-sm text-muted-foreground">
            The entries below show how achievements will be presented. Verified results, awards and dates will replace
            them; none are published until the school confirms them.
          </p>
        ) : null}
        <ol>
          {achievements.map((a, i) => (
            <li key={a.title} className="grid-12 items-center gap-y-6 border-t border-line py-12 lg:py-20">
              <Reveal kind="mask" className={cn("col-span-12 aspect-[3/2] overflow-hidden lg:col-span-6", i % 2 === 1 && "lg:col-start-7 lg:row-start-1")}>
                <Picture item={media[a.media]} />
              </Reveal>
              <Reveal delay={120} className={cn("col-span-12 lg:col-span-5", i % 2 === 1 ? "lg:col-start-1 lg:row-start-1" : "lg:col-start-8")}>
                <p className="eyebrow flex flex-wrap gap-x-5 gap-y-1 text-muted-foreground">
                  <span className="text-gold-deep">{a.recognition}</span>
                  <span>{a.date}</span>
                  {a.sample ? <SampleTag /> : null}
                </p>
                <h2 className="display-lg mt-5 text-navy">{a.title}</h2>
                <p className="mt-5 max-w-lg text-muted-foreground">{a.description}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </section>
      <NextStep eyebrow="News" title="The latest from the school." to="/news" label="News & Events" />
    </>
  );
}
