import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef, type DependencyList, type ReactNode } from "react";

import { cn } from "@/lib/utils";

export const MOTION_OK = "(prefers-reduced-motion: no-preference)";
export const DESKTOP_MOTION = "(min-width: 1024px) and (prefers-reduced-motion: no-preference)";

/** Runs scroll-driven GSAP work in the browser only, and reverts it on unmount. */
export function useScrollMotion(setup: (mm: gsap.MatchMedia) => void, deps: DependencyList = []) {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    setup(mm);
    return () => mm.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}

/** Subtle vertical parallax for an image inside a fixed frame. */
export function Parallax({ children, className, amount = 7 }: { children: ReactNode; className?: string; amount?: number }) {
  const inner = useRef<HTMLDivElement>(null);
  useScrollMotion((mm) => {
    mm.add(MOTION_OK, () => {
      const el = inner.current;
      if (!el) return;
      gsap.fromTo(
        el,
        { yPercent: -amount, scale: 1 + (amount * 2.4) / 100 },
        {
          yPercent: amount,
          scale: 1 + (amount * 2.4) / 100,
          ease: "none",
          scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true },
        },
      );
    });
  });
  return (
    <div className={cn("media-inner size-full", className)}>
      <div ref={inner} className="size-full">
        {children}
      </div>
    </div>
  );
}

/** Index of the step currently crossing the middle of the viewport. */
export function useActiveStep(count: number, onChange: (i: number) => void) {
  const refs = useRef<(HTMLElement | null)[]>([]);
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            const i = refs.current.indexOf(e.target as HTMLElement);
            if (i >= 0) onChange(i);
          }
        }
      },
      { rootMargin: "-50% 0px -50% 0px", threshold: 0 },
    );
    refs.current.slice(0, count).forEach((el) => el && io.observe(el));
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [count]);
  return refs;
}
