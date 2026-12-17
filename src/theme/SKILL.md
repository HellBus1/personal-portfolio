---
name: portfolio-theme-system
description: Single source of truth for portfolio CSS custom property tokens, WCAG AA color palettes, typography hierarchy, and dark/light theme synchronization.
---

# Design Tokens & Theme Guideline

## 1. Single Source of Truth
Semantic color tokens live as RGB-triplet CSS custom properties in [`src/index.css`](../index.css) (`:root[data-theme='myDark']` and `:root[data-theme='myLight']`) and are mapped directly into Tailwind utilities in [`tailwind.config.js`](../../tailwind.config.js). Runtime theme metadata (`THEME_META`, `applyThemeToDocument`) lives in [`src/theme/tokens.ts`](./tokens.ts). Never define hardcoded hex colors in components.

## 2. WCAG AA+ Color Palette & Hierarchy

| Role | Dark Theme (`myDark`) | Light Theme (`myLight`) | Purpose |
|------|------------------------|--------------------------|---------|
| **Background** (`base-100`) | `#0a0d14` (Deep obsidian) | `#fafaf9` (Warm stone) | Canvas backdrop |
| **Surface** (`base-200`) | `#101522` (Slate navy) | `#ffffff` (Pure white) | Card & panel containers |
| **Elevated** (`base-300`) | `#161d2e` (Elevated slate) | `#f4f4f5` (Muted nested) | Badges, inputs, nested blocks |
| **Primary Accent** (`primary`) | `#2dd4bf` (Vibrant teal) | `#0f766e` (WCAG AA teal, 5.47:1 on white) | Brand accent, active states, key CTAs |
| **Primary Content** (`primary-content`) | `#042f2e` | `#ffffff` | Text on primary backgrounds |
| **Secondary Accent** (`secondary`) | `#38bdf8` (Sky cyan) | `#0369a1` (WCAG AA sky, 5.9:1 on white) | Secondary highlights |
| **High-Contrast Text** (`neutral-content`) | `#f1f5f9` (Crisp off-white) | `#0f172a` (Deep slate) | Headings & high-emphasis titles |
| **Body Text** (`base-content`) | `#b0becf` (Light slate) | `#1e293b` (Deep charcoal slate) | Readable paragraph & muted copy (`>= 5.4:1` at `/70`) |

## 3. Typography Rules
- **Display Font**: `"Plus Jakarta Sans", "Inter", sans-serif` — loaded non-blockingly and applied via `.font-display` (`letter-spacing: -0.025em`; `tracking-tight` uses `-0.015em`).
- **Body Font**: `"Inter", system-ui, sans-serif` — self-hosted (`inter-var-latin.woff2`), preloaded, default for paragraphs, navigation, and controls.
- **Monospace Font**: `font-mono` (`ui-monospace`, system monospace stack) for dates, version pills, labels, and technical metadata.

## 4. Theme Switching & FOUC Prevention
- `index.html` runs a small synchronous blocking script before first paint to set `data-theme`, `<meta name="color-scheme">`, and `<meta name="theme-color">`.
- `ThemeSwitcher` initializes deterministically to `DEFAULT_THEME` (`myDark`) for SSR/hydration parity and syncs from DOM/`localStorage` inside `useEffect`.

## 5. Anti-Slop Golden Rules
- Use subtle border illumination (`border-primary/40`) and crisp surface shifts instead of `hover:scale-105` or bounce transforms.
- Use deliberate left-aligned editorial layouts on desktop, responsive centering on mobile.
- Keep descriptions grounded in real engineering facts, never generic filler.
