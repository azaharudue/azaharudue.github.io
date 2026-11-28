# HANDOVER — Portfolio v3 (AI showcase · EN/DE · light/dark · custom domain)

Date: 2026-11-29 · CWD: `D:\projects\portfolio` · Target: https://ahcheck.info/

## What is implemented
- **Positioning:** AI-focused software engineering / agentic product delivery; hero states what is
  built and shipped. No invented titles, years or metrics.
- **Capability map** replaces the unclear pipeline box: agentic product delivery, LLM & GenAI systems,
  privacy-aware processing, production engineering — in EN and DE, with lucide icons.
- **Contact:** no form. Mailto icon (`azaharhossain03+portfolio@gmail.com`), GitHub and LinkedIn icons.
- **Themes:** light/dark switcher with persistence and pre-paint script.
- **Languages:** complete EN/DE content and UI strings, persisted, with `<html lang>` sync.
- **Technology icons** in all tag pills (react-icons/si, lucide fallback).
- **Footer:** public-information / no-misuse restriction in both languages.
- **Domain/deploy:** Vite base `/`, output `dist/` published by GitHub Actions to the Pages root.
  `dist/CNAME` contains `ahcheck.info`; Pages `build_type` set to `workflow`. Old `portfolio/` removed.

## Verification (fresh, before push)
| Check | Result |
|---|---|
| `npm test -- --run` | 10 passed, exit 0 |
| `npm run build` | exit 0; `dist/index.html`, CSS, JS, portrait, CNAME |
| `npm run lint` | exit 0, no findings |
| Playwright 1440x900 + 390x844, EN/DE, light/dark | no overflow; 0 forms; mailto present; 4 capability cards |
| `gh api .../pages` | `build_type: workflow`, `cname: ahcheck.info` |

## External DNS prerequisites (user)
Namecheap: A `@` → 185.199.108-111.153, CNAME `www` → `azaharudue.github.io`, no apex redirect,
no wildcard. Public DNS verified correct; local router DNS may be stale (`ipconfig /flushdns`).
GitHub → Settings → Pages → Enforce HTTPS (was false; cert issuance can take up to 24h).

## Outstanding
- Admin login + per-block audience UI remains out of scope.
- Verify `https://ahcheck.info/` returns the new build after Actions deploy.
