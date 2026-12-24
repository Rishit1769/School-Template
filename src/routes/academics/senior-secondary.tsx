import { createFileRoute } from "@tanstack/react-router";

import { DivisionPage, divisionBySlug } from "@/components/pages/DivisionPage";
import { seo } from "@/lib/seo";

const division = divisionBySlug("senior-secondary");

export const Route = createFileRoute("/academics/senior-secondary")({
  head: () => seo(`${division.name} education`, `${division.headline} ${division.philosophy}`),
  component: () => <DivisionPage slug="senior-secondary" />,
});
