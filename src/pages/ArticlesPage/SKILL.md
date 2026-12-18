---
name: articles-page-guideline
description: Standards for curated Articles, editorial row layout, verified dates, and memoized filtering on /articles.
---

# ArticlesPage Design Guidelines

## 1. Editorial Row Layout (`ArticleItem`)
- Visually distinct from boxed `.card-clean` Project cards: Articles render inside a ruled ordered list (`<ol className="divide-y divide-base-content/15 border-y border-base-content/15">`).
- Each row is a semantic `<article>` with three columns on desktop:
  1. **Metadata rail** (`md:w-36`): verified publication date (`<time dateTime={article.publishedAt}>`), estimated read time (`IoTimeOutline`), and `Medium` source label.
  2. **Editorial body**: category eyebrow, `<h3>` wrapping a single native external `<a href target="_blank" rel="noopener noreferrer">` (stretched across the row via `after:absolute after:inset-0` for clean single-stop keyboard navigation), concise summary, mono `#tag` tokens, and decorative `Read on Medium` cue.
  3. **Restrained cover thumbnail**: `aspect-[16/10]` with `alt=""`, subtle `group-hover:opacity-95` (never `hover:scale-105`).

## 2. Filters
- Wrapped in a `<div role="search" aria-label="Filter articles">` landmark (React 18 warns on the newer `<search>` element).
- 3 controls: full-text Search input (`<label htmlFor>`), Category `FilterSelect`, and Tag `FilterSelect` (shared `@/components/FilterSelect/FilterSelect` with custom `IoChevronDownOutline` chevron and `focus-visible` rings).
- Facet options (`categoryOptions`, `tagOptions`) and `filteredArticles` are derived with `useMemo`; Articles are sorted newest-first via `sortArticlesByDateDesc`.

## 3. Data Schema & Canonical Vocabulary
- Use the canonical Glossary term **Article** (avoid "blog post", "insight", or "publication").
- All curated Articles live in `src/data/articles.json` matching `Article` in `src/model/article.ts`:
  - `id`: string
  - `title`: string
  - `shortDescription`: concise engineering summary
  - `banner`: optimized WebP local asset path
  - `bannerWidth`: intrinsic pixel width (number)
  - `bannerHeight`: intrinsic pixel height (number)
  - `path`: canonical Medium URL
  - `category`: string (e.g. `"Software Engineering"`, `"Mobile Engineering"`)
  - `tags`: string[]
  - `readTime`: e.g. `"10 min read"`
  - `publishedAt`: verified ISO calendar date (`YYYY-MM-DD`) formatted UTC-safely via `formatArticleDate`
  - `featured`: boolean
