import { site } from "@/content/site";

/** Page metadata for a route's head(). */
export function seo(title: string, description: string, opts: { image?: string; type?: string } = {}) {
  const full = title === site.name ? `${site.name} — ${site.strapline}` : `${title} — ${site.name}`;
  const meta: Array<Record<string, string>> = [
    { title: full },
    { name: "description", content: description },
    { property: "og:title", content: full },
    { property: "og:description", content: description },
    { property: "og:type", content: opts.type ?? "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ];
  if (opts.image && opts.image.startsWith("https://")) {
    meta.push({ property: "og:image", content: opts.image }, { name: "twitter:image", content: opts.image });
  }
  return { meta };
}
