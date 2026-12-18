export interface Article {
  id: string
  title: string
  shortDescription: string
  banner: string
  bannerWidth: number
  bannerHeight: number
  path: string
  tags: string[]
  category: string
  readTime: string
  featured: boolean
  /** ISO calendar date (YYYY-MM-DD) verified against Medium */
  publishedAt: string
}

const ARTICLE_DATE_FORMATTER = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  day: 'numeric',
  year: 'numeric',
  timeZone: 'UTC'
})

export function formatArticleDate(isoDate: string): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate.trim())
  if (!match) return isoDate
  const year = Number(match[1])
  const month = Number(match[2])
  const day = Number(match[3])
  const date = new Date(Date.UTC(year, month - 1, day))
  if (
    date.getUTCFullYear() !== year ||
    date.getUTCMonth() !== month - 1 ||
    date.getUTCDate() !== day
  ) {
    return isoDate
  }
  return ARTICLE_DATE_FORMATTER.format(date)
}

export function sortArticlesByDateDesc(articles: readonly Article[]): Article[] {
  return [...articles].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
}

export function getFeaturedArticles(articles: readonly Article[], limit = 3): Article[] {
  return sortArticlesByDateDesc(articles)
    .filter((article) => article.featured)
    .slice(0, limit)
}
