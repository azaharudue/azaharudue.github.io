# Design: Portfolio visual overhaul — APPROVED 2026-11-28

Source: `/prompt-approval-loop` refined specification, explicitly APPROVED by the user.
Original intent (verbatim): "I want the portfolio to look amazing, currently the agents have built and deployed this" (screenshot of the unstyled deployed page).

## Intent
The deployed page at https://azaharudue.github.io/portfolio/ renders as unstyled plain text.
The user wants a distinctive, professional portfolio that looks amazing, at the same URL.

## Verified problem
- `src/index.css:1` imports Tailwind v4 but `vite.config.ts` registers only `react()` — no `@tailwindcss/vite`, so utilities are not generated.
- `src/index.css:3-43` `@theme` uses raw HSL triplets; `src/index.css:45-49` applies them as `background: var(--background)` — invalid CSS color.
- Prior builds warned `[lightningcss minify] Unknown at rule: @theme` / `@tailwind`.
- Screenshot confirms production has no styling.

## Goals / non-goals
Goals: fix the CSS pipeline; deliver a polished, distinctive, responsive, accessible portfolio; replace placeholder copy with verified public data.
Non-goals: backend, auth server, framework migration, changing the `/portfolio/` deployment, admin audience UI in this cycle.

## Chosen direction
Dark technical with a violet accent (the recommended option in the approved spec).
Signature: a "document → structured data" pipeline visual in the hero, grounded in the user's verified work in document intelligence and workflow automation — not generic decoration.
Typography: Space Grotesk (display) / Manrope (body) / IBM Plex Mono (technical labels; a deliberate nod to IBM).
Layout: sticky nav, split hero, About, Experience timeline, Education, Selected Work, Skills, Contact, footer. Mobile-first, max-width container, no horizontal clipping.
Motion: one restrained page-load reveal + card hover transitions; `prefers-reduced-motion` respected.

## Constraints
Static export; Vite base `/portfolio/`; output committed at `portfolio/` on branch `main`; TDD red→green→refactor; verification with evidence; code review before handover.

## Acceptance criteria
1. `npm run build` emits CSS containing generated Tailwind utilities; no `@theme`/`@tailwind` warnings.
2. Browser check at 1440px and 390px shows styled layout with no horizontal overflow.
3. `npm test -- --run` passes with tests for hero, experience, projects, contact.
4. `https://azaharudue.github.io/portfolio/` returns HTTP 200, assets 200, new design visible.
5. No placeholder experience/project copy remains.

## Approaches considered
- A: minimal CSS fix only — rejected: does not address "look amazing".
- B: component library/shadcn generation — rejected: heavy, does not guarantee a distinct identity.
- C (chosen): fix pipeline, then author a deliberate design system and dedicated section components.
