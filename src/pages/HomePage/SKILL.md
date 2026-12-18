---
name: homepage-design-guideline
description: Editorial section hierarchy, dual-audience positioning, anti-slop rules, and conversion CTAs for HomePage.
---

# HomePage Design Guidelines

## 1. Section Sequence & Visual Rhythm
The homepage (`src/pages/HomePage/HomePage.tsx`) uses varied section layouts so adjacent bands never repeat identical card grids:
1. **OverviewSection (Hero)** — Asymmetric 2-column grid (`lg:grid-cols-[minmax(0,1fr)_17rem]`) with plain monospace eyebrow (`Software Engineer · PT. SMBC Indonesia · Jakarta (UTC+7)`), bold `.font-display` `<h1>`, grounded dual-audience bio (`3+ years` at PT. SMBC Indonesia, available for select freelance engagements & senior roles), semantic anchor CTAs (`#projects-section`, `#contact-section`), canonical external `<a>` profile links (`@/constants/contact`), and a crisp editorial portrait frame with factual `<figcaption>`.
2. **ProjectSection** (`#projects-section`) — Three **Flagship Projects** (`VentNote`, `InvestCount`, `Spring Boot Exploration`) arranged with asymmetric editorial hierarchy (lead horizontal spotlight via `ProjectItem` `variant="lead"` above a 2-column row), crawlable `<Link>` Case Study routes, external source/live links, and a semantic `View all projects` `<Link>`.
3. **MoreShippedWorkSection** — Compact 2-column strip immediately below Flagship Projects showcasing lightweight **Projects** (`VentFit`, `ts-react-tailwind-starter`) via `ProjectItem` (`CompactProjectCard`) with direct external links to Google Play and GitHub (never retired internal slugs).
4. **ServicesSection** — Concise **"How I Can Help"** band rendered as a numbered, ruled editorial `<ol>` (`01`–`03`) covering Backend & Payment/API Systems (Java/Spring Boot), Web Applications & Interfaces (React/TypeScript), and Mobile Applications (Kotlin/Flutter) — zero pricing tables or fabricated testimonials.
5. **ArticleSection** (`#articles-section`) — Three curated engineering **Articles** (`getFeaturedArticles`) rendered in a ruled editorial `<ol>` with shared `ArticleItem` and a semantic `<Link>` to `/articles`.
6. **ContactCtaSection** (`#contact-section`) — Closing Contact CTA band reusing `CopyEmailButton` (`mosmatter1@gmail.com`), direct `mailto:`, canonical LinkedIn (`https://www.linkedin.com/in/syubban/`), and `<Link to="/about#contact">`.

## 2. Anti-Slop Rules
- Zero pulsing availability dots (`animate-pulse`), sparkle icons, blurred gradient avatar halos (`blur-md`), `scale-105` hover zooms, or vanity stat boxes (`2+ Yrs`, `5+ Projects Built`).
- Use semantic `<a>` tags for external URLs and in-page `#section` jumps (`scroll-mt-24`), and React Router `<Link>` for internal routes.
- Use canonical `GLOSSARY.md` terms (**Project**, **Flagship Project**, **Case Study**, **Article**) and read contact/social URLs from `@/constants/contact`.
