import { Link } from "@tanstack/react-router";

import { pending, site, telHref } from "@/content/site";

import { Wordmark } from "./Emblem";
import { nav } from "./nav";

function Column({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="eyebrow font-sans text-gold">{title}</h2>
      <div className="mt-5 space-y-2.5 text-sm text-ivory/80">{children}</div>
    </div>
  );
}

const linkClass = "link-line";

export function SiteFooter() {
  const about = nav.find((n) => n.label === "About")?.children ?? [];
  const academics = nav.find((n) => n.label === "Academics")?.children ?? [];
  const life = nav.find((n) => n.label === "Campus Life")?.children ?? [];

  return (
    <footer className="bg-navy text-ivory">
      <div className="shell pb-10 pt-20 lg:pt-28">
        <div className="grid-12 gap-y-14">
          <div className="col-span-12 lg:col-span-4">
            <Wordmark />
            <p className="mt-8 max-w-xs font-serif text-2xl leading-snug">{site.strapline}</p>
            <address className="mt-8 space-y-1 text-sm not-italic text-ivory/80">
              {site.address ? (
                site.address.lines.map((l) => <p key={l}>{l}</p>)
              ) : (
                <p className="text-ivory/55">School address: {pending.short.toLowerCase()}</p>
              )}
            </address>
          </div>

          <div className="col-span-12 grid grid-cols-2 gap-x-8 gap-y-12 md:grid-cols-4 lg:col-span-8">
            <Column title="The School">
              {about.map((l) => (
                <p key={l.label}>
                  <Link to={l.to} className={linkClass}>
                    {l.label}
                  </Link>
                </p>
              ))}
            </Column>
            <Column title="Academics">
              {academics.map((l) => (
                <p key={l.label}>
                  <Link to={l.to} className={linkClass}>
                    {l.label}
                  </Link>
                </p>
              ))}
            </Column>
            <Column title="School Life">
              {life.map((l) => (
                <p key={l.label}>
                  <Link to={l.to} className={linkClass}>
                    {l.label}
                  </Link>
                </p>
              ))}
              <p>
                <Link to="/achievements" className={linkClass}>
                  Achievements
                </Link>
              </p>
              <p>
                <Link to="/news" className={linkClass}>
                  News & Events
                </Link>
              </p>
            </Column>
            <Column title="Admissions & Contact">
              <p>
                <Link to="/admissions" className={linkClass}>
                  Admissions
                </Link>
              </p>
              <p>
                <Link to="/admissions" hash="visit" className={linkClass}>
                  Book a campus visit
                </Link>
              </p>
              <p>
                <Link to="/contact" className={linkClass}>
                  Contact the school
                </Link>
              </p>
              {site.admissionsPhone ? (
                <p>
                  <a href={telHref(site.admissionsPhone)} className={linkClass}>
                    {site.admissionsPhone}
                  </a>
                </p>
              ) : null}
              {site.admissionsEmail ? (
                <p>
                  <a href={`mailto:${site.admissionsEmail}`} className={linkClass}>
                    {site.admissionsEmail}
                  </a>
                </p>
              ) : null}
              {site.social.map((s) => (
                <p key={s.label}>
                  <a href={s.href} target="_blank" rel="noreferrer" className={linkClass}>
                    {s.label}
                  </a>
                </p>
              ))}
            </Column>
          </div>
        </div>

        <div className="mt-20 flex flex-col gap-4 border-t border-line-dark pt-6 text-xs text-ivory/60 md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <ul className="flex flex-wrap gap-x-7 gap-y-2">
            <li>
              <Link to="/privacy" className={linkClass}>
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link to="/terms" className={linkClass}>
                Terms & Conditions
              </Link>
            </li>
          </ul>
        </div>
        {site.temporaryMedia ? (
          <p className="mt-4 max-w-2xl text-xs text-ivory/45">
            Photographs on this site are temporary illustrations and do not show the school, its students or its staff.
          </p>
        ) : null}
      </div>
    </footer>
  );
}
