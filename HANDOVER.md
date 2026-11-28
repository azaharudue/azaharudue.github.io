# HANDOVER — Portfolio visual overhaul (APPROVED spec implemented)

Date: 2026-11-28 · CWD: `D:\projects\portfolio` · Live: https://azaharudue.github.io/portfolio/

## Status
The approved redesign is implemented locally and verified. A follow-up adds the user's portrait
(`src/assets/portrait.jpg`, optimized from their supplied high-resolution photo) to the hero and nav.

### Portrait follow-up verification
- Test added and confirmed RED before implementation; `npm test -- --run` now 4 passed.
- `npm run build` emits `portfolio/assets/portrait-DeaLTAi1.jpg` (57.8 kB); lint clean; Lighthouse 1.0/1.0/1.0.
- Playwright 1440x900 and 390x844: no horizontal overflow; both images load (640px natural width).
Design spec: `docs/superpowers/specs/2026-11-28-portfolio-visual-overhaul-design.md` (explicitly APPROVED).
Domain vocabulary: `GLOSSARY.md`.

## What changed
- **Styling pipeline fixed:** `@tailwindcss/vite` added to `vite.config.ts`; `src/index.css` now has valid token colors (no raw HSL triplets), generated utilities, and no `@theme` minify warnings.
- **Design system:** dark technical direction, Space Grotesk / Manrope / IBM Plex Mono, tokens in `src/index.css`, responsive sections, restrained motion with reduced-motion support.
- **Page:** sticky labelled nav, skip link, split hero with a document→structured-data pipeline visual, About, Experience timeline, Education, Selected Work, Skills, Contact, footer.
- **Content:** `src/data/content.json` now holds only verified public LinkedIn data (IBM, Deloma, Ampada, Universität Duisburg-Essen). Per user correction, Deloma is labelled "Working Student · Software Developer" and Ampada "Intern · Back End Developer". `localStorage.portfolio_admin_override` still overrides at runtime.
- **Quality:** accessible landmarks/headings/focus, `meta description`, `theme-color`, lint ignores build output.

## Verification evidence (fresh, before push)
| Check | Result |
|---|---|
| `npm test -- --run` | 3 passed, 1 file, exit 0 |
| `npm run build` | exit 0; `portfolio/assets/index-DyCCKy91.css` + `index-DTzLmqQx.js`; no `@theme` warnings |
| `npm run lint` | no findings, exit 0 |
| Playwright 1440x900 / 390x844 | no horizontal overflow; all 6 section headings present |
| Lighthouse (local preview) | Accessibility 1.0, Best Practices 1.0, SEO 1.0; no failures |
| Browser console errors | none |

## Remaining / out of scope
- Admin login UI + per-block `onlyme`/`public` audience controls (explicitly excluded from this cycle).
- Real project URLs were not supplied, so Selected Work cards are intentionally unlinked.
- `https://azaharudue.github.io/` (root) still serves the raw Vite source entry; the requested URL is `/portfolio/`.

## Deploy/verify commands
```bash
git add -A && git commit -m "Redesign portfolio with working Tailwind pipeline" && git push origin main
gh api repos/azaharudue/azaharudue.github.io/pages --jq '{status,source}'
curl -s -o /dev/null -w '%{http_code}' https://azaharudue.github.io/portfolio/
curl -s https://azaharudue.github.io/portfolio/ | grep -E 'id="root"|/portfolio/assets'
```
