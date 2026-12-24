import { createFileRoute, Link, notFound, type ErrorComponentProps } from "@tanstack/react-router";

import { Picture } from "@/components/site/Media";
import { SampleTag } from "@/components/site/PageHeader";
import { Words } from "@/components/site/Reveal";
import { btn } from "@/components/site/ui";
import { media } from "@/content/media";
import { articles, formatDate } from "@/content/news";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/news/$slug")({
  loader: ({ params }) => {
    const article = articles.find((a) => a.slug === params.slug);
    if (!article) throw notFound();
    return { article };
  },
  head: ({ loaderData }) =>
    loaderData
      ? seo(loaderData.article.title, loaderData.article.summary, { type: "article" })
      : { meta: [{ title: "Article not found" }, { name: "robots", content: "noindex" }] },
  component: ArticlePage,
  notFoundComponent: () => (
    <div className="shell pb-24 pt-44">
      <p className="eyebrow text-gold-deep">News & Events</p>
      <h1 className="display-lg mt-6 text-navy">This article could not be found.</h1>
      <Link to="/news" className={`${btn.navy} mt-10`}>
        All news
      </Link>
    </div>
  ),
  errorComponent: ({ error }: ErrorComponentProps) => (
    <div className="shell pb-24 pt-44">
      <h1 className="display-lg text-navy">This article could not be loaded.</h1>
      <p className="mt-4 text-muted-foreground">{error instanceof Error ? error.message : "Please try again."}</p>
    </div>
  ),
});

function ArticlePage() {
  const { article } = Route.useLoaderData();
  const others = articles.filter((a) => a.slug !== article.slug).slice(0, 3);
  return (
    <article>
      <header className="shell grid-12 pb-12 pt-36 lg:pb-16 lg:pt-48">
        <div className="col-span-12 lg:col-span-9">
          <p className="eyebrow flex flex-wrap gap-x-5 gap-y-1 text-muted-foreground">
            <Link to="/news" className="link-line text-navy">
              News & Events
            </Link>
            <span className="text-gold-deep">{article.category}</span>
            <time dateTime={article.date}>{formatDate(article.date)}</time>
            {article.sample ? <SampleTag /> : null}
          </p>
          <Words as="h1" text={article.title} className="display-lg mt-8 text-navy" />
        </div>
      </header>

      <div className="shell">
        <div className="aspect-[16/9] overflow-hidden lg:aspect-[21/9]">
          <Picture item={media[article.media]} priority />
        </div>
      </div>

      <div className="shell grid-12 gap-y-10 py-16 lg:py-24">
        <p className="col-span-12 font-serif text-3xl leading-snug text-navy lg:col-span-4">{article.summary}</p>
        <div className="col-span-12 space-y-6 text-lg leading-relaxed text-foreground/85 lg:col-span-6 lg:col-start-6">
          {article.body.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </div>

      <aside className="bg-paper py-20" aria-label="More news">
        <div className="shell">
          <p className="eyebrow text-gold-deep">More from the school</p>
          <ul className="mt-8 grid border-t border-navy/30 md:grid-cols-3">
            {others.map((a) => (
              <li key={a.slug} className="border-b border-line py-7 md:border-b-0 md:border-r md:px-8 md:first:pl-0 md:last:border-r-0">
                <Link to="/news/$slug" params={{ slug: a.slug }} className="group block">
                  <p className="eyebrow text-muted-foreground">
                    {a.category} · <time dateTime={a.date}>{formatDate(a.date)}</time>
                  </p>
                  <h2 className="mt-3 font-serif text-2xl leading-tight text-navy">
                    <span className="link-line">{a.title}</span>
                  </h2>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </aside>
    </article>
  );
}
