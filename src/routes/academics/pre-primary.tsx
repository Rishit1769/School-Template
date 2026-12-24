import { createFileRoute } from "@tanstack/react-router";

import { DivisionPage, divisionBySlug } from "@/components/pages/DivisionPage";
import { seo } from "@/lib/seo";

const division = divisionBySlug("pre-primary");

export const Route = createFileRoute("/academics/pre-primary")({
  head: () => seo(`${division.name} education`, `${division.headline} ${division.philosophy}`),
  component: () => <DivisionPage slug="pre-primary" />,
});
