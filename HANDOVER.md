# HANDOVER — Portfolio v2 (light/dark, EN/DE, contact form, tech icons)

Date: 2026-11-29 · CWD: `D:\projects\portfolio` · Live: https://azaharudue.github.io/portfolio/

## Current state
Implemented locally and verified; deploy push is the last step. Approved design docs in
`docs/superpowers/specs/`. Domain vocabulary in `GLOSSARY.md`.

## Features
- **Themes:** light and dark, switcher in nav with `localStorage.portfolio_theme` persistence and
  pre-paint script in `index.html` (no flash). Tokens in `src/index.css`.
- **Languages:** complete English and German content (`src/data/content.json`, `src/data/content.de.json`),
  switcher in nav with `localStorage.portfolio_language` persistence and `<html lang>` sync. All UI
  strings, form labels/errors and mailto subject are localized via `labels`.
- **Contact form:** name/email/message with inline validation; builds a `mailto:` URL and opens the
  visitor's mail client. No backend. **Recipient `contact.email` is empty — user must supply it.**
- **Technology icons:** `react-icons/si` brand icons in all tag pills via `src/lib/techIcons.ts`,
  with a lucide fallback for non-technology tags.
- **Content:** polished, professional copy; Deloma = Working Student, Ampada = Intern; only verified
  public facts. Footer replaced with `© 2026 Azahar Hossain · Software Engineer, IBM CIC DE`
  (awaiting user confirmation).
- **Portrait:** `src/assets/portrait.jpg`, shown in hero and nav.

## Verification evidence (fresh, before push)
| Check | Result |
|---|---|
| `npm test -- --run` | 10 passed, 2 files, exit 0 |
| `npm run build` | exit 0; built CSS/JS/portrait in `portfolio/`; no warnings |
| `npm run lint` | exit 0, no findings |
| Playwright 1440x900 + 390x844, EN/DE, light/dark | no horizontal overflow; 50 tag icons |
| Lighthouse DE light + DE dark | 1.0 / 1.0 / 1.0, no failures |
| Browser console | no errors |

## Outstanding
- **User input needed:** recipient email for the form; confirmation of footer text.
- Admin login + per-block audience UI remains out of scope.
- Root `https://azaharudue.github.io/` still serves the raw Vite entry; portfolio is at `/portfolio/`.

## Deploy/verify
```bash
git add -A && git commit -m "..." && git push origin main
gh api repos/azaharudue/azaharudue.github.io/pages --jq '{status,source}'
curl -s -o /dev/null -w '%{http_code}' https://azaharudue.github.io/portfolio/
```
