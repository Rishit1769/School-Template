import { Link } from "@tanstack/react-router";
import { Play } from "lucide-react";
import { useState } from "react";

import { Emblem } from "@/components/site/Emblem";
import { Lightbox } from "@/components/site/Lightbox";
import { Film, LoadingImage, Picture } from "@/components/site/Media";
import { Parallax } from "@/components/site/motion";
import { Pending, SampleTag } from "@/components/site/PageHeader";
import { Reveal, Words } from "@/components/site/Reveal";
import { btn } from "@/components/site/ui";
import { media } from "@/content/media";
import { achievements, articles, formatDate, testimonials } from "@/content/news";
import { admissionSteps, principal } from "@/content/school";
import { site } from "@/content/site";

/** Section 09: a single statement over film. */
export function Philosophy() {
  return (
    <section className="relative isolate flex min-h-[38rem] items-center overflow-hidden bg-navy py-28 text-ivory h-[92svh]" aria-label="Our philosophy">
      <Film item={media.philosophy} drift alt="" className="absolute inset-0 -z-10" />
      <div className="absolute inset-0 -z-10 bg-navy/55" />
      <div className="shell grid-12">
        <div className="col-span-12 lg:col-span-10 lg:col-start-2">
          <span className="block h-px w-16 bg-gold" aria-hidden="true" />
          <Words
            as="p"
            text="Education is not simply about what students know. It is about who they become."
            className="display-lg mt-10 text-balance"
          />
          <Reveal as="p" kind="fade" delay={500} className="eyebrow mt-12 text-gold">
            What we believe
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/** Portrait frame that stays honestly empty until the school supplies a photograph. */
export function PortraitFrame({ src, name }: { src: string | null; name: string | null }) {
  return (
    <div className="relative aspect-[4/5] overflow-hidden border border-line bg-paper">
      {src ? (
        <LoadingImage src={src} alt={name ? `Portrait of ${name}` : "Portrait"} loading="lazy" decoding="async" />
      ) : (
        <div className="flex size-full flex-col items-center justify-center gap-5 text-navy/50">
          <Emblem className="h-20 w-16" />
          <p className="eyebrow">Portrait to be supplied</p>
        </div>
      )}
    </div>
  );
}

/** Section 10: the Principal's message. */
export function PrincipalMessage() {
  return (
    <section className="bg-background py-24 lg:py-40" aria-labelledby="principal-title">
      <div className="shell grid-12 gap-y-12">
        <Reveal className="col-span-8 md:col-span-5 lg:col-span-4">
          <PortraitFrame src={principal.portrait} name={principal.name} />
        </Reveal>
        <div className="col-span-12 lg:col-span-7 lg:col-start-6 lg:pt-6">
          <Reveal as="p" kind="fade" className="eyebrow text-gold-deep">
            From the Principal
          </Reveal>
          <Words as="h2" text="A word of welcome." className="display-lg mt-6 text-navy" />
          <Reveal delay={150} className="mt-9 max-w-2xl space-y-5 text-lg leading-relaxed text-foreground/85">
            {principal.message.length > 0 ? (
              principal.message.slice(0, 2).map((p) => <p key={p}>{p}</p>)
            ) : (
              <p className="font-serif text-2xl italic leading-snug">
                <Pending>The Principal's message will be published here in their own words.</Pending>
              </p>
            )}
          </Reveal>
          <Reveal delay={250} className="mt-12 flex flex-wrap items-end justify-between gap-8 border-t border-line pt-7">
            <div>
              <p className="h-12 font-serif text-4xl italic text-navy/30" aria-hidden="true">
                {principal.name ?? ""}
              </p>
              <p className="font-semibold text-navy">{principal.name ?? <Pending>Name to be confirmed</Pending>}</p>
              <p className="text-sm text-muted-foreground">
                {principal.designation}, {site.name}
              </p>
            </div>
            <Link to="/about/principal" className="link-arrow text-navy">
              Read the message
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/** Section 11: achievements as an editorial ledger. */
export function Achievements({ limit = 3 }: { limit?: number }) {
  const rows = achievements.slice(0, limit);
  return (
    <section className="bg-paper py-24 lg:py-36" aria-labelledby="achievements-title">
      <div className="shell">
        <div className="grid-12 items-end gap-y-6">
          <div className="col-span-12 lg:col-span-7">
            <Reveal as="p" kind="fade" className="eyebrow text-gold-deep">
              Achievements & recognition
            </Reveal>
            <Words as="h2" text="Work worth recording." className="display-lg mt-6 text-navy" />
          </div>
          <Reveal className="col-span-12 lg:col-span-4 lg:col-start-9 lg:text-right">
            <Link to="/achievements" className="link-arrow text-navy">
              All achievements
            </Link>
          </Reveal>
        </div>

        <ol className="mt-14 border-t border-navy/30 lg:mt-20">
          {rows.map((a) => (
            <Reveal as="li" key={a.title} className="grid-12 items-start gap-y-5 border-b border-line py-8 lg:py-10">
              <p className="eyebrow col-span-12 pt-1.5 text-muted-foreground lg:col-span-2">{a.date}</p>
              <div className="col-span-5 aspect-[4/3] overflow-hidden lg:col-span-2">
                <Picture item={media[a.media]} alt="" />
              </div>
              <div className="col-span-7 lg:col-span-5 lg:col-start-6">
                <h3 className="font-serif text-3xl text-navy lg:text-4xl">{a.title}</h3>
                <p className="mt-3 max-w-lg text-sm text-muted-foreground">{a.description}</p>
              </div>
              <div className="col-span-12 flex items-center justify-between gap-4 lg:col-span-2 lg:col-start-11 lg:flex-col lg:items-end lg:text-right">
                <p className="eyebrow text-navy">{a.recognition}</p>
                {a.sample ? <SampleTag /> : null}
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** Section 12: filmed perspectives. Not rendered until authentic testimonials exist. */
export function Perspectives() {
  const [index, setIndex] = useState<number | null>(null);
  if (testimonials.length === 0) return null;
  return (
    <section className="bg-navy py-24 text-ivory lg:py-36" aria-labelledby="perspectives-title">
      <div className="shell">
        <p className="eyebrow text-gold">Perspectives</p>
        <h2 id="perspectives-title" className="display-lg mt-6 max-w-3xl">
          In their own words.
        </h2>
        <ul className="grid-12 mt-16 gap-y-12">
          {testimonials.map((t, i) => (
            <li key={t.name} className={i % 3 === 0 ? "col-span-12 lg:col-span-6" : "col-span-12 md:col-span-6 lg:col-span-3"}>
              <button type="button" onClick={() => setIndex(i)} className="group relative block aspect-[4/5] w-full overflow-hidden text-left" aria-label={`Play film: ${t.name}, ${t.role}`}>
                <Picture item={media[t.poster]} alt="" className="transition-transform duration-[1600ms] ease-film group-hover:scale-[1.04]" />
                <span className="absolute inset-0 bg-linear-to-t from-navy/85 to-transparent" />
                <span className="absolute bottom-6 left-6 grid size-12 place-items-center border border-ivory/60">
                  <Play className="size-4" />
                </span>
              </button>
              <p className="mt-5 font-serif text-2xl italic leading-snug">“{t.quote}”</p>
              <p className="eyebrow mt-4 text-gold">
                {t.name} · {t.role}
              </p>
            </li>
          ))}
        </ul>
      </div>
      <Lightbox
        items={testimonials.map((t) => ({
          src: media[t.poster].src,
          alt: `${t.name}, ${t.role}`,
          video: t.video,
          ...(t.captions ? { captions: t.captions } : {}),
        }))}
        index={index}
        onIndex={setIndex}
      />
    </section>
  );
}

/** Section 13: news, laid out like the front of a magazine section. */
export function NewsPreview() {
  const featured = articles.find((a) => a.featured) ?? articles[0];
  const rest = articles.filter((a) => a !== featured).slice(0, 4);
  if (!featured) return null;
  return (
    <section className="bg-background py-24 lg:py-40" aria-labelledby="news-title">
      <div className="shell">
        <div className="flex flex-wrap items-end justify-between gap-6 border-b border-navy/30 pb-8">
          <div>
            <p className="eyebrow text-gold-deep">News & events</p>
            <h2 id="news-title" className="display-lg mt-5 text-navy">
              From the school.
            </h2>
          </div>
          <Link to="/news" className="link-arrow text-navy">
            All news
          </Link>
        </div>

        <div className="grid-12 mt-12 gap-y-14">
          <article className="col-span-12 lg:col-span-7">
            <Link to="/news/$slug" params={{ slug: featured.slug }} className="group block">
              <Reveal kind="mask" className="aspect-[3/2] overflow-hidden">
                <Picture item={media[featured.media]} className="transition-transform duration-[1600ms] ease-film group-hover:scale-[1.03]" />
              </Reveal>
              <p className="eyebrow mt-7 flex flex-wrap gap-x-5 gap-y-1 text-muted-foreground">
                <span className="text-gold-deep">{featured.category}</span>
                <time dateTime={featured.date}>{formatDate(featured.date)}</time>
                {featured.sample ? <SampleTag /> : null}
              </p>
              <h3 className="display-md mt-4 max-w-2xl text-navy">{featured.title}</h3>
              <p className="mt-4 max-w-xl text-muted-foreground">{featured.summary}</p>
              <span className="link-arrow mt-7 text-navy">Read more</span>
            </Link>
          </article>

          <ul className="col-span-12 lg:col-span-4 lg:col-start-9">
            {rest.map((a, i) => (
              <Reveal as="li" key={a.slug} delay={i * 90} className="border-b border-line first:border-t">
                <Link to="/news/$slug" params={{ slug: a.slug }} className="group block py-6">
                  <p className="eyebrow flex flex-wrap gap-x-4 text-muted-foreground">
                    <span className="text-gold-deep">{a.category}</span>
                    <time dateTime={a.date}>{formatDate(a.date)}</time>
                  </p>
                  <h3 className="mt-3 font-serif text-[1.65rem] leading-tight text-navy">
                    <span className="bg-linear-to-r from-current to-current bg-[length:0%_1px] bg-left-bottom bg-no-repeat transition-[background-size] duration-700 ease-film group-hover:bg-[length:100%_1px]">
                      {a.title}
                    </span>
                  </h3>
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/** Section 14: admissions, closing the page on its most important invitation. */
export function AdmissionsCall() {
  return (
    <section className="relative isolate overflow-hidden bg-navy text-ivory" aria-labelledby="admissions-title">
      <div className="absolute inset-0 -z-10">
        <Parallax amount={5}>
          <Picture item={media.admissions} alt="" />
        </Parallax>
      </div>
      <div className="absolute inset-0 -z-10 bg-linear-to-b from-navy/70 via-navy/75 to-navy" />

      <div className="shell py-28 lg:py-44">
        <p className="eyebrow text-gold">Admissions</p>
        <Words as="h2" text={"Your Child's Next Chapter\nBegins Here."} className="display-xl mt-7 max-w-6xl" />
        <Reveal as="p" delay={200} className="lede mt-8 max-w-xl text-ivory/80">
          Choosing a school is a long decision. We would rather you saw ours on an ordinary day, with lessons in
          progress, than took our word for it.
        </Reveal>

        <ol className="mt-16 grid border-t border-line-dark md:grid-cols-5 lg:mt-24">
          {admissionSteps.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i * 100} className="border-b border-line-dark py-6 md:border-b-0 md:border-r md:px-6 md:py-8 md:first:pl-0 md:last:border-r-0">
              <p className="eyebrow tabular-nums text-gold">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="mt-4 font-serif text-3xl">{s.title}</h3>
              <p className="mt-3 text-sm text-ivory/70">{s.text}</p>
            </Reveal>
          ))}
        </ol>

        <div className="mt-14 flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-3">
            <Link to="/admissions" hash="enquire" className={btn.gold}>
              Begin an Enquiry
            </Link>
            <Link to="/admissions" hash="visit" className={btn.light}>
              Schedule a Campus Visit
            </Link>
          </div>
          <div className="flex flex-wrap gap-x-10 gap-y-4">
            {site.prospectusUrl ? (
              <a href={site.prospectusUrl} download className="link-arrow">
                Download prospectus
              </a>
            ) : (
              <Link to="/admissions" hash="prospectus" className="link-arrow">
                Request the prospectus
              </Link>
            )}
            <Link to="/contact" className="link-arrow">
              Contact admissions
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
