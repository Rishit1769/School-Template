import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { Check } from "lucide-react";
import { useId, useState, type FormEvent } from "react";

import { btn } from "@/components/site/ui";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { site, telHref } from "@/content/site";
import { submitEnquiry } from "@/lib/enquiries.functions";
import { enquirySchema, entryYears, type EnquiryKind } from "@/lib/enquiry-schema";
import { cn } from "@/lib/utils";

const copy: Record<EnquiryKind, { submit: string; done: string; doneText: string }> = {
  admission: {
    submit: "Send enquiry",
    done: "Your enquiry has been received.",
    doneText: "Thank you. The admissions office has your details and will be in touch.",
  },
  visit: {
    submit: "Request a visit",
    done: "Your visit request has been received.",
    doneText: "Thank you. The admissions office will contact you to confirm a date.",
  },
  contact: {
    submit: "Send message",
    done: "Your message has been received.",
    doneText: "Thank you for writing to the school.",
  },
};

type Errors = Partial<Record<string, string>>;

const fieldClass =
  "block w-full border-0 border-b bg-transparent px-0 py-3 text-base outline-hidden transition-colors placeholder:opacity-50 focus:border-gold";

function Field({
  label,
  name,
  error,
  tone,
  required,
  children,
}: {
  label: string;
  name: string;
  error: string | undefined;
  tone: "light" | "dark";
  required?: boolean;
  children: (p: { id: string; "aria-invalid": boolean; "aria-describedby"?: string; className: string }) => React.ReactNode;
}) {
  const id = useId();
  const errId = `${id}-error`;
  return (
    <div>
      <label htmlFor={id} className={cn("eyebrow block", tone === "dark" ? "text-ivory/70" : "text-muted-foreground")}>
        {label}
        {required ? <span aria-hidden="true"> *</span> : <span className="normal-case tracking-normal opacity-70"> (optional)</span>}
      </label>
      {children({
        id,
        "aria-invalid": Boolean(error),
        ...(error ? { "aria-describedby": errId } : {}),
        className: cn(
          fieldClass,
          tone === "dark" ? "border-ivory/35 text-ivory" : "border-input text-foreground",
          error && (tone === "dark" ? "border-gold" : "border-destructive"),
        ),
      })}
      {error ? (
        <p id={errId} data-field-error={name} className={cn("mt-2 text-sm", tone === "dark" ? "text-gold" : "text-destructive")}>
          {error}
        </p>
      ) : null}
    </div>
  );
}

/** Admission enquiry, campus visit and contact forms. Submissions are saved, never simulated. */
export function EnquiryForm({ kind, tone = "light" }: { kind: EnquiryKind; tone?: "light" | "dark" }) {
  const send = useServerFn(submitEnquiry);
  const [errors, setErrors] = useState<Errors>({});
  const [applyingFor, setApplyingFor] = useState("");
  const mutation = useMutation({ mutationFn: send });
  const text = copy[kind];
  const today = new Date().toISOString().slice(0, 10);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (mutation.isPending) return;
    const fd = new FormData(e.currentTarget);
    const get = (k: string) => {
      const v = fd.get(k);
      return typeof v === "string" ? v : "";
    };
    const parsed = enquirySchema.safeParse({
      kind,
      name: get("name"),
      email: get("email"),
      phone: get("phone"),
      studentName: get("studentName"),
      applyingFor,
      preferredDate: get("preferredDate"),
      message: get("message"),
      trap: get("website"),
    });
    if (!parsed.success) {
      const next: Errors = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] ?? "form");
        next[key] ??= issue.message;
      }
      setErrors(next);
      const first = e.currentTarget.querySelector<HTMLElement>('[aria-invalid="true"]');
      first?.focus();
      return;
    }
    setErrors({});
    mutation.mutate({
      data: {
        kind,
        name: get("name"),
        email: get("email"),
        phone: get("phone"),
        studentName: get("studentName"),
        applyingFor,
        preferredDate: get("preferredDate"),
        message: get("message"),
        trap: get("website"),
      },
    });
  };

  if (mutation.isSuccess && mutation.data.ok) {
    return (
      <div role="status" className={cn("border-t pt-8", tone === "dark" ? "border-line-dark" : "border-line")}>
        <span className="grid size-11 place-items-center border border-gold text-gold">
          <Check className="size-5" />
        </span>
        <p className="mt-6 font-serif text-3xl leading-tight">{text.done}</p>
        <p className={cn("mt-3 max-w-md", tone === "dark" ? "text-ivory/75" : "text-muted-foreground")}>{text.doneText}</p>
        <button type="button" onClick={() => mutation.reset()} className="link-arrow mt-8">
          Send another
        </button>
      </div>
    );
  }

  const failed = mutation.isError || (mutation.isSuccess && !mutation.data.ok);

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-x-8 gap-y-7 sm:grid-cols-2" aria-label={text.submit}>
      <Field label="Your name" name="name" error={errors["name"]} tone={tone} required>
        {(p) => <input {...p} name="name" type="text" autoComplete="name" maxLength={120} />}
      </Field>
      <Field label="Email" name="email" error={errors["email"]} tone={tone} required>
        {(p) => <input {...p} name="email" type="email" autoComplete="email" maxLength={200} />}
      </Field>
      <Field label="Phone" name="phone" error={errors["phone"]} tone={tone} required={kind === "visit"}>
        {(p) => <input {...p} name="phone" type="tel" autoComplete="tel" maxLength={40} />}
      </Field>

      {kind === "admission" ? (
        <>
          <Field label="Child's name" name="studentName" error={errors["studentName"]} tone={tone} required>
            {(p) => <input {...p} name="studentName" type="text" maxLength={120} />}
          </Field>
          <Field label="Year of entry" name="applyingFor" error={errors["applyingFor"]} tone={tone} required>
            {(p) => (
              <Select value={applyingFor} onValueChange={setApplyingFor}>
                <SelectTrigger
                  id={p.id}
                  aria-invalid={p["aria-invalid"]}
                  {...(p["aria-describedby"] ? { "aria-describedby": p["aria-describedby"] } : {})}
                  className={cn(p.className, "h-auto rounded-none shadow-none focus:ring-0")}
                >
                  <SelectValue placeholder="Choose a division" />
                </SelectTrigger>
                <SelectContent>
                  {entryYears.map((y) => (
                    <SelectItem key={y} value={y}>
                      {y}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          </Field>
        </>
      ) : null}

      {kind === "visit" ? (
        <Field label="Preferred date" name="preferredDate" error={errors["preferredDate"]} tone={tone} required>
          {(p) => <input {...p} name="preferredDate" type="date" min={today} className={cn(p.className, tone === "dark" && "[color-scheme:dark]")} />}
        </Field>
      ) : null}

      <div className="sm:col-span-2">
        <Field
          label={kind === "contact" ? "Message" : "Anything you would like us to know"}
          name="message"
          error={errors["message"]}
          tone={tone}
          required={kind === "contact"}
        >
          {(p) => <textarea {...p} name="message" rows={kind === "contact" ? 5 : 3} maxLength={2000} className={cn(p.className, "resize-y")} />}
        </Field>
      </div>

      {/* Left empty by people; filled by automated submissions. */}
      <div className="hidden" aria-hidden="true">
        <label>
          Website
          <input name="website" type="text" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <button type="submit" disabled={mutation.isPending} className={tone === "dark" ? btn.gold : btn.navy}>
          {mutation.isPending ? "Sending…" : text.submit}
        </button>
        <p role="alert" className={cn("text-sm", tone === "dark" ? "text-gold" : "text-destructive")}>
          {failed ? (
            <>
              This could not be sent just now. Please try again
              {site.phone ? (
                <>
                  {" "}
                  or call <a className="underline" href={telHref(site.phone)}>{site.phone}</a>
                </>
              ) : null}
              .
            </>
          ) : null}
        </p>
      </div>
    </form>
  );
}
