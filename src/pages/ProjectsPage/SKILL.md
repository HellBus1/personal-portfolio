---
name: projects-page-guideline
description: Standards for Flagship Projects, lightweight Projects, semantic cards, and the Projects archive filter bar.
---

# ProjectsPage Design Guidelines

## 1. Flagship Projects vs. Lightweight Projects (`ProjectItem`)
- Every card uses `<article className="card-clean">` with zero `hover:scale-105` transforms and zero clickable `<div onClick>` wrappers.
- **Flagship Projects** (`hasCaseStudy: true`): link to their **Case Study** (`/projects/<id>`) via semantic `<Link>` elements (banner, title, `"Read Case Study"` CTA), plus an external `<a target="_blank" rel="noopener noreferrer">` using `project.externalLabel`.
- **Lightweight Projects** (`hasCaseStudy: false`): link directly to `project.path` (and optional separate `project.project_link` source) with honest external labels; never display `"Case Study"` or route to thin placeholder pages.
- Tech stack icons render via `getStackIcon(stackName, size)` from `@/theme`.

## 2. Archive Hierarchy & Filter Bar
- When unfiltered, display **Flagship Case Studies** first in a 3-column grid, followed by a visually separated **More Shipped Work** section for lightweight **Projects**.
- Filter bar uses 4 responsive controls: Text Search plus Tech Stack, Platform, and Year dropdowns via shared `@/components/FilterSelect/FilterSelect` (accessible `<label>`, visible right-aligned chevron icon, and memoized facet derivation).
- Below controls: show exact matching project count and a `type="button"` `"Reset filters"` action when active filters exist.

## 3. Data Schema
All **Projects** live in `src/data/projects.json` matching `Project` in `src/model/project.ts`:
- `id`: unique kebab-case slug
- `name`: display title
- `shortDescription`: 1–2 grounded sentences
- `banner`: optimized WebP image URL path
- `bannerWidth`: intrinsic pixel width (number)
- `bannerHeight`: intrinsic pixel height (number)
- `project_link`: source repository URL
- `path`: primary live/store/repo URL
- `stacks`: normalized lowercase stack keys
- `featured`: boolean (`true` for the three **Flagship Projects**)
- `hasCaseStudy`: boolean (`true` only when a full **Case Study** exists)
- `year`: string (e.g. `"2024"`)
- `platform`: `"web" | "android" | "ios"`
- `externalLabel`: honest link label (e.g. `"Google Play"`, `"Live App"`, `"GitHub"`)
- `highlight`: optional concise proof summary
