# Design: AI-engineer showcase, contact icons, custom domain (PENDING APPROVAL)

Date: 2026-11-29 · Status: awaiting approval · Supersedes the light-theme/contact-form design where conflicting.

## Intent (user's words, distilled)
- Replace the contact form with a mailto icon plus social icons (LinkedIn, GitHub, etc.).
- The pipeline box is not understandable — replace it.
- "Brainstorm and write professional showcase targeted AI engineer, AI focused software engineering,
  etc. Find mid-level AI focused Software engineering, AI engineering job role specific capabilities,
  privacy focused etc."
- Use the purchased `ahcheck.info` domain.

## Decisions from the user
- Domain URL: **https://ahcheck.info/** (root), not `/portfolio/`.
- Mailto recipient: **azaharhossain03+portfolio@gmail.com**.
- Public social profiles: GitHub and LinkedIn only (no extra profiles supplied).
- Hero direction: capability-oriented, focused on agentic product delivery, LLM/GenAI,
  mid-level AI software/AI engineering capabilities, and privacy.

## Proposed showcase copy (approve or correct)
**Eyebrow:** AI-FOCUSED SOFTWARE ENGINEERING · AGENTIC PRODUCT DELIVERY
**Hero statement:** I build production AI systems — from LLM-backed and agentic workflows to
privacy-aware document intelligence — and ship them as reliable products.

**Capability map (replaces pipeline box), framed as capabilities rather than invented results:**
1. **Agentic product delivery** — taking LLM ideas from prototype to a usable product.
2. **LLM & GenAI systems** — prompt engineering, document intelligence, speech processing.
3. **Privacy-aware processing** — anonymisation and careful handling of sensitive data.
4. **Production engineering** — Python/FastAPI, TypeScript/React, dependable REST APIs.

Tone: precise, senior-but-mid-level, no invented years, metrics, titles or employers.

## How it gets built
- Remove `ContactForm`, its tests and form labels; add a contact icon row: mailto (Mail icon),
  GitHub, LinkedIn (brand icons), all with accessible names and visible focus.
- Replace `PipelineVisual` with a four-card capability map using lucide icons
  (Workflow / Brain / ShieldCheck / Code2), plain language, responsive grid.
- Rewrite both `content.json` and `content.de.json` with the new positioning; German stays complete.
- **Domain/deploy:** switch Vite base to `/` and deploy with the official GitHub Pages Actions
  (`actions/upload-pages-artifact` + `actions/deploy-pages`) so the build output is served at the
  site root without committing build files or overwriting the Vite source entry. Set Pages source
  to "GitHub Actions", add `CNAME` with `ahcheck.info`, enforce HTTPS. This replaces the current
  `main:/` + committed `portfolio/` approach.

## DNS steps required from the user (external, cannot be done from here)
At the registrar for `ahcheck.info`, add:
- A records for the apex: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
- CNAME `www` → `azaharudue.github.io`
Then in GitHub: Settings → Pages → Custom domain → `ahcheck.info` → enforce HTTPS.
Propagation can take up to 24 hours.

## Approaches considered
- Keep a simplified pipeline diagram: rejected — still abstract, user said it is not understandable.
- Publish built files at repo root with base `/`: rejected — collides with the Vite source `index.html`
  and mixes build output with source.
- GitHub Actions Pages deployment (chosen): keeps source clean and serves the build at the domain root.

## Acceptance criteria
- `npm test -- --run`, `npm run build`, `npm run lint` clean; Lighthouse 1.0/1.0/1.0 in EN+DE, light+dark.
- No contact form; mailto and two social icons render with accessible labels.
- Capability map replaces pipeline box; no placeholder or invented claims remain.
- After DNS propagation: `https://ahcheck.info/` returns 200 and serves the new build.

## Original intent (verbatim, key fragments)
"Instead of the form, Use mailto with an icon, also some other social icons with links, e.g., linkedin, github etc."
"This box is not so understandable."
"Brainstorm and write professional showcase targeted AI engineer, AI focused software engineering, etc Find better way to represent me"
"ahcheck.info domain has been bought, i want to use it"
