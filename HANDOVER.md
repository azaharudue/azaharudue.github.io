# HANDOVER — Portfolio v4 (admin panel + audience controls)

Date: 2026-11-30 · CWD: `D:\projects\portfolio` · Live: https://ahcheck.info/

## What is implemented
- Public site: AI-focused positioning, capability map, EN/DE, light/dark, technology icons,
  mailto + GitHub/LinkedIn icons, footer data-use restriction.
- **Admin panel** at `#/admin`: GitHub-backed, no backend.
  - Sign in with a fine-grained GitHub token (Contents: write on this repo only), kept in
    `sessionStorage`, never committed or logged; sign out clears it.
  - Loads `src/data/content.json` and `content.de.json` via the GitHub Contents API.
  - Generic editor for every block, language tabs, section tabs, add/remove blocks,
    `public`/`onlyme` audience selector on each block.
  - Save commits the JSON to `main`; the existing Pages Actions workflow deploys to ahcheck.info.
- Public site filters out `onlyme` blocks; admin route shows all.

## Verification (fresh, before push)
| Check | Result |
|---|---|
| `npm test -- --run` | 14 passed, 2 files |
| `npm run build` | exit 0; `dist/` includes CNAME and robots.txt |
| `npm run lint` | exit 0 |
| Playwright `#/admin` with mocked GitHub API | login → editor loads, EN/DE + section tabs, Save button |
| Lighthouse public site | Accessibility 1.0, Best Practices 1.0, SEO 1.0 |
| Public site | no form, capability map present, no horizontal overflow |

## Note on GitHub token
The user must create a fine-grained PAT with repository access to
`azaharudue/azaharudue.github.io` and **Contents: read+write** permission. The token is entered in
the browser at runtime; it is not stored in the repository and should have a short expiry.

## Outstanding
- Live verification after push.
- Admin login/audience work was explicitly added to scope; no other features pending.
