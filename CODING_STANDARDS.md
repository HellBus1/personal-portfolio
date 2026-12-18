# Coding Standards

Judgement-call standards for `/code-review` in this repository. Mechanical rules (formatting,
imports, type safety, static HTML/SEO invariants, asset budgets) belong in Prettier, ESLint,
`tsc -b`, and `tests/build-output.test.mjs` rather than here.

## Domain vocabulary & ADRs

- Use the canonical terms from `GLOSSARY.md` (**Project**, **Flagship Project**, **Case Study**,
  **Article**, **Legal Page**) in UI copy, identifiers, docs, and tests. Avoid their `_Avoid_`
  synonyms.
- Respect active ADRs in `docs/adr/` (especially `0001-stay-on-custom-react-vite-ssg.md`). Flag any
  deliberate contradiction explicitly before introducing it.

## Editorial UI & anti-slop craft

- Maintain deliberate visual hierarchy across sections: differentiate flagship **Case Studies**,
  compact **Projects**, and editorial **Articles** instead of repeating uniform card grids.
- Keep copy grounded in real shipped facts and metrics. Reject AI-portfolio clichés (pulsing status
  pills, sparkle CTA icons, blurred avatar halos, vanity stat boxes, generic principle filler,
  bounce transforms).
- Preserve WCAG AA+ contrast in both dark and light themes, semantic HTML links (`<Link>`/`<a>` for
  navigation rather than clickable `<div>`/`<button>`), and keyboard/focus accessibility.
- Read the sibling `SKILL.md` in `src/theme/`, `src/components/`, or `src/pages/*/` when reviewing
  UI changes in that folder.

## Module shape & testing seams

- Keep SEO, routing, and pre-rendering logic behind single-source-of-truth modules (avoid duplicating
  metadata or head-resolution rules across client hooks and `scripts/prerender.js`).
- Test through the two agreed high-level seams — Build-Output (`tests/build-output.test.mjs`) and
  App-Router (`src/__tests__/`) — asserting observable user/crawler behavior rather than internal
  implementation details.
- Encode any new mechanical anti-slop or performance rule (e.g., bundle leak checks, explicit image
  dimensions, favicon/asset size budgets) as a deterministic test or lint rule as soon as its
  corresponding ticket lands.
