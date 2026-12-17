---
name: shared-components-guideline
description: Standards and conventions for reusable UI components (Navbar, Footer, ThemeSwitcher, RootLayout, FilterSelect, CopyEmailButton).
---

# Shared Components Guideline

## 1. Component Architecture
Each shared component lives in its own folder under `src/components/ComponentName/` with:
- `ComponentName.tsx`
- Explicit TypeScript interfaces for all props
- Zero hardcoded colors; use Tailwind semantic classes (`bg-base-200`, `text-primary`, `border-base-content/15`) backed by CSS custom properties in `src/index.css`

## 2. Standard CSS Utility Classes
- `.nav-glass`: Glassmorphism header with `backdrop-blur-md`, `bg-base-100/85`, and subtle bottom border.
- `.card-clean`: Standard surface with responsive borders and subtle hover illumination.
- `.btn-primary-custom`: Primary button with `bg-primary`, `text-primary-content`, accessible focus ring.
- `.btn-secondary-custom`: Secondary outlined button with border, clean hover states, and focus ring.
- `.tag-pill`: Interactive rounded pill for technology badges.

## 3. Navbar Rules
- Highlight the active route (`aria-current="page"`), including highlighting **Projects** for any nested **Case Study** route (`/projects/:projectId`).
- Keep the branding link clean (`Syubban` + primary dot) and avoid AI cliché icons (no sparkles) on CTAs.
- Theme toggle and mobile menu buttons must include `type="button"`, `aria-label`, and visible `focus-visible` rings.

## 4. Footer Rules
- Keep footer single-row on desktop with high-contrast metadata.
- Read the app version via build-time `__APP_VERSION__` (never import `package.json` in client code).
- Link to canonical social URLs (including `https://www.linkedin.com/in/syubban-fakhriya/`).

## 5. FilterSelect Rules
- Reuse `@/components/FilterSelect/FilterSelect` for archive filter dropdowns (`/projects`, `/articles`).
- Always wire an explicit `<label htmlFor={id} className="sr-only">` and decorative `aria-hidden="true"` leading/chevron icons alongside `focus-visible:ring-2 focus-visible:ring-primary`.

## 6. CopyEmailButton Rules
- Reuse `@/components/CopyEmailButton/CopyEmailButton` for one-click email copying (`hello@mattrmost.com`).
- Keep the `role="status"` live region outside `<button>`, never disable the button during feedback, provide Async Clipboard + fallback handling, and announce both success and failure states cleanly.
