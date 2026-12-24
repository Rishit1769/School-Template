import { createFileRoute } from "@tanstack/react-router";

import { EditorialHeader } from "@/components/site/PageHeader";
import { site } from "@/content/site";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/terms")({
  head: () => seo("Terms and conditions", "The terms that apply to the use of the school's website."),
  component: Page,
});

const sections: { title: string; body: string[] }[] = [
  {
    title: "Using this site",
    body: [`This website provides information about ${site.name}. By using it you agree to these terms.`],
  },
  {
    title: "Accuracy",
    body: ["We take care to keep the information on this site current. Dates, fees, criteria and other details may change, and the school's written confirmation takes precedence over anything shown here."],
  },
  {
    title: "Enquiries and applications",
    body: ["Sending an enquiry or requesting a visit does not constitute an application or an offer of a place. Places are offered in writing by the school."],
  },
  {
    title: "Content",
    body: ["Text, photographs, film and the school's name and emblem may not be reproduced without the school's permission."],
  },
  {
    title: "Links",
    body: ["This site may link to other websites. The school is not responsible for their content."],
  },
];

function Page() {
  return (
    <>
      <EditorialHeader eyebrow="Legal" title="Terms and conditions." />
      <section className="shell grid-12 pb-24 lg:pb-36">
        <p className="col-span-12 mb-12 max-w-xl border-l border-gold pl-5 text-sm text-muted-foreground lg:col-span-7 lg:col-start-4">
          This text is a working draft that describes how this website behaves. The school should have it reviewed and
          completed with its legal details before the site is published.
        </p>
        <ol className="col-span-12">
          {sections.map((s, i) => (
            <li key={s.title} className="grid-12 gap-y-3 border-t border-line py-9">
              <p className="eyebrow col-span-12 tabular-nums text-gold-deep lg:col-span-1">{String(i + 1).padStart(2, "0")}</p>
              <h2 className="col-span-12 font-serif text-3xl text-navy lg:col-span-3">{s.title}</h2>
              <div className="col-span-12 max-w-2xl space-y-4 text-foreground/85 lg:col-span-7 lg:col-start-6">
                {s.body.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
