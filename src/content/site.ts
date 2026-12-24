/**
 * Central school configuration.
 * Everything a school administrator needs to change lives here: identity, contact
 * details, social links and documents. A value of `null` means "not yet supplied":
 * the site shows a neutral placeholder and hides any action that depends on it.
 */
export const site = {
  /** Placeholder identity until the real name and emblem are supplied. */
  name: "Ashcombe School",
  shortName: "Ashcombe",
  monogram: "A",
  strapline: "Where curiosity becomes possibility.",
  description:
    "Ashcombe School educates students from pre-primary to senior secondary, with careful teaching and a generous school life that prepare them for a changing world.",
  /** Year of establishment, e.g. 1964. */
  established: null as number | null,
  address: null as { lines: string[]; mapQuery: string } | null,
  /** Phone numbers in international format, e.g. "+44 20 7946 0000". */
  phone: null as string | null,
  admissionsPhone: null as string | null,
  /** WhatsApp number, digits only with country code, e.g. "442079460000". */
  whatsapp: null as string | null,
  email: null as string | null,
  admissionsEmail: null as string | null,
  officeHours: null as string | null,
  /** Public link to the prospectus PDF. */
  prospectusUrl: null as string | null,
  /** Set to false once authentic photography and film replace the temporary imagery. */
  temporaryMedia: true,
  social: [] as { label: string; href: string }[],
};

export const pending = {
  short: "To be confirmed",
  long: "To be supplied by the school",
};

export function telHref(phone: string) {
  return `tel:${phone.replace(/[^\d+]/g, "")}`;
}

export function whatsappHref(number: string, text?: string) {
  const base = `https://wa.me/${number.replace(/\D/g, "")}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}
