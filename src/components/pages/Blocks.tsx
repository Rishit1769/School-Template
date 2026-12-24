import { Link, type LinkProps } from "@tanstack/react-router";

import { Reveal, Words } from "@/components/site/Reveal";
import { btn } from "@/components/site/ui";
import { cn } from "@/lib/utils";

/** Section heading with label, used across the inner pages. */
export function SectionHead({
  eyebrow,
  title,
  children,
  tone = "light",
  className,
}: {
  eyebrow: string;
  title: string;
  children?: React.ReactNode;
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <div className={cn("grid-12 items-end gap-y-6", className)}>
      <div className="col-span-12 lg:col-span-7">
        <Reveal as="p" kind="fade" className={cn("eyebrow", tone === "dark" ? "text-gold" : "text-gold-deep")}>
          {eyebrow}
        </Reveal>
        <Words as="h2" text={title} className={cn("display-lg mt-6", tone === "light" && "text-navy")} />
      </div>
      {children ? (
        <Reveal delay={150} className={cn("col-span-12 max-w-md lg:col-span-4 lg:col-start-9", tone === "dark" ? "text-ivory/75" : "text-muted-foreground")}>
          {children}
        </Reveal>
      ) : null}
    </div>
  );
}

/** Numbered ruled list: the site's alternative to feature cards. */
export function Ledger({
  items,
  tone = "light",
  columns = 1,
}: {
  items: { title: string; text: string }[];
  tone?: "light" | "dark";
  columns?: 1 | 2;
}) {
  return (
    <ol className={cn("border-t", tone === "dark" ? "border-line-dark" : "border-navy/30", columns === 2 && "md:grid md:grid-cols-2 md:gap-x-16")}>
      {items.map((it, i) => (
        <Reveal
          as="li"
          key={it.title}
          delay={(i % 2) * 90}
          className={cn("grid grid-cols-[3rem_minmax(0,1fr)] gap-x-4 border-b py-7", tone === "dark" ? "border-line-dark" : "border-line")}
        >
          <span className={cn("eyebrow pt-2 tabular-nums", tone === "dark" ? "text-gold" : "text-gold-deep")}>
            {String(i + 1).padStart(2, "0")}
          </span>
          <div>
            <h3 className={cn("font-serif text-3xl", tone === "light" && "text-navy")}>{it.title}</h3>
            <p className={cn("mt-2 max-w-lg text-[0.9375rem]", tone === "dark" ? "text-ivory/70" : "text-muted-foreground")}>{it.text}</p>
          </div>
        </Reveal>
      ))}
    </ol>
  );
}

/** Closing invitation used at the foot of inner pages. */
export function NextStep({
  eyebrow,
  title,
  to,
  label,
  hash,
}: {
  eyebrow: string;
  title: string;
  to: NonNullable<LinkProps["to"]>;
  label: string;
  hash?: string;
}) {
  return (
    <section className="bg-navy text-ivory">
      <div className="shell flex flex-col gap-10 py-20 lg:flex-row lg:items-end lg:justify-between lg:py-28">
        <div>
          <p className="eyebrow text-gold">{eyebrow}</p>
          <Words as="h2" text={title} className="display-lg mt-6 max-w-3xl" />
        </div>
        <Link to={to} {...(hash ? { hash } : {})} className={cn(btn.gold, "shrink-0 self-start lg:self-auto")}>
          {label}
        </Link>
      </div>
    </section>
  );
}
