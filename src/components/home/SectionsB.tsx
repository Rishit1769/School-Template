import { Link } from "@tanstack/react-router";
import gsap from "gsap";
import { useEffect, useRef, useState } from "react";

import { Film, Picture } from "@/components/site/Media";
import { DESKTOP_MOTION, useScrollMotion } from "@/components/site/motion";
import { Reveal, Words } from "@/components/site/Reveal";
import { btn } from "@/components/site/ui";
import { media } from "@/content/media";
import { clubsNote, day, dayNote, pursuits, spaces } from "@/content/school";
import { cn } from "@/lib/utils";

/** Each tile has its own place on the grid: the layout is composed, not repeated. */
const tiles = [
  "col-span-12 md:col-span-7 aspect-[3/2]",
  "col-span-7 md:col-span-4 md:col-start-9 aspect-[3/4] md:mt-32",
  "col-span-5 md:col-span-3 md:col-start-2 aspect-square mt-10 md:-mt-24",
  "col-span-12 md:col-span-5 md:col-start-6 aspect-[4/3] md:mt-10",
  "col-span-6 md:col-span-3 md:col-start-1 aspect-[4/5] md:mt-6",
  "col-span-6 md:col-span-6 md:col-start-6 aspect-[16/9] mt-16 md:mt-24",
];

/** Section 06: life beyond the classroom, as an asymmetric editorial spread. */
export function Beyond() {
  return (
    <section className="bg-background py-24 lg:py-40" aria-labelledby="beyond-title">
      <div className="shell">
        <div className="grid-12 gap-y-8">
          <div className="col-span-12 lg:col-span-8">
            <Reveal as="p" kind="fade" className="eyebrow text-gold-deep">
              Beyond the classroom
            </Reveal>
            <Words
              as="h2"
              text={"The other half\nof an education."}
              className="display-xl mt-6 text-navy"
            />
          </div>
          <Reveal
            as="p"
            delay={150}
            className="lede col-span-12 max-w-md self-end text-muted-foreground lg:col-span-4"
          >
            Much of what students remember happens after the bell: on the field, in the rehearsal
            room, at a workbench with something half built.
          </Reveal>
        </div>

        <ul className="grid-12 mt-16 gap-y-12 lg:mt-24">
          {pursuits.map((p, i) => (
            <li key={p.title} className={cn("group", tiles[i]?.replace(/aspect-\S+/, ""))}>
              <Reveal
                kind="mask"
                className={cn("overflow-hidden", tiles[i]?.match(/aspect-\S+/)?.[0])}
              >
                <Film
                  item={media[p.media]}
                  hoverPlay={Boolean(media[p.media].video)}
                  className="size-full"
                  mediaClassName="transition-transform duration-[1600ms] ease-film group-hover:scale-[1.04] motion-reduce:transition-none"
                />
              </Reveal>
              <Reveal delay={120} className="mt-4 flex gap-4">
                <span className="eyebrow pt-1.5 tabular-nums text-gold-deep">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="min-w-0">
                  <h3 className="font-serif text-2xl text-navy">{p.title}</h3>
                  <p className="mt-1 max-w-sm text-sm text-muted-foreground">{p.text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>

        <Reveal className="mt-20 flex flex-col gap-6 border-t border-line pt-8 md:flex-row md:items-center md:justify-between">
          <p className="max-w-xl text-sm text-muted-foreground">{clubsNote}</p>
          <Link to="/sports-activities" className="link-arrow shrink-0 text-navy">
            Sports & Activities
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

/** Section 07: a school day, told as a sequence of scenes rather than a timeline. */
export function DayInTheLife() {
  const stage = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = stage.current;
      if (!el || el.offsetParent === null) return;
      const rect = el.getBoundingClientRect();
      const span = rect.height - window.innerHeight;
      const p = span > 0 ? Math.min(0.999, Math.max(0, -rect.top / span)) : 0;
      setActive(Math.floor(p * day.length));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  const current = day[active];

  return (
    <section className="bg-navy text-ivory" aria-labelledby="day-title">
      {/* Desktop: a fixed stage whose scene changes with the scroll. */}
      <div
        ref={stage}
        className="relative hidden lg:block"
        style={{ height: `${day.length * 70 + 100}svh` }}
      >
        <div className="sticky top-0 h-svh overflow-hidden">
          {day.map((d, i) => (
            <div
              key={d.time}
              className={cn(
                "absolute inset-0 transition-opacity duration-[1200ms] ease-film motion-reduce:transition-none",
                i === active ? "opacity-100" : "opacity-0",
              )}
            >
              <Film item={media[d.media]} drift={i === active} alt="" className="size-full" />
            </div>
          ))}
          <div className="absolute inset-0 bg-linear-to-r from-navy/90 via-navy/45 to-navy/20" />

          <div className="shell relative flex h-full flex-col justify-between pb-12 pt-32">
            <div>
              <p className="eyebrow text-gold">A day in the life</p>
              <h2 id="day-title" className="display-md mt-5 max-w-md">
                What it feels like to be here.
              </h2>
            </div>

            <div className="grid-12 items-end">
              <div className="col-span-7" aria-live="polite">
                <p
                  key={`t-${active}`}
                  className="font-serif text-[clamp(6rem,15vw,15rem)] leading-[0.85] tracking-[-0.04em] tabular-nums duration-1000 ease-film animate-in fade-in-0 slide-in-from-bottom-4 motion-reduce:animate-none"
                >
                  {current?.time}
                </p>
                <div
                  key={`c-${active}`}
                  className="mt-6 max-w-md duration-1000 ease-film animate-in fade-in-0 motion-reduce:animate-none"
                >
                  <h3 className="font-serif text-4xl">{current?.title}</h3>
                  <p className="mt-3 text-ivory/80">{current?.text}</p>
                </div>
              </div>
              <ol className="col-span-3 col-start-10 text-right">
                {day.map((d, i) => (
                  <li
                    key={d.time}
                    className={cn(
                      "flex items-center justify-end gap-4 py-1.5 text-sm transition-colors duration-700",
                      i === active ? "text-ivory" : "text-ivory/40",
                    )}
                  >
                    <span>{d.title}</span>
                    <span className="eyebrow w-12 tabular-nums">{d.time}</span>
                    <span
                      className={cn(
                        "h-px transition-all duration-700 ease-film",
                        i === active ? "w-10 bg-gold" : "w-4 bg-ivory/30",
                      )}
                      aria-hidden="true"
                    />
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>

      {/* Phones and tablets: the same scenes as a natural vertical sequence. */}
      <div className="shell py-24 lg:hidden">
        <p className="eyebrow text-gold">A day in the life</p>
        <h2 className="display-lg mt-5">What it feels like to be here.</h2>
        <ol className="mt-14 space-y-16">
          {day.map((d) => (
            <li key={d.time}>
              <Reveal kind="mask" className="aspect-[3/2] overflow-hidden">
                <Picture item={media[d.media]} alt="" />
              </Reveal>
              <Reveal className="mt-5 grid grid-cols-[auto_minmax(0,1fr)] items-baseline gap-x-5">
                <p className="font-serif text-5xl leading-none tabular-nums text-gold">{d.time}</p>
                <div>
                  <h3 className="font-serif text-3xl">{d.title}</h3>
                  <p className="mt-2 text-[0.9375rem] text-ivory/75">{d.text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
      <p className="shell pb-8 text-xs text-ivory/45 lg:-mt-12 lg:relative">{dayNote}</p>
    </section>
  );
}

/** Section 08: the campus as a horizontal walk on desktop, a vertical one on phones. */
export function CampusTour() {
  const section = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);

  useScrollMotion((mm) => {
    mm.add(DESKTOP_MOTION, () => {
      const sec = section.current;
      const tr = track.current;
      if (!sec || !tr) return;
      const distance = () => Math.max(0, tr.scrollWidth - window.innerWidth);
      gsap.set(sec, { overflow: "hidden" });
      gsap.to(tr, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: sec,
          start: "top top",
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 0.5,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (bar.current) bar.current.style.transform = `scaleX(${self.progress})`;
          },
        },
      });
    });
  });

  return (
    <section className="bg-paper" aria-labelledby="campus-title">
      {/* The pinned element sits inside the section, so the pin wrapper never replaces a node React owns. */}
      <div ref={section} className="relative bg-paper lg:overflow-x-auto">
        <div
          ref={track}
          className="flex flex-col lg:h-svh lg:w-max lg:flex-row lg:items-stretch lg:pt-20"
        >
          <div className="flex shrink-0 flex-col justify-center px-[clamp(1.25rem,4.2vw,4.5rem)] py-24 lg:w-[38vw] lg:py-0 lg:pr-[4vw]">
            <p className="eyebrow text-gold-deep">The campus</p>
            <h2 id="campus-title" className="display-lg mt-6 text-navy">
              Walk the grounds.
            </h2>
            <p className="mt-6 max-w-sm text-muted-foreground">
              Buildings shape how a school feels. Ours are arranged around a quadrangle, so that
              every part of the day crosses the same lawn.
            </p>
            <Link to="/campus" className={cn(btn.navy, "mt-10 self-start")}>
              Explore Our Campus
            </Link>
          </div>

          {spaces.map((s, i) => (
            <article
              key={s.name}
              className={cn(
                "flex shrink-0 flex-col justify-center px-[clamp(1.25rem,4.2vw,4.5rem)] pb-16 lg:pb-0 lg:pl-0 lg:pr-[3.5vw]",
                i % 3 === 1 ? "lg:w-[34vw]" : "lg:w-[50vw]",
              )}
            >
              <div
                className={cn(
                  "overflow-hidden",
                  i % 3 === 1
                    ? "aspect-[4/5] lg:aspect-auto lg:h-[62svh]"
                    : "aspect-[3/2] lg:aspect-auto lg:h-[52svh]",
                  i % 3 === 2 && "lg:mt-[8svh]",
                )}
              >
                <Picture item={media[s.media]} />
              </div>
              <div className="mt-5 grid grid-cols-[auto_minmax(0,1fr)] gap-x-6">
                <p className="eyebrow pt-2 tabular-nums text-gold-deep">
                  {String(i + 1).padStart(2, "0")}
                  <span className="text-muted-foreground">
                    {" "}
                    / {String(spaces.length).padStart(2, "0")}
                  </span>
                </p>
                <div>
                  <h3 className="font-serif text-3xl text-navy">{s.name}</h3>
                  <p className="mt-2 max-w-md text-sm text-muted-foreground">{s.text}</p>
                  <p className="eyebrow mt-4 text-navy/70">{s.details.join("  ·  ")}</p>
                </div>
              </div>
            </article>
          ))}
          <div className="hidden shrink-0 lg:block lg:w-[6vw]" aria-hidden="true" />
        </div>
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 hidden h-px bg-line lg:block"
          aria-hidden="true"
        >
          <div ref={bar} className="h-full origin-left scale-x-0 bg-gold-deep" />
        </div>
      </div>
    </section>
  );
}
