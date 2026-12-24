/**
 * News, events, achievements and testimonials.
 * Entries marked `sample: true` are layout placeholders and are labelled as such
 * on the site. Replace them with real items; never publish invented results.
 */
import type { MediaKey } from "./media";

export const newsCategories = ["Announcement", "Event", "School life", "Notice", "Academic"] as const;
export type NewsCategory = (typeof newsCategories)[number];

export type Article = {
  slug: string;
  title: string;
  category: NewsCategory;
  /** ISO date. For events this is the date of the event. */
  date: string;
  summary: string;
  body: string[];
  media: MediaKey;
  featured?: boolean;
  sample: boolean;
};

export const articles: Article[] = [
  {
    slug: "admissions-open-for-the-coming-session",
    title: "Admissions open for the coming academic session",
    category: "Announcement",
    date: "2027-01-11",
    summary: "Families may now enquire for entry into all four divisions. Campus visits run on school days by appointment.",
    body: [
      "Enquiries are now open for the coming academic session. Families considering the school are invited to send an enquiry and arrange a visit on a normal school day, when lessons can be seen in progress.",
      "The admissions office will write to each family with the entry criteria for the relevant year group and the dates that apply.",
      "This is a sample announcement. The school's own text, dates and criteria will replace it.",
    ],
    media: "admissions",
    featured: true,
    sample: true,
  },
  {
    slug: "spring-concert",
    title: "Spring concert in the auditorium",
    category: "Event",
    date: "2027-03-18",
    summary: "The orchestra, choir and chamber groups perform a programme chosen and introduced by students.",
    body: [
      "The spring concert brings together the school's ensembles for an evening in the auditorium. Students introduce each piece themselves.",
      "This is a sample event. Timings and ticket arrangements will be published by the school.",
    ],
    media: "music",
    sample: true,
  },
  {
    slug: "science-week",
    title: "A week of experiments, talks and one very long bridge",
    category: "School life",
    date: "2027-02-08",
    summary: "Science week filled the laboratories and the quadrangle with student-led investigations.",
    body: [
      "For one week each year the timetable bends around science. Students present investigations of their own design, and younger classes visit the laboratories to watch.",
      "This is a sample article written to show the layout.",
    ],
    media: "secondary",
    sample: true,
  },
  {
    slug: "term-dates",
    title: "Term dates and holidays",
    category: "Notice",
    date: "2027-01-04",
    summary: "The calendar for the coming term, including half-term and closure days.",
    body: [
      "Term dates, holidays and closure days are published here at the start of each session.",
      "This is a sample notice. The school's calendar will replace it.",
    ],
    media: "architecture",
    sample: true,
  },
  {
    slug: "subject-choices-evening",
    title: "Subject choices evening for senior secondary",
    category: "Academic",
    date: "2027-02-24",
    summary: "Heads of department explain each course and answer questions from students and parents.",
    body: [
      "Students entering the senior secondary years choose the subjects they will study in depth. This evening is an opportunity to hear from each department before deciding.",
      "This is a sample academic announcement.",
    ],
    media: "senior",
    sample: true,
  },
  {
    slug: "sports-day",
    title: "Sports day on the main field",
    category: "Event",
    date: "2027-04-09",
    summary: "Track and field events for every year group, with families welcome throughout the day.",
    body: [
      "Sports day gathers the whole school on the main field for a day of track and field events.",
      "This is a sample event. The programme will be published by the school.",
    ],
    media: "sports",
    sample: true,
  },
];

export type Achievement = {
  title: string;
  /** Free text, e.g. "March 2027". */
  date: string;
  description: string;
  recognition: string;
  media: MediaKey;
  sample: boolean;
};

/** Sample structure only. The school supplies verified achievements. */
export const achievements: Achievement[] = [
  {
    title: "Academic results",
    date: "Date to be confirmed",
    description: "A summary of the year's examination results will appear here once the school has verified and released them.",
    recognition: "Examination results",
    media: "library",
    sample: true,
  },
  {
    title: "Competitions and olympiads",
    date: "Date to be confirmed",
    description: "Student success in science, mathematics, debating and robotics competitions, with the names of the events and the teams.",
    recognition: "Competitions",
    media: "robotics",
    sample: true,
  },
  {
    title: "Sport",
    date: "Date to be confirmed",
    description: "Fixtures, tournaments and individual performances from the school's teams across the season.",
    recognition: "Sporting honours",
    media: "sports",
    sample: true,
  },
  {
    title: "Arts and performance",
    date: "Date to be confirmed",
    description: "Productions, recitals, exhibitions and work selected for display beyond the school.",
    recognition: "Arts",
    media: "arts",
    sample: true,
  },
];

export type Testimonial = {
  name: string;
  role: "Student" | "Parent" | "Alumni" | "Teacher";
  quote: string;
  poster: MediaKey;
  /** MP4 link to the recorded testimonial. */
  video: string;
  captions?: string;
};

/**
 * Authentic testimonials only. While this list is empty the section is not shown
 * anywhere on the site.
 */
export const testimonials: Testimonial[] = [];

export function formatDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  return `${d ?? 1} ${months[(m ?? 1) - 1] ?? ""} ${y ?? ""}`;
}
