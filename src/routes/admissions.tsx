import { createFileRoute, Link } from "@tanstack/react-router";

import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { CinematicHeader, Pending } from "@/components/site/PageHeader";
import { Reveal, Words } from "@/components/site/Reveal";
import { btn } from "@/components/site/ui";
import { media } from "@/content/media";
import { admissionDocuments, admissionEligibility, admissionSteps } from "@/content/school";
import { site, telHref, whatsappHref } from "@/content/site";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/admissions")({
  head: () => seo("Admissions", `How to apply to ${site.name}: the process, eligibility, documents, campus visits and how to reach the admissions office.`),
  component: Admissions,
});

function Admissions() {
  return (
    <>
      <CinematicHeader
        eyebrow="Admissions"
        title={"Your Child's Next Chapter\nBegins Here."}
        lede="We admit children, not application forms. The process is designed so that we come to know yours, and you come to know us."
        item={media.admissions}
      />

      <section className="shell py-24 lg:py-36" aria-labelledby="process-title">
        <div className="grid-12 gap-y-6">
          <p className="eyebrow col-span-12 text-gold-deep lg:col-span-3">The process</p>
          <Words as="h2" text="Five steps, taken at your pace." className="display-lg col-span-12 text-navy lg:col-span-9" />
        </div>
        <ol className="mt-16 lg:mt-24">
          {admissionSteps.map((s, i) => (
            <Reveal as="li" key={s.title} className="grid-12 items-baseline gap-y-3 border-t border-line py-8 last:border-b lg:py-10" delay={i * 60}>
              <p className="col-span-3 font-serif text-[clamp(3rem,6vw,5.5rem)] leading-none tabular-nums text-navy/25 lg:col-span-2">
                {String(i + 1).padStart(2, "0")}
              </p>
              <h3 className="col-span-9 font-serif text-[clamp(2rem,4vw,3.5rem)] leading-none text-navy lg:col-span-4">{s.title}</h3>
              <p className="col-span-12 max-w-lg text-muted-foreground lg:col-span-5 lg:col-start-8">{s.text}</p>
            </Reveal>
          ))}
        </ol>
      </section>

      <section className="bg-paper py-24 lg:py-32">
        <div className="shell grid-12 gap-y-16">
          <div className="col-span-12 lg:col-span-5">
            <p className="eyebrow text-gold-deep">Eligibility</p>
            <h2 className="display-md mt-6 text-navy">Who may apply.</h2>
            <ul className="mt-8 border-t border-navy/30">
              {admissionEligibility.map((e) => (
                <li key={e} className="border-b border-line py-4 text-[0.9375rem] text-foreground/85">
                  {e}
                </li>
              ))}
            </ul>
          </div>
          <div className="col-span-12 lg:col-span-6 lg:col-start-7">
            <p className="eyebrow text-gold-deep">Documents</p>
            <h2 className="display-md mt-6 text-navy">What to have ready.</h2>
            <ol className="mt-8 border-t border-navy/30">
              {admissionDocuments.map((d, i) => (
                <li key={d} className="grid grid-cols-[3rem_minmax(0,1fr)] border-b border-line py-4 text-[0.9375rem]">
                  <span className="eyebrow pt-1 tabular-nums text-gold-deep">{String(i + 1).padStart(2, "0")}</span>
                  {d}
                </li>
              ))}
            </ol>
            <p className="mt-5 text-sm text-muted-foreground">
              The final list is confirmed by the admissions office for each year of entry.
            </p>
          </div>
        </div>
      </section>

      <section id="enquire" className="scroll-mt-20 bg-navy py-24 text-ivory lg:py-36" aria-labelledby="enquire-title">
        <div className="shell grid-12 gap-y-14">
          <div className="col-span-12 lg:col-span-4">
            <p className="eyebrow text-gold">Admission enquiry</p>
            <h2 id="enquire-title" className="display-lg mt-6">
              Begin here.
            </h2>
            <p className="mt-6 max-w-sm text-ivory/75">
              Tell us a little about your child and the year you are considering. The admissions office will reply with
              the information that applies to you.
            </p>
            <div id="prospectus" className="mt-12 scroll-mt-28 border-t border-line-dark pt-8">
              <p className="eyebrow text-gold">Prospectus</p>
              {site.prospectusUrl ? (
                <a href={site.prospectusUrl} download className={`${btn.light} mt-5`}>
                  Download prospectus
                </a>
              ) : (
                <p className="mt-4 max-w-sm text-sm text-ivory/70">
                  The prospectus is not yet available to download. Mention it in your enquiry and the admissions office
                  will send a copy.
                </p>
              )}
            </div>
          </div>
          <div className="col-span-12 lg:col-span-7 lg:col-start-6">
            <EnquiryForm kind="admission" tone="dark" />
          </div>
        </div>
      </section>

      <section id="visit" className="scroll-mt-20 py-24 lg:py-36" aria-labelledby="visit-title">
        <div className="shell grid-12 gap-y-14">
          <div className="col-span-12 lg:col-span-7">
            <p className="eyebrow text-gold-deep">Campus visit</p>
            <h2 id="visit-title" className="display-lg mt-6 text-navy">
              See an ordinary day.
            </h2>
            <p className="mb-12 mt-6 max-w-md text-muted-foreground">
              Visits take place on school days so that you can see lessons in progress. Choose a date that suits you and
              the admissions office will confirm.
            </p>
            <EnquiryForm kind="visit" />
          </div>
          <Reveal className="col-span-12 lg:col-span-4 lg:col-start-9">
            <div className="border-t border-navy/30 pt-8">
              <p className="eyebrow text-gold-deep">Admissions office</p>
              <dl className="mt-6 space-y-5 text-[0.9375rem]">
                <div>
                  <dt className="text-muted-foreground">Telephone</dt>
                  <dd className="mt-1 font-serif text-2xl text-navy">
                    {site.admissionsPhone ? (
                      <a href={telHref(site.admissionsPhone)} className="link-line">
                        {site.admissionsPhone}
                      </a>
                    ) : (
                      <Pending>To be confirmed</Pending>
                    )}
                  </dd>
                </div>
                <div>
                  <dt className="text-muted-foreground">Email</dt>
                  <dd className="mt-1 font-serif text-2xl text-navy">
                    {site.admissionsEmail ? (
                      <a href={`mailto:${site.admissionsEmail}`} className="link-line">
                        {site.admissionsEmail}
                      </a>
                    ) : (
                      <Pending>To be confirmed</Pending>
                    )}
                  </dd>
                </div>
              </dl>
              <div className="mt-8 flex flex-col gap-3">
                {site.whatsapp ? (
                  <a href={whatsappHref(site.whatsapp, `Hello, I would like to ask about admissions at ${site.name}.`)} target="_blank" rel="noreferrer" className={btn.dark}>
                    Message on WhatsApp
                  </a>
                ) : null}
                <Link to="/contact" className={btn.dark}>
                  Contact the school
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
