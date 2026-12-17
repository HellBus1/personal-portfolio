---
name: homepage-design-guideline
description: Layout rules, hero architecture, editorial display typography, and featured section logic for HomePage.
---

# HomePage Design Guidelines

## 1. Section Sequence
1. **OverviewSection (Hero)** — Identity, editorial headline in `Plus Jakarta Sans` (`.font-display`), value proposition, action buttons, and portrait.
2. **ProjectSection** — Three **Flagship Projects** rendered with shared `ProjectItem`.
3. **ArticleSection** — Three curated **Articles** (`getFeaturedArticles`) rendered in a ruled editorial `<ol>` with shared `ArticleItem` and a semantic `<Link>` CTA to `/articles`.

## 2. Hero Layout Rules
- **Desktop (lg+)**: 2-column asymmetrical layout. Left column holds the text narrative (left-aligned) and actions; right column holds the circular avatar.
- **Mobile (<lg)**: Vertically stacked and centered for natural thumb flow.
- **Headline**: Must use `font-display` (`Plus Jakarta Sans`) with bold tracking and `text-primary` highlight.

## 3. CTAs
- **Primary CTA**: "Explore Projects" (`btn-primary-custom` that scrolls to `#projects-section`).
- **Secondary CTA**: "Get in Touch" (`btn-secondary-custom` with email link).
- **Socials**: Inline icons with subtle hover transitions.
