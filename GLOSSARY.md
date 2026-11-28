# Glossary — Portfolio domain

Terms used by this codebase and its content model.

- **Portfolio content** — The single source of truth for public-facing sections, stored in `src/data/content.json` and imported at build time.
- **Section** — A public block of the page (hero, about, experience, education, projects, skills, contact). Each section is independently renderable.
- **Content block** — One item inside a section (e.g. a single experience entry). The intended unit for future per-block audience control.
- **Admin override** — A JSON object saved to `localStorage.portfolio_admin_override` that replaces bundled content at runtime in the current browser only. Not a backend and not public.
- **Audience** — Intended visibility of a content block: `public` (shown to everyone) or `onlyme` (hidden from the public static site). Not yet implemented in the UI.
- **Static export** — The build output committed at `portfolio/`, served by GitHub Pages from branch `main`, path `/`.
- **Base path** — The URL prefix `/portfolio/` applied to all built asset URLs by Vite.
- **Signature element** — The hero's document-to-structured-data pipeline visual; the single memorable visual idea of the design.
- **Verified content** — Information the user supplied from their public LinkedIn profile; only this may be published. Anything else is private.
