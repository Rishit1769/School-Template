import { createElement, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

import { cn } from "@/lib/utils";

type Tag = "div" | "section" | "li" | "figure" | "p" | "span" | "h1" | "h2" | "h3" | "article" | "header" | "ol" | "ul";

/** Adds `is-in` once the element scrolls into view; the CSS in styles.css does the rest. */
function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      el.classList.add("is-in");
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          el.classList.add("is-in");
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.01 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return ref;
}

export function Reveal({
  as = "div",
  kind = "rise",
  delay = 0,
  className,
  children,
}: {
  as?: Tag;
  /** rise: fade and lift. fade: opacity only. mask: clip-path image reveal. */
  kind?: "rise" | "fade" | "mask";
  delay?: number;
  className?: string;
  children?: ReactNode;
}) {
  const ref = useReveal<HTMLElement>();
  return createElement(
    as,
    {
      ref,
      "data-reveal": kind,
      className,
      style: delay ? ({ "--reveal-delay": `${delay}ms` } as CSSProperties) : undefined,
    },
    kind === "mask" ? <div className="mask-clip size-full">{children}</div> : children,
  );
}

/** Word-by-word headline reveal. Line breaks are written as "\n". */
export function Words({
  as = "h2",
  text,
  className,
  delay = 0,
}: {
  as?: Tag;
  text: string;
  className?: string;
  delay?: number;
}) {
  const ref = useReveal<HTMLElement>();
  let i = 0;
  const lines = text.split("\n");
  return createElement(
    as,
    {
      ref,
      "data-words": "",
      className,
      style: delay ? ({ "--reveal-delay": `${delay}ms` } as CSSProperties) : undefined,
    },
    lines.map((line, li) => (
      <span key={li} className={cn(lines.length > 1 && "block")}>
        {line.split(" ").map((word, wi) => (
          <span key={wi}>
            <span className="word">
              <span style={{ "--i": i++ } as CSSProperties}>{word}</span>
            </span>{" "}
          </span>
        ))}
      </span>
    )),
  );
}

/** Letter-by-letter rise, used for the institutional wordmark. Decorative: hidden from assistive tech. */
export function Letters({ text, className }: { text: string; className?: string }) {
  const ref = useReveal<HTMLParagraphElement>();
  return (
    <p ref={ref} data-words="" aria-hidden="true" className={className}>
      {text.split("").map((ch, i) => (
        <span key={i} className="word">
          <span style={{ "--i": i * 1.3 } as CSSProperties}>{ch}</span>
        </span>
      ))}
    </p>
  );
}

/** Counts up to a verified figure when it enters view; shows a dash until one is supplied. */
export function Counter({ value, suffix = "" }: { value: number | null; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState(value ?? 0);

  useEffect(() => {
    const el = ref.current;
    if (!el || value === null) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || typeof IntersectionObserver === "undefined") {
      setShown(value);
      return;
    }
    setShown(0);
    let raf = 0;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        io.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / 1800);
          setShown(Math.round(value * (1 - Math.pow(1 - t, 3))));
          if (t < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [value]);

  if (value === null) {
    return (
      <span ref={ref} aria-label="Figure to be confirmed">
        —
      </span>
    );
  }
  return (
    <span ref={ref} className="tabular-nums">
      {shown.toLocaleString("en-GB")}
      {suffix}
    </span>
  );
}
