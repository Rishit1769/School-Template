/**
 * Editorial content for the school: academic divisions, co-curricular life,
 * campus spaces, the admissions process and institutional figures.
 * Presentation components read from here; nothing in this file is layout.
 */
import type { MediaKey } from "./media";

/** Institutional figures. Leave `value` as null until the school verifies it. */
export const figures: { label: string; value: number | null; suffix?: string; note: string }[] = [
  { label: "Years of teaching", value: null, note: "Since the school's foundation" },
  { label: "Students", value: null, note: "Across four divisions" },
  { label: "Educators", value: null, note: "Teaching and pastoral staff" },
  { label: "Clubs and societies", value: null, note: "Meeting each week" },
  { label: "Acres of campus", value: null, note: "Grounds, courts and fields" },
  { label: "Average class size", value: null, note: "In the primary years" },
];

export type DivisionSlug = "pre-primary" | "primary" | "secondary" | "senior-secondary";

export type Division = {
  slug: DivisionSlug;
  to: "/academics/pre-primary" | "/academics/primary" | "/academics/secondary" | "/academics/senior-secondary";
  name: string;
  stage: string;
  media: MediaKey;
  secondaryMedia: MediaKey;
  headline: string;
  philosophy: string;
  experience: string;
  features: string[];
  rhythm: { title: string; text: string }[];
  question: string;
};

export const divisions: Division[] = [
  {
    slug: "pre-primary",
    to: "/academics/pre-primary",
    name: "Pre-primary",
    stage: "The early years",
    media: "preprimary",
    secondaryMedia: "courtyard",
    headline: "Learning begins with play taken seriously.",
    philosophy:
      "Young children learn with their hands first. Our early years rooms are calm, ordered and full of things worth touching: blocks, water, clay, seeds, picture books read aloud twice.",
    experience:
      "The day moves between free exploration and short, gathered moments of story, song and number. Teachers watch closely and write down what they see, so each child's next step is chosen rather than assumed.",
    features: [
      "Play-based learning with a clear daily rhythm",
      "Early language, number and movement",
      "Outdoor learning in every season",
      "A gentle, phased start for new families",
    ],
    rhythm: [
      { title: "Settling", text: "A known adult at the door, a peg with a name, a first task waiting on the table." },
      { title: "Exploring", text: "Long, unhurried stretches of chosen play, indoors and out, with teachers alongside." },
      { title: "Gathering", text: "Story, song and counting on the carpet: short, daily and remembered." },
    ],
    question: "What does my hand already know?",
  },
  {
    slug: "primary",
    to: "/academics/primary",
    name: "Primary",
    stage: "The foundation years",
    media: "primary",
    secondaryMedia: "library",
    headline: "Secure foundations, and room to wonder.",
    philosophy:
      "Reading fluently, writing clearly and handling number with confidence are the quiet achievements that make everything afterwards possible. We teach them patiently and well.",
    experience:
      "A class teacher who knows each child anchors the week, joined by specialists for science, languages, music, art and physical education. Projects draw subjects together and end in something made, performed or presented.",
    features: [
      "Daily reading, writing and mathematics",
      "Specialist teaching from the early primary years",
      "Project work that ends in a public outcome",
      "A class teacher who knows every family",
    ],
    rhythm: [
      { title: "Core mornings", text: "Language and mathematics while minds are freshest." },
      { title: "Wider afternoons", text: "Science, humanities, arts and games, taught by people who love them." },
      { title: "Shared work", text: "Each term closes with an exhibition, a performance or a book of the class's own." },
    ],
    question: "How do I find out?",
  },
  {
    slug: "secondary",
    to: "/academics/secondary",
    name: "Secondary",
    stage: "The middle years",
    media: "secondary",
    secondaryMedia: "robotics",
    headline: "Subjects deepen. So do the questions.",
    philosophy:
      "Adolescents deserve to be taken seriously as thinkers. Subject specialists teach their disciplines as living fields of enquiry, with their own methods, arguments and unanswered problems.",
    experience:
      "Laboratories, workshops and seminar rooms replace the single classroom. Students learn to plan an experiment, defend an interpretation and manage their own time, with a tutor who meets them every week.",
    features: [
      "Specialist teachers in every subject",
      "Practical science in dedicated laboratories",
      "Computing, design and robotics",
      "A personal tutor through the middle years",
    ],
    rhythm: [
      { title: "Disciplines", text: "Each subject taught on its own terms, by a teacher trained in it." },
      { title: "Practice", text: "Regular laboratory, studio and workshop time, not occasional demonstrations." },
      { title: "Guidance", text: "Weekly tutorials on study habits, choices and wellbeing." },
    ],
    question: "How do we know this is true?",
  },
  {
    slug: "senior-secondary",
    to: "/academics/senior-secondary",
    name: "Senior secondary",
    stage: "The final years",
    media: "senior",
    secondaryMedia: "auditorium",
    headline: "Independent minds, ready for what follows.",
    philosophy:
      "The final years ask students to choose, specialise and take charge of their own study. We expect a great deal and stay close while they meet it.",
    experience:
      "Smaller classes, longer essays and sustained independent work prepare students for university-style learning. Each student is guided through subject choices, applications and the practical business of leaving school well.",
    features: [
      "Guided subject choices and specialisation",
      "Independent research and extended writing",
      "University and careers guidance",
      "Leadership roles across the school",
    ],
    rhythm: [
      { title: "Depth", text: "Fewer subjects, studied with far greater range and rigour." },
      { title: "Independence", text: "Study periods, research projects and deadlines that students manage themselves." },
      { title: "Departure", text: "Individual guidance on applications, interviews and life after school." },
    ],
    question: "What will I do with what I know?",
  },
];

export const pursuits: { title: string; text: string; media: MediaKey }[] = [
  { title: "Sport", text: "Training, fixtures and the plain satisfaction of getting better at something difficult.", media: "sports" },
  { title: "Performing arts", text: "Plays, recitals and the nerve it takes to walk into the light.", media: "arts" },
  { title: "Music", text: "Individual tuition, ensembles and a choir that anyone may join.", media: "music" },
  { title: "Science & robotics", text: "Things designed, built, tested and rebuilt after school hours.", media: "robotics" },
  { title: "Visual arts", text: "Drawing, print and ceramics in a studio that stays open late.", media: "studio" },
  { title: "Leadership & service", text: "Student council, mentoring younger pupils and work in the wider community.", media: "philosophy" },
];

export const clubsNote =
  "Cultural celebrations, student clubs and community projects run throughout the year. The current list is published at the start of each term.";

export const day: { time: string; title: string; text: string; media: MediaKey }[] = [
  { time: "07:45", title: "Arrival", text: "Up the steps, bags on shoulders, a few words exchanged with the teacher at the door.", media: "arrival" },
  { time: "08:15", title: "Assembly", text: "The whole school in one room: a reading, a notice, something worth thinking about.", media: "auditorium" },
  { time: "09:00", title: "Lessons", text: "The first long stretch of the day, when the hardest thinking is done.", media: "primary" },
  { time: "11:20", title: "Laboratory", text: "Goggles on. A prediction written down before the flame is lit.", media: "secondary" },
  { time: "12:45", title: "Lunch", text: "Long tables in the courtyard, and conversations that have nothing to do with lessons.", media: "courtyard" },
  { time: "15:30", title: "Clubs and sport", text: "Rehearsals, training, the workshop bench. The part of the day students choose.", media: "sports" },
  { time: "17:00", title: "Home", text: "The light goes long across the lawn, and the buildings empty until morning.", media: "philosophy" },
];

/** Timings are indicative and editable; confirm against the school's timetable. */
export const dayNote = "Timings shown are indicative and will be matched to the school timetable.";

export const spaces: { name: string; text: string; details: string[]; media: MediaKey }[] = [
  { name: "The cloisters", text: "The covered walks that join the school's buildings, and where most conversations begin.", details: ["Main buildings", "Central quadrangle"], media: "architecture" },
  { name: "Classrooms", text: "Daylit rooms arranged for discussion as readily as for quiet work.", details: ["Natural light", "Flexible seating"], media: "classroom" },
  { name: "Science laboratories", text: "Dedicated rooms for physics, chemistry and biology, with practical work each week.", details: ["Three disciplines", "Prep rooms"], media: "secondary" },
  { name: "Computing & robotics", text: "Benches, tools and machines for building things that move, sense and respond.", details: ["Workshop benches", "Programming suite"], media: "robotics" },
  { name: "The library", text: "Two floors of books and the best place on campus to finish an essay.", details: ["Reading room", "Open after school"], media: "library" },
  { name: "Sports grounds", text: "Track, fields and courts used daily for lessons, training and fixtures.", details: ["Running track", "Playing fields"], media: "sports" },
  { name: "The auditorium", text: "Where the school gathers for assemblies, concerts and plays.", details: ["Raked seating", "Full stage"], media: "auditorium" },
  { name: "Art studio", text: "North light, easels and space to leave work unfinished overnight.", details: ["Drawing & print", "Ceramics"], media: "studio" },
];

export const values: { title: string; text: string }[] = [
  { title: "Curiosity", text: "We would rather a student asked a good question than repeated a correct answer." },
  { title: "Care", text: "Every child is known by name, by temperament and by what they find difficult." },
  { title: "Rigour", text: "Work is finished properly, checked honestly and done again when it falls short." },
  { title: "Character", text: "How students treat one another matters as much as what they achieve." },
];

export const admissionSteps: { title: string; text: string }[] = [
  { title: "Enquire", text: "Send an enquiry with your child's details and the year of entry you are considering." },
  { title: "Visit", text: "Walk the campus on a school day, see lessons in progress and meet the admissions office." },
  { title: "Apply", text: "Complete the application form and submit the supporting documents." },
  { title: "Meet", text: "Your child spends time with a teacher; for older students this includes an age-appropriate assessment." },
  { title: "Offer", text: "The school writes to you with its decision and the steps to confirm a place." },
];

export const admissionDocuments = [
  "Completed application form",
  "Birth certificate or passport",
  "Recent school reports, where applicable",
  "Transfer certificate from the previous school, where applicable",
  "Recent photographs of the child",
  "Proof of address",
];

export const admissionEligibility = [
  "Entry points and age criteria for each division are set by the school each year.",
  "Places in later years depend on availability in the year group.",
  "The published criteria for the coming session will appear here once confirmed.",
];

/** Leadership roles. Names, portraits and biographies are supplied by the school. */
export const leadership: { role: string; name: string | null; note: string }[] = [
  { role: "Principal", name: null, note: "Leads the school and its academic direction." },
  { role: "Vice Principal", name: null, note: "Oversees the daily running of the school." },
  { role: "Head of Pre-primary & Primary", name: null, note: "Responsible for the early and foundation years." },
  { role: "Head of Secondary", name: null, note: "Responsible for the middle years." },
  { role: "Head of Senior Secondary", name: null, note: "Responsible for the final years and university guidance." },
  { role: "Head of Admissions", name: null, note: "First point of contact for prospective families." },
];

export const principal = {
  name: null as string | null,
  designation: "Principal",
  /** Paragraphs of the Principal's message. Leave empty until supplied. */
  message: [] as string[],
  portrait: null as string | null,
  video: null as string | null,
};
