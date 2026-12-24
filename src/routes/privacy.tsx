import { createFileRoute } from "@tanstack/react-router";

import { EditorialHeader } from "@/components/site/PageHeader";
import { site } from "@/content/site";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/privacy")({
  head: () => seo("Privacy policy", "How the school's website collects, uses and protects personal information."),
  component: Page,
});

const sections: { title: string; body: string[] }[] = [
  {
    title: "Who we are",
    body: [`This website is operated by ${site.name}. The school's registered details and the contact for privacy questions will be added here.`],
  },
  {
    title: "What we collect",
    body: [
      "When you send an admission enquiry, a campus visit request or a contact message, we collect what you enter: your name, email address, phone number, your child's name, the year of entry, a preferred visit date and your message.",
      "We do not ask for more than is needed to reply to you.",
    ],
  },
  {
    title: "How we use it",
    body: [
      "We use this information to respond to your enquiry, arrange visits and manage the admissions process. It is stored securely and is available only to the school.",
      "We do not sell personal information or use it for advertising.",
    ],
  },
  {
    title: "Services this site uses",
    body: [
      "Typefaces are loaded from Google Fonts, and the contact page may show a Google map. These services receive standard technical information, such as your IP address, when your browser requests them.",
    ],
  },
  {
    title: "Children's information",
    body: ["Information about a child is provided by a parent or guardian and is used only for admissions and school administration."],
  },
  {
    title: "Your choices",
    body: ["You may ask the school to show you, correct or delete the information it holds about you or your child. Contact details for these requests will be listed here."],
  },
];

function Page() {
  return (
    <>
      <EditorialHeader eyebrow="Legal" title="Privacy policy." />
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
