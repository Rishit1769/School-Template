import { createFileRoute } from "@tanstack/react-router";

import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { EditorialHeader, Pending } from "@/components/site/PageHeader";
import { btn } from "@/components/site/ui";
import { site, telHref, whatsappHref } from "@/content/site";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/contact")({
  head: () => seo("Contact us", `How to reach ${site.name}: address, telephone, email and a message form.`),
  component: Contact,
});

function Detail({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="border-b border-line py-6">
      <dt className="eyebrow text-gold-deep">{label}</dt>
      <dd className="mt-3 font-serif text-2xl leading-snug text-navy">{children}</dd>
    </div>
  );
}

function Contact() {
  return (
    <>
      <EditorialHeader eyebrow="Contact" title="Write to us, or come by." lede="The school office is the best first call for any question about the school." />

      <section className="shell grid-12 gap-y-16 pb-24 lg:pb-32">
        <div className="col-span-12 lg:col-span-4">
          <dl className="border-t border-navy/30">
            <Detail label="Address">
              {site.address ? site.address.lines.map((l) => <span key={l} className="block">{l}</span>) : <Pending>To be confirmed</Pending>}
            </Detail>
            <Detail label="Telephone">
              {site.phone ? (
                <a href={telHref(site.phone)} className="link-line">
                  {site.phone}
                </a>
              ) : (
                <Pending>To be confirmed</Pending>
              )}
            </Detail>
            <Detail label="Email">
              {site.email ? (
                <a href={`mailto:${site.email}`} className="link-line">
                  {site.email}
                </a>
              ) : (
                <Pending>To be confirmed</Pending>
              )}
            </Detail>
            <Detail label="Office hours">{site.officeHours ?? <Pending>To be confirmed</Pending>}</Detail>
          </dl>
          {site.phone || site.whatsapp ? (
            <div className="mt-8 flex flex-col gap-3">
              {site.phone ? (
                <a href={telHref(site.phone)} className={btn.navy}>
                  Call the school
                </a>
              ) : null}
              {site.whatsapp ? (
                <a href={whatsappHref(site.whatsapp, `Hello ${site.name}`)} target="_blank" rel="noreferrer" className={btn.dark}>
                  Message on WhatsApp
                </a>
              ) : null}
            </div>
          ) : null}
          {site.social.length > 0 ? (
            <ul className="mt-8 flex flex-wrap gap-x-7 gap-y-2 text-sm">
              {site.social.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noreferrer" className="link-line text-navy">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          ) : null}
        </div>

        <div className="col-span-12 lg:col-span-7 lg:col-start-6">
          <h2 className="display-md text-navy">Send a message.</h2>
          <p className="mb-10 mt-4 max-w-md text-muted-foreground">
            For admissions, please use the enquiry form on the admissions page so that it reaches the right office.
          </p>
          <EnquiryForm kind="contact" />
        </div>
      </section>

      <section aria-label="Map" className="border-t border-line bg-paper">
        {site.address ? (
          <iframe
            title={`Map showing ${site.name}`}
            src={`https://www.google.com/maps?q=${encodeURIComponent(site.address.mapQuery)}&output=embed`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-[28rem] w-full border-0 lg:h-[34rem]"
          />
        ) : (
          <div className="shell flex h-72 flex-col justify-center lg:h-96">
            <p className="eyebrow text-gold-deep">Find us</p>
            <p className="mt-4 max-w-md font-serif text-3xl text-navy">
              <Pending>A map will appear here once the school's address is confirmed.</Pending>
            </p>
          </div>
        )}
      </section>
    </>
  );
}
