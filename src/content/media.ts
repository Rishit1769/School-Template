/**
 * Central media registry.
 * All imagery is TEMPORARY, generated for layout purposes, and does not show the
 * real school. To substitute authentic photography or film, replace the `src` of an
 * entry, and add a `video` block where footage exists; every page updates at once.
 */
import admissions from "@/assets/admissions.asset.json";
import architecture from "@/assets/architecture.asset.json";
import arrival from "@/assets/arrival.asset.json";
import arts from "@/assets/arts.asset.json";
import auditorium from "@/assets/auditorium.asset.json";
import classroom from "@/assets/classroom.asset.json";
import courtyard from "@/assets/courtyard.asset.json";
import heroFilmMobile from "@/assets/hero-film-mobile.asset.json";
import heroFilm from "@/assets/hero-film.asset.json";
import hero from "@/assets/hero.asset.json";
import library from "@/assets/library.asset.json";
import music from "@/assets/music.asset.json";
import philosophy from "@/assets/philosophy.asset.json";
import preprimary from "@/assets/preprimary.asset.json";
import primary from "@/assets/primary.asset.json";
import robotics from "@/assets/robotics.asset.json";
import secondary from "@/assets/secondary.asset.json";
import senior from "@/assets/senior.asset.json";
import sports from "@/assets/sports.asset.json";
import studio from "@/assets/studio.asset.json";

export type VideoSource = {
  /** MP4 for desktop. */
  desktop: string;
  /** Smaller MP4 for phones. */
  mobile?: string;
  /** Optional WebM alternative. */
  webm?: string;
  /** True when the film carries a soundtrack (shows the sound toggle). */
  hasAudio?: boolean;
  /** Optional WebVTT captions, required where speech is present. */
  captions?: string;
};

export type MediaItem = {
  src: string;
  alt: string;
  width: number;
  height: number;
  video?: VideoSource;
};

const img = (src: string, width: number, height: number, alt: string): MediaItem => ({
  src,
  width,
  height,
  alt,
});

export const media = {
  hero: {
    ...img(hero.url, 1792, 1008, "Aerial view of the campus quadrangle and playing fields at sunrise"),
    /** Temporary film generated from the still. Replace with the school's own brand film. */
    video: { desktop: heroFilm.url, mobile: heroFilmMobile.url },
  },
  architecture: img(architecture.url, 1152, 1440, "Morning light falling through the arches of a stone cloister"),
  arrival: img(arrival.url, 1536, 1024, "Students climbing the entrance steps at the start of the day"),
  arts: img(arts.url, 1104, 1472, "A student performer standing in a spotlight, seen from the wings"),
  auditorium: img(auditorium.url, 1792, 1008, "Empty auditorium with navy seating facing a timber stage"),
  classroom: img(classroom.url, 1792, 1008, "A bright classroom with oak desks and tall windows"),
  courtyard: img(courtyard.url, 1536, 1024, "Students sharing lunch at long tables in a sunlit courtyard"),
  library: img(library.url, 1792, 1008, "Double-height library with reading tables and brass lamps"),
  music: img(music.url, 1024, 1024, "Hands playing a cello during a rehearsal"),
  philosophy: img(philosophy.url, 1792, 1008, "Students sitting beneath a tree on the lawn at dusk"),
  preprimary: img(preprimary.url, 1472, 1104, "A young child stacking wooden blocks"),
  primary: img(primary.url, 1472, 1104, "A primary class with a pupil raising a hand"),
  robotics: img(robotics.url, 1472, 1104, "Hands adjusting the wiring of a small student-built robot"),
  secondary: img(secondary.url, 1472, 1104, "Two students observing an experiment in the laboratory"),
  senior: img(senior.url, 1472, 1104, "A senior student writing notes in the library"),
  sports: img(sports.url, 1536, 1024, "Runners on the track under floodlights at dusk"),
  studio: img(studio.url, 1152, 1440, "Easels and workbenches in the art studio"),
  admissions: img(admissions.url, 1792, 1008, "A parent and child walking towards the school gate in morning light"),
} satisfies Record<string, MediaItem>;

export type MediaKey = keyof typeof media;
