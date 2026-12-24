import { z } from "zod";

export const enquiryKinds = ["admission", "visit", "contact"] as const;
export type EnquiryKind = (typeof enquiryKinds)[number];

const optionalText = (max: number) =>
  z
    .string()
    .trim()
    .max(max, `Please keep this under ${max} characters`)
    .optional()
    .transform((v) => (v ? v : undefined));

/**
 * Rules shared by the three forms:
 * - name, email are always required
 * - an admission enquiry needs the child's name and the year applied for
 * - a campus visit needs a phone number and a preferred date that is not in the past
 * - a contact message needs a message
 */
export const enquirySchema = z
  .object({
    kind: z.enum(enquiryKinds),
    name: z.string().trim().min(2, "Please enter your name").max(120, "Please shorten the name"),
    email: z.string().trim().email("Please enter a valid email address").max(200),
    phone: optionalText(40),
    studentName: optionalText(120),
    applyingFor: optionalText(60),
    preferredDate: optionalText(10),
    message: optionalText(2000),
    /** Hidden field that people leave empty. */
    trap: z.string().max(200).optional(),
  })
  .superRefine((v, ctx) => {
    const need = (path: string, message: string) => ctx.addIssue({ code: "custom", path: [path], message });
    if (v.phone && !/^[+\d][\d\s().-]{5,}$/.test(v.phone)) need("phone", "Please enter a valid phone number");
    if (v.kind === "admission") {
      if (!v.studentName) need("studentName", "Please enter your child's name");
      if (!v.applyingFor) need("applyingFor", "Please choose a year of entry");
    }
    if (v.kind === "visit") {
      if (!v.phone) need("phone", "Please give a number we can reach you on");
      if (!v.preferredDate) need("preferredDate", "Please choose a preferred date");
      else if (!/^\d{4}-\d{2}-\d{2}$/.test(v.preferredDate)) need("preferredDate", "Please choose a valid date");
      else if (v.preferredDate < new Date().toISOString().slice(0, 10))
        need("preferredDate", "Please choose a date that is not in the past");
    }
    if (v.kind === "contact" && !v.message) need("message", "Please write your message");
  });

export type EnquiryInput = z.input<typeof enquirySchema>;
export type EnquiryData = z.output<typeof enquirySchema>;

export const entryYears = ["Pre-primary", "Primary", "Secondary", "Senior secondary"] as const;
