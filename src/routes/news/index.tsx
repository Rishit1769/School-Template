import { createFileRoute, Link } from "@tanstack/react-router";
import { Search } from "lucide-react";
import { z } from "zod";

import { Picture } from "@/components/site/Media";
import { EditorialHeader, SampleTag } from "@/components/site/PageHeader";
import { media } from "@/content/media";
import { articles, formatDate, newsCategories } from "@/content/news";
import { seo } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/news/")({
  validateSearch: z.object({ q: z.string().optional(), category: z.string().optional() }),
  head: () => seo("News and events", "Announcements, upcoming events, notices and stories from around the school."),
  component: News,
});

function News() {
  const { q = "", category } = Route.useSearch();
  const navigate = Route.useNavigate();
  const active = newsCategories.find((c) => c === category);
  const needle = q.trim().toLowerCase();

  const sorted = [...articles].sort((a, b) => b.date.localeCompare(a.date));
  const filtered = sorted.filter(
    (a) =>
      (!active || a.category === active) &&
      (!needle || `${a.title} ${a.summary} ${a.category}`.toLowerCase().includes(needle)),
  );
  const filtering = Boolean(active || needle);
  const featured = filtering ? undefined : (sorted.find((a) => a.featured) ?? sorted[0]);
  const list = filtered.filter((a) => a !== featured);

  const setSearch = (next: { q?: string; category?: string }) =>
    navigate({
      to: ".",
      replace: true,
      resetScroll: false,
      search: (prev) => {
        const merged = { ...prev, ...next };
        return {
          ...(merged.q ? { q: merged.q } : {}),
          ...(merged.category ? { category: merged.category } : {}),
        };
      },
    });

  return (
    <>
      <EditorialHeader eyebrow="News & Events" title="From the school." lede="Announcements, dates for the diary and stories from the term." />

      <section className="shell pb-24 lg:pb-36">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div role="group" aria-label="Filter by category" className="-mx-1 flex flex-wrap">
            {[undefined, ...newsCategories].map((c) => {
              const on = c === active;
              return (
                <button
                  key={c ?? "all"}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setSearch({ category: c ?? "" })}
                  className={cn(
                    "eyebrow mx-1 min-h-11 border-b px-3 transition-colors duration-500",
                    on ? "border-navy text-navy" : "border-transparent text-muted-foreground hover:text-navy",
                  )}
                >
                  {c ?? "All"}
                </button>
              );
            })}
          </div>
          <label className="relative block w-full lg:w-80">
            <span className="sr-only">Search news and events</span>
            <Search className="pointer-events-none absolute left-0 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
            <input
              type="search"
              value={q}
              onChange={(e) => setSearch({ q: e.target.value })}
              placeholder="Search announcements"
              className="w-full border-0 border-b border-input bg-transparent py-3 pl-7 pr-2 outline-hidden placeholder:text-muted-foreground focus:border-gold-deep"
            />
          </label>
        </div>

        {featured ? (
          <article className="mt-14 border-t border-navy/30 pt-10">
            <Link to="/news/$slug" params={{ slug: featured.slug }} className="group grid-12 items-end gap-y-8">
              <div className="col-span-12 aspect-[3/2] overflow-hidden lg:col-span-7">
                <Picture item={media[featured.media]} priority className="transition-transform duration-[1600ms] ease-film group-hover:scale-[1.03] motion-reduce:transition-none" />
              </div>
              <div className="col-span-12 lg:col-span-4 lg:col-start-9 lg:pb-4">
                <p className="eyebrow flex flex-wrap gap-x-5 gap-y-1 text-muted-foreground">
                  <span className="text-gold-deep">{featured.category}</span>
                  <time dateTime={featured.date}>{formatDate(featured.date)}</time>
                  {featured.sample ? <SampleTag /> : null}
                </p>
                <h2 className="display-md mt-5 text-navy">{featured.title}</h2>
                <p className="mt-4 text-muted-foreground">{featured.summary}</p>
                <span className="link-arrow mt-7 text-navy">Read more</span>
              </div>
            </Link>
          </article>
        ) : null}

        <p className="mt-14 text-sm text-muted-foreground" role="status">
          {filtering ? `${filtered.length} ${filtered.length === 1 ? "result" : "results"}` : "Latest"}
        </p>
        <ul className="mt-4 border-t border-navy/30">
          {list.map((a) => (
            <li key={a.slug} className="border-b border-line">
              <Link to="/news/$slug" params={{ slug: a.slug }} className="group grid-12 items-center gap-y-4 py-7">
                <p className="eyebrow col-span-12 text-muted-foreground md:col-span-2">
                  <time dateTime={a.date}>{formatDate(a.date)}</time>
                </p>
                <div className="col-span-12 md:col-span-7">
                  <p className="eyebrow flex gap-4 text-gold-deep">
                    {a.category}
                    {a.sample ? <SampleTag /> : null}
                  </p>
                  <h2 className="mt-2 font-serif text-3xl leading-tight text-navy transition-transform duration-700 ease-film group-hover:translate-x-2 lg:text-4xl">
                    {a.title}
                  </h2>
                  <p className="mt-2 max-w-2xl text-sm text-muted-foreground">{a.summary}</p>
                </div>
                <div className="col-span-5 aspect-[3/2] overflow-hidden md:col-span-2 md:col-start-11">
                  <Picture item={media[a.media]} alt="" />
                </div>
              </Link>
            </li>
          ))}
        </ul>
        {filtered.length === 0 ? (
          <div className="py-16">
            <p className="font-serif text-3xl text-navy">Nothing matches that search.</p>
            <button type="button" onClick={() => setSearch({ q: "", category: "" })} className="link-arrow mt-6 text-navy">
              Clear filters
            </button>
          </div>
        ) : null}
      </section>
    </>
  );
}
