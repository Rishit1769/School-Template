<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules

- **Content is separate from layout.** School identity and contact details live in `src/content/site.ts`, editorial content in `src/content/school.ts` and `src/content/news.ts`. Components read from these; do not hard-code school facts in components. Why: administrators must be able to change content in one place.
- **All imagery and film go through `src/content/media.ts`** and are rendered with `Picture` / `Film` from `src/components/site/Media.tsx`. Why: real school footage must be swappable in one file, with lazy loading, pause-off-screen and reduced-motion handled once.
- **Never invent institutional facts.** Unknown values are `null` or empty in the content files and render as a marked placeholder (`Pending`, `SampleTag`); sections with no authentic content (testimonials) do not render. Why: the brief forbids fabricated statistics, awards, names and testimonials.
- **Motion:** CSS reveals via `Reveal` / `Words` (`data-reveal`, gated on the `js` class), GSAP ScrollTrigger only through `useScrollMotion` in `src/components/site/motion.tsx` with `gsap.matchMedia` so reduced-motion and phones get static layouts. No scroll hijacking.
- **Design tokens only** (`navy`, `ivory`, `paper`, `gold`, `gold-deep`, `line`), square corners, no shadows or gradients-as-decoration; buttons from `src/components/site/ui.ts`.
- **Forms** validate with `src/lib/enquiry-schema.ts` and save through `submitEnquiry` to the `enquiries` table; never simulate success.
- **Routes:** static files per page (academic divisions are four route files sharing `DivisionPage`), so navigation config in `src/components/site/nav.ts` stays type-checked.
