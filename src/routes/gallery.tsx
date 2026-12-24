import { createFileRoute } from "@tanstack/react-router";
import { Play } from "lucide-react";
import { useState } from "react";
import { z } from "zod";

import { Lightbox } from "@/components/site/Lightbox";
import { Picture } from "@/components/site/Media";
import { EditorialHeader } from "@/components/site/PageHeader";
import { Reveal } from "@/components/site/Reveal";
import { media, type MediaItem, type MediaKey } from "@/content/media";
import { site } from "@/content/site";
import { seo } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/gallery")({
  validateSearch: z.object({ show: z.string().optional() }),
  head: () => seo("Photo and video gallery", "Photographs and film of the campus, lessons, sport, the arts and daily school life."),
  component: Gallery,
});

const filters = ["All", "Campus", "Learning", "Life", "Film"] as const;
type Filter = (typeof filters)[number];

/** Gallery order and grouping. Add or remove keys here; captions come from the media registry. */
const collection: { key: MediaKey; group: Exclude<Filter, "All" | "Film"> }[] = [
  { key: "hero", group: "Campus" },
  { key: "architecture", group: "Campus" },
  { key: "primary", group: "Learning" },
  { key: "sports", group: "Life" },
  { key: "library", group: "Campus" },
  { key: "secondary", group: "Learning" },
  { key: "arts", group: "Life" },
  { key: "courtyard", group: "Life" },
  { key: "preprimary", group: "Learning" },
  { key: "auditorium", group: "Campus" },
  { key: "music", group: "Life" },
  { key: "robotics", group: "Learning" },
  { key: "studio", group: "Campus" },
  { key: "senior", group: "Learning" },
  { key: "arrival", group: "Life" },
  { key: "classroom", group: "Campus" },
  { key: "philosophy", group: "Life" },
];

function Gallery() {
  const { show } = Route.useSearch();
  const navigate = Route.useNavigate();
  const active: Filter = filters.find((f) => f === show) ?? "All";
  const [index, setIndex] = useState<number | null>(null);

  const items = collection
    .map((c) => ({ ...c, item: media[c.key] as MediaItem }))
    .filter((c) => (active === "All" ? true : active === "Film" ? Boolean(c.item.video) : c.group === active));

  return (
    <>
      <EditorialHeader
        eyebrow="Gallery"
        title="The school, in pictures."
        {...(site.temporaryMedia
          ? { lede: "These are temporary illustrations. The school's own photographs and film will take their place." }
          : {})}
      />
      <section className="shell pb-24 lg:pb-36">
        <div role="group" aria-label="Filter the gallery" className="-mx-1 flex flex-wrap">
          {filters.map((f) => (
            <button
              key={f}
              type="button"
              aria-pressed={f === active}
              onClick={() =>
                navigate({ to: ".", replace: true, resetScroll: false, search: f === "All" ? {} : { show: f } })
              }
              className={cn(
                "eyebrow mx-1 min-h-11 border-b px-3 transition-colors duration-500",
                f === active ? "border-navy text-navy" : "border-transparent text-muted-foreground hover:text-navy",
              )}
            >
              {f}
            </button>
          ))}
        </div>

        <ul className="mt-10 columns-1 gap-[clamp(1rem,2vw,2rem)] sm:columns-2 lg:columns-3">
          {items.map((c, i) => (
            <Reveal as="li" key={c.key} delay={(i % 3) * 80} className="mb-[clamp(1rem,2vw,2rem)] break-inside-avoid">
              <button
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Open ${c.item.video ? "film" : "photograph"}: ${c.item.alt}`}
                className="group relative block w-full overflow-hidden bg-paper"
                style={{ aspectRatio: `${c.item.width} / ${c.item.height}` }}
              >
                <Picture item={c.item} alt="" className="transition-transform duration-[1600ms] ease-film group-hover:scale-[1.04] motion-reduce:transition-none" />
                {c.item.video ? (
                  <span className="absolute bottom-4 left-4 grid size-11 place-items-center border border-ivory/70 bg-navy/40 text-ivory">
                    <Play className="size-4" />
                  </span>
                ) : null}
              </button>
            </Reveal>
          ))}
        </ul>
        {items.length === 0 ? <p className="py-16 font-serif text-3xl text-navy">Nothing here yet.</p> : null}
      </section>

      <Lightbox
        items={items.map((c) => ({
          src: c.item.src,
          alt: c.item.alt,
          ...(c.item.video ? { video: c.item.video.desktop } : {}),
          ...(c.item.video?.captions ? { captions: c.item.video.captions } : {}),
        }))}
        index={index}
        onIndex={setIndex}
      />
    </>
  );
}
