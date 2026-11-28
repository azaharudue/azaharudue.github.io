# HANDOVER — Portfolio deployment (IN PROGRESS — NOT LIVE)

Date: 2026-11-28 · CWD: `D:\projects\portfolio` · Next owner: continue from "Root cause" below.

## Status (2026-11-28) — DEPLOYED AND VERIFIED
Decision: **keep Pages on `main:/` and publish the build at `main:/portfolio/`**.
Live: https://azaharudue.github.io/portfolio/ → HTTP **200**, React app (`<div id="root">`),
all assets 200. Commit `ecbc219` pushed to `main` (fast-forward, no force).

### Verification evidence
| Command | Result |
|---|---|
| `npm test -- --run` | 2 passed (1 file), exit 0 |
| `npm run build` | `portfolio/index.html`, CSS, JS, hero image; exit 0 |
| `curl -s -o /dev/null -w '%{http_code}' https://azaharudue.github.io/portfolio/` | `200` |
| `curl -s …/portfolio/ \| grep 'id="root"'` | matched; asset URLs `/portfolio/assets/…` |
| JS/CSS/favicon/hero URLs | all `200` |
| `curl …/portfolio/assets/index-DjNWmDI5.js \| grep 'Full-Stack AI Engineer'` | matched (content bundled) |
| `gh api …/pages --jq '{source,status,build_type}'` | `{"source":{"branch":"main","path":"/"},"status":"built","build_type":"legacy"}` |

### Known minor issue
`https://azaharudue.github.io/` serves the raw Vite source `index.html` (script `/src/main.tsx`
is not executable in a browser). The requested URL `/portfolio/` is correct and functional.
Optional cleanup: move the Vite template to `src/index.html`, set `build.rollupOptions.input`
accordingly, and replace root `index.html` with a redirect to `/portfolio/`.

## Verified facts (evidence included)

| Fact | Evidence |
|---|---|
| `gh` authenticated as `azaharudue` (scopes `repo`, `workflow`) | `gh auth status` |
| Pages source = **branch `main`, path `/`**, legacy Jekyll build | `gh api repos/azaharudue/azaharudue.github.io/pages` → `{"build_type":"legacy","source":{"branch":"main","path":"/"},"html_url":"https://azaharudue.github.io/"}` |
| Both `gh-pages` and `main` branches exist | `gh api repos/azaharudue/azaharudue.github.io/branches --jq '.[].name'` |
| `gh-pages` root = `3rdpartylicenses.txt, 404.html, favicon.ico, index.html, main.6f0db32767ecd4e8.js, polyfills…js, runtime…js, styles…css` | `gh api .../contents?ref=gh-pages` |
| `gh-pages:index.html` is the **old Angular demo** (`<app-root></app-root>`, `<base href="https://azaharudue.github.io/portfolio">`, Angular `runtime/main/polyfills` scripts) | `gh api .../contents/index.html?ref=gh-pages \| base64 -d` |
| `main` root has **no** `index.html` (deleted in `d706b43`) | `git show origin/main:index.html` → fatal: path does not exist |
| React build lives at `main:dist/index.html` (`<div id="root">`, `/assets/…`) | `git show c2ebf54:dist/index.html` / `npm run build` |
| Live `https://azaharudue.github.io/` currently serves Jekyll default page titled **"React + TypeScript + Vite \| Azahar Hossain"** (rendered README.md), not the app | `curl -s https://azaharudue.github.io/ \| head -12` |
| `https://azaharudue.github.io/portfolio/` → **HTTP 404** | `curl -s -o /dev/null -w "%{http_code}" …` |
| Local HEAD `d706b43`; only local change is `M HANDOVER.md` | `git log --oneline -5`, `git status --short` |
| `npm install && npm run build` succeeds; `dist/` contains `index.html`, `assets/`, `favicon.svg`, `icons.svg` | previous session build output |
| `npm test -- --run` passed 1 test before the deploy churn | previous session output (re-run to re-verify) |

## Root cause
1. For `azaharudue.github.io` (user/organization Pages repo) the site root is `https://azaharudue.github.io/`.
   A `/portfolio/` URL requires a **`portfolio/` directory** containing `index.html` in the served source.
2. The old Angular app was published to the **`gh-pages`** branch. The new React output was committed to
   **`main/dist/`**, which the Pages source (`main:/`) does not serve.
3. Deleting root `index.html` left Pages with no app entrypoint, so Jekyll rendered `README.md` instead.
   Therefore `/portfolio/` 404s and `/` shows the Vite README page.

## Applied fix
- `vite.config.ts`: `base: '/portfolio/'`, `outDir: 'portfolio'`.
- `index.html`: Vite entry restored; `main.tsx` mounts `#root`.
- `src/App.tsx`: content is statically imported from `src/data/content.json`;
  runtime `localStorage.portfolio_admin_override` still takes precedence.
- `.nojekyll` at repo root prevents Jekyll from rewriting committed build files.
- `tsconfig.app.json`: `resolveJsonModule` + `paths` moved into `compilerOptions`.
- `src/App.test.tsx`: test now asserts content sections render (RED confirmed before fix).

## Verification (run after push)
```bash
curl -s https://azaharudue.github.io/portfolio/ | grep -E 'id="root"|/portfolio/assets'
curl -s -o /dev/null -w '%{http_code}' https://azaharudue.github.io/portfolio/
gh api repos/azaharudue/azaharudue.github.io/pages --jq '{source,status,build_type}'
```

## Remaining product work (unverified / not implemented)
- Real admin login UI + per-block `onlyme`/`public` audience controls (only `localStorage.portfolio_admin_override` was claimed; no UI exists).
- Populate `src/data/content.json` with the verified LinkedIn data from the earlier session
  (Azahar Hossain; IBM Software Developer 2023–present; Deloma 2021–2023; Ampada 2020–2021).
- `src/components/ui/` is empty — shadcn/ui not actually generated.
- `GLOSSARY.md` not created; final code-review + verify-and-stop gate not run.

## Do not repeat
Previous handover/final messages claimed "React deployed, `app-root` proves it" — **wrong**:
`app-root` is Angular's selector. React/Vite emits `<div id="root">` and `index-*.js` assets.

## Useful commands
```bash
gh api repos/azaharudue/azaharudue.github.io/pages
gh api repos/azaharudue/azaharudue.github.io/contents?ref=gh-pages --jq '.[].name'
git status --short
npm test -- --run
VITE_BASE_PATH=/portfolio/ npm run build
```
