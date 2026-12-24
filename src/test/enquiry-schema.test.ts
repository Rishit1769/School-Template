import { describe, expect, it } from "vitest";

import { enquirySchema } from "@/lib/enquiry-schema";

const base = { name: "Priya Nair", email: "priya@example.com" };
const fields = (input: unknown) => {
  const r = enquirySchema.safeParse(input);
  return r.success ? [] : r.error.issues.map((i) => String(i.path[0]));
};

describe("enquiry rules", () => {
  it("requires a name and a valid email on every form", () => {
    expect(fields({ kind: "contact", name: "", email: "nope", message: "Hello" })).toEqual(
      expect.arrayContaining(["name", "email"]),
    );
  });

  it("an admission enquiry needs the child's name and year of entry", () => {
    expect(fields({ kind: "admission", ...base })).toEqual(expect.arrayContaining(["studentName", "applyingFor"]));
    expect(fields({ kind: "admission", ...base, studentName: "Arun", applyingFor: "Primary" })).toEqual([]);
  });

  it("a campus visit needs a phone number and a date that is not in the past", () => {
    expect(fields({ kind: "visit", ...base })).toEqual(expect.arrayContaining(["phone", "preferredDate"]));
    expect(fields({ kind: "visit", ...base, phone: "+44 20 7946 0000", preferredDate: "2001-01-01" })).toEqual([
      "preferredDate",
    ]);
    expect(fields({ kind: "visit", ...base, phone: "+44 20 7946 0000", preferredDate: "2999-01-01" })).toEqual([]);
  });

  it("a contact message needs a message", () => {
    expect(fields({ kind: "contact", ...base })).toEqual(["message"]);
    expect(fields({ kind: "contact", ...base, message: "When are you open?" })).toEqual([]);
  });
});
