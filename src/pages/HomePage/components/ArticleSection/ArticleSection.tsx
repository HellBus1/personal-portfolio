import { Link } from 'react-router-dom'
import { IoArrowForward } from 'react-icons/io5'
import articlesDataRaw from '@/data/articles.json'
import { Article, getFeaturedArticles } from '@/model/article'
import { RouteName } from '@/constants/RouteName'
import ArticleItem from '@/pages/ArticlesPage/components/ArticleItem/ArticleItem'

const ALL_ARTICLES = articlesDataRaw as Article[]
const FEATURED_ARTICLES = getFeaturedArticles(ALL_ARTICLES, 3)

const ArticleSection = () => {
  return (
    <section
      className='w-full max-w-6xl mx-auto px-6 md:px-12 py-16 md:py-20 border-t border-base-content/15'
      id='articles-section'
      aria-labelledby='home-articles-heading'
    >
      {/* Section Header */}
      <div className='flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10'>
        <div>
          <span className='text-xs font-mono font-semibold tracking-wider text-primary uppercase mb-2 block'>
            Technical Writing
          </span>
          <h2
            id='home-articles-heading'
            className='text-3xl sm:text-4xl font-bold font-display text-neutral-content tracking-tight'
          >
            Featured Articles
          </h2>
        </div>

        <Link
          to={RouteName.ARTICLES}
          className='inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary-focus transition-colors group focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded'
        >
          <span>Read all {ALL_ARTICLES.length} articles</span>
          <IoArrowForward
            size={16}
            aria-hidden='true'
            className='group-hover:translate-x-1 transition-transform'
          />
        </Link>
      </div>

      {/* Editorial Articles List */}
      <ol className='divide-y divide-base-content/15 border-y border-base-content/15'>
        {FEATURED_ARTICLES.map((item) => (
          <li key={item.id}>
            <ArticleItem article={item} />
          </li>
        ))}
      </ol>
    </section>
  )
}

export default ArticleSection
