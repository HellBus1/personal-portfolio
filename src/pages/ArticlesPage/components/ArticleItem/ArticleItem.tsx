import { Article, formatArticleDate } from '@/model/article'
import { IoOpenOutline, IoTimeOutline } from 'react-icons/io5'

interface ArticleItemProps {
  article: Article
  priority?: boolean
}

const ArticleItem = ({ article, priority = false }: ArticleItemProps) => {
  return (
    <article className='group relative py-6 sm:py-7 px-3 -mx-3 rounded-lg transition-colors hover:bg-base-200/50 focus-within:bg-base-200/50'>
      <div className='flex flex-col md:flex-row gap-4 md:gap-8 items-start'>
        {/* Editorial Date & Reading Metadata Rail */}
        <div className='md:w-36 shrink-0 flex flex-wrap md:flex-col items-center md:items-start gap-x-3 gap-y-1.5 text-xs font-mono text-base-content/85 md:pt-1'>
          <time dateTime={article.publishedAt} className='font-semibold text-neutral-content'>
            {formatArticleDate(article.publishedAt)}
          </time>
          <span className='inline-flex items-center gap-1'>
            <IoTimeOutline size={13} aria-hidden='true' />
            <span>{article.readTime}</span>
          </span>
          <span className='text-[11px] text-base-content/75'>Medium</span>
        </div>

        {/* Main Editorial Copy */}
        <div className='flex-1 min-w-0'>
          <span className='text-xs font-semibold tracking-wider text-primary uppercase block mb-1.5'>
            {article.category}
          </span>

          <h3 className='text-lg sm:text-xl font-bold font-display text-neutral-content leading-snug mb-2'>
            <a
              href={article.path}
              target='_blank'
              rel='noopener noreferrer'
              className='inline-block after:absolute after:inset-0 group-hover:text-primary transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-base-100 rounded'
            >
              {article.title}
              <span className='sr-only'> (opens on Medium in a new tab)</span>
            </a>
          </h3>

          {article.shortDescription && (
            <p className='text-sm text-base-content leading-relaxed mb-3.5'>
              {article.shortDescription}
            </p>
          )}

          <div className='flex flex-wrap items-center justify-between gap-3'>
            <div className='flex flex-wrap items-center gap-2'>
              {article.tags.map((tag) => (
                <span
                  key={tag}
                  className='text-[11px] font-mono text-base-content/85 px-2 py-0.5 rounded bg-base-200 border border-base-content/15'
                >
                  #{tag}
                </span>
              ))}
            </div>

            <span
              aria-hidden='true'
              className='inline-flex items-center gap-1.5 text-xs font-semibold text-primary group-hover:text-primary-focus transition-colors'
            >
              <span>Read on Medium</span>
              <IoOpenOutline size={13} />
            </span>
          </div>
        </div>

        {/* Restrained Editorial Cover Thumbnail */}
        <div className='w-full sm:w-52 md:w-44 aspect-[16/10] rounded-lg overflow-hidden bg-base-300 border border-base-content/15 shrink-0'>
          <img
            src={article.banner}
            alt=''
            width={article.bannerWidth}
            height={article.bannerHeight}
            className='w-full h-full object-cover transition-opacity duration-200 group-hover:opacity-95'
            loading={priority ? 'eager' : 'lazy'}
            decoding='async'
            fetchpriority={priority ? 'high' : undefined}
          />
        </div>
      </div>
    </article>
  )
}

export default ArticleItem
