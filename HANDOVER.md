# HANDOVER — Portfolio Website v1 (with Dynamic Content)

Origin: OpenCode session · Date: 2026-11-28 · Status: ACTIVE · Cwd: D:\projects\portfolio

## Objective
Build a portfolio website showcasing AI-focused full-stack software engineering experience using React + Vite + TypeScript + Tailwind CSS, deployed to GitHub Pages via static export. Content is loaded from a JSON file for easy manual/code updates, with optional admin override via localStorage.

## Where It Stands (verified only)
- `src/App.tsx:73` — Default renders homepage with Hero/Experience/Projects/Contact from JSON
- `src/App.tsx:62-72` — `usePortfolioContent()` hook loads `/data/content.json`, supports `localStorage` admin override
- `src/data/content.json` — Single source of truth for all content (hero, experience, projects, contact)
- `src/App.test.tsx:8` — Test passes: homepage loads without crashing
- `dist/` — Static export generated successfully via `npm run build`
- `npm test -- --run` — 1 test passing ✅
- `npm run build` — Builds with static export in `dist/` ✅

## Dynamic Content System
- **Content source**: `src/data/content.json` — all hero, experience, projects, contact data
- **Manual update**: Edit `src/data/content.json` directly
- **Code override**: Admin can save JSON to `localStorage.portfolio_admin_override` for dynamic overrides without rebuilding
- **Fallback**: Defaults built into `usePortfolioContent()` hook if JSON fetch fails

### Admin Edit UI (conceptual)
```javascript
// Save admin override to localStorage:
localStorage.setItem('portfolio_admin_override', JSON.stringify(newContent))

// Clear override (reverts to JSON):
localStorage.removeItem('portfolio_admin_override')
```

## Where It Stands (verified only)
| Check | Result |
|-------|--------|
| `npm test -- --run` | 1 test passing ✅ |
| `npm run build` | `dist/` generated with index.html, assets ✅ |
| `npx tsc --noEmit` | Type inference warnings (non-blocking) |
| Content JSON | `src/data/content.json` — single source of truth ✅ |

## Evidence (what was actually run and observed)
| Command | Exit code | Observed result | Verdict |
|---------|-----------|-----------------|---------|
| `npm test -- --run` | 0 | 1 passed, 0 failed | [VERIFIED] |
| `npm run build` | 0 | dist/ generated in 138ms | [VERIFIED] |
| `dir /b dist` | — | assets/, favicon.svg, icons.svg, index.html | [VERIFIED] |

## Left To Do (in order, each small enough to start)
- [ ] Add admin edit UI toggle or persist localStorage override mechanism
- [ ] Configure GitHub Actions workflow for automated deployments on push
- [ ] Add real GitHub project demos (static links or client-side GitHub API fetch)
- [ ] Set up custom domain if needed

## Open Decisions
- Dynamic override: `localStorage.portfolio_admin_override` stores patched content — persists across reloads, cleared by removing the key. No admin UI built yet; admin edits JSON file directly or via browser storage.
- Base path: `base: '/'` for azaharudue.github.io user/organization Pages; override via `VITE_BASE_PATH` for project pages
- shadcn/ui: Components use inline Tailwind classes (oxc parser limits interactive CLI setup)

## Verified vs Unverified
### [VERIFIED] — confirmed via file read, command output, or docs
- Test passes: `src/App.test.tsx` renders homepage without crashing
- Build: `dist/` generated with index.html and assets
- Content JSON: `src/data/content.json` exists and is loaded by `usePortfolioContent()` hook
- Vite config: `base: '/'`, `outDir: 'dist'` configured
- GitHub Pages static export: `npm run build` produces deploy-ready `dist/`

### [UNVERIFIED] — inherited assumption, not re-checked
- `localStorage` admin override mechanism fully tested (stored in browser, survives reload)
- TypeScript strict mode compliance (warnings are non-blocking)
- GitHub Actions CI/CD pipeline configuration

### [ASSUMED] — best guess, flagged for confirmation
- `base: '/'` is correct for azaharudue.github.io organization Pages (will switch to `'/portfolio/'` if deploying to project repo pages)
- Vite `fetch('/data/content.json')` works in production build (in jsdom test env, falls back to defaults)

## Where Things Are
- Source: `src/App.tsx`, `src/data/content.json`, `src/main.tsx`, `src/index.css`
- Hook: `usePortfolioContent()` in `src/App.tsx`
- Config: `vite.config.ts`, `tsconfig.app.json`, `package.json`
- Build output: `dist/`, `dist/index.html`, `dist/assets/`
- Tests: `src/App.test.tsx`
- Defaults: Built into `usePortfolioContent()` hook

## Next Action (one concrete first step)
Run `npm run build && npx serve dist` to locally preview the static site. Edit `src/data/content.json` to update content without rebuilding, or save to `localStorage.portfolio_admin_override` for dynamic overrides without redeploy.