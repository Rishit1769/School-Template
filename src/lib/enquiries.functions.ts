import { createServerFn } from "@tanstack/react-start";
import { notifyOwner } from "@lovable.dev/email-js";

import { enquirySchema } from "./enquiry-schema";

const subjects = {
  admission: "New admission enquiry",
  visit: "New campus visit request",
  contact: "New message from the website",
} as const;

export const submitEnquiry = createServerFn({ method: "POST" })
  .inputValidator((d) => enquirySchema.parse(d))
  .handler(async ({ data }) => {
    const id = crypto.randomUUID();
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("enquiries").insert({
      id,
      kind: data.kind,
      name: data.name,
      email: data.email,
      phone: data.phone ?? null,
      student_name: data.studentName ?? null,
      applying_for: data.applyingFor ?? null,
      preferred_date: data.preferredDate ?? null,
      message: data.message ?? null,
    });
    if (error) {
      console.error("enquiry insert failed", error.message);
      return { ok: false as const };
    }
    if (data.trap) return { ok: true as const }; // a bot: stored, not emailed

    const lines = [
      `Name: ${data.name}`,
      `Email: ${data.email}`,
      data.phone ? `Phone: ${data.phone}` : null,
      data.studentName ? `Child: ${data.studentName}` : null,
      data.applyingFor ? `Applying for: ${data.applyingFor}` : null,
      data.preferredDate ? `Preferred visit date: ${data.preferredDate}` : null,
      data.message ? `\n${data.message}` : null,
    ].filter((l): l is string => l !== null);

    const result = await notifyOwner(
      { subject: subjects[data.kind], text: lines.join("\n"), replyTo: data.email },
      { apiKey: process.env["LOVABLE_API_KEY"], idempotencyKey: `enquiry-${id}` },
    );
    console.log("owner notification", JSON.stringify(result));
    return { ok: true as const };
  });
