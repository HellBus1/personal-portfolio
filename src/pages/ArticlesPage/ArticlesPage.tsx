import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import articlesDataRaw from '@/data/articles.json'
import { Article, sortArticlesByDateDesc } from '@/model/article'
import FilterSelect from '@/components/FilterSelect/FilterSelect'
import RootLayout from '@/components/RootLayout/RootLayout'
import TitleSection from '@/pages/ArticlesPage/components/TitleSection/TitleSection'
import ArticleItem from '@/pages/ArticlesPage/components/ArticleItem/ArticleItem'
import {
  IoSearchOutline,
  IoPricetagOutline,
  IoFolderOutline,
  IoCloseCircleOutline
} from 'react-icons/io5'

const ALL_ARTICLES = sortArticlesByDateDesc(articlesDataRaw as Article[])

const ArticlesPage = () => {
  const [search, setSearch] = useState('')
  const [tag, setTag] = useState('')
  const [category, setCategory] = useState('')

  const categoryOptions = useMemo(
    () =>
      Array.from(new Set(ALL_ARTICLES.map((a) => a.category).filter(Boolean)))
        .sort()
        .map((c) => ({ value: c, label: c })),
    []
  )

  const tagOptions = useMemo(
    () =>
      Array.from(new Set(ALL_ARTICLES.flatMap((a) => a.tags).filter(Boolean)))
        .sort()
        .map((t) => ({ value: t, label: `#${t}` })),
    []
  )

  const filteredArticles = useMemo(() => {
    const query = search.trim().toLowerCase()
    return ALL_ARTICLES.filter((article) => {
      const matchesSearch =
        !query ||
        article.title.toLowerCase().includes(query) ||
        article.shortDescription.toLowerCase().includes(query) ||
        article.tags.some((t) => t.toLowerCase().includes(query))

      const matchesTag = tag ? article.tags.includes(tag) : true
      const matchesCategory = category ? article.category === category : true

      return matchesSearch && matchesTag && matchesCategory
    })
  }, [search, tag, category])

  const hasActiveFilters = Boolean(search.trim() || tag || category)

  const clearFilters = () => {
    setSearch('')
    setTag('')
    setCategory('')
  }

  return (
    <RootLayout>
      <div className='w-full max-w-6xl mx-auto px-6 md:px-12 pt-28 pb-20 min-h-[75vh] flex flex-col'>
        {/* Breadcrumb */}
        <nav
          aria-label='Breadcrumb'
          className='flex items-center gap-2 text-xs text-base-content/85 mb-8'
        >
          <Link
            to='/'
            className='hover:text-primary transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded'
          >
            Home
          </Link>
          <span aria-hidden='true'>/</span>
          <span aria-current='page' className='text-neutral-content font-semibold'>
            Articles
          </span>
        </nav>

        <TitleSection />

        {/* Filter Controls */}
        <div
          role='search'
          aria-label='Filter articles'
          className='bg-base-200/70 border border-base-content/15 rounded-xl p-3.5 mb-10'
        >
          <div className='grid grid-cols-1 sm:grid-cols-3 gap-3'>
            {/* Search Input */}
            <div className='relative'>
              <label htmlFor='articles-search' className='sr-only'>
                Search articles
              </label>
              <IoSearchOutline
                aria-hidden='true'
                className='absolute left-3 top-1/2 -translate-y-1/2 text-base-content/75 pointer-events-none'
                size={16}
              />
              <input
                id='articles-search'
                type='text'
                placeholder='Search articles...'
                className='w-full h-10 pl-9 pr-3 rounded-lg bg-base-100 border border-base-content/20 text-sm text-neutral-content placeholder:text-base-content/70 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus:border-primary transition-colors'
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <FilterSelect
              id='articles-category'
              label='Filter by category'
              value={category}
              onChange={setCategory}
              defaultOption='All Categories'
              options={categoryOptions}
              icon={<IoFolderOutline size={16} />}
            />

            <FilterSelect
              id='articles-tag'
              label='Filter by tag'
              value={tag}
              onChange={setTag}
              defaultOption='All Tags'
              options={tagOptions}
              icon={<IoPricetagOutline size={16} />}
            />
          </div>

          {/* Results Counter & Reset */}
          <div className='flex items-center justify-between pt-3 mt-3 border-t border-base-content/15 text-xs text-base-content/85'>
            <span>
              Showing <strong className='text-neutral-content'>{filteredArticles.length}</strong>{' '}
              {filteredArticles.length === 1 ? 'article' : 'articles'}
            </span>
            {hasActiveFilters && (
              <button
                type='button'
                onClick={clearFilters}
                className='inline-flex items-center gap-1 text-primary hover:text-primary-focus hover:underline font-semibold focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded'
              >
                <IoCloseCircleOutline size={14} aria-hidden='true' />
                <span>Reset filters</span>
              </button>
            )}
          </div>
        </div>

        {/* Editorial Articles List */}
        <div className='flex-1'>
          {filteredArticles.length === 0 ? (
            <div className='card-clean p-12 text-center flex flex-col items-center justify-center gap-3 min-h-[260px]'>
              <IoSearchOutline size={36} aria-hidden='true' className='text-base-content/70' />
              <h2 className='text-base font-bold text-neutral-content'>
                No matching articles found
              </h2>
              <p className='text-sm text-base-content max-w-sm'>
                Try adjusting your search query or selecting a different category or tag.
              </p>
              {hasActiveFilters && (
                <button
                  type='button'
                  onClick={clearFilters}
                  className='btn-secondary-custom text-xs mt-2'
                >
                  Clear filters
                </button>
              )}
            </div>
          ) : (
            <section aria-labelledby='articles-list-heading'>
              <h2 id='articles-list-heading' className='sr-only'>
                Curated engineering articles
              </h2>
              <ol className='divide-y divide-base-content/15 border-y border-base-content/15'>
                {filteredArticles.map((article, index) => (
                  <li key={article.id}>
                    <ArticleItem article={article} priority={index === 0} />
                  </li>
                ))}
              </ol>
            </section>
          )}
        </div>
      </div>
    </RootLayout>
  )
}

export default ArticlesPage
