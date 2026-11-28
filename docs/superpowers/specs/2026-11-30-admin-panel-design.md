# Design: GitHub-backed admin panel with audience controls (PENDING APPROVAL)

Date: 2026-11-30 · Status: awaiting approval

## Intent
User: "I want to edit directly in the UI using admin panel which will be saved and updated live."
Chosen: GitHub-backed panel (edits commit to the repo and deploy live) with all blocks editable and
per-block `public` / `onlyme` audience controls.

## Architecture (no backend)
- Admin route is a hash route: `#/admin` (avoids 404 on refresh in a static host).
- At runtime the panel asks for a **fine-grained GitHub personal access token** with
  **Contents: write** on `azaharudue/azaharudue.github.io` only. Token is held in `sessionStorage`
  for the tab session only, never committed, never logged, never placed in a URL.
- Read: `GET /repos/{owner}/{repo}/contents/src/data/content.json` (and `content.de.json`),
  base64-decode, parse.
- Save: `PUT` each file with new base64 content, current SHA and branch `main`. The existing
  Pages Actions workflow deploys the commit to `ahcheck.info` within ~1 minute.
- EN and DE are saved as two sequential commits (simple; second deploy wins).
- Logout clears the token immediately.

## What is editable
Every block in both languages: hero text/CTAs, about paragraphs and focus tags, experience entries,
education, selected work, skills groups, capability map, contact text/email/socials/footer.
Each block gains `audience: 'public' | 'onlyme'`. The public site filters `onlyme` blocks out;
the admin panel shows all blocks with a visibility toggle.

## Admin UX
- Login screen when no token: explains required token scope, link to GitHub token settings,
  token field, "Sign in".
- Panel: language tabs (EN/DE), section tabs, inline text fields/lists, audience dropdown per block,
  Save button with per-file status, "View live site" link, Sign out.
- Uses the existing design tokens, light/dark themes, responsive layout, labelled inputs and
  visible focus. No analytics, no third-party scripts.

## Security notes
- Token is a user-supplied secret with a short expiry; the app never stores it on disk.
- GitHub API is called directly from the browser over HTTPS.
- Any network error is shown without echoing the token.

## Tests / acceptance
- TDD red→green: audience filtering hides `onlyme` blocks publicly; admin route gating;
  base64 encode/decode helpers; commit payload shape.
- `npm test -- --run`, `npm run build`, `npm run lint` clean; Lighthouse 1.0/1.0/1.0.
- Browser check: login screen, edit one field, save, verify GitHub commit and live site update.
- Public site unchanged for visitors who do not open `#/admin`.

## Non-goals
No server, no OAuth device flow, no token storage in localStorage, no billing, no CMS dependency.

## Original intent (verbatim)
"I want to edit directly in the UI using admin panel which will be saved and updated live"
