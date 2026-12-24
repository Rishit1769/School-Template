import { createFileRoute } from "@tanstack/react-router";

import { NextStep } from "@/components/pages/Blocks";
import { Picture } from "@/components/site/Media";
import { CinematicHeader } from "@/components/site/PageHeader";
import { Reveal, Words } from "@/components/site/Reveal";
import { media } from "@/content/media";
import { clubsNote, pursuits } from "@/content/school";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/sports-activities")({
  head: () => seo("Sports and activities", "Sport, performing arts, music, robotics, visual arts, leadership and service: school life beyond lessons."),
  component: Sports,
});

function Sports() {
  return (
    <>
      <CinematicHeader
        eyebrow="Campus Life / Sports & Activities"
        title={"Effort, in\nevery direction."}
        lede="Every student is expected to play something, make something and belong to something."
        item={media.sports}
      />

      <section className="shell py-24 lg:py-36">
        <Words
          as="h2"
          text="A timetable has edges. The things that happen at its edges are often what a student keeps."
          className="display-lg max-w-5xl text-navy"
        />
      </section>

      <section className="shell pb-24 lg:pb-36">
        <ul className="border-t border-navy/30">
          {pursuits.map((p, i) => (
            <Reveal as="li" key={p.title} className="group grid-12 items-center gap-y-5 border-b border-line py-8 lg:py-10">
              <p className="eyebrow col-span-2 tabular-nums text-gold-deep lg:col-span-1">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="col-span-10 font-serif text-[clamp(2.25rem,5vw,4.75rem)] leading-none text-navy lg:col-span-5">{p.title}</h3>
              <p className="col-span-12 max-w-sm text-muted-foreground lg:col-span-3">{p.text}</p>
              <div className="col-span-8 aspect-[3/2] overflow-hidden lg:col-span-3">
                <Picture item={media[p.media]} className="transition-transform duration-[1600ms] ease-film group-hover:scale-[1.05] motion-reduce:transition-none" />
              </div>
            </Reveal>
          ))}
        </ul>
        <p className="mt-10 max-w-xl text-sm text-muted-foreground">{clubsNote}</p>
      </section>

      <section className="grid bg-navy text-ivory lg:grid-cols-2">
        <div className="aspect-[4/3] overflow-hidden lg:aspect-auto">
          <Picture item={media.arts} />
        </div>
        <div className="flex flex-col justify-center px-[clamp(1.25rem,4.2vw,4.5rem)] py-20 lg:py-32">
          <p className="eyebrow text-gold">Why it matters</p>
          <h2 className="display-md mt-6">Nerve is learned in public.</h2>
          <p className="mt-6 max-w-md text-ivory/75">
            Walking onto a stage, taking the last lap, presenting a machine that might not work: these teach a kind of
            courage that a classroom cannot. We make sure every student meets it more than once.
          </p>
        </div>
      </section>

      <NextStep eyebrow="Student life" title="See how a whole day fits together." to="/student-life" label="Student Life" />
    </>
  );
}
