import { createFileRoute } from "@tanstack/react-router";

import { Hero } from "@/components/home/Hero";
import { Academics, Introduction, Numbers } from "@/components/home/SectionsA";
import { Beyond, CampusTour, DayInTheLife } from "@/components/home/SectionsB";
import {
  Achievements,
  AdmissionsCall,
  NewsPreview,
  Perspectives,
  Philosophy,
  PrincipalMessage,
} from "@/components/home/SectionsC";
import { site } from "@/content/site";
import { seo } from "@/lib/seo";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => seo(site.name, site.description),
  component: Index,
});

function Index() {
  return (
    <>
      <Hero />
      <Introduction />
      <Numbers />
      <Academics />
      <Beyond />
      <DayInTheLife />
      <CampusTour />
      <Philosophy />
      <PrincipalMessage />
      <Achievements />
      <Perspectives />
      <NewsPreview />
      <AdmissionsCall />
    </>
  );
}
