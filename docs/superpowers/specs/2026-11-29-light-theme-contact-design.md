# Design: Light theme, polished content, contact form (PENDING APPROVAL)

Date: 2026-11-29 · Requested by user · Status: awaiting approval

## Intent
1. A light version of the design.
2. More professional copy that conveys greater experience.
3. A contact form.

## Decisions (call, correct if wrong)
- **Theme:** light-first palette replacing the current dark one, not a toggle. Keep the existing
  layout, Space Grotesk / Manrope / IBM Plex Mono type system, and document→structured-data
  hero visual; adapt tokens in `src/index.css` (`@theme`) to light neutrals with a deepened
  violet for AA contrast. Re-run Lighthouse.
- **Content:** rewrite hero, about, experience and selected-work copy for precision and senior
  tone. Only use facts already verified from the user's public profile; no invented titles,
  durations, employers or metrics. Keep Deloma = Working Student, Ampada = Intern.
- **Contact form:** fields for name, email and message with visible labels and inline validation.
  On submit, build a `mailto:` URL to `contact.email` with prefilled subject/body and open the
  visitor's mail client. No backend, no third-party service, no stored submissions, no fake
  success message. An `aria-live` note explains that the mail app will open.
- **Blocker:** a recipient address is required. `contact.email` will be added to
  `src/data/content.json`; the user must supply the address (a placeholder will not be shipped).

## Non-goals
Backend/API, form service, theme toggle, new framework, changing the `/portfolio/` deployment.

## Acceptance criteria
- `npm test -- --run` passes with new tests for form labels, validation and mailto construction.
- `npm run build` and `npm run lint` clean; Lighthouse accessibility/best-practices/SEO 1.0.
- Playwright 1440x900 and 390x844: styled light layout, no horizontal overflow.
- `https://azaharudue.github.io/portfolio/` HTTP 200 with assets after push.

## Approach considered and rejected
Dark→light via CSS filter inversion: rejected (breaks colors, contrast and the signature visual).
