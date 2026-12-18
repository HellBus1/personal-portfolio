---
name: project-detail-page-guideline
description: Case Study page layout, MDX authoring rules, accessible tables/code blocks, and closing Contact CTA standards.
---

# ProjectDetailPage (Case Study) Design Guidelines

## 1. Scope & Routing
- Only **Flagship Projects** (`hasCaseStudy === true`: `ventnote`, `investcount`, `spring-boot-exploration`) render Case Study routes (`/projects/:projectId`).
- Lightweight **Projects** (`hasCaseStudy === false`) redirect synchronously via `<Navigate to='/projects' replace />`; unknown slugs render `<NotFoundPage />`.

## 2. Page Structure
1. **Breadcrumb & Back Link**: Accessible `<nav aria-label="Breadcrumb">` (`Home / Projects / <Project Name>` with `aria-current="page"`) paired with a semantic `Back to Projects` `<Link>`.
2. **Hero Header**: Eyebrow (`Flagship Case Study`), year, single `<h1>` (`{project.name}`), concise summary, monospace highlight strip, tech stack pills via `getStackIcon`, external action CTAs (Live / Store + Source Repository), and banner `<figure>`.
3. **MDX Editorial Prose**: Eagerly imported via `import.meta.glob('../../content/projects/*.mdx', { eager: true })` for synchronous SSR.
   - Start MDX headings at `##` (never add a second `<h1>`).
   - Wrap Markdown tables in a keyboard-scrollable `<div tabIndex={0}>` container (avoiding duplicate `role="region"` landmarks) and keep `<pre>` keyboard-scrollable.
   - Style `rehype-highlight` `.hljs-*` tokens in `src/index.css` with semantic WCAG AA palette variables for both dark and light themes.
   - Ground every claim, version number, and metric in the live GitHub repository — never ship `"coming soon"` fallback copy for a Flagship Project.
4. **Closing Contact CTA Band**: Reusable `CopyEmailButton` paired with direct `mailto:mosmatter1@gmail.com` and canonical LinkedIn (`https://www.linkedin.com/in/syubban/`) links.
