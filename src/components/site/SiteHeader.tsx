import * as Dialog from "@radix-ui/react-dialog";
import { Link, useLocation } from "@tanstack/react-router";
import { ChevronDown, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";

import { Wordmark } from "./Emblem";
import { cinematicPaths, nav } from "./nav";
import { btn } from "./ui";

export function SiteHeader() {
  const pathname = useLocation({ select: (l) => l.pathname });
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState<string | null>(null);
  const [mobile, setMobile] = useState(false);
  const closeTimer = useRef<number | undefined>(undefined);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(null);
    setMobile(false);
  }, [pathname]);

  const path = pathname.length > 1 ? pathname.replace(/\/$/, "") : pathname;
  const solid = !cinematicPaths.has(path) || scrolled || open !== null;
  const openGroup = nav.find((g) => g.label === open);

  const show = (label: string) => {
    window.clearTimeout(closeTimer.current);
    setOpen(label);
  };
  const hideSoon = () => {
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setOpen(null), 160);
  };

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 text-ivory transition-[background-color,border-color] duration-500 ease-film",
        solid ? "border-b border-line-dark bg-navy" : "border-b border-transparent bg-transparent",
      )}
      onKeyDown={(e) => {
        if (e.key === "Escape") setOpen(null);
      }}
      onMouseLeave={hideSoon}
    >
      <div className="shell flex h-[4.5rem] items-center justify-between gap-6 lg:h-20">
        <Link to="/" aria-label="Ashcombe School — home" className="shrink-0">
          <Wordmark />
        </Link>

        <nav aria-label="Main" className="hidden xl:block">
          <ul className="flex items-center gap-x-7 2xl:gap-x-9">
            {nav.map((item) => (
              <li key={item.label} onMouseEnter={() => (item.children ? show(item.label) : setOpen(null))}>
                {item.children ? (
                  <span className="flex items-center gap-1">
                    <Link to={item.to} className="link-line py-2 text-[0.8125rem] font-medium tracking-[0.04em]">
                      {item.label}
                    </Link>
                    <button
                      type="button"
                      aria-expanded={open === item.label}
                      aria-controls="mega-menu"
                      aria-label={`${item.label} menu`}
                      onClick={() => setOpen(open === item.label ? null : item.label)}
                      className="grid size-6 place-items-center"
                    >
                      <ChevronDown
                        className={cn("size-3.5 transition-transform duration-500 ease-film", open === item.label && "rotate-180")}
                      />
                    </button>
                  </span>
                ) : (
                  <Link
                    to={item.to}
                    activeOptions={{ exact: item.to === "/" }}
                    className="link-line py-2 text-[0.8125rem] font-medium tracking-[0.04em]"
                  >
                    {item.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <Link to="/admissions" hash="enquire" className={cn(btn.gold, "hidden min-h-11 px-6 sm:inline-flex")}>
            Apply Now
          </Link>

          <Dialog.Root open={mobile} onOpenChange={setMobile}>
            <Dialog.Trigger
              className="grid size-12 place-items-center border border-ivory/30 xl:hidden"
              aria-label="Open menu"
            >
              <Menu className="size-5" />
            </Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Content
                aria-describedby={undefined}
                className="fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-navy text-ivory duration-500 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:animate-in data-[state=open]:fade-in-0"
              >
                <Dialog.Title className="sr-only">Menu</Dialog.Title>
                <div className="shell flex h-[4.5rem] shrink-0 items-center justify-between lg:h-20">
                  <Link to="/" onClick={() => setMobile(false)} aria-label="Ashcombe School — home">
                    <Wordmark />
                  </Link>
                  <Dialog.Close className="grid size-12 place-items-center border border-ivory/30" aria-label="Close menu">
                    <X className="size-5" />
                  </Dialog.Close>
                </div>
                <nav aria-label="Mobile" className="shell flex-1 pb-10 pt-6">
                  <ul className="border-t border-line-dark">
                    {nav.map((item, i) => (
                      <li
                        key={item.label}
                        className="border-b border-line-dark py-4 duration-700 animate-in fade-in-0 slide-in-from-bottom-3 fill-mode-both"
                        style={{ animationDelay: `${80 + i * 45}ms` }}
                      >
                        <Link
                          to={item.to}
                          onClick={() => setMobile(false)}
                          className="block font-serif text-[2rem] leading-tight sm:text-[2.5rem]"
                        >
                          {item.label}
                        </Link>
                        {item.children ? (
                          <ul className="mt-3 grid gap-x-8 sm:grid-cols-2">
                            {item.children.slice(1).map((c) => (
                              <li key={c.label}>
                                <Link
                                  to={c.to}
                                  onClick={() => setMobile(false)}
                                  className="flex min-h-11 items-center text-sm text-ivory/75"
                                >
                                  {c.label}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        ) : null}
                      </li>
                    ))}
                  </ul>
                  <Link
                    to="/admissions"
                    hash="enquire"
                    onClick={() => setMobile(false)}
                    className={cn(btn.gold, "mt-8 w-full")}
                  >
                    Apply Now
                  </Link>
                </nav>
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>
        </div>
      </div>

      {/* Mega menu */}
      <div
        id="mega-menu"
        hidden={!openGroup}
        onMouseEnter={() => window.clearTimeout(closeTimer.current)}
        className="absolute inset-x-0 top-full hidden border-b border-line-dark bg-navy xl:block"
      >
        {openGroup?.children ? (
          <div key={openGroup.label} className="shell grid-12 py-12 duration-500 animate-in fade-in-0 slide-in-from-top-2">
            <div className="col-span-4">
              <p className="eyebrow text-gold">{openGroup.label}</p>
              <p className="mt-5 max-w-sm font-serif text-[1.75rem] leading-[1.15]">{openGroup.intro}</p>
            </div>
            <ul className="col-span-7 col-start-6 grid grid-cols-2 gap-x-12">
              {openGroup.children.map((c) => (
                <li key={c.label} className="border-t border-line-dark">
                  <Link
                    to={c.to}
                    activeOptions={{ exact: true }}
                    className="group flex items-baseline justify-between gap-6 py-4"
                  >
                    <span className="link-line font-serif text-xl">{c.label}</span>
                    <span className="text-xs text-ivory/55 transition-colors group-hover:text-ivory/85">{c.note}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>
    </header>
  );
}
