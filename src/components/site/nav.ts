import type { LinkProps } from "@tanstack/react-router";

export type NavLink = { label: string; to: NonNullable<LinkProps["to"]>; note?: string };
export type NavGroup = NavLink & { intro?: string; children?: NavLink[] };

export const nav: NavGroup[] = [
  { label: "Home", to: "/" },
  {
    label: "About",
    to: "/about",
    intro: "Who we are, how we began and the people who lead the school.",
    children: [
      { label: "About the School", to: "/about", note: "An introduction" },
      { label: "School History", to: "/about/history", note: "How the school began" },
      { label: "Vision & Mission", to: "/about/vision-mission", note: "What we are for" },
      { label: "Principal's Message", to: "/about/principal", note: "A word of welcome" },
      { label: "Faculty & Leadership", to: "/about/faculty", note: "The people who teach here" },
    ],
  },
  {
    label: "Academics",
    to: "/academics",
    intro: "One education in four stages, from the first day of school to the last.",
    children: [
      { label: "Curriculum", to: "/academics", note: "The shape of the education" },
      { label: "Pre-primary", to: "/academics/pre-primary", note: "The early years" },
      { label: "Primary", to: "/academics/primary", note: "The foundation years" },
      { label: "Secondary", to: "/academics/secondary", note: "The middle years" },
      { label: "Senior Secondary", to: "/academics/senior-secondary", note: "The final years" },
    ],
  },
  {
    label: "Campus Life",
    to: "/student-life",
    intro: "The buildings, the grounds and everything that happens outside lessons.",
    children: [
      { label: "Student Life", to: "/student-life", note: "A day at school" },
      { label: "Campus Facilities", to: "/campus", note: "Buildings and grounds" },
      { label: "Sports & Activities", to: "/sports-activities", note: "Beyond the classroom" },
      { label: "Gallery", to: "/gallery", note: "Photographs and film" },
    ],
  },
  { label: "Admissions", to: "/admissions" },
  { label: "Achievements", to: "/achievements" },
  { label: "News & Events", to: "/news" },
  { label: "Contact", to: "/contact" },
];

/** Pages that open on a full-bleed image: the header starts transparent there. */
export const cinematicPaths = new Set<string>([
  "/",
  "/about",
  "/campus",
  "/student-life",
  "/sports-activities",
  "/admissions",
  "/academics/pre-primary",
  "/academics/primary",
  "/academics/secondary",
  "/academics/senior-secondary",
]);
